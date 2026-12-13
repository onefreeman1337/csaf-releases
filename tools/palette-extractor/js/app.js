/* Palette Extractor app - Core Systems Asset Factory. The page around core.js: open an image, extract its palette
 * (exact or median cut), show counts, copy or download it, and preview the image recoloured with another palette.
 * No file ever leaves the browser. */
(function () {
  'use strict';
  var P = window.PAL;
  var $ = function (id) { return document.getElementById(id); };

  var state = {
    img: null, rgba: null, w: 0, h: 0, fileName: 'image.png', n: 16, sort: 'count', result: null, palette: [],
    target: 'extracted', targetPal: [], recol: null, scale: 1, ownFormat: '',
  };
  window.PAL_APP = { state: state };

  var imgCv = $('img'), ictx = imgCv.getContext('2d'), recCv = $('recol'), rctx = recCv.getContext('2d');
  var num = function (id) { var v = $(id).value; return v === '' ? NaN : Number(v); };
  function setStatus(text, kind) { var s = $('status'); s.textContent = text || ''; s.className = 'status' + (kind ? ' ' + kind : ''); }
  function fmt(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ','); }
  function stem() { return P.cleanName(state.fileName.replace(/^.*[\\/]/, '').replace(/\.[^.]*$/, '')).replace(/[^A-Za-z0-9_-]+/g, '_') || 'palette'; }

  // ---------------------------------------------------------------- loading
  function useRGBA(w, h, data, name) {
    var c = document.createElement('canvas'); c.width = w; c.height = h;
    var cx = c.getContext('2d'), id = cx.createImageData(w, h); id.data.set(data); cx.putImageData(id, 0, 0);
    state.img = c; state.rgba = cx.getImageData(0, 0, w, h).data; state.w = w; state.h = h; state.fileName = name;
    state.recol = null; // the old image's recolour must never be drawn at the new size
    $('fileinfo').textContent = name + ' · ' + w + ' x ' + h + ' px';
  }
  function loadDemo() {
    var d = P.demoImage();
    useRGBA(d.w, d.h, d.data, d.name);
    recompute();
    setStatus('Demo image loaded: a 96 x 64 dusk scene drawn by the page, with ' + state.result.unique + ' colours.');
  }
  function loadFile(file) {
    if (!file) return;
    if (!/^image\//.test(file.type || '') && !/\.(png|gif|webp|bmp|jpe?g)$/i.test(file.name || '')) { setStatus('That file is not an image. Open a PNG.', 'err'); return; }
    var url = URL.createObjectURL(file), im = new Image();
    im.onload = function () {
      var w = im.naturalWidth, h = im.naturalHeight;
      if (w > 4096 || h > 4096) { URL.revokeObjectURL(url); setStatus('That image is ' + w + ' x ' + h + ' px. Use one up to 4096 px on each side.', 'err'); return; }
      var c = document.createElement('canvas'); c.width = w; c.height = h;
      var cx = c.getContext('2d'); cx.drawImage(im, 0, 0);
      URL.revokeObjectURL(url);
      useRGBA(w, h, cx.getImageData(0, 0, w, h).data, file.name || 'image.png');
      recompute();
      if (!state.result.pixels) setStatus('Every pixel in that image is transparent, so there are no colours to count.', 'warn');
      else setStatus('Image loaded: ' + fmt(state.result.unique) + ' colour' + (state.result.unique === 1 ? '' : 's') + ' in ' + fmt(state.result.pixels) + ' counted pixels.');
    };
    im.onerror = function () { URL.revokeObjectURL(url); setStatus('The browser could not read that image.', 'err'); };
    im.src = url;
  }

  // ---------------------------------------------------------------- the palette
  function recompute() {
    if (!state.rgba) return;
    state.result = P.extract(state.rgba, state.n);
    state.palette = P.sortPalette(state.result.palette, state.sort);
    var r = state.result, m = $('method');
    m.innerHTML = '';
    var b = document.createElement('b'), small = document.createElement('small');
    if (!r.pixels) { m.textContent = 'No counted pixels: the image is fully transparent.'; }
    else if (r.method === 'exact') {
      b.textContent = 'Exact'; m.appendChild(b);
      m.appendChild(document.createTextNode(': the image has ' + fmt(r.unique) + ' colour' + (r.unique === 1 ? '' : 's') + ', all listed.'));
    } else {
      b.textContent = 'Median cut'; m.appendChild(b);
      m.appendChild(document.createTextNode(': ' + fmt(r.unique) + ' colours in the image, reduced to ' + r.palette.length + (r.palette.length < state.n ? ' (some groups came out as the same colour)' : '') + '.'));
    }
    if (r.pixels) { small.textContent = fmt(r.pixels) + ' pixels counted; fully transparent pixels are skipped.'; m.appendChild(small); }
    renderSwatches(); drawViews(); recolour();
  }
  function renderSwatches() {
    var host = $('swatches'), total = state.result ? state.result.pixels : 0;
    host.innerHTML = '';
    state.palette.forEach(function (e) {
      var li = document.createElement('div'); li.setAttribute('role', 'listitem');
      var sw = document.createElement('button'); sw.type = 'button'; sw.className = 'sw'; sw.dataset.hex = e.hex;
      var pct = total ? (e.count / total * 100) : 0, pctText = pct >= 10 ? pct.toFixed(0) : (pct >= 1 ? pct.toFixed(1) : (pct > 0 ? '<1' : '0'));
      sw.setAttribute('aria-label', 'Copy ' + e.hex + ', ' + fmt(e.count) + ' pixels, ' + pctText + ' percent');
      var i = document.createElement('i'); i.style.background = e.hex;
      var b = document.createElement('b'); b.textContent = e.hex;
      var s = document.createElement('small'), s1 = document.createElement('span'), s2 = document.createElement('span');
      s1.textContent = fmt(e.count) + ' px'; s2.textContent = '· ' + pctText + '%';
      s.appendChild(s1); s.appendChild(document.createTextNode(' ')); s.appendChild(s2);
      sw.appendChild(i); sw.appendChild(b); sw.appendChild(s); li.appendChild(sw); host.appendChild(li);
    });
  }
  $('swatches').addEventListener('click', function (e) {
    var b = e.target.closest('button.sw'); if (!b) return;
    copyText(b.dataset.hex, 'Copied ' + b.dataset.hex + '.');
  });

  // ---------------------------------------------------------------- views
  function fitScale(wrap, w) {
    var avail = Math.max(60, wrap.clientWidth - 18);
    return Math.max(1, Math.min(8, Math.floor(avail / w)));
  }
  function paint(cv, cx, data) {
    var k = state.scale;
    cv.width = state.w * k; cv.height = state.h * k;
    cx.imageSmoothingEnabled = false; cx.clearRect(0, 0, cv.width, cv.height);
    if (!data || data.length !== state.w * state.h * 4) return;
    var c = document.createElement('canvas'); c.width = state.w; c.height = state.h;
    var id = c.getContext('2d').createImageData(state.w, state.h); id.data.set(data); c.getContext('2d').putImageData(id, 0, 0);
    cx.drawImage(c, 0, 0, cv.width, cv.height);
  }
  function drawViews() {
    if (!state.img) return;
    state.scale = fitScale($('imgwrap'), state.w);
    paint(imgCv, ictx, state.rgba);
    paint(recCv, rctx, state.recol);
  }

  // ---------------------------------------------------------------- recolour
  function targetColours() {
    if (state.target === 'extracted') return state.palette.map(function (e) { return e.rgb; });
    if (state.target === 'own') {
      var p = P.parsePalette($('custom').value);
      state.ownFormat = p.format;
      var info = p.colours.length ? 'Read ' + p.colours.length + ' colour' + (p.colours.length === 1 ? '' : 's') + ' (' + p.format + ').' : 'No colours yet.';
      if (p.errors.length) info += ' ' + p.errors[0] + '.';
      $('owninfo').textContent = info;
      return p.colours;
    }
    return P.builtIn(state.target) || [];
  }
  function recolour() {
    if (!state.rgba) return;
    var pal = targetColours(); state.targetPal = pal;
    var strip = $('targetstrip'); strip.innerHTML = '';
    pal.slice(0, 64).forEach(function (c) { var i = document.createElement('i'); i.style.background = P.toHex(c); i.title = P.toHex(c); strip.appendChild(i); });
    state.recol = pal.length ? P.remap(state.rgba, pal) : null;
    paint(recCv, rctx, state.recol);
    $('dl-png').disabled = !state.recol;
  }
  $('target').addEventListener('change', function () { state.target = $('target').value; $('own').hidden = state.target !== 'own'; recolour(); });
  var ownT = 0;
  $('custom').addEventListener('input', function () { clearTimeout(ownT); ownT = setTimeout(recolour, 150); });
  $('palfile').addEventListener('change', function (e) {
    var f = e.target.files && e.target.files[0]; e.target.value = ''; if (!f) return;
    if (f.size > 262144) { $('owninfo').textContent = 'That file is too big to be a palette.'; return; }
    f.text().then(function (t) { $('custom').value = t; recolour(); }, function () { $('owninfo').textContent = 'The browser could not read that file.'; });
  });

  // ---------------------------------------------------------------- copy and download
  function copyText(text, okMsg) {
    var done = function (ok) { setStatus(ok ? okMsg : 'Copy was blocked by the browser. Select the text and copy it by hand.', ok ? '' : 'warn'); };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(function () { done(true); }, function () { done(fallbackCopy(text)); });
    else done(fallbackCopy(text));
  }
  function fallbackCopy(text) {
    var ta = document.createElement('textarea'); ta.value = text; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.opacity = '0';
    document.body.appendChild(ta); ta.select(); var ok = false;
    try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
    ta.remove(); return ok;
  }
  function save(blob, name) {
    var url = URL.createObjectURL(blob), a = document.createElement('a');
    a.href = url; a.download = name; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 4000);
  }
  function files() {
    var n = state.palette.length, base = stem() + '_' + n;
    return {
      gpl: { name: base + '.gpl', text: P.toGpl(state.palette, stem()) },
      hex: { name: base + '.hex', text: P.toHexFile(state.palette) },
      pal: { name: base + '.pal', text: P.toPal(state.palette) },
    };
  }
  window.PAL_APP.files = files;
  $('copyhex').addEventListener('click', function () { if (state.palette.length) copyText(P.hexList(state.palette), 'Copied ' + state.palette.length + ' hex codes, one a line.'); });
  ['gpl', 'hex', 'pal'].forEach(function (k) {
    $('dl-' + k).addEventListener('click', function () {
      if (!state.palette.length) { setStatus('There is no palette yet.', 'warn'); return; }
      var f = files()[k]; save(new Blob([f.text], { type: 'text/plain' }), f.name);
      setStatus('Saved ' + f.name + ' (' + state.palette.length + ' colours).');
    });
  });
  function recolouredPng() {
    return new Promise(function (res, rej) {
      if (!state.recol) { rej(new Error('nothing to save')); return; }
      var c = document.createElement('canvas'); c.width = state.w; c.height = state.h;
      var id = c.getContext('2d').createImageData(state.w, state.h); id.data.set(state.recol); c.getContext('2d').putImageData(id, 0, 0);
      c.toBlob(function (b) { if (b) res(b); else rej(new Error('the browser made no PNG')); }, 'image/png');
    });
  }
  $('dl-png').addEventListener('click', function () {
    recolouredPng().then(function (b) { var name = stem() + '_recoloured.png'; save(b, name); $('pnginfo').textContent = name + ': ' + state.w + ' x ' + state.h + ' px, ' + state.targetPal.length + ' colours'; },
      function (err) { $('pnginfo').textContent = 'Could not save: ' + (err && err.message || err); });
  });

  // ---------------------------------------------------------------- wiring
  function setN(v) {
    state.n = v; $('n').value = v; $('n-range').value = v;
    $('n-range').style.setProperty('--p', ((v - 2) / 62 * 100) + '%');
    recompute();
  }
  $('n').addEventListener('input', function () { var v = num('n'); if (v >= 2 && v <= 64 && v === Math.floor(v)) setN(v); });
  $('n').addEventListener('change', function () {
    var v = num('n');
    if (!(v >= 2 && v <= 64) || v !== Math.floor(v)) setStatus('Colours must be a whole number from 2 to 64, so it stayed at ' + state.n + '.', 'warn');
    $('n').value = state.n;
  });
  $('n-range').addEventListener('input', function () { setN(Number($('n-range').value)); });
  $('sort').addEventListener('change', function () { state.sort = $('sort').value; state.palette = P.sortPalette(state.palette, state.sort); renderSwatches(); if (state.target === 'extracted') recolour(); });
  $('file').addEventListener('change', function (e) { loadFile(e.target.files && e.target.files[0]); e.target.value = ''; });
  $('demo').addEventListener('click', loadDemo);
  ['dragenter', 'dragover'].forEach(function (ev) { document.addEventListener(ev, function (e) { e.preventDefault(); $('imgwrap').classList.add('over'); }); });
  ['dragleave', 'dragend'].forEach(function (ev) { document.addEventListener(ev, function (e) { if (e.target === document.documentElement) $('imgwrap').classList.remove('over'); }); });
  document.addEventListener('drop', function (e) {
    e.preventDefault(); $('imgwrap').classList.remove('over');
    var f = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
    if (f && /\.(gpl|hex|pal)$/i.test(f.name)) { $('target').value = 'own'; state.target = 'own'; $('own').hidden = false; f.text().then(function (t) { $('custom').value = t; recolour(); }); return; }
    loadFile(f);
  });
  var resizeT = 0;
  window.addEventListener('resize', function () { clearTimeout(resizeT); resizeT = setTimeout(drawViews, 80); });

  setN(16);
  loadDemo();
  window.PAL_APP.ready = true;

  // ---------------------------------------------------------------- self test: ?selftest=1 drives the real controls and writes the result into #selftest-out
  if (/[?&]selftest=1\b/.test(location.search)) {
    var checks = [], ok = function (name, cond, got) { checks.push({ name: name, ok: !!cond, got: got }); };
    var fire = function (id, type) { $(id).dispatchEvent(new Event(type, { bubbles: true })); };
    var setVal = function (id, v) { $(id).value = v; fire(id, 'input'); fire(id, 'change'); };
    var only = function (data, pal) { // every counted pixel of data is one of pal's colours
      var set = new Set(pal.map(function (c) { return (c[0] << 16) | (c[1] << 8) | c[2]; })), bad = 0, n = 0;
      for (var i = 0; i < data.length; i += 4) { if (!data[i + 3]) continue; n++; if (!set.has((data[i] << 16) | (data[i + 1] << 8) | data[i + 2])) bad++; }
      return { n: n, bad: bad };
    };
    var sum = function (pal) { return pal.reduce(function (a, e) { return a + e.count; }, 0); };
    (async function () {
      try {
        var r = state.result;
        ok('demo image: 96 x 64, more than 16 colours, every pixel counted', state.w === 96 && state.h === 64 && r.unique > 16 && r.pixels === 6144, r.unique + ' colours, ' + r.pixels + ' pixels');
        ok('16 colours by median cut; the counts add up to every pixel', r.method === 'median cut' && state.palette.length === 16 && sum(state.palette) === 6144 && $('swatches').querySelectorAll('.sw').length === 16, state.palette.length + ' swatches, sum ' + sum(state.palette));
        setVal('n', 64);
        ok('64 colours: exact, the full list, same counts', state.result.method === 'exact' && state.palette.length === state.result.unique && sum(state.palette) === 6144 && /Exact/.test($('method').textContent), state.palette.length + ' listed');
        setVal('n', 1);
        ok('break arm: 1 colour is refused and the count stays 64', state.n === 64 && $('n').value === '64' && /2 to 64/.test($('status').textContent), $('status').textContent);
        setVal('n', 70);
        ok('break arm: 70 colours is refused too', state.n === 64 && /2 to 64/.test($('status').textContent));
        setVal('n', 8);
        ok('the slider follows the number box (8)', $('n-range').value === '8' && state.palette.length === 8);
        setVal('sort', 'light');
        var l = state.palette.map(function (e) { return P.luma(e.rgb); }), sorted = l.every(function (v, i) { return i === 0 || v >= l[i - 1]; });
        ok('Dark to light orders the swatches by lightness', sorted && $('swatches').querySelector('.sw b').textContent === state.palette[0].hex, state.palette.map(function (e) { return e.hex; }).join(' '));
        setVal('sort', 'count');
        var f = files();
        ok('.gpl: GIMP\'s own layout, 8 entries', f.gpl.text.indexOf('GIMP Palette\nName: csaf_demo_dusk\nColumns: 8\n#\n') === 0 && f.gpl.text.split('\n').filter(function (x) { return /^[ \d]{3} [ \d]{3} [ \d]{3}\t[0-9A-F]{6}$/.test(x); }).length === 8 && f.gpl.name === 'csaf_demo_dusk_8.gpl', f.gpl.name);
        ok('.hex: 8 lines of 6 hex digits, CRLF after each', /^([0-9A-F]{6}\r\n){8}$/.test(f.hex.text));
        ok('.pal: JASC header, count 8, 8 "R G B" lines', /^JASC-PAL\r\n0100\r\n8\r\n(\d{1,3} \d{1,3} \d{1,3}\r\n){8}$/.test(f.pal.text));
        var o = only(state.recol, state.palette.map(function (e) { return e.rgb; }));
        ok('recolour with the extracted palette: every pixel is one of the 8', o.n === 6144 && o.bad === 0, o.bad + ' of ' + o.n + ' outside');
        setVal('target', 'greys');
        o = only(state.recol, P.builtIn('greys'));
        ok('recolour with Four greys: every pixel is one of the 4 greys', o.n === 6144 && o.bad === 0 && $('targetstrip').children.length === 4, o.bad + ' of ' + o.n + ' outside');
        // the recoloured canvas shows the same thing as the data, sampled at 30 points
        var k = state.scale, same = 0;
        for (var s = 0; s < 30; s++) { var x = (s * 37) % 96, y = (s * 23) % 64, i = (y * 96 + x) * 4, px = rctx.getImageData(Math.floor((x + 0.5) * k), Math.floor((y + 0.5) * k), 1, 1).data; if (px[0] === state.recol[i] && px[1] === state.recol[i + 1] && px[2] === state.recol[i + 2]) same++; }
        ok('the Recoloured view shows those pixels (30 sampled points)', same === 30, same + '/30 at ' + k + 'x');
        setVal('target', 'own');
        $('custom').value = '#ff0000, #00FF00 and 0000ff'; fire('custom', 'input');
        await new Promise(function (res) { setTimeout(res, 250); });
        o = only(state.recol, [[255, 0, 0], [0, 255, 0], [0, 0, 255]]);
        ok('your own palette from typed hex codes: 3 read, every pixel one of them', !$('own').hidden && state.targetPal.length === 3 && o.bad === 0 && /Read 3 colours \(hex list\)/.test($('owninfo').textContent), $('owninfo').textContent);
        $('custom').value = 'GIMP Palette\nName: t\nColumns: 2\n#\n 20  18  24\tdark\n239 230 210\tlight\n'; fire('custom', 'input');
        await new Promise(function (res) { setTimeout(res, 250); });
        ok('pasting a .gpl file\'s text reads it as GIMP .gpl with 2 colours', state.targetPal.length === 2 && state.ownFormat === 'GIMP .gpl' && state.targetPal[1].join() === '239,230,210', $('owninfo').textContent);
        $('custom').value = 'nothing here'; fire('custom', 'input');
        await new Promise(function (res) { setTimeout(res, 250); });
        ok('break arm: text with no colours gives no recolour and says why', state.recol === null && $('dl-png').disabled && /no 6 digit hex/.test($('owninfo').textContent), $('owninfo').textContent);
        setVal('target', 'extracted');
        var png = await recolouredPng();
        ok('the recoloured PNG is made (image/png)', png.type === 'image/png' && png.size > 100, png.size + ' bytes');
        ok('no horizontal page scroll', document.documentElement.scrollWidth <= window.innerWidth, document.documentElement.scrollWidth + ' <= ' + window.innerWidth);
        var unl = Array.prototype.filter.call(document.querySelectorAll('input, select, textarea'), function (el) { return !(el.labels && el.labels.length) && !el.getAttribute('aria-label'); }).map(function (el) { return el.id; });
        ok('every input, select and text box has a label', unl.length === 0, unl.join(',') || 'all labelled');
        var res = performance.getEntriesByType('resource').map(function (e) { return e.name; }), foreign = res.filter(function (u) { return u.indexOf(location.origin) !== 0; });
        ok('no request left this page\'s own folder', foreign.length === 0, res.length + ' requests, ' + foreign.length + ' elsewhere');
        setVal('n', 16);
      } catch (err) { ok('self test ran without an exception', false, String(err && err.stack || err)); }
      var pass = checks.length > 0 && checks.every(function (c) { return c.ok; });
      $('selftest-out').textContent = JSON.stringify({ pass: pass, passed: checks.filter(function (c) { return c.ok; }).length, total: checks.length, checks: checks });
    })();
  }
})();
