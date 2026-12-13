/* Nine Slice Tester app - Core Systems Asset Factory. The page around core.js: open an image, drag or type margins,
 * draw the stretched previews, print the engine numbers. Everything runs in this page; no file ever leaves the browser. */
(function () {
  'use strict';
  var N = window.NST;
  var $ = function (id) { return document.getElementById(id); };

  var state = {
    img: null, w: 0, h: 0, data: null, fileName: 'panel.png', margins: { left: 0, top: 0, right: 0, bottom: 0 },
    zoom: 2, smooth: false, mode: 'stretch', lines: true, backdrop: 'checker', custom: { w: 160, h: 72 },
    srcScale: 1, drag: null, hover: null,
  };
  window.NST_APP = { state: state };

  var srcCv = $('src'), srcCtx = srcCv.getContext('2d');
  var inputs = { left: $('m-left'), top: $('m-top'), right: $('m-right'), bottom: $('m-bottom') };
  var status = $('status');

  function setStatus(text, kind) { status.textContent = text || ''; status.className = 'status' + (kind ? ' ' + kind : ''); }

  // ---------------------------------------------------------------- loading
  function useRGBA(w, h, data, name) {
    var c = document.createElement('canvas'); c.width = w; c.height = h;
    var cx = c.getContext('2d'); var id = cx.createImageData(w, h); id.data.set(data); cx.putImageData(id, 0, 0);
    state.img = c; state.w = w; state.h = h; state.data = id.data; state.fileName = name;
    $('fileinfo').textContent = name + ' · ' + w + ' x ' + h + ' px';
  }
  function loadDemo() {
    var d = N.demoPanel();
    useRGBA(d.w, d.h, d.data, d.name);
    state.margins = d.margins;
    setStatus('Demo panel loaded. Its title band sits inside the top margin, so it never stretches taller.');
    renderAll(true);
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
      var data = cx.getImageData(0, 0, w, h).data;
      URL.revokeObjectURL(url);
      useRGBA(w, h, data, file.name || 'panel.png');
      var g = N.guessMargins(data, w, h);
      state.margins = g.margins;
      setStatus(g.found.x && g.found.y ? 'Margins guessed from the pixels: the longest run of identical columns and rows is the middle. Adjust if needed.'
        : 'No run of identical columns or rows was found on ' + (!g.found.x && !g.found.y ? 'either axis' : (g.found.x ? 'the vertical axis' : 'the horizontal axis')) + ', so that axis starts at a quarter of the image. Set the margins by hand.', 'warn');
      renderAll(true);
    };
    im.onerror = function () { URL.revokeObjectURL(url); setStatus('The browser could not read that image.', 'err'); };
    im.src = url;
  }

  // ---------------------------------------------------------------- the source view with its four guides
  function guidePos() { // guide positions in canvas css pixels
    var s = state.srcScale, m = state.margins;
    return { left: m.left * s, right: (state.w - m.right) * s, top: m.top * s, bottom: (state.h - m.bottom) * s };
  }
  function drawSource() {
    var box = $('drop'), avail = Math.max(120, box.clientWidth - 18), maxH = 380;
    var s = Math.min(avail / state.w, maxH / state.h);
    if (s >= 1) s = Math.max(1, Math.min(8, Math.floor(s)));
    state.srcScale = s;
    var dpr = window.devicePixelRatio || 1, cw = Math.max(1, Math.round(state.w * s)), ch = Math.max(1, Math.round(state.h * s));
    srcCv.style.width = cw + 'px'; srcCv.style.height = ch + 'px';
    srcCv.width = Math.round(cw * dpr); srcCv.height = Math.round(ch * dpr);
    var c = srcCtx; c.setTransform(dpr, 0, 0, dpr, 0, 0); c.clearRect(0, 0, cw, ch);
    c.imageSmoothingEnabled = false;
    c.drawImage(state.img, 0, 0, cw, ch);
    var g = guidePos();
    // shade the four margin strips lightly so the stretchable middle reads at a glance
    c.fillStyle = 'rgba(6, 9, 10, 0.28)';
    c.fillRect(0, 0, g.left, ch); c.fillRect(g.right, 0, cw - g.right, ch);
    c.fillRect(g.left, 0, g.right - g.left, g.top); c.fillRect(g.left, g.bottom, g.right - g.left, ch - g.bottom);
    ['left', 'right', 'top', 'bottom'].forEach(function (side) {
      var hot = state.drag === side || (!state.drag && state.hover === side);
      c.save();
      c.strokeStyle = hot ? '#f0a94e' : '#6fdcbf'; c.lineWidth = hot ? 2 : 1.25; c.setLineDash([4, 3]);
      c.beginPath();
      var v = Math.round(g[side]) + 0.5;
      if (side === 'left' || side === 'right') { c.moveTo(v, 0); c.lineTo(v, ch); } else { c.moveTo(0, v); c.lineTo(cw, v); }
      c.stroke(); c.restore();
    });
  }
  function pickGuide(x, y) {
    var g = guidePos(), best = null, bestD = 9;
    [['left', Math.abs(x - g.left)], ['right', Math.abs(x - g.right)], ['top', Math.abs(y - g.top)], ['bottom', Math.abs(y - g.bottom)]].forEach(function (p) {
      if (p[1] < bestD) { bestD = p[1]; best = p[0]; }
    });
    return best;
  }
  function localXY(e) { var r = srcCv.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; }
  srcCv.addEventListener('pointerdown', function (e) {
    var p = localXY(e), side = pickGuide(p.x, p.y);
    if (!side) return;
    state.drag = side; e.preventDefault();
    try { srcCv.setPointerCapture(e.pointerId); } catch (err) { /* a synthetic pointer has no capture */ }
    drawSource();
  });
  srcCv.addEventListener('pointermove', function (e) {
    var p = localXY(e), s = state.srcScale;
    if (!state.drag) {
      var h = pickGuide(p.x, p.y);
      srcCv.style.cursor = h ? (h === 'left' || h === 'right' ? 'col-resize' : 'row-resize') : 'default';
      if (h !== state.hover) { state.hover = h; drawSource(); }
      return;
    }
    var side = state.drag, v;
    if (side === 'left') v = Math.round(p.x / s);
    else if (side === 'right') v = state.w - Math.round(p.x / s);
    else if (side === 'top') v = Math.round(p.y / s);
    else v = state.h - Math.round(p.y / s);
    var next = N.moveGuide(state.margins, side, v, state.w, state.h);
    if (next[side] !== state.margins[side]) { state.margins = next; renderAll(false); }
  });
  function endDrag(e) {
    if (!state.drag) return;
    state.drag = null;
    try { srcCv.releasePointerCapture(e.pointerId); } catch (err) { /* nothing captured */ }
    renderAll(false);
  }
  srcCv.addEventListener('pointerup', endDrag);
  srcCv.addEventListener('pointercancel', endDrag);
  srcCv.addEventListener('pointerleave', function () { if (!state.drag && state.hover) { state.hover = null; drawSource(); } });

  // ---------------------------------------------------------------- typed margins
  N.SIDES.forEach(function (side) {
    var inp = inputs[side];
    function apply(rewrite) {
      if (inp.value === '' || !Number.isFinite(Number(inp.value))) { setStatus('Type a whole number for ' + side + '.', 'warn'); return; }
      var typed = Math.round(Number(inp.value));
      var next = N.moveGuide(state.margins, side, typed, state.w, state.h);
      state.margins = next;
      if (next[side] !== typed) setStatus(cap(side) + ' was capped at ' + next[side] + ' px so it stays inside the image and clear of the ' + opposite(side) + ' guide.', 'warn');
      else setStatus('');
      renderAll(rewrite);
    }
    inp.addEventListener('input', function () { apply(false); });
    inp.addEventListener('change', function () { apply(true); });
  });
  function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
  function opposite(s) { return { left: 'right', right: 'left', top: 'bottom', bottom: 'top' }[s]; }
  function syncInputs() {
    N.SIDES.forEach(function (s) {
      var inp = inputs[s];
      inp.value = state.margins[s];
      inp.max = (s === 'left' || s === 'right') ? state.w : state.h;
    });
  }

  // ---------------------------------------------------------------- previews
  function bgClass() { return 'cv bg-' + state.backdrop; }
  function draw9(cv, gw, gh) {
    var z = state.zoom, dw = gw * z, dh = gh * z;
    cv.width = dw; cv.height = dh;
    var c = cv.getContext('2d');
    c.clearRect(0, 0, dw, dh);
    c.imageSmoothingEnabled = state.smooth;
    var plan = N.drawPlan(state.w, state.h, state.margins, dw, dh, z, state.mode);
    plan.calls.forEach(function (k) { c.drawImage(state.img, k.sx, k.sy, k.sw, k.sh, k.dx, k.dy, k.dw, k.dh); });
    if (state.lines) {
      var L = N.layout(dw, dh, state.margins, z), xs = [L.rects[1].x, L.rects[2].x], ys = [L.rects[3].y, L.rects[6].y];
      c.save(); c.strokeStyle = 'rgba(111, 220, 191, 0.85)'; c.lineWidth = 1; c.setLineDash([3, 3]);
      xs.forEach(function (x) { if (x > 0 && x < dw) { c.beginPath(); c.moveTo(x + 0.5, 0); c.lineTo(x + 0.5, dh); c.stroke(); } });
      ys.forEach(function (y) { if (y > 0 && y < dh) { c.beginPath(); c.moveTo(0, y + 0.5); c.lineTo(dw, y + 0.5); c.stroke(); } });
      c.restore();
    }
    return plan;
  }
  function caption(name, gw, gh, plan) {
    var z = state.zoom;
    return '<b>' + name + '</b> ' + gw + ' x ' + gh + (z !== 1 ? ' at ' + z + 'x' : '') +
      (plan.squeezedX || plan.squeezedY ? ' <span class="sq">corners shrunk to fit</span>' : '');
  }
  function renderTargets() {
    var host = $('targets'), list = N.presets(state.margins);
    if (host.children.length !== list.length) {
      host.innerHTML = '';
      list.forEach(function (p) {
        var t = document.createElement('div'); t.className = 'target'; t.dataset.id = p.id;
        t.innerHTML = '<div class="' + bgClass() + '"><canvas aria-label="Your panel stretched to a ' + p.name.toLowerCase() + '"></canvas></div><p class="cap"></p>';
        host.appendChild(t);
      });
    }
    list.forEach(function (p, i) {
      var t = host.children[i], cv = t.querySelector('canvas');
      t.querySelector('.cv').className = bgClass();
      var plan = draw9(cv, p.w, p.h);
      t.querySelector('.cap').innerHTML = caption(p.name, p.w, p.h, plan);
    });
    var cw = Math.max(1, Math.min(2000, Math.round(Number($('cw').value) || state.custom.w)));
    var chh = Math.max(1, Math.min(2000, Math.round(Number($('ch').value) || state.custom.h)));
    state.custom = { w: cw, h: chh };
    $('custom-box').querySelector('.cv').className = bgClass();
    var plan = draw9($('custom-cv'), cw, chh);
    $('custom-cap').innerHTML = caption('Your size', cw, chh, plan);
  }

  // ---------------------------------------------------------------- engine numbers
  var CODE_TITLES = [['godotStyleBox', 'Godot 4: StyleBoxTexture'], ['godotNinePatch', 'Godot 4: NinePatchRect'], ['unity', 'Unity sprite border'], ['gamemaker', 'GameMaker nine slice'], ['css', 'CSS border-image']];
  function renderCodes() {
    var host = $('codes'), t = N.engineText(state.margins, { fileName: state.fileName, zoom: state.zoom, mode: state.mode });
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
    var text = $('code-' + b.dataset.key).textContent, done = function (ok) { $('copied').textContent = ok ? 'Copied: ' + b.getAttribute('data-key').replace(/[A-Z]/g, function (m) { return ' ' + m; }).toLowerCase() + '.' : 'Copy was blocked by the browser. Select the text and copy it by hand.'; };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(function () { done(true); }, function () { done(fallbackCopy(text)); });
    else done(fallbackCopy(text));
  });
  function fallbackCopy(text) {
    var ta = document.createElement('textarea'); ta.value = text; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.opacity = '0';
    document.body.appendChild(ta); ta.select(); var ok = false;
    try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
    ta.remove(); return ok;
  }

  // ---------------------------------------------------------------- everything
  function renderAll(rewriteInputs) {
    if (!state.img) return;
    var chk = N.checkMargins(state.margins, state.w, state.h);
    if (!chk.ok) setStatus(chk.errors.join('; ') + '.', 'err');
    else if (chk.warnings.length && !status.textContent) setStatus('Note: ' + chk.warnings.join('; ') + '.', 'warn');
    if (rewriteInputs || !state.drag) syncInputs();
    drawSource(); renderTargets(); renderCodes();
  }

  // ---------------------------------------------------------------- wiring
  $('file').addEventListener('change', function (e) { loadFile(e.target.files && e.target.files[0]); e.target.value = ''; });
  $('demo').addEventListener('click', loadDemo);
  $('guess').addEventListener('click', function () {
    var g = N.guessMargins(state.data, state.w, state.h);
    state.margins = g.margins;
    setStatus(g.found.x && g.found.y ? 'Guessed: the longest run of identical columns and rows is now the middle.' : 'Only part of the guess found identical lines; the rest starts at a quarter of the image.', g.found.x && g.found.y ? '' : 'warn');
    renderAll(true);
  });
  $('same').addEventListener('click', function () {
    var v = state.margins.left, m = { left: v, top: 0, right: 0, bottom: 0 };
    m = N.moveGuide(m, 'right', v, state.w, state.h); m = N.moveGuide(m, 'top', v, state.w, state.h); m = N.moveGuide(m, 'bottom', v, state.w, state.h);
    state.margins = m;
    setStatus(m.right === v && m.top === v && m.bottom === v ? 'All four margins set to ' + v + ' px.' : 'Some sides were capped so the guides stay inside the image.', m.right === v && m.top === v && m.bottom === v ? '' : 'warn');
    renderAll(true);
  });
  Array.prototype.forEach.call(document.querySelectorAll('input[name=smooth]'), function (r) { r.addEventListener('change', function () { state.smooth = r.value === 'smooth' && r.checked; renderAll(false); }); });
  Array.prototype.forEach.call(document.querySelectorAll('input[name=mode]'), function (r) { r.addEventListener('change', function () { if (r.checked) { state.mode = r.value; renderAll(false); } }); });
  $('zoom').addEventListener('change', function () { state.zoom = Number($('zoom').value) || 2; renderAll(false); });
  $('backdrop').addEventListener('change', function () { state.backdrop = $('backdrop').value; renderAll(false); });
  $('lines').addEventListener('change', function () { state.lines = $('lines').checked; renderAll(false); });
  $('cw').addEventListener('input', function () { renderTargets(); });
  $('ch').addEventListener('input', function () { renderTargets(); });
  var drop = $('drop');
  ['dragenter', 'dragover'].forEach(function (ev) { document.addEventListener(ev, function (e) { e.preventDefault(); drop.classList.add('over'); }); });
  ['dragleave', 'dragend'].forEach(function (ev) { document.addEventListener(ev, function (e) { if (e.target === document.documentElement || e.target === drop) drop.classList.remove('over'); }); });
  document.addEventListener('drop', function (e) { e.preventDefault(); drop.classList.remove('over'); var f = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0]; loadFile(f); });
  var resizeT = 0;
  window.addEventListener('resize', function () { clearTimeout(resizeT); resizeT = setTimeout(function () { renderAll(false); }, 80); });

  loadDemo();
  window.NST_APP.ready = true;

  // ---------------------------------------------------------------- self test: ?selftest=1 drives the real controls and writes the result into #selftest-out
  if (/[?&]selftest=1\b/.test(location.search)) {
    var checks = [];
    var ok = function (name, cond, got) { checks.push({ name: name, ok: !!cond, got: got }); };
    var px = function (cv, x, y) { var d = cv.getContext('2d').getImageData(x, y, 1, 1).data; return [d[0], d[1], d[2], d[3]]; };
    var srcPx = function (x, y) { var i = (y * state.w + x) * 4; return [state.data[i], state.data[i + 1], state.data[i + 2], state.data[i + 3]]; };
    var same = function (a, b) { return a.join() === b.join(); };
    try {
      ok('demo loaded 48x48 with margins 12/16/12/12', state.w === 48 && state.h === 48 && JSON.stringify(state.margins) === '{"left":12,"top":16,"right":12,"bottom":12}', state.w + 'x' + state.h + ' ' + JSON.stringify(state.margins));
      ok('inputs show the demo margins', inputs.left.value === '12' && inputs.top.value === '16' && inputs.right.value === '12' && inputs.bottom.value === '12', [inputs.left.value, inputs.top.value, inputs.right.value, inputs.bottom.value].join('/'));
      // drag the left guide 4 image pixels to the right with real pointer events
      var r = srcCv.getBoundingClientRect(), s = state.srcScale, gx = r.left + 12 * s, gy = r.top + 24 * s;
      var fire = function (type, x, y) { srcCv.dispatchEvent(new PointerEvent(type, { clientX: x, clientY: y, pointerId: 7, bubbles: true, isPrimary: true, button: 0, buttons: type === 'pointerup' ? 0 : 1 })); };
      fire('pointermove', gx, gy); fire('pointerdown', gx, gy); fire('pointermove', gx + 2 * s, gy); fire('pointermove', gx + 4 * s, gy); fire('pointerup', gx + 4 * s, gy);
      ok('dragging the left guide by 4 px sets left = 16', state.margins.left === 16 && inputs.left.value === '16', 'scale ' + s + ', left ' + state.margins.left + ', input ' + inputs.left.value);
      // the preview pixels: corner stud, title band and body at 2x, pixel perfect
      var btn = document.querySelector('.target[data-id="button"] canvas');
      var z = state.zoom, studOk = same(px(btn, 6 * z, 7 * z), srcPx(6, 7)), bandOk = same(px(btn, Math.floor(btn.width / 2), 5 * z), srcPx(24, 5));
      var bodyOk = same(px(btn, Math.floor(btn.width / 2), Math.floor(btn.height / 2)), srcPx(24, 30));
      var brOk = same(px(btn, btn.width - 1 - 6 * z, btn.height - 1 - 6 * z), srcPx(47 - 6, 47 - 6));
      ok('button preview: corner stud, title band, body and far corner match the source pixels', studOk && bandOk && bodyOk && brOk, { stud: studOk, band: bandOk, body: bodyOk, farCorner: brOk, size: btn.width + 'x' + btn.height });
      ok('Godot text follows the drag', /texture_margin_left = 16\b/.test(state.codes.godotStyleBox) && /patch_margin_left = 16\b/.test(state.codes.godotNinePatch), state.codes.godotStyleBox.split('\n')[3]);
      // type a value
      inputs.top.value = '20'; inputs.top.dispatchEvent(new Event('input', { bubbles: true })); inputs.top.dispatchEvent(new Event('change', { bubbles: true }));
      ok('typing top = 20 updates the state and every engine line', state.margins.top === 20 && /texture_margin_top = 20\b/.test(state.codes.godotStyleBox) && /Vector4\(16, 12, 12, 20\)/.test(state.codes.unity) && /_ns\.top = 20;/.test(state.codes.gamemaker) && /border-image-slice: 20 12 12 16 fill;/.test(state.codes.css), state.codes.unity.split('\n')[4]);
      // break arm: a value past the opposite guide must be capped, and the page must say so
      inputs.left.value = '999'; inputs.left.dispatchEvent(new Event('change', { bubbles: true }));
      ok('break arm: left = 999 is capped at 36 (48 - right 12) and the status says capped', state.margins.left === 36 && inputs.left.value === '36' && /capped/.test(status.textContent), state.margins.left + ' / "' + status.textContent + '"');
      var chk = N.checkMargins({ left: 40, top: 0, right: 12, bottom: 0 }, 48, 48);
      ok('break arm: checkMargins refuses left 40 + right 12 on a 48 px image', !chk.ok && /wider than the image/.test(chk.errors[0]), chk.errors.join('; '));
      // tile mode
      $('mode-tile').click();
      ok('Tile mode switches the CSS and Unity lines', state.mode === 'tile' && /border-image-repeat: repeat;/.test(state.codes.css) && /Draw Mode = Tiled/.test(state.codes.unity), state.mode);
      // guess
      $('guess').click();
      ok('Guess from pixels finds 9/16/9/9 on the demo', JSON.stringify(state.margins) === '{"left":9,"top":16,"right":9,"bottom":9}', JSON.stringify(state.margins));
      // page rules
      ok('no horizontal page scroll', document.documentElement.scrollWidth <= window.innerWidth, document.documentElement.scrollWidth + ' <= ' + window.innerWidth);
      var unlabelled = Array.prototype.filter.call(document.querySelectorAll('input, select'), function (el) { return !(el.labels && el.labels.length) && !el.getAttribute('aria-label'); }).map(function (el) { return el.id || el.name; });
      ok('every input and select has a label', unlabelled.length === 0, unlabelled.join(',') || 'all labelled');
      var res = performance.getEntriesByType('resource').map(function (e) { return e.name; }), foreign = res.filter(function (u) { return u.indexOf(location.origin) !== 0; });
      ok('no request left this page\'s own folder', foreign.length === 0, res.length + ' requests, ' + foreign.length + ' elsewhere');
    } catch (err) { ok('self test ran without an exception', false, String(err && err.stack || err)); }
    var pass = checks.length > 0 && checks.every(function (c) { return c.ok; });
    $('selftest-out').textContent = JSON.stringify({ pass: pass, passed: checks.filter(function (c) { return c.ok; }).length, total: checks.length, checks: checks });
  }
})();
