/* Palette Extractor core - Core Systems Asset Factory.
 * Pure functions only: no page, no network. The page (app.js) and the node self test both load this file.
 * Colours are [r, g, b] arrays of 0..255. Fully transparent pixels (alpha 0) are not counted; any other pixel counts by
 * its RGB. A palette entry is { rgb, hex, count }. */
(function (root, factory) {
  var api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.PAL = api;
}(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  function hex2(v) { return (v < 16 ? '0' : '') + v.toString(16).toUpperCase(); }
  function toHex(rgb) { return '#' + hex2(rgb[0]) + hex2(rgb[1]) + hex2(rgb[2]); }
  function luma(rgb) { return 0.2126 * rgb[0] + 0.7152 * rgb[1] + 0.0722 * rgb[2]; }
  function hue(rgb) {
    var r = rgb[0] / 255, g = rgb[1] / 255, b = rgb[2] / 255, mx = Math.max(r, g, b), mn = Math.min(r, g, b), d = mx - mn;
    if (d < 0.04) return -1 + luma(rgb) / 1000; // greys first, dark to light
    var h = mx === r ? ((g - b) / d) % 6 : (mx === g ? (b - r) / d + 2 : (r - g) / d + 4);
    return (h * 60 + 360) % 360;
  }

  /** Every distinct opaque or partly opaque colour and how many pixels use it. Returns { colours: [{rgb, hex, count}], pixels }. */
  function countColours(rgba) {
    var counts = new Map(), pixels = 0;
    for (var i = 0; i < rgba.length; i += 4) {
      if (rgba[i + 3] === 0) continue;
      var k = (rgba[i] << 16) | (rgba[i + 1] << 8) | rgba[i + 2];
      counts.set(k, (counts.get(k) || 0) + 1); pixels++;
    }
    var out = [];
    counts.forEach(function (n, k) { var rgb = [(k >> 16) & 255, (k >> 8) & 255, k & 255]; out.push({ rgb: rgb, hex: toHex(rgb), count: n }); });
    out.sort(byCount);
    return { colours: out, pixels: pixels };
  }
  function byCount(a, b) { return b.count - a.count || luma(a.rgb) - luma(b.rgb) || a.hex.localeCompare(b.hex); }

  /**
   * Median cut to at most n colours (2..64), in its variance form: start with one box holding every distinct colour
   * (weighted by its pixel count); repeatedly take the box whose colours spread the most (largest weighted sum of squared
   * distances from its mean), sort it along its widest channel, and cut it where the two halves spread the least, until
   * there are n boxes or no box holds two colours. (Classic median cut cuts at the median pixel, which can halve a tight
   * group of near identical colours and spend two palette slots on it.) Each box becomes the pixel weighted mean of its
   * colours, rounded. Very colourful images (over 65,536 distinct colours) are first grouped by 5 bits a channel; each
   * group keeps its exact mean.
   */
  function medianCut(colours, n) {
    var items = colours;
    if (colours.length > 65536) {
      var bins = new Map();
      colours.forEach(function (c) {
        var k = ((c.rgb[0] >> 3) << 10) | ((c.rgb[1] >> 3) << 5) | (c.rgb[2] >> 3), b = bins.get(k);
        if (!b) { b = { r: 0, g: 0, b: 0, count: 0 }; bins.set(k, b); }
        b.r += c.rgb[0] * c.count; b.g += c.rgb[1] * c.count; b.b += c.rgb[2] * c.count; b.count += c.count;
      });
      items = [];
      bins.forEach(function (b) { items.push({ rgb: [b.r / b.count, b.g / b.count, b.b / b.count], count: b.count }); });
    }
    function spread(w, s0, s1, s2, sq) { return w > 0 ? sq - (s0 * s0 + s1 * s1 + s2 * s2) / w : 0; }
    function makeBox(list) {
      var lo = [255, 255, 255], hi = [0, 0, 0], w = 0, s0 = 0, s1 = 0, s2 = 0, sq = 0;
      list.forEach(function (c) {
        var r = c.rgb, k = c.count;
        for (var ch = 0; ch < 3; ch++) { if (r[ch] < lo[ch]) lo[ch] = r[ch]; if (r[ch] > hi[ch]) hi[ch] = r[ch]; }
        w += k; s0 += k * r[0]; s1 += k * r[1]; s2 += k * r[2]; sq += k * (r[0] * r[0] + r[1] * r[1] + r[2] * r[2]);
      });
      var ranges = [hi[0] - lo[0], hi[1] - lo[1], hi[2] - lo[2]], ch = ranges.indexOf(Math.max.apply(null, ranges));
      return { list: list, total: w, sse: list.length > 1 ? spread(w, s0, s1, s2, sq) : 0, ch: ch };
    }
    var boxes = [makeBox(items.slice())];
    while (boxes.length < n) {
      var best = -1;
      for (var i = 0; i < boxes.length; i++) {
        if (boxes[i].list.length < 2 || !(boxes[i].sse > 1e-9)) continue;
        if (best < 0 || boxes[i].sse > boxes[best].sse) best = i;
      }
      if (best < 0) break;
      var box = boxes[best], c0 = box.ch, L = box.list, m = L.length;
      L.sort(function (a, b) { return a.rgb[c0] - b.rgb[c0] || a.rgb[(c0 + 1) % 3] - b.rgb[(c0 + 1) % 3] || a.rgb[(c0 + 2) % 3] - b.rgb[(c0 + 2) % 3]; });
      // running sums from the left; the right half is the box total minus them
      var tw = 0, t0 = 0, t1 = 0, t2 = 0, tq = 0;
      L.forEach(function (c) { var r = c.rgb, k = c.count; tw += k; t0 += k * r[0]; t1 += k * r[1]; t2 += k * r[2]; tq += k * (r[0] * r[0] + r[1] * r[1] + r[2] * r[2]); });
      var lw = 0, l0 = 0, l1 = 0, l2 = 0, lq = 0, cut = 1, bestS = Infinity;
      for (var j = 0; j < m - 1; j++) {
        var r = L[j].rgb, k = L[j].count;
        lw += k; l0 += k * r[0]; l1 += k * r[1]; l2 += k * r[2]; lq += k * (r[0] * r[0] + r[1] * r[1] + r[2] * r[2]);
        if (L[j + 1].rgb[c0] === r[c0] && L[j + 1].rgb[(c0 + 1) % 3] === r[(c0 + 1) % 3] && L[j + 1].rgb[(c0 + 2) % 3] === r[(c0 + 2) % 3]) continue;
        var s = spread(lw, l0, l1, l2, lq) + spread(tw - lw, t0 - l0, t1 - l1, t2 - l2, tq - lq);
        if (s < bestS - 1e-9) { bestS = s; cut = j + 1; }
      }
      boxes.splice(best, 1, makeBox(L.slice(0, cut)), makeBox(L.slice(cut)));
    }
    return boxes.map(function (b) {
      var r = 0, g = 0, bl = 0;
      b.list.forEach(function (c) { r += c.rgb[0] * c.count; g += c.rgb[1] * c.count; bl += c.rgb[2] * c.count; });
      var rgb = [Math.round(r / b.total), Math.round(g / b.total), Math.round(bl / b.total)];
      return { rgb: rgb, hex: toHex(rgb), count: b.total };
    });
  }

  /**
   * The palette of an image: its exact colours when it has n or fewer, else median cut to n.
   * Returns { method: 'exact' | 'median cut', unique, pixels, palette: [{rgb, hex, count}] } sorted by count.
   */
  function extract(rgba, n) {
    if (!(n >= 2 && n <= 64) || n !== Math.floor(n)) throw new Error('the colour count must be a whole number from 2 to 64');
    var c = countColours(rgba);
    if (c.colours.length <= n) return { method: 'exact', unique: c.colours.length, pixels: c.pixels, palette: c.colours.slice() };
    var pal = medianCut(c.colours, n);
    // two boxes can round to the same colour: merge them so the palette never lists a colour twice
    var seen = new Map(), merged = [];
    pal.forEach(function (e) { var m = seen.get(e.hex); if (m) m.count += e.count; else { seen.set(e.hex, e); merged.push(e); } });
    merged.sort(byCount);
    return { method: 'median cut', unique: c.colours.length, pixels: c.pixels, palette: merged };
  }

  function sortPalette(pal, how) {
    var p = pal.slice();
    if (how === 'light') p.sort(function (a, b) { return luma(a.rgb) - luma(b.rgb) || a.hex.localeCompare(b.hex); });
    else if (how === 'hue') p.sort(function (a, b) { return hue(a.rgb) - hue(b.rgb) || luma(a.rgb) - luma(b.rgb); });
    else p.sort(byCount);
    return p;
  }

  // ---------------------------------------------------------------- nearest colour recolouring
  /** Index of the palette colour nearest to rgb (squared distance in RGB; a tie goes to the earlier colour). */
  function nearest(rgb, pal) {
    var best = 0, bd = Infinity;
    for (var i = 0; i < pal.length; i++) {
      var p = pal[i].rgb || pal[i], dr = rgb[0] - p[0], dg = rgb[1] - p[1], db = rgb[2] - p[2], d = dr * dr + dg * dg + db * db;
      if (d < bd) { bd = d; best = i; }
    }
    return best;
  }
  /** A copy of rgba with every counted pixel replaced by its nearest palette colour; alpha is kept. */
  function remap(rgba, pal) {
    if (!pal.length) throw new Error('the palette has no colours');
    var out = new Uint8ClampedArray(rgba.length), cache = new Map();
    for (var i = 0; i < rgba.length; i += 4) {
      out[i + 3] = rgba[i + 3];
      if (rgba[i + 3] === 0) { out[i] = rgba[i]; out[i + 1] = rgba[i + 1]; out[i + 2] = rgba[i + 2]; continue; }
      var k = (rgba[i] << 16) | (rgba[i + 1] << 8) | rgba[i + 2], j = cache.get(k);
      if (j === undefined) { j = nearest([rgba[i], rgba[i + 1], rgba[i + 2]], pal); cache.set(k, j); }
      var p = pal[j].rgb || pal[j];
      out[i] = p[0]; out[i + 1] = p[1]; out[i + 2] = p[2];
    }
    return out;
  }

  // ---------------------------------------------------------------- palette files
  function rgbOf(e) { return e.rgb || e; }
  function cleanName(s) { return String(s || 'Palette').replace(/[\r\n\t]+/g, ' ').replace(/[^\x20-\x7e]/g, '_').trim().slice(0, 64) || 'Palette'; }
  /** GIMP palette, byte for byte the layout GIMP's own saver writes (gimppalette-save.c): LF line ends, "%3d %3d %3d\t<name>". */
  function toGpl(pal, name) {
    var cols = Math.max(1, Math.min(16, pal.length)), s = 'GIMP Palette\nName: ' + cleanName(name) + '\nColumns: ' + cols + '\n#\n';
    pal.forEach(function (e) {
      var c = rgbOf(e), pad = function (v) { return ('  ' + v).slice(-3); };
      s += pad(c[0]) + ' ' + pad(c[1]) + ' ' + pad(c[2]) + '\t' + toHex(c).slice(1) + '\n';
    });
    return s;
  }
  /** Lospec .hex: six upper case hex digits a line, no '#', CRLF after every line (as Lospec's own downloads). */
  function toHexFile(pal) { return pal.map(function (e) { return toHex(rgbOf(e)).slice(1) + '\r\n'; }).join(''); }
  /** JASC-PAL (Paint Shop Pro): "JASC-PAL", "0100", the count, then "R G B" lines, all CRLF. GIMP reads it from byte 16. */
  function toPal(pal) { return 'JASC-PAL\r\n0100\r\n' + pal.length + '\r\n' + pal.map(function (e) { var c = rgbOf(e); return c[0] + ' ' + c[1] + ' ' + c[2] + '\r\n'; }).join(''); }
  function hexList(pal) { return pal.map(function (e) { return toHex(rgbOf(e)); }).join('\n'); }

  /** Read a palette from text: a GIMP .gpl, a JASC .pal, or any list of 6 digit hex colours. Returns { format, colours, errors }. */
  function parsePalette(text) {
    text = String(text || '').replace(/^﻿/, '');
    var lines = text.split(/\r\n|\n|\r/), colours = [], errors = [], fmt;
    var range = function (v) { return v >= 0 && v <= 255 && v === Math.floor(v); };
    if (/^GIMP Palette/.test(text)) {
      fmt = 'GIMP .gpl';
      lines.slice(1).forEach(function (l, i) {
        if (!l || l[0] === '#' || /^(Name|Columns):/.test(l)) return;
        var t = l.trim().split(/[ \t]+/), v = t.slice(0, 3).map(Number);
        if (t.length >= 3 && v.every(range)) colours.push(v); else errors.push('line ' + (i + 2) + ' is not "R G B"');
      });
    } else if (/^JASC-PAL/.test(text)) {
      fmt = 'JASC .pal';
      var n = parseInt(lines[2], 10);
      if (!(n >= 0)) errors.push('line 3 should be the colour count');
      for (var i = 3; i < lines.length && colours.length < (n || 0); i++) {
        if (!lines[i].trim()) continue;
        var v = lines[i].trim().split(/\s+/).map(Number);
        if (v.length >= 3 && v.slice(0, 3).every(range)) colours.push(v.slice(0, 3)); else errors.push('line ' + (i + 1) + ' is not "R G B"');
      }
      if (n >= 0 && colours.length !== n) errors.push('the file says ' + n + ' colours and holds ' + colours.length);
    } else {
      fmt = 'hex list';
      var m = text.match(/#?\b[0-9a-fA-F]{6}\b/g) || [];
      m.forEach(function (h) { h = h.replace('#', ''); colours.push([parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)]); });
      if (!m.length && text.trim()) errors.push('no 6 digit hex colours found');
    }
    if (colours.length > 256) { errors.push('only the first 256 colours are used'); colours = colours.slice(0, 256); }
    return { format: fmt, colours: colours, errors: errors };
  }

  // ---------------------------------------------------------------- built in target palettes, our own picks
  var BUILT_IN = {
    greys: { label: 'Four greys', hex: ['0F0F12', '4A4D52', '9A9EA3', 'EEF0EC'] },
    dusk: { label: 'Dusk 8', hex: ['10141C', '2B2F4A', '5A3F6B', 'A05A6E', 'E08A5A', 'F0C879', '6FDCBF', 'E6EAEC'] },
    swamp: { label: 'Swamp 6', hex: ['0E1A12', '24402A', '4F7A3A', '9BB458', 'D8D79A', '6A4A2C'] },
    ink: { label: 'Ink and paper 2', hex: ['141218', 'EFE6D2'] },
  };
  function builtIn(key) { var b = BUILT_IN[key]; return b ? b.hex.map(function (h) { return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)]; }) : null; }

  // ---------------------------------------------------------------- the built in demo image, drawn here pixel by pixel
  /** A 96 x 64 dusk scene: banded sky with ordered dither, sun, stars, two mountain ranges, hills, pines and a lake. */
  function demoImage() {
    var W = 96, H = 64, data = new Uint8ClampedArray(W * H * 4);
    function hx(c) { return [parseInt(c.slice(0, 2), 16), parseInt(c.slice(2, 4), 16), parseInt(c.slice(4, 6), 16)]; }
    function put(x, y, c) { if (x < 0 || y < 0 || x >= W || y >= H) return; var i = (y * W + x) * 4; data[i] = c[0]; data[i + 1] = c[1]; data[i + 2] = c[2]; data[i + 3] = 255; }
    var bayer = [[0, 8, 2, 10], [12, 4, 14, 6], [3, 11, 1, 9], [15, 7, 13, 5]];
    var sky = ['1B1A3A', '2E2552', '4F2E63', '7A3A6B', 'A8506A', 'D2705E', 'EE9A5C'].map(hx);
    var horizon = 40, x, y, i;
    for (y = 0; y < horizon; y++) for (x = 0; x < W; x++) {
      var t = y / horizon * (sky.length - 1), b = Math.floor(t), f = t - b;
      put(x, y, f * 16 > bayer[y & 3][x & 3] + 0.5 && b + 1 < sky.length ? sky[b + 1] : sky[b]);
    }
    var star = hx('F4EFD8');
    [[5, 3], [17, 7], [29, 2], [44, 5], [61, 3], [73, 8], [88, 4], [52, 10], [9, 12]].forEach(function (p) { put(p[0], p[1], star); });
    put(73, 7, hx('C9C2E8')); put(17, 6, hx('C9C2E8'));
    // sun, half set behind the far range
    var sunC = hx('FFD98A'), sunL = hx('FFF1C2');
    for (y = -9; y <= 9; y++) for (x = -9; x <= 9; x++) if (x * x + y * y <= 81) put(66 + x, 31 + y, x * x + y * y <= 30 ? sunL : sunC);
    // far range and near range
    var farC = hx('5B3B6E'), farL = hx('7C5584'), nearC = hx('33284A'), nearL = hx('4A3A63');
    for (x = 0; x < W; x++) {
      var fh = 27 + Math.round(5 * Math.sin(x * 0.11) + 3 * Math.sin(x * 0.29 + 1.3)), nh = 33 + Math.round(4 * Math.sin(x * 0.07 + 2) + 2 * Math.sin(x * 0.37));
      for (y = fh; y < horizon; y++) put(x, y, y === fh ? farL : farC);
      for (y = nh; y < horizon; y++) put(x, y, y <= nh + 1 && x % 3 ? nearL : nearC);
    }
    // ground: hills on the left, lake on the right
    var g1 = hx('1F3A2E'), g2 = hx('2C5238'), g3 = hx('3F6E43'), lakeTop = 46;
    for (y = horizon; y < H; y++) for (x = 0; x < W; x++) {
      var shore = 44 + Math.round(3 * Math.sin(y * 0.4));
      if (x < shore || y < lakeTop) put(x, y, (x + y * 3) % 11 === 0 ? g3 : ((x * 7 + y) % 5 === 0 ? g1 : g2));
    }
    // the lake mirrors the sky in darker bands, with rippled sun glints
    var lake = ['3A2D5C', '5A3866', '82466A', 'A45D66'].map(hx), glint = hx('F7C27A');
    for (y = lakeTop; y < H; y++) for (x = 0; x < W; x++) {
      var sh = 44 + Math.round(3 * Math.sin(y * 0.4)); if (x < sh) continue;
      var k = Math.min(lake.length - 1, Math.floor((H - y) / (H - lakeTop) * lake.length));
      put(x, y, lake[k]);
      if (Math.abs(x - 66) < 7 - (y - lakeTop) / 4 && (x + y) % 3 === 0) put(x, y, glint);
    }
    // pines on the hills
    var pine = hx('0E1D17'), pineL = hx('1A3326');
    [[6, 52, 12], [14, 50, 10], [22, 55, 13], [31, 51, 9], [38, 56, 11]].forEach(function (p) {
      for (i = 0; i < p[2]; i++) { var half = Math.floor(i / 2.2) + 1, yy = p[1] - p[2] + i; for (x = -half; x <= half; x++) put(p[0] + x, yy, x === -half + 1 && i % 3 === 1 ? pineL : pine); }
      for (y = p[1]; y < p[1] + 3; y++) put(p[0], y, hx('3B2A1E'));
    });
    return { w: W, h: H, data: data, name: 'csaf_demo_dusk.png' };
  }

  return {
    toHex: toHex, luma: luma, countColours: countColours, medianCut: medianCut, extract: extract, sortPalette: sortPalette,
    nearest: nearest, remap: remap, toGpl: toGpl, toHexFile: toHexFile, toPal: toPal, hexList: hexList, parsePalette: parsePalette,
    BUILT_IN: BUILT_IN, builtIn: builtIn, cleanName: cleanName, demoImage: demoImage,
  };
}));
