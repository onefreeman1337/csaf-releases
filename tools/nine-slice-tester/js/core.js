/* Nine Slice Tester core - Core Systems Asset Factory.
 * Pure functions only: no page, no network. The page (app.js) and the node self test both load this file.
 * Margins are whole pixels: { left, top, right, bottom }, each measured inwards from its own edge of the image. */
(function (root, factory) {
  var api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.NST = api;
}(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var SIDES = ['left', 'top', 'right', 'bottom'];

  function clampInt(v, lo, hi) {
    var n = Math.round(Number(v));
    if (!Number.isFinite(n)) n = lo;
    return Math.max(lo, Math.min(hi, n));
  }

  /** Check four margins against an image size. Returns { ok, errors, warnings }; errors make the slice unusable. */
  function checkMargins(m, w, h) {
    var errors = [], warnings = [];
    if (!(w >= 1 && h >= 1)) errors.push('the image has no size');
    SIDES.forEach(function (s) {
      var v = m ? m[s] : undefined;
      if (typeof v !== 'number' || !Number.isFinite(v)) errors.push(s + ' is not a number');
      else if (v < 0) errors.push(s + ' is below 0');
      else if (v !== Math.floor(v)) errors.push(s + ' is not a whole number of pixels');
    });
    if (!errors.length) {
      if (m.left + m.right > w) errors.push('left + right is ' + (m.left + m.right) + ' px, wider than the image (' + w + ' px)');
      if (m.top + m.bottom > h) errors.push('top + bottom is ' + (m.top + m.bottom) + ' px, taller than the image (' + h + ' px)');
    }
    if (!errors.length) {
      if (m.left + m.right === w) warnings.push('no middle column is left, so the panel cannot stretch sideways');
      if (m.top + m.bottom === h) warnings.push('no middle row is left, so the panel cannot stretch up and down');
      if (SIDES.every(function (s) { return m[s] === 0; })) warnings.push('all four margins are 0, so the whole image stretches like a plain picture');
    }
    return { ok: errors.length === 0, errors: errors, warnings: warnings };
  }

  /** Move ONE guide to a new value, kept inside the image and never past the opposite guide. Returns new margins. */
  function moveGuide(m, side, value, w, h) {
    var out = { left: m.left, top: m.top, right: m.right, bottom: m.bottom };
    if (side === 'left') out.left = clampInt(value, 0, w - m.right);
    else if (side === 'right') out.right = clampInt(value, 0, w - m.left);
    else if (side === 'top') out.top = clampInt(value, 0, h - m.bottom);
    else if (side === 'bottom') out.bottom = clampInt(value, 0, h - m.top);
    else throw new Error('unknown side: ' + side);
    return out;
  }

  /** Fit margins to a (new) image: each pair is scaled down only when it no longer fits. */
  function fitMargins(m, w, h) {
    var l = clampInt(m.left, 0, w), r = clampInt(m.right, 0, w), t = clampInt(m.top, 0, h), b = clampInt(m.bottom, 0, h);
    if (l + r > w) { var fx = w / (l + r); l = Math.floor(l * fx); r = Math.floor(r * fx); }
    if (t + b > h) { var fy = h / (t + b); t = Math.floor(t * fy); b = Math.floor(b * fy); }
    return { left: l, top: t, right: r, bottom: b };
  }

  /**
   * Guess margins from the pixels: the longest run of neighbouring columns (rows) that are pixel for pixel identical is taken
   * as the stretchable middle. Most pixel UI frames have such a run. rgba is a Uint8ClampedArray (or array) of w*h*4 bytes.
   * Returns { margins, found: { x, y } } where found says whether a run of at least 2 identical lines existed on that axis;
   * an axis without one falls back to a quarter of the image.
   */
  function guessMargins(rgba, w, h) {
    function colSame(x) { // column x equals column x-1
      for (var y = 0; y < h; y++) {
        var a = (y * w + x) * 4, b = a - 4;
        if (rgba[a] !== rgba[b] || rgba[a + 1] !== rgba[b + 1] || rgba[a + 2] !== rgba[b + 2] || rgba[a + 3] !== rgba[b + 3]) return false;
      }
      return true;
    }
    function rowSame(y) { // row y equals row y-1
      for (var x = 0; x < w; x++) {
        var a = (y * w + x) * 4, b = a - w * 4;
        if (rgba[a] !== rgba[b] || rgba[a + 1] !== rgba[b + 1] || rgba[a + 2] !== rgba[b + 2] || rgba[a + 3] !== rgba[b + 3]) return false;
      }
      return true;
    }
    function longestRun(n, same) { // runs of i where same(i) is true; a run i0..i1 means lines i0-1..i1 are identical
      var best = null, start = -1;
      for (var i = 1; i <= n; i++) {
        var s = i < n && same(i);
        if (s && start < 0) start = i;
        if (!s && start >= 0) {
          var len = i - start; // identical pairs
          var mid = (start + i) / 2, centre = n / 2;
          if (!best || len > best.len || (len === best.len && Math.abs(mid - centre) < Math.abs(best.mid - centre))) best = { first: start - 1, last: i - 1, len: len, mid: mid };
          start = -1;
        }
      }
      return best;
    }
    var rx = w > 1 ? longestRun(w, colSame) : null, ry = h > 1 ? longestRun(h, rowSame) : null;
    var m = { left: Math.floor(w / 4), top: Math.floor(h / 4), right: Math.floor(w / 4), bottom: Math.floor(h / 4) };
    if (rx) { m.left = rx.first; m.right = w - 1 - rx.last; }
    if (ry) { m.top = ry.first; m.bottom = h - 1 - ry.last; }
    return { margins: m, found: { x: !!rx, y: !!ry } };
  }

  /** The nine source rectangles, row by row: tl, t, tr, l, c, r, bl, b, br. Zero sized pieces are kept (w or h 0). */
  function sliceRects(w, h, m) {
    var xs = [0, m.left, w - m.right], ws = [m.left, w - m.left - m.right, m.right];
    var ys = [0, m.top, h - m.bottom], hs = [m.top, h - m.top - m.bottom, m.bottom];
    var ids = ['tl', 't', 'tr', 'l', 'c', 'r', 'bl', 'b', 'br'], out = [];
    for (var r = 0; r < 3; r++) for (var c = 0; c < 3; c++) out.push({ id: ids[r * 3 + c], x: xs[c], y: ys[r], w: ws[c], h: hs[r] });
    return out;
  }

  /** Split one axis of a target of length dst into [start, size] x3 with corners at `scale`. Corners shrink to fit a box smaller than both. */
  function axis(a, b, dst, scale) {
    var ca = a * scale, cb = b * scale, squeezed = false;
    if (ca + cb > dst) {
      squeezed = true;
      var f = (a + b) > 0 ? dst / (ca + cb) : 0;
      ca = Math.floor(ca * f); cb = dst - ca;
    }
    return { pos: [0, ca, dst - cb], size: [ca, dst - ca - cb, cb], squeezed: squeezed };
  }

  /** Where the nine pieces land in a target box of dw x dh screen pixels, corners drawn at `scale`. */
  function layout(dw, dh, m, scale) {
    var X = axis(m.left, m.right, dw, scale), Y = axis(m.top, m.bottom, dh, scale);
    var ids = ['tl', 't', 'tr', 'l', 'c', 'r', 'bl', 'b', 'br'], rects = [];
    for (var r = 0; r < 3; r++) for (var c = 0; c < 3; c++) rects.push({ id: ids[r * 3 + c], x: X.pos[c], y: Y.pos[r], w: X.size[c], h: Y.size[r] });
    return { rects: rects, squeezedX: X.squeezed, squeezedY: Y.squeezed };
  }

  /**
   * How one stretchable piece fills its target along one axis. mode 'stretch': one run. mode 'tile': repeats at `scale`,
   * the last run cut short (its source length is then fractional). Returns [{ s, sl, d, dl }] in source and target pixels.
   */
  function runs(s0, sLen, d0, dLen, scale, mode) {
    if (dLen <= 0) return [];
    if (sLen <= 0) return [];
    if (mode !== 'tile') return [{ s: s0, sl: sLen, d: d0, dl: dLen }];
    var out = [], step = sLen * scale, d = 0;
    while (d < dLen) {
      var dl = Math.min(step, dLen - d);
      out.push({ s: s0, sl: dl / scale, d: d0 + d, dl: dl });
      d += dl;
    }
    return out;
  }

  /** Every draw call for a target: [{ sx, sy, sw, sh, dx, dy, dw, dh, id }]. Corners never repeat; edges and middle follow `mode`. */
  function drawPlan(w, h, m, dw, dh, scale, mode) {
    var src = sliceRects(w, h, m), dst = layout(dw, dh, m, scale), calls = [];
    for (var i = 0; i < 9; i++) {
      var s = src[i], d = dst.rects[i];
      if (s.w <= 0 || s.h <= 0 || d.w <= 0 || d.h <= 0) continue;
      var isCorner = (i === 0 || i === 2 || i === 6 || i === 8);
      var tileX = !isCorner && (i === 1 || i === 4 || i === 7) ? mode : 'stretch';
      var tileY = !isCorner && (i === 3 || i === 4 || i === 5) ? mode : 'stretch';
      var rx = runs(s.x, s.w, d.x, d.w, scale, tileX), ry = runs(s.y, s.h, d.y, d.h, scale, tileY);
      for (var a = 0; a < ry.length; a++) for (var b = 0; b < rx.length; b++) {
        calls.push({ id: s.id, sx: rx[b].s, sy: ry[a].s, sw: rx[b].sl, sh: ry[a].sl, dx: rx[b].d, dy: ry[a].d, dw: rx[b].dl, dh: ry[a].dl });
      }
    }
    return { calls: calls, squeezedX: dst.squeezedX, squeezedY: dst.squeezedY };
  }

  /** The preview boxes, in game pixels, sized from the margins so every preset makes sense for any panel. */
  function presets(m) {
    var mw = m.left + m.right, mh = m.top + m.bottom;
    return [
      { id: 'button', name: 'Button', w: mw + 56, h: mh + 6 },
      { id: 'wide', name: 'Wide panel', w: mw + 140, h: mh + 36 },
      { id: 'tall', name: 'Tall panel', w: mw + 36, h: mh + 120 },
      { id: 'tiny', name: 'Tiny box', w: mw + 2, h: mh + 2 },
    ];
  }

  function safeName(fileName) {
    var base = String(fileName || 'panel.png').replace(/^.*[\\/]/, '');
    if (!/\.png$/i.test(base)) base = base.replace(/\.[^.]*$/, '') + '.png';
    return base.replace(/[^A-Za-z0-9._ ]/g, '_') || 'panel.png';
  }
  function gmlName(fileName) {
    var s = safeName(fileName).replace(/\.png$/i, '').toLowerCase().replace(/[^a-z0-9_]/g, '_').replace(/^_+|_+$/g, '');
    if (!/^[a-z]/.test(s)) s = 'panel' + (s ? '_' + s : '');
    return 'spr_' + s;
  }

  /**
   * The margin numbers as text for each engine. Facts checked against the engines' own documentation (2026-12-12):
   * Godot 4 StyleBoxTexture.texture_margin_* and NinePatchRect.patch_margin_*; Unity Sprite Editor L R T B fields,
   * Sprite.border as Vector4(x = left, y = bottom, z = right, w = top), Mesh Type Full Rect and Draw Mode Sliced or Tiled;
   * GameMaker sprite_nineslice_create() struct fields enabled, left, top, right, bottom and sprite_set_nineslice();
   * CSS border-image-slice in the order top, right, bottom, left (unitless numbers are image pixels), with fill.
   */
  function engineText(m, opts) {
    opts = opts || {};
    var file = safeName(opts.fileName), zoom = opts.zoom || 1, tile = opts.mode === 'tile';
    var L = m.left, T = m.top, R = m.right, B = m.bottom;
    return {
      godotStyleBox: [
        '# Godot 4: StyleBoxTexture',
        'var box := StyleBoxTexture.new()',
        'box.texture = preload("res://' + file + '")',
        'box.texture_margin_left = ' + L,
        'box.texture_margin_top = ' + T,
        'box.texture_margin_right = ' + R,
        'box.texture_margin_bottom = ' + B,
      ].join('\n'),
      godotNinePatch: [
        '# Godot 4: NinePatchRect node',
        '$NinePatchRect.texture = preload("res://' + file + '")',
        '$NinePatchRect.patch_margin_left = ' + L,
        '$NinePatchRect.patch_margin_top = ' + T,
        '$NinePatchRect.patch_margin_right = ' + R,
        '$NinePatchRect.patch_margin_bottom = ' + B,
      ].join('\n'),
      unity: [
        '// Unity: Sprite Editor border fields',
        '// L ' + L + '   R ' + R + '   T ' + T + '   B ' + B,
        '// Texture: Mesh Type = Full Rect',
        '// Renderer or Image: Draw Mode = ' + (tile ? 'Tiled' : 'Sliced'),
        '// Sprite.border order: left, bottom, right, top',
        'var border = new Vector4(' + L + ', ' + B + ', ' + R + ', ' + T + ');',
      ].join('\n'),
      gamemaker: [
        '// GameMaker: nine slice from code',
        'var _ns = sprite_nineslice_create();',
        '_ns.enabled = true;',
        '_ns.left = ' + L + ';',
        '_ns.top = ' + T + ';',
        '_ns.right = ' + R + ';',
        '_ns.bottom = ' + B + ';',
        'sprite_set_nineslice(' + gmlName(opts.fileName) + ', _ns);',
      ].join('\n'),
      css: [
        '/* CSS: slice order is top right bottom left */',
        '.panel {',
        '  border-style: solid;',
        '  border-width: ' + [T, R, B, L].map(function (v) { return (v * zoom) + 'px'; }).join(' ') + ';' + (zoom !== 1 ? ' /* margins x ' + zoom + ' */' : ''),
        '  border-image-source: url("' + file + '");',
        '  border-image-slice: ' + T + ' ' + R + ' ' + B + ' ' + L + ' fill;',
        '  border-image-repeat: ' + (tile ? 'repeat' : 'stretch') + ';',
        '  image-rendering: pixelated;',
        '}',
      ].join('\n'),
    };
  }

  // ---------------------------------------------------------------- the built in demo panel, drawn here pixel by pixel
  /** A 48 x 48 framed panel with a title band, drawn in code (original art). Returns { w, h, data, margins, name }. */
  function demoPanel() {
    var w = 48, h = 48, data = new Uint8ClampedArray(w * h * 4);
    function hex(c) { return [parseInt(c.slice(1, 3), 16), parseInt(c.slice(3, 5), 16), parseInt(c.slice(5, 7), 16), 255]; }
    var C = {
      ink: hex('#081012'), rim: hex('#2a8f7c'), mint: hex('#6fdcbf'), pale: hex('#c9fff0'),
      band: hex('#0f3a35'), band2: hex('#145049'), body: hex('#0c201f'), amber: hex('#f0a94e'), amberDark: hex('#a8651c'), amberLight: hex('#ffe0a8'),
    };
    function put(x, y, c) { if (x < 0 || y < 0 || x >= w || y >= h) return; var i = (y * w + x) * 4; data[i] = c[0]; data[i + 1] = c[1]; data[i + 2] = c[2]; data[i + 3] = c[3]; }
    function fill(x0, y0, x1, y1, c) { for (var y = y0; y <= y1; y++) for (var x = x0; x <= x1; x++) put(x, y, c); }
    // body and title band
    fill(1, 1, w - 2, h - 2, C.body);
    fill(2, 2, w - 3, 13, C.band);
    fill(2, 2, w - 3, 3, C.band2);
    // a mint rule under the band, and a dark one under that
    fill(2, 14, w - 3, 14, C.mint);
    fill(2, 15, w - 3, 15, C.ink);
    // outer outline (1 px ink), then a 2 px rim: mint outer, darker teal inner
    for (var x = 0; x < w; x++) { put(x, 0, C.ink); put(x, h - 1, C.ink); }
    for (var y = 0; y < h; y++) { put(0, y, C.ink); put(w - 1, y, C.ink); }
    for (x = 1; x < w - 1; x++) { put(x, 1, C.mint); put(x, h - 2, C.rim); }
    for (y = 1; y < h - 1; y++) { put(1, y, C.mint); put(w - 2, y, C.rim); }
    // inner light line on the body, below the band (stretch safe: constant along each edge)
    for (x = 2; x < w - 2; x++) put(x, h - 3, C.ink);
    // rounded outer corners: knock the outermost corner pixels out to transparent
    [[0, 0], [w - 1, 0], [0, h - 1], [w - 1, h - 1]].forEach(function (p) { var i = (p[1] * w + p[0]) * 4; data[i + 3] = 0; });
    // amber corner studs (a small diamond with a highlight) inside each corner piece
    function stud(cx, cy) {
      put(cx, cy - 2, C.amberDark); put(cx - 1, cy - 1, C.amber); put(cx, cy - 1, C.amberLight); put(cx + 1, cy - 1, C.amber);
      put(cx - 2, cy, C.amberDark); put(cx - 1, cy, C.amber); put(cx, cy, C.amber); put(cx + 1, cy, C.amber); put(cx + 2, cy, C.amberDark);
      put(cx - 1, cy + 1, C.amberDark); put(cx, cy + 1, C.amber); put(cx + 1, cy + 1, C.amberDark); put(cx, cy + 2, C.amberDark);
    }
    stud(6, 7); stud(w - 7, 7); stud(6, h - 7); stud(w - 7, h - 7);
    // pale glints on the top left of the rim
    put(2, 2, C.pale); put(3, 2, C.pale); put(2, 3, C.pale);
    return { w: w, h: h, data: data, margins: { left: 12, top: 16, right: 12, bottom: 12 }, name: 'csaf_demo_panel.png' };
  }

  return {
    SIDES: SIDES, checkMargins: checkMargins, moveGuide: moveGuide, fitMargins: fitMargins, guessMargins: guessMargins,
    sliceRects: sliceRects, layout: layout, runs: runs, drawPlan: drawPlan, presets: presets, engineText: engineText,
    safeName: safeName, gmlName: gmlName, demoPanel: demoPanel,
  };
}));
