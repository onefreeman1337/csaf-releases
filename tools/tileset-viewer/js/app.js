/* Tileset Viewer app - Core Systems Asset Factory. The page around core.js: open a tileset, cut it into tiles, number them,
 * paint a small test map, check one tile's seams on a 5 x 5 repeat, print engine settings, export the map as a PNG.
 * No file ever leaves the browser. */
(function () {
  'use strict';
  var S = window.TSV;
  var $ = function (id) { return document.getElementById(id); };

  var state = {
    img: null, rgba: null, w: 0, h: 0, fileName: 'tileset.png', names: null, grid: null, sel: 0, map: S.newMap(12, 8),
    tool: 'paint', zoom: 'fit', gridlines: true, numbers: true, seamLines: false, cursor: { x: 0, y: 0 }, hover: null,
    painting: null, setScale: 1, mapScale: 1, seamScale: 1, codes: null, seam: null,
  };
  window.TSV_APP = { state: state };

  var setCv = $('set'), sctx = setCv.getContext('2d'), mapCv = $('map'), mctx = mapCv.getContext('2d');
  var seamCv = $('seam'), zctx = seamCv.getContext('2d'), brushCv = $('brush-cv'), bctx = brushCv.getContext('2d');
  var num = function (id) { var v = $(id).value; return v === '' ? NaN : Number(v); };
  function setStatus(text, kind) { var s = $('status'); s.textContent = text || ''; s.className = 'status' + (kind ? ' ' + kind : ''); }

  // ---------------------------------------------------------------- loading
  function useRGBA(w, h, data, name) {
    var c = document.createElement('canvas'); c.width = w; c.height = h;
    var cx = c.getContext('2d'), id = cx.createImageData(w, h); id.data.set(data); cx.putImageData(id, 0, 0);
    state.img = c; state.rgba = cx.getImageData(0, 0, w, h).data; state.w = w; state.h = h; state.fileName = name;
    $('fileinfo').textContent = name + ' · ' + w + ' x ' + h + ' px';
  }
  function loadDemo() {
    var d = S.demoTileset();
    useRGBA(d.w, d.h, d.data, d.name);
    state.names = d.names;
    setFields({ tw: d.tw, th: d.th, margin: 0, spacing: 0, mapw: d.map.w, maph: d.map.h });
    state.map = { w: d.map.w, h: d.map.h, cells: Int32Array.from(d.map.cells) };
    state.sel = 6; state.cursor = { x: 0, y: 0 };
    recompute();
    setStatus('Demo tileset loaded: 32 tiles of 16 x 16, and a small map painted with them. Tile 24 has a seam on purpose.');
  }
  function loadFile(file) {
    if (!file) return;
    if (!/^image\//.test(file.type || '') && !/\.(png|gif|webp|bmp|jpe?g)$/i.test(file.name || '')) { setStatus('That file is not an image. Open a PNG tileset.', 'err'); return; }
    var url = URL.createObjectURL(file), im = new Image();
    im.onload = function () {
      var w = im.naturalWidth, h = im.naturalHeight;
      if (w > 8192 || h > 8192) { URL.revokeObjectURL(url); setStatus('That image is ' + w + ' x ' + h + ' px. Use one up to 8192 px on each side.', 'err'); return; }
      var c = document.createElement('canvas'); c.width = w; c.height = h;
      var cx = c.getContext('2d'); cx.drawImage(im, 0, 0);
      URL.revokeObjectURL(url);
      useRGBA(w, h, cx.getImageData(0, 0, w, h).data, file.name || 'tileset.png');
      state.names = null;
      // a first guess at the tile size: the first common size that divides the image exactly
      var t = [16, 32, 8, 48, 64, 24, 12].filter(function (s) { return w % s === 0 && h % s === 0; })[0] || Math.min(16, w, h);
      setFields({ tw: t, th: t, margin: 0, spacing: 0 });
      state.map = S.newMap(clampInt(num('mapw'), 1, 64, 12), clampInt(num('maph'), 1, 64, 8));
      state.sel = 0; state.cursor = { x: 0, y: 0 };
      recompute();
      setStatus('Tileset loaded with a first guess of ' + t + ' x ' + t + ' px tiles. Fix the tile size, margin and spacing if the grid is off, then click a tile and paint.');
    };
    im.onerror = function () { URL.revokeObjectURL(url); setStatus('The browser could not read that image.', 'err'); };
    im.src = url;
  }
  function setFields(f) { Object.keys(f).forEach(function (k) { $(k).value = f[k]; }); }
  function clampInt(v, lo, hi, dflt) { return v >= lo && v <= hi && v === Math.floor(v) ? v : dflt; }

  // ---------------------------------------------------------------- the grid
  function recompute() {
    if (!state.img) return;
    var g = S.tileGrid(state.w, state.h, num('tw'), num('th'), num('margin'), num('spacing'));
    if (!g.ok) {
      $('gridinfo').textContent = '';
      setStatus('Cannot cut the tileset: ' + g.errors.join('; ') + '.', 'err');
      state.grid = null; drawAll(); return;
    }
    state.grid = g;
    var emptied = S.clampMap(state.map, g.count);
    state.sel = Math.max(0, Math.min(g.count - 1, state.sel));
    var left = [];
    if (g.leftoverX) left.push(g.leftoverX + ' px left over on the right');
    if (g.leftoverY) left.push(g.leftoverY + ' px left over at the bottom');
    $('gridinfo').innerHTML = '<b>' + g.count + '</b> tiles: <b>' + g.cols + '</b> x <b>' + g.rows + '</b> of <b>' + g.tw + ' x ' + g.th + '</b> px' + (left.length ? '. ' + left.join(', ') : '');
    if (/^Cannot cut/.test($('status').textContent)) setStatus('');
    if (emptied) setStatus(emptied + ' map cell' + (emptied === 1 ? '' : 's') + ' named a tile this grid no longer has, so ' + (emptied === 1 ? 'it was' : 'they were') + ' emptied.', 'warn');
    drawAll(); renderCodes();
  }
  function drawAll() { drawSet(); drawMap(); drawSeam(); drawBrush(); }

  // fit: whole steps when there is room for 2x or more, else 2x drawn and shown a little smaller, so the map stays usable on a phone
  function fitScale(wrap, contentW, cap) {
    var avail = Math.max(60, wrap.clientWidth - 18), s = avail / contentW;
    if (state.zoom !== 'fit') return { k: Number(state.zoom), css: null };
    if (s >= 2) return { k: Math.min(cap, Math.floor(s)), css: null };
    if (s >= 1.25) return { k: 2, css: Math.floor(contentW * s) };
    return { k: 1, css: null };
  }
  function sizeCanvas(cv, w, h, fit) {
    if (cv.width !== w * fit.k) cv.width = w * fit.k;
    if (cv.height !== h * fit.k) cv.height = h * fit.k;
    cv.style.width = fit.css ? fit.css + 'px' : '';
  }
  /** A pointer position on a canvas, in the canvas's own image pixels at scale k (handles CSS shrinking). */
  function toImage(cv, e, k) {
    var r = cv.getBoundingClientRect();
    return { x: (e.clientX - r.left) * (cv.width / r.width) / k, y: (e.clientY - r.top) * (cv.height / r.height) / k };
  }

  function drawSet() {
    var fit = fitScale($('setwrap'), state.w || 64, 4), k = fit.k; state.setScale = k;
    sizeCanvas(setCv, state.w || 64, state.h || 64, fit);
    sctx.imageSmoothingEnabled = false;
    sctx.clearRect(0, 0, setCv.width, setCv.height);
    if (!state.img) return;
    sctx.drawImage(state.img, 0, 0, state.w * k, state.h * k);
    var g = state.grid; if (!g) return;
    var i, r;
    if (state.gridlines) {
      sctx.strokeStyle = 'rgba(111, 220, 191, 0.55)'; sctx.lineWidth = 1;
      for (i = 0; i < g.count; i++) { r = S.tileRect(i, g); sctx.strokeRect(r.x * k + 0.5, r.y * k + 0.5, r.w * k - 1, r.h * k - 1); }
    }
    if (state.numbers && g.tw * k >= 18 && g.th * k >= 14) {
      var fs = Math.max(9, Math.min(12, Math.floor(g.tw * k / 4)));
      sctx.font = '600 ' + fs + 'px Consolas, "Cascadia Mono", monospace'; sctx.textBaseline = 'top';
      for (i = 0; i < g.count; i++) {
        r = S.tileRect(i, g); var label = String(i), tw = sctx.measureText(label).width;
        sctx.fillStyle = 'rgba(6, 9, 10, 0.78)'; sctx.fillRect(r.x * k + 1, r.y * k + 1, tw + 4, fs + 3);
        sctx.fillStyle = '#e6eaec'; sctx.fillText(label, r.x * k + 3, r.y * k + 2);
      }
    }
    r = S.tileRect(state.sel, g);
    sctx.lineWidth = 3; sctx.strokeStyle = '#06090a'; sctx.strokeRect(r.x * k - 1.5, r.y * k - 1.5, r.w * k + 3, r.h * k + 3);
    sctx.lineWidth = 2; sctx.strokeStyle = '#ffffff'; sctx.strokeRect(r.x * k - 1, r.y * k - 1, r.w * k + 2, r.h * k + 2);
  }

  function drawMap() {
    var g = state.grid, m = state.map, tw = g ? g.tw : 16, th = g ? g.th : 16;
    var fit = fitScale($('mapwrap'), m.w * tw, 6), k = fit.k; state.mapScale = k;
    sizeCanvas(mapCv, m.w * tw, m.h * th, fit);
    mctx.imageSmoothingEnabled = false;
    mctx.clearRect(0, 0, mapCv.width, mapCv.height);
    if (!g || !state.img) return;
    for (var y = 0; y < m.h; y++) for (var x = 0; x < m.w; x++) {
      var t = m.cells[y * m.w + x]; if (t < 0) continue;
      var r = S.tileRect(t, g);
      mctx.drawImage(state.img, r.x, r.y, r.w, r.h, x * tw * k, y * th * k, tw * k, th * k);
    }
    if (state.gridlines) {
      mctx.strokeStyle = 'rgba(255, 255, 255, 0.12)'; mctx.lineWidth = 1; mctx.beginPath();
      for (x = 1; x < m.w; x++) { mctx.moveTo(x * tw * k + 0.5, 0); mctx.lineTo(x * tw * k + 0.5, mapCv.height); }
      for (y = 1; y < m.h; y++) { mctx.moveTo(0, y * th * k + 0.5); mctx.lineTo(mapCv.width, y * th * k + 0.5); }
      mctx.stroke();
    }
    var mark = function (c, colour) { mctx.lineWidth = 2; mctx.strokeStyle = colour; mctx.strokeRect(c.x * tw * k + 1, c.y * th * k + 1, tw * k - 2, th * k - 2); };
    if (state.hover) mark(state.hover, 'rgba(111, 220, 191, 0.9)');
    if (document.activeElement === mapCv) mark(state.cursor, '#f0a94e');
  }

  function drawSeam() {
    var g = state.grid, facts = $('seamfacts');
    if (!g || !state.img) { zctx.clearRect(0, 0, seamCv.width, seamCv.height); facts.innerHTML = ''; return; }
    var r = S.tileRect(state.sel, g), wrap = seamCv.parentNode;
    var k = Math.max(1, Math.min(3, Math.floor((wrap.clientWidth - 18) / (g.tw * 5)))); state.seamScale = k;
    if (state.zoom !== 'fit') k = Math.max(1, Math.min(Number(state.zoom), Math.floor((wrap.clientWidth - 18) / (g.tw * 5)) || 1));
    state.seamScale = k;
    seamCv.width = g.tw * 5 * k; seamCv.height = g.th * 5 * k;
    zctx.imageSmoothingEnabled = false;
    for (var y = 0; y < 5; y++) for (var x = 0; x < 5; x++) zctx.drawImage(state.img, r.x, r.y, r.w, r.h, x * g.tw * k, y * g.th * k, g.tw * k, g.th * k);
    if (state.seamLines) {
      zctx.strokeStyle = 'rgba(240, 169, 78, 0.85)'; zctx.lineWidth = 1; zctx.setLineDash([3, 3]); zctx.beginPath();
      for (var i = 1; i < 5; i++) { zctx.moveTo(i * g.tw * k + 0.5, 0); zctx.lineTo(i * g.tw * k + 0.5, seamCv.height); zctx.moveTo(0, i * g.th * k + 0.5); zctx.lineTo(seamCv.width, i * g.th * k + 0.5); }
      zctx.stroke(); zctx.setLineDash([]);
    }
    if (S.tileIsEmpty(state.rgba, state.w, r)) { state.seam = null; facts.innerHTML = '<dt>Tile ' + state.sel + '</dt><dd>is empty (every pixel is transparent).</dd>'; return; }
    var s = S.seamScores(state.rgba, state.w, r); state.seam = s;
    var cls = function (v) { return v === 'blends' ? 'ok' : (v === 'shows a little' ? 'meh' : 'bad'); };
    facts.innerHTML =
      '<dt>Left and right</dt><dd><b class="' + cls(s.verdictLeftRight) + '">' + s.verdictLeftRight + '</b> <small>join ' + s.leftRight + ', inside ' + s.insideX + '</small></dd>' +
      '<dt>Top and bottom</dt><dd><b class="' + cls(s.verdictTopBottom) + '">' + s.verdictTopBottom + '</b> <small>join ' + s.topBottom + ', inside ' + s.insideY + '</small></dd>';
  }

  function drawBrush() {
    var g = state.grid, t = $('brush-t');
    bctx.clearRect(0, 0, 48, 48); bctx.imageSmoothingEnabled = false;
    if (!g || !state.img) { t.textContent = ''; return; }
    var r = S.tileRect(state.sel, g), s = Math.min(48 / r.w, 48 / r.h), dw = Math.max(1, Math.round(r.w * s)), dh = Math.max(1, Math.round(r.h * s));
    bctx.drawImage(state.img, r.x, r.y, r.w, r.h, (48 - dw) >> 1, (48 - dh) >> 1, dw, dh);
    var name = state.names && state.names[state.sel] ? ' ' + state.names[state.sel] : '';
    t.innerHTML = '';
    var b = document.createElement('b'); b.textContent = 'Painting with tile ' + state.sel; t.appendChild(b);
    t.appendChild(document.createTextNode(name ? ':' + name : ''));
    var sm = document.createElement('small'); sm.textContent = 'column ' + r.col + ', row ' + r.row + ' · pixels ' + r.x + ', ' + r.y; t.appendChild(sm);
  }

  function select(i) {
    var g = state.grid; if (!g) return;
    state.sel = Math.max(0, Math.min(g.count - 1, i));
    drawSet(); drawSeam(); drawBrush(); renderCodes();
  }

  // ---------------------------------------------------------------- tileset: click or arrow keys choose the brush
  setCv.addEventListener('click', function (e) {
    var g = state.grid; if (!g) return;
    var p = toImage(setCv, e, state.setScale), i = S.tileAt(Math.floor(p.x), Math.floor(p.y), g);
    if (i < 0) { setStatus('That spot is margin or spacing, not a tile.', 'warn'); return; }
    select(i);
    setStatus('Tile ' + i + ' selected. Paint it on the test map.');
  });
  setCv.addEventListener('keydown', function (e) {
    var g = state.grid; if (!g) return;
    var d = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -g.cols, ArrowDown: g.cols }[e.key];
    if (d === undefined) return;
    e.preventDefault();
    var n = state.sel + d; if (n >= 0 && n < g.count) { select(n); setStatus('Tile ' + n + ' selected. Paint it on the test map.'); }
  });

  // ---------------------------------------------------------------- test map: paint, erase, keyboard cursor
  function cellFromEvent(e) {
    var g = state.grid; if (!g) return null;
    var p = toImage(mapCv, e, state.mapScale);
    return S.cellAt(p.x, p.y, state.map, g, 1);
  }
  function applyAt(c, value) {
    if (!c || !state.grid) return false;
    var changed = S.paint(state.map, c.x, c.y, value);
    if (changed) drawMap();
    return changed;
  }
  mapCv.addEventListener('pointerdown', function (e) {
    var c = cellFromEvent(e); if (!c) return;
    e.preventDefault();
    state.painting = (e.button === 2 || state.tool === 'erase') ? -1 : state.sel;
    try { mapCv.setPointerCapture(e.pointerId); } catch (err) { /* synthetic pointers have no capture */ }
    state.cursor = c; applyAt(c, state.painting); drawMap();
  });
  mapCv.addEventListener('pointermove', function (e) {
    var c = cellFromEvent(e);
    if (state.painting !== null) { if (c) applyAt(c, state.painting); return; }
    var same = state.hover && c && state.hover.x === c.x && state.hover.y === c.y;
    if (!same) { state.hover = c; drawMap(); }
  });
  ['pointerup', 'pointercancel'].forEach(function (ev) { mapCv.addEventListener(ev, function () { state.painting = null; }); });
  mapCv.addEventListener('pointerleave', function () { if (state.hover) { state.hover = null; drawMap(); } });
  mapCv.addEventListener('contextmenu', function (e) { e.preventDefault(); });
  mapCv.addEventListener('focus', drawMap);
  mapCv.addEventListener('blur', drawMap);
  mapCv.addEventListener('keydown', function (e) {
    var m = state.map, c = state.cursor;
    var mv = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key];
    if (mv) { e.preventDefault(); c.x = Math.max(0, Math.min(m.w - 1, c.x + mv[0])); c.y = Math.max(0, Math.min(m.h - 1, c.y + mv[1])); drawMap(); return; }
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); applyAt(c, state.tool === 'erase' ? -1 : state.sel); return; }
    if (e.key === 'Delete' || e.key === 'Backspace') { e.preventDefault(); applyAt(c, -1); }
  });
  Array.prototype.forEach.call(document.querySelectorAll('input[name=tool]'), function (r) { r.addEventListener('change', function () { if (r.checked) state.tool = r.value; }); });
  ['mapw', 'maph'].forEach(function (id) {
    $(id).addEventListener('input', function () {
      var w = num('mapw'), h = num('maph');
      if (!(w >= 1 && w <= 64 && h >= 1 && h <= 64 && w === Math.floor(w) && h === Math.floor(h))) return;
      state.map = S.resizeMap(state.map, w, h);
      state.cursor.x = Math.min(state.cursor.x, w - 1); state.cursor.y = Math.min(state.cursor.y, h - 1);
      drawMap();
    });
    $(id).addEventListener('change', function () {
      var v = num(id);
      if (!(v >= 1 && v <= 64) || v !== Math.floor(v)) setStatus('The map is 1 to 64 cells each way, so ' + (id === 'mapw' ? 'its width' : 'its height') + ' stayed at ' + (id === 'mapw' ? state.map.w : state.map.h) + '.', 'warn');
      $(id).value = id === 'mapw' ? state.map.w : state.map.h;
    });
  });
  $('fill').addEventListener('click', function () { if (!state.grid) return; S.fillMap(state.map, state.sel); drawMap(); setStatus('Map filled with tile ' + state.sel + '.'); });
  $('clear').addEventListener('click', function () { S.fillMap(state.map, -1); drawMap(); setStatus('Map cleared.'); });

  // ---------------------------------------------------------------- export the map as a PNG (pixels copied exactly, 1x)
  function exportPng() {
    var g = state.grid; if (!g) return Promise.reject(new Error('the tileset grid is not set'));
    var px = S.mapPixels(state.map, g, state.rgba), c = document.createElement('canvas'); c.width = px.w; c.height = px.h;
    var cx = c.getContext('2d'), id = cx.createImageData(px.w, px.h); id.data.set(px.data); cx.putImageData(id, 0, 0);
    var name = S.safeName(state.fileName).replace(/\.[^.]*$/, '').replace(/ /g, '_') + '_test_map.png';
    return new Promise(function (res, rej) {
      c.toBlob(function (b) { if (!b) rej(new Error('the browser made no PNG')); else res({ blob: b, name: name, w: px.w, h: px.h, pixels: px }); }, 'image/png');
    });
  }
  $('export').addEventListener('click', function () {
    exportPng().then(function (o) {
      var url = URL.createObjectURL(o.blob), a = document.createElement('a');
      a.href = url; a.download = o.name; document.body.appendChild(a); a.click(); a.remove();
      setTimeout(function () { URL.revokeObjectURL(url); }, 4000);
      $('exportinfo').textContent = o.name + ': ' + o.w + ' x ' + o.h + ' px';
    }, function (err) { $('exportinfo').textContent = 'Could not export: ' + (err && err.message || err); });
  });
  window.TSV_APP.exportPng = exportPng;

  // ---------------------------------------------------------------- engine text
  var CODE_TITLES = [['godot', 'Godot 4: TileSet'], ['tiled', 'Tiled: tileset (.tsx)'], ['selected', 'Selected tile']];
  function renderCodes() {
    var host = $('codes'), g = state.grid; if (!g) return;
    var t = S.engineText(g, { fileName: state.fileName, selected: state.sel });
    if (!host.children.length) {
      CODE_TITLES.forEach(function (ct) {
        var d = document.createElement('div'); d.className = 'code';
        d.innerHTML = '<div class="code-h"><h3 id="h-' + ct[0] + '">' + ct[1] + '</h3><button type="button" class="btn btn-quiet copy" data-key="' + ct[0] + '" aria-describedby="h-' + ct[0] + '">Copy</button></div><pre id="code-' + ct[0] + '"></pre>';
        host.appendChild(d);
      });
    }
    CODE_TITLES.forEach(function (ct) { $('code-' + ct[0]).textContent = t[ct[0]]; });
    state.codes = t;
  }
  $('codes').addEventListener('click', function (e) {
    var b = e.target.closest('button.copy'); if (!b) return;
    var text = $('code-' + b.dataset.key).textContent, title = $('h-' + b.dataset.key).textContent;
    var done = function (ok) { $('copied').textContent = ok ? 'Copied: ' + title + '.' : 'Copy was blocked by the browser. Select the text and copy it by hand.'; };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(function () { done(true); }, function () { done(fallbackCopy(text)); });
    else done(fallbackCopy(text));
  });
  function fallbackCopy(text) {
    var ta = document.createElement('textarea'); ta.value = text; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.opacity = '0';
    document.body.appendChild(ta); ta.select(); var ok = false;
    try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
    ta.remove(); return ok;
  }

  // ---------------------------------------------------------------- wiring
  $('file').addEventListener('change', function (e) { loadFile(e.target.files && e.target.files[0]); e.target.value = ''; });
  $('demo').addEventListener('click', loadDemo);
  ['tw', 'th', 'margin', 'spacing'].forEach(function (id) { $(id).addEventListener('input', recompute); });
  $('zoom').addEventListener('change', function () { state.zoom = $('zoom').value; drawAll(); });
  $('gridlines').addEventListener('change', function () { state.gridlines = $('gridlines').checked; drawSet(); drawMap(); });
  $('numbers').addEventListener('change', function () { state.numbers = $('numbers').checked; drawSet(); });
  $('seamlines').addEventListener('change', function () { state.seamLines = $('seamlines').checked; drawSeam(); });
  ['dragenter', 'dragover'].forEach(function (ev) { document.addEventListener(ev, function (e) { e.preventDefault(); $('setwrap').classList.add('over'); }); });
  ['dragleave', 'dragend'].forEach(function (ev) { document.addEventListener(ev, function (e) { if (e.target === document.documentElement) $('setwrap').classList.remove('over'); }); });
  document.addEventListener('drop', function (e) { e.preventDefault(); $('setwrap').classList.remove('over'); loadFile(e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0]); });
  var resizeT = 0;
  window.addEventListener('resize', function () { clearTimeout(resizeT); resizeT = setTimeout(drawAll, 80); });

  loadDemo();
  window.TSV_APP.ready = true;

  // ---------------------------------------------------------------- self test: ?selftest=1 drives the real controls and writes the result into #selftest-out
  if (/[?&]selftest=1\b/.test(location.search)) {
    var checks = [], ok = function (name, cond, got) { checks.push({ name: name, ok: !!cond, got: got }); };
    var fire = function (id, type) { $(id).dispatchEvent(new Event(type, { bubbles: true })); };
    var setVal = function (id, v) { $(id).value = v; fire(id, 'input'); fire(id, 'change'); };
    var client = function (cv, ix, iy, k) { var r = cv.getBoundingClientRect(); return { x: r.left + ix * k * (r.width / cv.width), y: r.top + iy * k * (r.height / cv.height) }; };
    var pointer = function (cv, type, p, button) { cv.dispatchEvent(new PointerEvent(type, { bubbles: true, clientX: p.x, clientY: p.y, button: button || 0, buttons: type === 'pointerup' ? 0 : 1, pointerId: 7, pointerType: 'mouse' })); };
    var key = function (cv, k) { cv.dispatchEvent(new KeyboardEvent('keydown', { key: k, bubbles: true, cancelable: true })); };
    (async function () {
      try {
        var g = state.grid;
        ok('demo tileset: 128 x 64 cut into 8 x 4 = 32 tiles of 16 x 16', state.w === 128 && state.h === 64 && g.cols === 8 && g.rows === 4 && g.count === 32, g.cols + 'x' + g.rows + ' of ' + g.tw + 'x' + g.th);
        ok('the demo map is 12 x 8 and every cell is painted', state.map.w === 12 && state.map.h === 8 && S.countPainted(state.map) === 96, S.countPainted(state.map) + ' painted');
        // click tile 5 (sand) on the tileset view
        var t5 = S.tileRect(5, g), p = client(setCv, t5.x + 8, t5.y + 8, state.setScale);
        setCv.dispatchEvent(new MouseEvent('click', { bubbles: true, clientX: p.x, clientY: p.y }));
        ok('clicking tile 5 on the tileset selects it', state.sel === 5 && /tile 5/.test($('brush-t').textContent), 'selected ' + state.sel);
        // paint by dragging across map cells (0,0) to (3,0)
        var mk = state.mapScale, a = client(mapCv, 8, 8, mk);
        pointer(mapCv, 'pointerdown', a);
        for (var cx = 1; cx <= 3; cx++) pointer(mapCv, 'pointermove', client(mapCv, cx * 16 + 8, 8, mk));
        pointer(mapCv, 'pointerup', client(mapCv, 3 * 16 + 8, 8, mk));
        var row0 = [0, 1, 2, 3].map(function (x) { return state.map.cells[x]; }).join(',');
        ok('a drag across the map paints cells 0 to 3 of the top row with tile 5', row0 === '5,5,5,5' && state.map.cells[4] !== 5, row0);
        // the map canvas shows exactly tile 5's pixels in cell (1,0)
        var same = 0, tried = 0, mdata = mctx.getImageData(0, 0, mapCv.width, mapCv.height).data;
        for (var yy = 1; yy < 16; yy += 3) for (var xx = 1; xx < 16; xx += 3) {
          tried++;
          var si = ((t5.y + yy) * state.w + t5.x + xx) * 4, mi = ((Math.floor((yy + 0.5) * mk)) * mapCv.width + Math.floor((16 + xx + 0.5) * mk)) * 4;
          if (state.rgba[si] === mdata[mi] && state.rgba[si + 1] === mdata[mi + 1] && state.rgba[si + 2] === mdata[mi + 2] && state.rgba[si + 3] === mdata[mi + 3]) same++;
        }
        ok('map cell (1, 0) shows tile 5 pixel for pixel', tried === 25 && same === tried, same + '/' + tried + ' points at ' + mk + 'x');
        // right button erases
        pointer(mapCv, 'pointerdown', client(mapCv, 2 * 16 + 8, 8, mk), 2); pointer(mapCv, 'pointerup', client(mapCv, 2 * 16 + 8, 8, mk));
        ok('a right click empties cell (2, 0)', state.map.cells[2] === -1, 'cell ' + state.map.cells[2]);
        // keyboard: focus the map, move the cursor, paint
        mapCv.focus(); state.cursor = { x: 0, y: 0 };
        key(mapCv, 'ArrowRight'); key(mapCv, 'ArrowRight'); key(mapCv, 'ArrowDown'); key(mapCv, 'Enter');
        ok('keyboard: Right, Right, Down, Enter paints cell (2, 1)', state.map.cells[1 * 12 + 2] === 5 && state.cursor.x === 2 && state.cursor.y === 1, 'cursor ' + state.cursor.x + ',' + state.cursor.y + ' cell ' + state.map.cells[14]);
        key(mapCv, 'Delete');
        ok('keyboard: Delete empties it again', state.map.cells[14] === -1);
        // tileset keyboard selection
        setCv.focus(); key(setCv, 'ArrowDown');
        ok('keyboard on the tileset: Down moves the selection one row (5 to 13)', state.sel === 13, 'selected ' + state.sel);
        // seam check: tile 24 shows a seam, tile 0 blends
        select(24);
        ok('seam check: the gradient tile 24 shows clearly left to right, and blends top to bottom', state.seam && state.seam.verdictLeftRight === 'shows clearly' && state.seam.verdictTopBottom === 'blends' && /shows clearly/.test($('seamfacts').textContent), state.seam && (state.seam.leftRight + ' vs ' + state.seam.insideX));
        select(0);
        ok('seam check: the grass tile 0 blends both ways', state.seam && state.seam.verdictLeftRight === 'blends' && state.seam.verdictTopBottom === 'blends', state.seam && (state.seam.leftRight + '/' + state.seam.insideX + ', ' + state.seam.topBottom + '/' + state.seam.insideY));
        select(31);
        ok('seam check: the empty tile 31 is called empty', /empty/.test($('seamfacts').textContent));
        select(6);
        // engine cards
        ok('Godot card: texture_region_size 16 x 16, margins and separation 0, create_tile loop 4 by 8', /texture_region_size = Vector2i\(16, 16\)/.test(state.codes.godot) && /separation = Vector2i\(0, 0\)/.test(state.codes.godot) && /for y in 4:\n\tfor x in 8:/.test(state.codes.godot), state.codes.godot.split('\n')[5]);
        ok('Tiled card: tilecount 32, columns 8, image 128 x 64', /tilecount="32" columns="8"/.test(state.codes.tiled) && /width="128" height="64"/.test(state.codes.tiled));
        ok('Selected card: tile 6 is atlas Vector2i(6, 0) and Tiled GID 7', /Vector2i\(6, 0\)/.test(state.codes.selected) && /GID is 7/.test(state.codes.selected));
        // break arm: tile width 0
        setVal('tw', 0);
        ok('break arm: tile width 0 is refused with a reason', state.grid === null && /tile width/.test($('status').textContent), $('status').textContent);
        setVal('tw', 16);
        ok('a valid width clears the error', state.grid && state.grid.count === 32 && !/Cannot cut/.test($('status').textContent), $('status').textContent || 'no status');
        // margin 1 and spacing 1 on the demo: fewer tiles fit, and map cells naming missing tiles are emptied and reported
        var before = S.countPainted(state.map);
        setVal('margin', 1); setVal('spacing', 1);
        var after = S.countPainted(state.map);
        ok('margin 1, spacing 1: 7 x 3 = 21 tiles, the Tiled card follows, map cells past 20 emptied', state.grid.cols === 7 && state.grid.rows === 3 && /spacing="1" margin="1"/.test(state.codes.tiled) && after < before && /emptied/.test($('status').textContent), state.grid.cols + 'x' + state.grid.rows + ', painted ' + before + ' -> ' + after);
        setVal('margin', 0); setVal('spacing', 0);
        // map size
        setVal('mapw', 20); setVal('maph', 10);
        ok('map size 20 x 10 keeps what was painted at the top left', state.map.w === 20 && state.map.h === 10 && state.map.cells[0] === 5 && mapCv.width === 20 * 16 * state.mapScale, state.map.w + 'x' + state.map.h + ', cell 0 = ' + state.map.cells[0]);
        setVal('mapw', 99);
        ok('break arm: map width 99 is refused and stays 20', state.map.w === 20 && $('mapw').value === '20' && /1 to 64/.test($('status').textContent), $('status').textContent);
        // export
        var o = await exportPng(), px = o.pixels, okPx = 0, n = 0;
        for (var cy = 0; cy < state.map.h; cy++) for (var cx2 = 0; cx2 < state.map.w; cx2++) {
          var t = state.map.cells[cy * state.map.w + cx2], q = ((cy * 16 + 7) * px.w + cx2 * 16 + 9) * 4; n++;
          if (t < 0) { if (px.data[q + 3] === 0) okPx++; continue; }
          var rr = S.tileRect(t, state.grid), s2 = ((rr.y + 7) * state.w + rr.x + 9) * 4;
          if (px.data[q] === state.rgba[s2] && px.data[q + 1] === state.rgba[s2 + 1] && px.data[q + 2] === state.rgba[s2 + 2] && px.data[q + 3] === state.rgba[s2 + 3]) okPx++;
        }
        ok('export: a ' + (20 * 16) + ' x ' + (10 * 16) + ' PNG whose every cell holds its tile (empty cells transparent)', o.blob.type === 'image/png' && o.blob.size > 100 && o.w === 320 && o.h === 160 && okPx === n && o.name === 'csaf_demo_tiles_test_map.png', okPx + '/' + n + ' cells, ' + o.blob.size + ' bytes');
        ok('no horizontal page scroll', document.documentElement.scrollWidth <= window.innerWidth, document.documentElement.scrollWidth + ' <= ' + window.innerWidth);
        var unl = Array.prototype.filter.call(document.querySelectorAll('input, select'), function (el) { return !(el.labels && el.labels.length) && !el.getAttribute('aria-label'); }).map(function (el) { return el.id; });
        ok('every input and select has a label', unl.length === 0, unl.join(',') || 'all labelled');
        var res = performance.getEntriesByType('resource').map(function (e) { return e.name; }), foreign = res.filter(function (u) { return u.indexOf(location.origin) !== 0; });
        ok('no request left this page\'s own folder', foreign.length === 0, res.length + ' requests, ' + foreign.length + ' elsewhere');
      } catch (err) { ok('self test ran without an exception', false, String(err && err.stack || err)); }
      var pass = checks.length > 0 && checks.every(function (c) { return c.ok; });
      $('selftest-out').textContent = JSON.stringify({ pass: pass, passed: checks.filter(function (c) { return c.ok; }).length, total: checks.length, checks: checks });
    })();
  }
})();
