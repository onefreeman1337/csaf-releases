/* Tileset Viewer core - Core Systems Asset Factory.
 * Pure functions only: no page, no network. The page (app.js) and the node self test both load this file.
 * A grid is { imgW, imgH, tw, th, margin, spacing, cols, rows, count }. Tiles are numbered from 0, left to right, then top to
 * bottom; a tile's column and row are what Godot 4 calls its atlas coordinates. A map is { w, h, cells: Int32Array }, -1 = empty. */
(function (root, factory) {
  var api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.TSV = api;
}(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  function isWhole(v) { return typeof v === 'number' && Number.isFinite(v) && v === Math.floor(v); }

  /** Cut an image into tiles: the margin is skipped before the first tile, the spacing between tiles. */
  function tileGrid(imgW, imgH, tw, th, margin, spacing) {
    margin = margin || 0; spacing = spacing || 0;
    var errors = [];
    if (!(imgW >= 1 && imgH >= 1)) errors.push('the image has no size');
    if (!isWhole(tw) || tw < 1) errors.push('tile width must be a whole number of at least 1');
    if (!isWhole(th) || th < 1) errors.push('tile height must be a whole number of at least 1');
    if (!isWhole(margin) || margin < 0) errors.push('margin must be a whole number, 0 or more');
    if (!isWhole(spacing) || spacing < 0) errors.push('spacing must be a whole number, 0 or more');
    var g = { imgW: imgW, imgH: imgH, tw: tw, th: th, margin: margin, spacing: spacing, cols: 0, rows: 0, count: 0, leftoverX: 0, leftoverY: 0 };
    if (!errors.length) {
      g.cols = Math.max(0, Math.floor((imgW - margin + spacing) / (tw + spacing)));
      g.rows = Math.max(0, Math.floor((imgH - margin + spacing) / (th + spacing)));
      g.count = g.cols * g.rows;
      if (!g.count) errors.push('not one whole tile fits in the image with these numbers');
      else { g.leftoverX = imgW - margin - g.cols * tw - (g.cols - 1) * spacing; g.leftoverY = imgH - margin - g.rows * th - (g.rows - 1) * spacing; }
    }
    g.errors = errors; g.ok = errors.length === 0;
    return g;
  }
  function tileRect(i, g) {
    if (!(i >= 0 && i < g.count) || i !== Math.floor(i)) throw new Error('tile ' + i + ' is outside 0 to ' + (g.count - 1));
    var c = i % g.cols, r = Math.floor(i / g.cols);
    return { x: g.margin + c * (g.tw + g.spacing), y: g.margin + r * (g.th + g.spacing), w: g.tw, h: g.th, col: c, row: r };
  }
  /** The tile under image pixel (px, py), or -1 on margin, spacing or leftover pixels. */
  function tileAt(px, py, g) {
    var x = px - g.margin, y = py - g.margin;
    if (x < 0 || y < 0) return -1;
    var c = Math.floor(x / (g.tw + g.spacing)), r = Math.floor(y / (g.th + g.spacing));
    if (c >= g.cols || r >= g.rows) return -1;
    if (x - c * (g.tw + g.spacing) >= g.tw || y - r * (g.th + g.spacing) >= g.th) return -1;
    return r * g.cols + c;
  }

  // ---------------------------------------------------------------- the test map
  function newMap(w, h, fill) {
    if (!isWhole(w) || !isWhole(h) || w < 1 || h < 1 || w > 64 || h > 64) throw new Error('a map is 1 to 64 cells each way');
    var m = { w: w, h: h, cells: new Int32Array(w * h) };
    m.cells.fill(fill == null ? -1 : fill);
    return m;
  }
  function getCell(m, x, y) { return x >= 0 && y >= 0 && x < m.w && y < m.h ? m.cells[y * m.w + x] : -1; }
  /** Set one cell; returns true when the cell changed. Out of range cells are ignored. */
  function paint(m, x, y, t) {
    if (!(x >= 0 && y >= 0 && x < m.w && y < m.h)) return false;
    var i = y * m.w + x; if (m.cells[i] === t) return false;
    m.cells[i] = t; return true;
  }
  function fillMap(m, t) { m.cells.fill(t); }
  /** A new size, keeping what was painted from the top left corner. */
  function resizeMap(m, w, h) {
    var n = newMap(w, h);
    for (var y = 0; y < Math.min(h, m.h); y++) for (var x = 0; x < Math.min(w, m.w); x++) n.cells[y * w + x] = m.cells[y * m.w + x];
    return n;
  }
  /** After the grid changes, empty every cell that names a tile the new grid no longer has. Returns how many were emptied. */
  function clampMap(m, count) {
    var n = 0;
    for (var i = 0; i < m.cells.length; i++) if (m.cells[i] >= count) { m.cells[i] = -1; n++; }
    return n;
  }
  function countPainted(m) { var n = 0; for (var i = 0; i < m.cells.length; i++) if (m.cells[i] >= 0) n++; return n; }
  /** The test map as RGBA pixels at 1x: each cell copies its tile's pixels exactly; empty cells stay transparent. */
  function mapPixels(m, g, rgba) {
    var W = m.w * g.tw, H = m.h * g.th, out = new Uint8ClampedArray(W * H * 4);
    for (var cy = 0; cy < m.h; cy++) for (var cx = 0; cx < m.w; cx++) {
      var t = m.cells[cy * m.w + cx]; if (t < 0 || t >= g.count) continue;
      var r = tileRect(t, g);
      for (var y = 0; y < g.th; y++) {
        var s = ((r.y + y) * g.imgW + r.x) * 4;
        out.set(rgba.subarray(s, s + g.tw * 4), ((cy * g.th + y) * W + cx * g.tw) * 4);
      }
    }
    return { w: W, h: H, data: out };
  }
  function tileIsEmpty(rgba, imgW, r) {
    for (var y = 0; y < r.h; y++) for (var x = 0; x < r.w; x++) if (rgba[((r.y + y) * imgW + r.x + x) * 4 + 3]) return false;
    return true;
  }
  /** Map cell under a pixel of the map canvas drawn at `scale` (screen px per image px). */
  function cellAt(px, py, m, g, scale) {
    var x = Math.floor(px / (g.tw * scale)), y = Math.floor(py / (g.th * scale));
    return x >= 0 && y >= 0 && x < m.w && y < m.h ? { x: x, y: y } : null;
  }

  // ---------------------------------------------------------------- the seam check
  /**
   * How visible the join is when one tile repeats. Across a left and right join the tile's last column meets its own first
   * column; across a top and bottom join the last row meets the first row. The join's strength is the mean absolute
   * difference per channel (0 to 255) along it. It is set beside the STRONGEST boundary between neighbouring columns (rows)
   * inside the tile: a tile with drawn lines, like slabs, has strong edges inside, and a join no harsher than those reads as
   * part of the pattern. A join well above every inside edge is a visible seam. (An average would call a perfect repeat a
   * seam whenever the join falls on the texture's steepest spot.) Transparent pixels count with their alpha. rgba is the image.
   */
  function seamScores(rgba, imgW, r) {
    function diff(ax, ay, bx, by) {
      var a = ((r.y + ay) * imgW + r.x + ax) * 4, b = ((r.y + by) * imgW + r.x + bx) * 4;
      return (Math.abs(rgba[a] - rgba[b]) + Math.abs(rgba[a + 1] - rgba[b + 1]) + Math.abs(rgba[a + 2] - rgba[b + 2]) + Math.abs(rgba[a + 3] - rgba[b + 3])) / 4;
    }
    var w = r.w, h = r.h, seamV = 0, seamH = 0, inV = 0, inH = 0, x, y, s;
    for (y = 0; y < h; y++) seamV += diff(w - 1, y, 0, y);
    for (x = 0; x < w; x++) seamH += diff(x, h - 1, x, 0);
    seamV /= h; seamH /= w;
    for (x = 1; x < w; x++) { s = 0; for (y = 0; y < h; y++) s += diff(x - 1, y, x, y); inV = Math.max(inV, s / h); }
    for (y = 1; y < h; y++) { s = 0; for (x = 0; x < w; x++) s += diff(x, y - 1, x, y); inH = Math.max(inH, s / w); }
    function verdict(seam, inside) { return seam <= Math.max(inside * 1.15, 6) ? 'blends' : (seam <= Math.max(inside * 2, 18) ? 'shows a little' : 'shows clearly'); }
    return { leftRight: round1(seamV), topBottom: round1(seamH), insideX: round1(inV), insideY: round1(inH), verdictLeftRight: verdict(seamV, inV), verdictTopBottom: verdict(seamH, inH) };
  }
  function round1(v) { return Math.round(v * 10) / 10; }

  // ---------------------------------------------------------------- engine text
  function safeName(fileName) { return String(fileName || 'tileset.png').replace(/^.*[\\/]/, '').replace(/[^A-Za-z0-9._ -]/g, '_') || 'tileset.png'; }
  function xmlAttr(s) { return String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;'); }
  /**
   * Checked 2026-12-12: Godot 4 TileSetAtlasSource.texture_region_size, margins, separation (Vector2i), TileSet.tile_size,
   * atlas coordinates as Vector2i(column, row), TileMapLayer.set_cell(coords, source_id, atlas_coords). Tiled TMX/TSX
   * <tileset> attributes tilewidth, tileheight, spacing, margin, tilecount, columns and <image source width height>.
   */
  function engineText(g, opts) {
    opts = opts || {};
    var file = safeName(opts.fileName), sel = opts.selected == null ? 0 : opts.selected, r = sel >= 0 && sel < g.count ? tileRect(sel, g) : null;
    var stem = file.replace(/\.[^.]*$/, '');
    return {
      godot: [
        '# Godot 4: a TileSet with one atlas',
        'var ts := TileSet.new()',
        'ts.tile_size = Vector2i(' + g.tw + ', ' + g.th + ')',
        'var atlas := TileSetAtlasSource.new()',
        'atlas.texture = preload("res://' + file + '")',
        'atlas.texture_region_size = Vector2i(' + g.tw + ', ' + g.th + ')',
        'atlas.margins = Vector2i(' + g.margin + ', ' + g.margin + ')',
        'atlas.separation = Vector2i(' + g.spacing + ', ' + g.spacing + ')',
        'for y in ' + g.rows + ':',
        '\tfor x in ' + g.cols + ':',
        '\t\tatlas.create_tile(Vector2i(x, y))',
        'var source_id := ts.add_source(atlas)',
        '$TileMapLayer.tile_set = ts',
      ].join('\n'),
      tiled: [
        '<?xml version="1.0" encoding="UTF-8"?>',
        '<tileset name="' + xmlAttr(stem) + '"',
        '  tilewidth="' + g.tw + '" tileheight="' + g.th + '"',
        '  spacing="' + g.spacing + '" margin="' + g.margin + '"',
        '  tilecount="' + g.count + '" columns="' + g.cols + '">',
        ' <image source="' + xmlAttr(file) + '"',
        '  width="' + g.imgW + '" height="' + g.imgH + '"/>',
        '</tileset>',
      ].join('\n'),
      selected: r ? [
        '# Tile ' + sel + ': column ' + r.col + ', row ' + r.row,
        '# pixels ' + r.x + ', ' + r.y + ', size ' + r.w + ' x ' + r.h,
        '# Godot 4 atlas coordinates:',
        'var coords := Vector2i(' + r.col + ', ' + r.row + ')',
        '# put it in cell (0, 0) of the layer:',
        '$TileMapLayer.set_cell(Vector2i(0, 0),',
        '\tsource_id, coords)',
        '# Tiled: tile ID ' + sel + '; as the first tileset',
        '# in a map its GID is ' + (sel + 1),
      ].join('\n') : '# No tile selected',
    };
  }

  // ---------------------------------------------------------------- the built in demo tileset, drawn here pixel by pixel
  /** 32 tiles of 16 x 16 (8 columns, 4 rows, 128 x 64), original art drawn in code. Tile 24 is a gradient that shows a seam
   *  on purpose; tile 31 is empty (transparent). Returns { w, h, data, tw, th, names, map } with a ready test map. */
  function demoTileset() {
    var T = 16, COLS = 8, W = T * COLS, H = T * 4, data = new Uint8ClampedArray(W * H * 4);
    function hex(c) { return [parseInt(c.slice(1, 3), 16), parseInt(c.slice(3, 5), 16), parseInt(c.slice(5, 7), 16), 255]; }
    function rng(seed) { var s = seed >>> 0; return function () { s = (s + 0x6d2b79f5) >>> 0; var t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
    var tile = 0, R = rng(1);
    function at(i) { tile = i; R = rng(1000 + i * 77); }
    function put(x, y, c) { x = ((x % T) + T) % T; y = ((y % T) + T) % T; var tx = (tile % COLS) * T, ty = Math.floor(tile / COLS) * T, k = ((ty + y) * W + tx + x) * 4; data[k] = c[0]; data[k + 1] = c[1]; data[k + 2] = c[2]; data[k + 3] = c[3]; }
    function putClip(x, y, c) { if (x >= 0 && y >= 0 && x < T && y < T) put(x, y, c); }
    function fill(c) { for (var y = 0; y < T; y++) for (var x = 0; x < T; x++) put(x, y, c); }
    function flecks(c, n, len) { for (var i = 0; i < n; i++) { var x = Math.floor(R() * T), y = Math.floor(R() * T); for (var k = 0; k < (len || 1); k++) put(x, y - k, c); } }
    function rect(x0, y0, x1, y1, c) { for (var y = y0; y <= y1; y++) for (var x = x0; x <= x1; x++) putClip(x, y, c); }
    function disc(cx, cy, rr, c) { for (var y = -rr; y <= rr; y++) for (var x = -rr; x <= rr; x++) if (x * x + y * y <= rr * rr + rr * 0.6) putClip(cx + x, cy + y, c); }
    function discWrap(cx, cy, rr, c) { for (var y = -rr; y <= rr; y++) for (var x = -rr; x <= rr; x++) if (x * x + y * y <= rr * rr + rr * 0.6) put(cx + x, cy + y, c); }
    var P = {
      g: hex('#3f8f4a'), gD: hex('#2f6f3a'), gL: hex('#5fb35a'), gLL: hex('#8fd16a'),
      d: hex('#8a5a3a'), dD: hex('#6e4630'), dL: hex('#a3714a'),
      s: hex('#d9c17a'), sD: hex('#c4a862'), sL: hex('#eedc9a'),
      w: hex('#2f6fae'), wD: hex('#275d94'), wL: hex('#5a9ad0'), foam: hex('#d8ecf7'),
      st: hex('#7d7f86'), stD: hex('#5d5f66'), stL: hex('#9a9ca3'),
      wo: hex('#9b6a3c'), woD: hex('#6f4a28'), woL: hex('#b5824e'),
      br: hex('#9a4a3a'), brD: hex('#6e3026'), brL: hex('#b8634e'), mortar: hex('#4a3a36'),
      ink: hex('#0b1416'), white: hex('#f3f0e0'), amber: hex('#f0a94e'), amberD: hex('#b26a1e'), red: hex('#c8402c'),
      lava: hex('#c2401c'), lavaL: hex('#f08a2a'), lavaY: hex('#ffd36a'), crust: hex('#5a1a0e'),
      snow: hex('#e8eef2'), snowD: hex('#c3cfd8'), ice: hex('#a8d8ee'), iceL: hex('#dff3fb'), iceD: hex('#7fb6d3'),
      dk: hex('#2b2d36'), dkD: hex('#1d1f26'), dkL: hex('#3b3e4a'), roof: hex('#b0443a'), roofD: hex('#7c2a24'), roofL: hex('#d0675a'),
      mint: hex('#6fdcbf'), mintD: hex('#2a8f7c'), mintK: hex('#0f3a35'),
    };
    function grass() { fill(P.g); flecks(P.gD, 20, 2); flecks(P.gL, 12, 2); flecks(P.gLL, 4, 1); }
    function dirt() { fill(P.d); flecks(P.dD, 22, 1); flecks(P.dL, 12, 1); }
    function water() { fill(P.w); flecks(P.wD, 14, 1); for (var i = 0; i < 5; i++) { var x = Math.floor(R() * T), y = Math.floor(R() * T); put(x, y, P.wL); put(x + 1, y, P.wL); put(x + 2, y, P.wL); put(x + 1, y - 1, P.wL); } }
    function flower(x, y) { putClip(x, y - 1, P.white); putClip(x - 1, y, P.white); putClip(x + 1, y, P.white); putClip(x, y + 1, P.white); putClip(x, y, P.amber); }
    function outlined(cx, cy, rr, body, light, shade) { disc(cx, cy, rr + 1, P.ink); disc(cx, cy, rr, body); disc(cx - 1, cy - 1, Math.max(1, rr - 2), light); if (shade) rect(cx - rr + 1, cy + rr - 1, cx + rr - 1, cy + rr - 1, shade); }

    // row 0: ground
    at(0); grass();
    at(1); grass(); flower(4, 4); flower(11, 6); flower(6, 11); flower(13, 13);
    at(2); grass(); [[3, 9], [9, 4], [12, 12]].forEach(function (p) { putClip(p[0], p[1], P.gLL); putClip(p[0] - 1, p[1] + 1, P.gL); putClip(p[0] + 1, p[1] + 1, P.gL); putClip(p[0], p[1] + 1, P.gD); });
    at(3); dirt();
    at(4); dirt(); [[4, 5], [11, 10], [7, 13]].forEach(function (p) { putClip(p[0], p[1], P.stL); putClip(p[0] + 1, p[1], P.st); putClip(p[0], p[1] + 1, P.st); putClip(p[0] + 1, p[1] + 1, P.stD); });
    at(5); fill(P.s); flecks(P.sD, 18, 1); flecks(P.sL, 10, 1);
    at(6); water();
    at(7); water(); [[4, 3], [12, 9], [7, 13]].forEach(function (p) { putClip(p[0], p[1], P.foam); putClip(p[0] + 1, p[1], P.iceL); });
    // row 1: floors, walls, edges
    at(8); fill(P.st); for (var i = 0; i < T; i++) { put(i, 0, P.stD); put(i, 8, P.stD); put(0, i, P.stD); put(8, i, P.stD); put(i, 1, P.stL); put(i, 9, P.stL); } flecks(P.stD, 6, 1);
    at(9); fill(P.mortar); [[3, 3], [11, 3], [7, 8], [15, 8], [3, 13], [11, 13]].forEach(function (p) { discWrap(p[0], p[1], 3, P.st); put(p[0] - 1, p[1] - 1, P.stL); put(p[0], p[1] - 2, P.stL); put(p[0] + 1, p[1] + 2, P.stD); });
    at(10); fill(P.wo); for (var y = 0; y < T; y += 4) { for (var x = 0; x < T; x++) { put(x, y, P.woD); put(x, y + 1, P.woL); } var j = (y / 4) % 2 ? 4 : 12; put(j, y + 1, P.woD); put(j, y + 2, P.woD); put(j, y + 3, P.woD); put(j + 2, y + 2, P.ink); }
    at(11); fill(P.br); for (y = 0; y < T; y += 4) { for (x = 0; x < T; x++) put(x, y, P.mortar); var off = (y / 4) % 2 ? 4 : 0; for (var k = 0; k < 2; k++) { var bx = off + k * 8; put(bx, y + 1, P.mortar); put(bx, y + 2, P.mortar); put(bx, y + 3, P.mortar); put(bx + 1, y + 1, P.brL); put(bx + 2, y + 1, P.brL); put(bx + 6, y + 3, P.brD); put(bx + 7, y + 3, P.brD); } }
    at(12); dirt(); for (x = 0; x < T; x++) { var edge = 6 + Math.round(Math.sin(x * 0.9) * 1.5); for (y = 0; y < edge; y++) put(x, y, (x * 7 + y * 3) % 5 === 0 ? P.gD : ((x + y) % 4 === 0 ? P.gL : P.g)); put(x, edge, P.gD); }
    at(13); dirt(); for (y = 0; y < T; y++) { var e2 = 4 + Math.round(Math.sin(y * 0.8) * 1.2); for (x = 0; x < e2; x++) put(x, y, (x * 5 + y) % 4 === 0 ? P.gD : P.g); put(e2, y, P.gD); }
    at(14); water(); for (x = 0; x < T; x++) { var e3 = 6 + Math.round(Math.sin(x * 0.7 + 1) * 1.2); for (y = 0; y < e3; y++) put(x, y, (x + y * 3) % 6 === 0 ? P.sD : P.s); put(x, e3, P.foam); if (x % 3 === 0) put(x, e3 + 1, P.wL); }
    at(15); fill(P.lava); flecks(P.lavaL, 16, 1); for (i = 0; i < 4; i++) { var lx = Math.floor(R() * T), ly = Math.floor(R() * T); put(lx, ly, P.lavaY); put(lx + 1, ly, P.lavaL); } for (i = 0; i < 3; i++) { var cx = Math.floor(R() * T), cy = Math.floor(R() * T); for (k = 0; k < 5; k++) put(cx + k, cy + (k % 2), P.crust); }
    // row 2: props standing on grass
    at(16); grass(); outlined(8, 8, 5, P.gD, P.gL, null); putClip(6, 7, P.gLL); putClip(10, 9, P.gL); putClip(7, 11, P.red); putClip(11, 6, P.red);
    at(17); grass(); outlined(8, 9, 4, P.st, P.stL, P.stD);
    at(18); grass(); rect(4, 9, 11, 13, P.ink); rect(5, 9, 10, 12, P.wo); rect(5, 8, 10, 9, P.woL); rect(6, 8, 9, 8, P.woD); putClip(7, 10, P.woD); putClip(8, 11, P.woD);
    at(19); grass(); [[5, 9, 2], [11, 11, 2]].forEach(function (m) { rect(m[0], m[1] + 1, m[0], m[1] + 3, P.white); disc(m[0], m[1], m[2] + 1, P.ink); disc(m[0], m[1], m[2], P.red); putClip(m[0] - 1, m[1] - 1, P.white); putClip(m[0] + 1, m[1], P.white); });
    at(20); grass(); rect(7, 8, 8, 14, P.woD); rect(2, 2, 13, 9, P.ink); rect(3, 3, 12, 8, P.wo); rect(3, 3, 12, 3, P.woL); rect(5, 5, 10, 5, P.woD); rect(5, 7, 9, 7, P.woD);
    at(21); grass(); rect(2, 5, 13, 13, P.ink); rect(3, 6, 12, 12, P.wo); rect(3, 6, 12, 8, P.woL); rect(3, 9, 12, 9, P.woD); rect(7, 8, 8, 10, P.amber); putClip(7, 10, P.amberD); putClip(8, 10, P.amberD);
    at(22); grass(); for (i = 0; i < 14; i++) { var tx = Math.floor(R() * T), ty = 4 + Math.floor(R() * 11); put(tx, ty, P.gLL); put(tx, ty + 1, P.gL); put(tx, ty + 2, P.gD); }
    at(23); grass(); for (i = 0; i < 7; i++) flower(2 + Math.floor(R() * 12), 2 + Math.floor(R() * 12));
    // row 3: more grounds; 24 shows a seam on purpose; 31 is empty
    at(24); for (y = 0; y < T; y++) for (x = 0; x < T; x++) { var v = 60 + x * 9; put(x, y, [v, Math.round(v * 0.8), Math.round(v * 0.6), 255]); }
    at(25); fill(P.snow); flecks(P.snowD, 16, 1); flecks(hex('#ffffff'), 6, 1);
    at(26); fill(P.ice); flecks(P.iceL, 10, 1); for (k = 0; k < 7; k++) { put(3 + k, 2 + k, P.iceD); put(9 + Math.floor(k / 2), 8 + k, P.iceD); } put(12, 3, P.iceL); put(13, 3, P.iceL);
    at(27); fill(P.dk); for (i = 0; i < T; i++) { put(i, 0, P.dkD); put(0, i, P.dkD); put(i, 8, P.dkD); put(8, i, P.dkD); put(i, 1, P.dkL); put(i, 9, P.dkL); } flecks(P.dkD, 5, 1);
    at(28); fill(P.roofD); for (y = 0; y < T; y += 4) { var o = (y / 4) % 2 ? 4 : 0; for (x = 0; x < T; x++) { var lx2 = ((x - o) % 8 + 8) % 8; if (lx2 >= 1 && lx2 <= 6) { put(x, y + 1, P.roof); put(x, y + 2, P.roof); if (lx2 >= 2 && lx2 <= 5) put(x, y + 3, P.roof); if (lx2 === 2) put(x, y + 1, P.roofL); } } }
    at(29); grass(); for (x = 0; x < T; x++) { put(x, 5, P.ink); put(x, 6, P.woL); put(x, 7, P.wo); put(x, 8, P.ink); put(x, 10, P.ink); put(x, 11, P.wo); put(x, 12, P.ink); } [3, 11].forEach(function (px) { rect(px, 3, px + 1, 14, P.ink); rect(px, 4, px, 13, P.woL); putClip(px + 1, 4, P.wo); });
    at(30); fill(P.mintK); for (i = 0; i < T; i++) { put(i, 0, P.mintD); put(0, i, P.mintD); put(i, 8, P.mintD); put(8, i, P.mintD); } [[4, 4], [12, 12]].forEach(function (p) { put(p[0], p[1], P.amber); put(p[0] - 1, p[1], P.amberD); put(p[0] + 1, p[1], P.amberD); put(p[0], p[1] - 1, P.amberD); put(p[0], p[1] + 1, P.amberD); }); put(12, 4, P.mint); put(4, 12, P.mint);
    at(31); // left empty: fully transparent

    var names = ['grass', 'grass with flowers', 'grass tufts', 'dirt', 'dirt with pebbles', 'sand', 'water', 'water glints',
      'stone floor', 'cobblestones', 'wood planks', 'brick wall', 'grass over dirt', 'grass beside dirt', 'sand over water', 'lava',
      'bush', 'rock', 'stump', 'mushrooms', 'sign', 'chest', 'tall grass', 'flower bed',
      'gradient (shows a seam)', 'snow', 'ice', 'dark floor', 'roof tiles', 'fence', 'rune floor', 'empty'];
    var map = [
      0, 0, 1, 0, 0, 2, 0, 0, 16, 0, 0, 0,
      0, 16, 0, 0, 22, 0, 0, 0, 0, 0, 23, 0,
      12, 12, 12, 12, 12, 12, 12, 12, 12, 12, 12, 12,
      3, 3, 4, 3, 3, 3, 3, 4, 3, 3, 3, 3,
      0, 0, 0, 17, 0, 14, 14, 14, 0, 8, 8, 8,
      0, 19, 0, 0, 0, 6, 7, 6, 0, 8, 21, 8,
      0, 0, 23, 0, 0, 6, 6, 6, 0, 8, 20, 8,
      2, 0, 0, 0, 18, 0, 0, 0, 0, 0, 0, 0,
    ];
    return { w: W, h: H, data: data, tw: T, th: T, names: names, map: { w: 12, h: 8, cells: Int32Array.from(map) }, name: 'csaf_demo_tiles.png' };
  }

  return {
    tileGrid: tileGrid, tileRect: tileRect, tileAt: tileAt, newMap: newMap, getCell: getCell, paint: paint, fillMap: fillMap,
    resizeMap: resizeMap, cellAt: cellAt, clampMap: clampMap, countPainted: countPainted, mapPixels: mapPixels, tileIsEmpty: tileIsEmpty,
    seamScores: seamScores, engineText: engineText, safeName: safeName, demoTileset: demoTileset,
  };
}));
