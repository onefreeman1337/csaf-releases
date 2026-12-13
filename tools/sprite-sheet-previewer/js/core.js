/* Sprite Sheet Previewer core - Core Systems Asset Factory.
 * Pure functions only: no page, no network. The page (app.js) and the node self test both load this file.
 * A grid is { imgW, imgH, fw, fh, ox, oy, sx, sy, cols, rows, count }: frame size, offset of the first frame from the top left,
 * spacing between frames, and how many whole frames fit. Frames are numbered from 0, left to right, then top to bottom. */
(function (root, factory) {
  var api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.SSP = api;
}(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  function isWhole(v) { return typeof v === 'number' && Number.isFinite(v) && v === Math.floor(v); }

  function baseErrors(imgW, imgH, ox, oy, sx, sy) {
    var e = [];
    if (!(imgW >= 1 && imgH >= 1)) e.push('the image has no size');
    [['offset x', ox], ['offset y', oy], ['spacing x', sx], ['spacing y', sy]].forEach(function (p) {
      if (!isWhole(p[1])) e.push(p[0] + ' must be a whole number');
      else if (p[1] < 0) e.push(p[0] + ' cannot be below 0');
    });
    if (!e.length && ox >= imgW) e.push('offset x is past the right edge of the image');
    if (!e.length && oy >= imgH) e.push('offset y is past the bottom edge of the image');
    return e;
  }
  function finish(g, errors) {
    g.count = g.cols * g.rows;
    g.leftoverX = g.cols > 0 ? g.imgW - g.ox - g.cols * g.fw - (g.cols - 1) * g.sx : 0;
    g.leftoverY = g.rows > 0 ? g.imgH - g.oy - g.rows * g.fh - (g.rows - 1) * g.sy : 0;
    if (!errors.length && g.count === 0) errors.push('not one whole frame fits in the image with these numbers');
    g.errors = errors; g.ok = errors.length === 0;
    return g;
  }

  /** Grid from a frame size: as many whole frames as fit. */
  function gridBySize(imgW, imgH, fw, fh, ox, oy, sx, sy) {
    ox = ox || 0; oy = oy || 0; sx = sx || 0; sy = sy || 0;
    var errors = baseErrors(imgW, imgH, ox, oy, sx, sy);
    if (!isWhole(fw) || fw < 1) errors.push('frame width must be a whole number of at least 1');
    if (!isWhole(fh) || fh < 1) errors.push('frame height must be a whole number of at least 1');
    var g = { imgW: imgW, imgH: imgH, fw: fw, fh: fh, ox: ox, oy: oy, sx: sx, sy: sy, cols: 0, rows: 0 };
    if (!errors.length) {
      g.cols = Math.max(0, Math.floor((imgW - ox + sx) / (fw + sx)));
      g.rows = Math.max(0, Math.floor((imgH - oy + sy) / (fh + sy)));
    }
    return finish(g, errors);
  }

  /** Grid from a column and row count: the frame size is what fits (any remainder is reported as leftover pixels). */
  function gridByCount(imgW, imgH, cols, rows, ox, oy, sx, sy) {
    ox = ox || 0; oy = oy || 0; sx = sx || 0; sy = sy || 0;
    var errors = baseErrors(imgW, imgH, ox, oy, sx, sy);
    if (!isWhole(cols) || cols < 1) errors.push('columns must be a whole number of at least 1');
    if (!isWhole(rows) || rows < 1) errors.push('rows must be a whole number of at least 1');
    var g = { imgW: imgW, imgH: imgH, fw: 0, fh: 0, ox: ox, oy: oy, sx: sx, sy: sy, cols: 0, rows: 0 };
    if (!errors.length) {
      var fw = Math.floor((imgW - ox - sx * (cols - 1)) / cols), fh = Math.floor((imgH - oy - sy * (rows - 1)) / rows);
      if (fw < 1 || fh < 1) errors.push('that many columns and rows leave less than 1 pixel per frame');
      else { g.fw = fw; g.fh = fh; g.cols = cols; g.rows = rows; }
    }
    return finish(g, errors);
  }

  /** The source rectangle of frame i. */
  function frameRect(i, g) {
    if (!(i >= 0 && i < g.count) || i !== Math.floor(i)) throw new Error('frame ' + i + ' is outside 0 to ' + (g.count - 1));
    var c = i % g.cols, r = Math.floor(i / g.cols);
    return { x: g.ox + c * (g.fw + g.sx), y: g.oy + r * (g.fh + g.sy), w: g.fw, h: g.fh, col: c, row: r };
  }

  /** Which frame holds image pixel (px, py); -1 for offset, spacing or leftover pixels. */
  function frameAt(px, py, g) {
    var x = px - g.ox, y = py - g.oy;
    if (x < 0 || y < 0) return -1;
    var c = Math.floor(x / (g.fw + g.sx)), r = Math.floor(y / (g.fh + g.sy));
    if (c >= g.cols || r >= g.rows) return -1;
    if (x - c * (g.fw + g.sx) >= g.fw || y - r * (g.fh + g.sy) >= g.fh) return -1;
    return r * g.cols + c;
  }

  /** Frame order for a range. 'loop': first..last. 'pingpong': first..last..first without repeating the ends.
   *  A first frame after the last plays the range backwards. */
  function sequence(first, last, mode) {
    var out = [], step = last >= first ? 1 : -1, i;
    for (i = first; step > 0 ? i <= last : i >= last; i += step) out.push(i);
    if (mode === 'pingpong' && out.length > 2) for (i = out.length - 2; i >= 1; i--) out.push(out[i]);
    return out;
  }

  /** Which step of the sequence shows at time t (ms since play started). A frame clock can read a little before the
   *  start time (requestAnimationFrame stamps the frame's start), so time below 0 counts as 0, never as step -1. */
  function stepAt(ms, fps, len) {
    if (!(len > 0) || !(fps > 0) || !(ms > 0)) return 0;
    return Math.floor(ms * fps / 1000) % len;
  }

  /**
   * Engine settings as text. Checked 2026-12-12:
   * Godot 4 Sprite2D: frame size = (region_rect if region_enabled, else the whole texture) / (hframes, vframes), frame i at
   *   column i % hframes, row i / hframes (scene/2d/sprite_2d.cpp, _get_rects). So hframes and vframes match a sheet only with
   *   no spacing; an offset or leftover pixels need region_rect.
   * Godot 4 SpriteFrames "Add frames from a Sprite Sheet" dialog fields: Horizontal, Vertical, Size, Separation, Offset
   *   (editor/scene/sprite_frames_editor_plugin.cpp).
   * Unity Sprite Editor Slice: Grid By Cell Size (Pixel Size, Offset, Padding), Grid By Cell Count (Column and Row).
   */
  function engineText(g, opts) {
    opts = opts || {};
    var first = opts.first || 0, last = opts.last == null ? g.count - 1 : opts.last, fps = opts.fps || 12, file = safeName(opts.fileName);
    var noGap = g.sx === 0 && g.sy === 0, whole = g.ox === 0 && g.oy === 0 && g.leftoverX === 0 && g.leftoverY === 0;
    var godot = ['# Godot 4: Sprite2D'];
    if (noGap) {
      godot.push('$Sprite2D.texture = preload("res://' + file + '")');
      if (!whole) {
        godot.push('$Sprite2D.region_enabled = true');
        godot.push('$Sprite2D.region_rect = Rect2(' + g.ox + ', ' + g.oy + ', ' + (g.cols * g.fw) + ', ' + (g.rows * g.fh) + ')');
      }
      godot.push('$Sprite2D.hframes = ' + g.cols);
      godot.push('$Sprite2D.vframes = ' + g.rows);
      godot.push('$Sprite2D.frame = ' + first);
    } else {
      godot.push('# hframes and vframes split the texture into equal cells');
      godot.push('# with no gaps, so they cannot skip this sheet\'s spacing.');
      godot.push('# Use the SpriteFrames lines instead.');
    }
    var frames = [
      '# Godot 4: SpriteFrames panel,',
      '# "Add frames from a Sprite Sheet"',
      '# Horizontal: ' + g.cols + '   Vertical: ' + g.rows,
      '# Size: ' + g.fw + ' x ' + g.fh,
      '# Separation: ' + g.sx + ' x ' + g.sy,
      '# Offset: ' + g.ox + ' x ' + g.oy,
      '# Select frames ' + first + ' to ' + last + ', speed ' + fps + ' FPS',
    ];
    var unity = [
      '// Unity: Sprite Editor > Slice',
      '// Type: Grid By Cell Size',
      '// Pixel Size: X ' + g.fw + '  Y ' + g.fh,
      '// Padding: X ' + g.sx + '  Y ' + g.sy,
      '// Offset: X ' + g.ox + '  Y ' + g.oy,
    ];
    if (g.ox || g.oy) unity.push('// Check the red outlines sit on the frames');
    unity.push('// Or Type: Grid By Cell Count');
    unity.push('// Column ' + g.cols + '  Row ' + g.rows + (g.ox || g.oy || g.sx || g.sy ? ', same Offset, Padding' : ''));
    var list = ['# frame: x, y, w, h from the top left'];
    var a = Math.min(first, last), b = Math.max(first, last);
    for (var i = a; i <= b && i < g.count; i++) { var r = frameRect(i, g); list.push(i + ': ' + r.x + ', ' + r.y + ', ' + r.w + ', ' + r.h); }
    return { godotSprite: godot.join('\n'), godotFrames: frames.join('\n'), unity: unity.join('\n'), rects: list.join('\n') };
  }

  function safeName(fileName) {
    var base = String(fileName || 'sheet.png').replace(/^.*[\\/]/, '');
    return base.replace(/[^A-Za-z0-9._ ]/g, '_') || 'sheet.png';
  }
  function frameFileName(fileName, i, digits) {
    var stem = safeName(fileName).replace(/\.[^.]*$/, '').replace(/ /g, '_') || 'sheet';
    var n = String(i); while (n.length < (digits || 3)) n = '0' + n;
    return stem + '_frame_' + n + '.png';
  }

  // ---------------------------------------------------------------- zip (store method, no compression), written by hand
  var CRC_TABLE = (function () {
    var t = new Uint32Array(256);
    for (var n = 0; n < 256; n++) { var c = n; for (var k = 0; k < 8; k++) c = (c & 1) ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1); t[n] = c >>> 0; }
    return t;
  }());
  function crc32(bytes) {
    var c = 0xffffffff;
    for (var i = 0; i < bytes.length; i++) c = CRC_TABLE[(c ^ bytes[i]) & 0xff] ^ (c >>> 8);
    return (c ^ 0xffffffff) >>> 0;
  }
  function dosTime(d) {
    var year = Math.max(1980, d.getFullYear());
    return {
      time: ((d.getHours() & 31) << 11) | ((d.getMinutes() & 63) << 5) | (Math.floor(d.getSeconds() / 2) & 31),
      date: (((year - 1980) & 127) << 9) | (((d.getMonth() + 1) & 15) << 5) | (d.getDate() & 31),
    };
  }
  function asciiBytes(s) {
    var out = new Uint8Array(s.length);
    for (var i = 0; i < s.length; i++) { var c = s.charCodeAt(i); if (c > 126 || c < 32) throw new Error('zip entry names here are plain ASCII: ' + s); out[i] = c; }
    return out;
  }
  /** entries: [{ name, data: Uint8Array }] -> Uint8Array of a .zip with every entry stored (method 0). */
  function zipStore(entries, when) {
    var t = dosTime(when || new Date()), parts = [], central = [], offset = 0, names = {};
    entries.forEach(function (e) {
      if (names[e.name]) throw new Error('duplicate zip entry: ' + e.name);
      names[e.name] = true;
      var name = asciiBytes(e.name), data = e.data, crc = crc32(data);
      var lh = new DataView(new ArrayBuffer(30));
      lh.setUint32(0, 0x04034b50, true); lh.setUint16(4, 10, true); lh.setUint16(6, 0, true); lh.setUint16(8, 0, true);
      lh.setUint16(10, t.time, true); lh.setUint16(12, t.date, true); lh.setUint32(14, crc, true);
      lh.setUint32(18, data.length, true); lh.setUint32(22, data.length, true); lh.setUint16(26, name.length, true); lh.setUint16(28, 0, true);
      parts.push(new Uint8Array(lh.buffer), name, data);
      var ch = new DataView(new ArrayBuffer(46));
      ch.setUint32(0, 0x02014b50, true); ch.setUint16(4, 20, true); ch.setUint16(6, 10, true); ch.setUint16(8, 0, true); ch.setUint16(10, 0, true);
      ch.setUint16(12, t.time, true); ch.setUint16(14, t.date, true); ch.setUint32(16, crc, true);
      ch.setUint32(20, data.length, true); ch.setUint32(24, data.length, true); ch.setUint16(28, name.length, true);
      ch.setUint16(30, 0, true); ch.setUint16(32, 0, true); ch.setUint16(34, 0, true); ch.setUint16(36, 0, true); ch.setUint32(38, 0, true);
      ch.setUint32(42, offset, true);
      central.push(new Uint8Array(ch.buffer), name);
      offset += 30 + name.length + data.length;
    });
    var cdSize = central.reduce(function (a, b) { return a + b.length; }, 0);
    var end = new DataView(new ArrayBuffer(22));
    end.setUint32(0, 0x06054b50, true); end.setUint16(4, 0, true); end.setUint16(6, 0, true);
    end.setUint16(8, entries.length, true); end.setUint16(10, entries.length, true);
    end.setUint32(12, cdSize, true); end.setUint32(16, offset, true); end.setUint16(20, 0, true);
    var all = parts.concat(central, [new Uint8Array(end.buffer)]), total = all.reduce(function (a, b) { return a + b.length; }, 0);
    if (entries.length > 65535 || total > 0xfffffff0) throw new Error('too many frames or too many bytes for a plain zip');
    var out = new Uint8Array(total), p = 0;
    all.forEach(function (b) { out.set(b, p); p += b.length; });
    return out;
  }

  // ---------------------------------------------------------------- the built in demo sheet, drawn here pixel by pixel
  /** An 8 frame hopping slime, 32 x 32 frames in 4 columns and 2 rows (128 x 64), drawn in code (original art). */
  function demoSheet() {
    var fw = 32, fh = 32, cols = 4, rows = 2, W = fw * cols, H = fh * rows, data = new Uint8ClampedArray(W * H * 4);
    function hex(c) { return [parseInt(c.slice(1, 3), 16), parseInt(c.slice(3, 5), 16), parseInt(c.slice(5, 7), 16), 255]; }
    var ink = hex('#081012'), dark = hex('#2a8f7c'), body = hex('#6fdcbf'), light = hex('#b5f5e2'), glint = hex('#ffffff'), shadow = [8, 16, 18, 120], eye = hex('#0b1a1c'), cheek = hex('#f0a94e');
    // y = how high the slime is off the ground, w and h = its width and height in pixels, blink = eyes shut
    var poses = [
      { y: 0, w: 22, h: 14 }, { y: 0, w: 26, h: 11, blink: true }, { y: 4, w: 18, h: 17 }, { y: 9, w: 19, h: 15 },
      { y: 11, w: 20, h: 14 }, { y: 8, w: 19, h: 15 }, { y: 3, w: 18, h: 17 }, { y: 0, w: 27, h: 10, blink: true },
    ];
    poses.forEach(function (p, f) {
      var fx = (f % cols) * fw, fy = Math.floor(f / cols) * fh, cx = 15.5, ground = 29, base = ground - p.y;
      var mask = [];
      for (var y = 0; y < fh; y++) { mask.push([]); for (var x = 0; x < fw; x++) {
        var dx = (x - cx) / (p.w / 2), dy = (base - (y + 0.5)) / p.h;
        mask[y].push(dy >= 0 && dy <= 1 && dx * dx + dy * dy * dy * 0.9 + dy * dy * 0.1 <= 1); // a dome, flatter at the base
      } }
      function put(x, y, c) {
        if (x < 0 || y < 0 || x >= fw || y >= fh) return;
        var i = ((fy + y) * W + fx + x) * 4, a = c[3] / 255;
        if (a >= 1 || data[i + 3] === 0) { data[i] = c[0]; data[i + 1] = c[1]; data[i + 2] = c[2]; data[i + 3] = c[3]; }
      }
      // ground shadow, smaller the higher the slime is
      var sw = Math.max(6, Math.round(p.w * (1 - p.y / 22)));
      for (var sx = -Math.floor(sw / 2); sx < Math.ceil(sw / 2); sx++) { put(Math.round(cx + sx), ground + 1, shadow); if (Math.abs(sx) < sw / 2 - 2) put(Math.round(cx + sx), ground + 2, shadow); }
      for (y = 0; y < fh; y++) for (x = 0; x < fw; x++) {
        if (mask[y][x]) {
          var top = y === 0 || !mask[y - 1][x], up = base - y, low = up < p.h * 0.3, edge = !low && up < p.h * 0.3 + 1 && (x + y) % 2 === 0;
          put(x, y, low || edge ? dark : (top ? light : body));
        } else if ((y > 0 && mask[y - 1][x]) || (y < fh - 1 && mask[y + 1][x]) || (x > 0 && mask[y][x - 1]) || (x < fw - 1 && mask[y][x + 1])) put(x, y, ink);
      }
      // highlight blob on the upper left, eyes, cheeks
      var ty = Math.round(base - p.h * 0.78), lx = Math.round(cx - p.w * 0.22);
      put(lx, ty, glint); put(lx + 1, ty, light); put(lx, ty + 1, light);
      var ey = Math.round(base - p.h * 0.5), e1 = Math.round(cx - 4), e2 = Math.round(cx + 3);
      if (p.blink) { put(e1, ey + 1, eye); put(e1 + 1, ey + 1, eye); put(e2, ey + 1, eye); put(e2 + 1, ey + 1, eye); }
      else { [e1, e2].forEach(function (ex) { put(ex, ey, eye); put(ex + 1, ey, glint); put(ex, ey + 1, eye); put(ex + 1, ey + 1, eye); }); }
      put(e1 - 2, ey + 2, cheek); put(e2 + 3, ey + 2, cheek);
    });
    return { w: W, h: H, data: data, fw: fw, fh: fh, cols: cols, rows: rows, name: 'csaf_demo_slime.png', fps: 10 };
  }

  return {
    gridBySize: gridBySize, gridByCount: gridByCount, frameRect: frameRect, frameAt: frameAt, sequence: sequence, stepAt: stepAt,
    engineText: engineText, safeName: safeName, frameFileName: frameFileName, crc32: crc32, zipStore: zipStore, demoSheet: demoSheet,
  };
}));
