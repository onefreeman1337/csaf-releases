/* Sprite Sheet Previewer app - Core Systems Asset Factory. The page around core.js: open a sheet, cut it into frames,
 * play them, show the sheet with its grid, print engine settings, zip the frames. No file ever leaves the browser. */
(function () {
  'use strict';
  var S = window.SSP;
  var $ = function (id) { return document.getElementById(id); };

  var state = {
    img: null, w: 0, h: 0, fileName: 'sheet.png', by: 'size', grid: null, first: 0, last: 0, mode: 'loop', fps: 10,
    seq: [0], step: 0, playing: true, t0: 0, stepAtT0: 0, zoom: 'fit', bg: 'checker', bgc: '#3a5a40', onion: false, smooth: false,
    sheetScale: 1, scale: 1,
  };
  window.SSP_APP = { state: state };

  var anim = $('anim'), actx = anim.getContext('2d'), sheet = $('sheet'), sctx = sheet.getContext('2d');
  var num = function (id) { var v = $(id).value; return v === '' ? NaN : Number(v); };
  function setStatus(text, kind) { var s = $('status'); s.textContent = text || ''; s.className = 'status' + (kind ? ' ' + kind : ''); }

  // ---------------------------------------------------------------- loading
  function useRGBA(w, h, data, name) {
    var c = document.createElement('canvas'); c.width = w; c.height = h;
    var cx = c.getContext('2d'), id = cx.createImageData(w, h); id.data.set(data); cx.putImageData(id, 0, 0);
    state.img = c; state.w = w; state.h = h; state.fileName = name;
    $('fileinfo').textContent = name + ' · ' + w + ' x ' + h + ' px';
  }
  function loadDemo() {
    var d = S.demoSheet();
    useRGBA(d.w, d.h, d.data, d.name);
    setFields({ fw: d.fw, fh: d.fh, cols: d.cols, rows: d.rows, ox: 0, oy: 0, sx: 0, sy: 0 });
    selectBy('size', false);
    state.fps = d.fps; $('fps').value = d.fps;
    recompute({ resetRange: true });
    setStatus('Demo sheet loaded: 8 frames of a hopping slime, 32 x 32 each.');
    restart();
  }
  function loadFile(file) {
    if (!file) return;
    if (!/^image\//.test(file.type || '') && !/\.(png|gif|webp|bmp|jpe?g)$/i.test(file.name || '')) { setStatus('That file is not an image. Open a PNG sprite sheet.', 'err'); return; }
    var url = URL.createObjectURL(file), im = new Image();
    im.onload = function () {
      var w = im.naturalWidth, h = im.naturalHeight;
      if (w > 8192 || h > 8192) { URL.revokeObjectURL(url); setStatus('That image is ' + w + ' x ' + h + ' px. Use one up to 8192 px on each side.', 'err'); return; }
      var c = document.createElement('canvas'); c.width = w; c.height = h;
      var cx = c.getContext('2d'); cx.drawImage(im, 0, 0);
      URL.revokeObjectURL(url);
      useRGBA(w, h, cx.getImageData(0, 0, w, h).data, file.name || 'sheet.png');
      // a first guess: square frames as tall as the sheet when it is a single row, else keep the current size if it divides the sheet
      var fw = num('fw'), fh = num('fh');
      if (!(fw > 0 && fh > 0 && w % fw === 0 && h % fh === 0)) { fh = h <= w ? h : w; fw = fh; if (w % fw) { fw = w; } }
      setFields({ fw: fw, fh: fh, ox: 0, oy: 0, sx: 0, sy: 0 });
      selectBy('size', false);
      recompute({ resetRange: true });
      setStatus('Sheet loaded. Set the frame size, or switch to columns and rows.');
      restart();
    };
    im.onerror = function () { URL.revokeObjectURL(url); setStatus('The browser could not read that image.', 'err'); };
    im.src = url;
  }
  function setFields(f) { Object.keys(f).forEach(function (k) { $(k).value = f[k]; }); }

  // ---------------------------------------------------------------- the grid
  function selectBy(by, andCompute) {
    state.by = by; $('by-size').checked = by === 'size'; $('by-count').checked = by === 'count';
    $('f-size').hidden = by !== 'size'; $('f-count').hidden = by !== 'count';
    if (andCompute) recompute({});
  }
  function recompute(opts) {
    if (!state.img) return;
    var g = state.by === 'size'
      ? S.gridBySize(state.w, state.h, num('fw'), num('fh'), num('ox'), num('oy'), num('sx'), num('sy'))
      : S.gridByCount(state.w, state.h, num('cols'), num('rows'), num('ox'), num('oy'), num('sx'), num('sy'));
    if (!g.ok) {
      $('gridinfo').textContent = '';
      setStatus('Cannot cut the sheet: ' + g.errors.join('; ') + '.', 'err');
      state.grid = null; drawSheet(); drawFrame(); return;
    }
    state.grid = g;
    if (state.by === 'size') { $('cols').value = g.cols; $('rows').value = g.rows; } else { $('fw').value = g.fw; $('fh').value = g.fh; }
    if (opts.resetRange) { state.first = 0; state.last = g.count - 1; }
    state.first = Math.max(0, Math.min(g.count - 1, state.first)); state.last = Math.max(0, Math.min(g.count - 1, state.last));
    $('first').value = state.first; $('last').value = state.last; $('first').max = $('last').max = g.count - 1;
    state.seq = S.sequence(state.first, state.last, state.mode);
    if (state.step >= state.seq.length) state.step = 0;
    var left = [];
    if (g.leftoverX) left.push(g.leftoverX + ' px left over on the right');
    if (g.leftoverY) left.push(g.leftoverY + ' px left over at the bottom');
    $('gridinfo').innerHTML = '<b>' + g.count + '</b> frames: <b>' + g.cols + '</b> x <b>' + g.rows + '</b> of <b>' + g.fw + ' x ' + g.fh + '</b> px' + (left.length ? '. ' + left.join(', ') : '');
    if (/^Cannot cut/.test($('status').textContent)) setStatus('');
    drawSheet(); drawFrame(); renderCodes();
  }

  // ---------------------------------------------------------------- playing
  function restart() { state.t0 = performance.now(); state.stepAtT0 = state.step; }
  function tick(now) {
    if (state.playing && state.grid && state.seq.length) {
      var s = (state.stepAtT0 + S.stepAt(now - state.t0, state.fps, state.seq.length)) % state.seq.length;
      if (s !== state.step) { state.step = s; drawFrame(); drawSheet(); }
    }
    requestAnimationFrame(tick);
  }
  function setPlaying(p) { state.playing = p; $('play').textContent = p ? 'Pause' : 'Play'; if (p) restart(); }
  function stepBy(d) { setPlaying(false); var n = state.seq.length; state.step = ((state.step + d) % n + n) % n; drawFrame(); drawSheet(); }

  function frameScale() {
    var g = state.grid; if (!g) return 1;
    if (state.zoom !== 'fit') return Number(state.zoom);
    var box = $('player'), aw = Math.max(64, box.clientWidth - 24), ah = 320;
    var s = Math.min(aw / g.fw, ah / g.fh);
    return s >= 1 ? Math.max(1, Math.min(12, Math.floor(s))) : s;
  }
  function drawFrame() {
    var g = state.grid;
    var player = $('player');
    player.className = 'player' + (state.bg === 'checker' ? ' bg-checker' : '') + (state.smooth ? ' smooth' : '');
    player.style.background = state.bg === 'colour' ? state.bgc : '';
    if (!g) { anim.width = 1; anim.height = 1; $('readout').textContent = ''; return; }
    var s = frameScale(), w = Math.max(1, Math.round(g.fw * s)), h = Math.max(1, Math.round(g.fh * s));
    state.scale = s;
    if (anim.width !== w || anim.height !== h) { anim.width = w; anim.height = h; }
    actx.clearRect(0, 0, w, h);
    actx.imageSmoothingEnabled = state.smooth;
    var idx = state.seq[state.step], r;
    if (state.onion && state.seq.length > 1) {
      var prev = state.seq[(state.step - 1 + state.seq.length) % state.seq.length];
      r = S.frameRect(prev, g); actx.globalAlpha = 0.35; actx.drawImage(state.img, r.x, r.y, r.w, r.h, 0, 0, w, h); actx.globalAlpha = 1;
    }
    r = S.frameRect(idx, g);
    actx.drawImage(state.img, r.x, r.y, r.w, r.h, 0, 0, w, h);
    $('readout').innerHTML = 'frame <b>' + idx + '</b> · step ' + (state.step + 1) + ' of ' + state.seq.length + ' · ' + (Math.round(s * 100) / 100) + 'x';
  }

  // ---------------------------------------------------------------- the sheet view
  function drawSheet() {
    if (!state.img) return;
    var wrap = $('sheetwrap'), avail = Math.max(100, wrap.clientWidth - 18);
    var s = avail / state.w; s = s >= 1 ? Math.max(1, Math.min(4, Math.floor(s))) : s;
    state.sheetScale = s;
    var W = Math.max(1, Math.round(state.w * s)), H = Math.max(1, Math.round(state.h * s)), dpr = window.devicePixelRatio || 1;
    sheet.style.width = W + 'px'; sheet.style.height = H + 'px';
    if (sheet.width !== Math.round(W * dpr) || sheet.height !== Math.round(H * dpr)) { sheet.width = Math.round(W * dpr); sheet.height = Math.round(H * dpr); }
    var c = sctx; c.setTransform(dpr, 0, 0, dpr, 0, 0); c.clearRect(0, 0, W, H);
    c.imageSmoothingEnabled = false; c.drawImage(state.img, 0, 0, W, H);
    var g = state.grid; if (!g) return;
    var a = Math.min(state.first, state.last), b = Math.max(state.first, state.last), cur = state.seq[state.step];
    c.font = '600 10px Consolas, monospace'; c.textBaseline = 'top';
    for (var i = 0; i < g.count; i++) {
      var r = S.frameRect(i, g), x = r.x * s, y = r.y * s, fw = r.w * s, fh = r.h * s;
      if (i >= a && i <= b) { c.fillStyle = 'rgba(240, 169, 78, 0.09)'; c.fillRect(x, y, fw, fh); }
      c.strokeStyle = i >= a && i <= b ? 'rgba(240, 169, 78, 0.8)' : 'rgba(111, 220, 191, 0.55)'; c.lineWidth = 1;
      c.strokeRect(Math.round(x) + 0.5, Math.round(y) + 0.5, Math.round(fw) - 1, Math.round(fh) - 1);
      if (fw >= 18 && fh >= 14) {
        var label = String(i), tw = c.measureText(label).width;
        c.fillStyle = 'rgba(6, 9, 10, 0.75)'; c.fillRect(x + 1, y + 1, tw + 4, 12);
        c.fillStyle = i >= a && i <= b ? '#f0a94e' : '#6fdcbf'; c.fillText(label, x + 3, y + 2);
      }
    }
    if (cur != null && cur < g.count) { var rc = S.frameRect(cur, g); c.strokeStyle = '#ffffff'; c.lineWidth = 2; c.strokeRect(rc.x * s + 1, rc.y * s + 1, rc.w * s - 2, rc.h * s - 2); }
  }
  sheet.addEventListener('click', function (e) {
    var g = state.grid; if (!g) return;
    var rect = sheet.getBoundingClientRect(), s = state.sheetScale;
    var i = S.frameAt(Math.floor((e.clientX - rect.left) / s), Math.floor((e.clientY - rect.top) / s), g);
    if (i < 0) { setStatus('That spot is between frames.', 'warn'); return; }
    if (e.shiftKey) state.last = i; else { state.first = i; if (state.last < i) state.last = i; }
    state.step = 0; recompute({}); restart();
    setStatus('Frames ' + state.first + ' to ' + state.last + ' selected.');
  });

  // ---------------------------------------------------------------- engine text
  var CODE_TITLES = [['godotSprite', 'Godot 4: Sprite2D'], ['godotFrames', 'Godot 4: SpriteFrames'], ['unity', 'Unity: Sprite Editor slice'], ['rects', 'Frame rectangles']];
  function renderCodes() {
    var host = $('codes'), g = state.grid; if (!g) return;
    var t = S.engineText(g, { first: state.first, last: state.last, fps: state.fps, fileName: state.fileName });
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

  // ---------------------------------------------------------------- zip of frames
  function framePng(i) {
    var g = state.grid, r = S.frameRect(i, g), c = document.createElement('canvas'); c.width = r.w; c.height = r.h;
    var cx = c.getContext('2d');
    cx.putImageData(state.img.getContext('2d').getImageData(r.x, r.y, r.w, r.h), 0, 0);
    return new Promise(function (res, rej) {
      c.toBlob(function (b) { if (!b) { rej(new Error('the browser made no PNG for frame ' + i)); return; } b.arrayBuffer().then(function (ab) { res(new Uint8Array(ab)); }, rej); }, 'image/png');
    });
  }
  function buildZip() {
    var g = state.grid; if (!g) return Promise.reject(new Error('no frames'));
    var a = Math.min(state.first, state.last), b = Math.max(state.first, state.last), list = [];
    for (var i = a; i <= b; i++) list.push(i);
    var digits = Math.max(3, String(g.count - 1).length);
    return list.reduce(function (p, i) {
      return p.then(function (acc) { return framePng(i).then(function (bytes) { acc.push({ name: S.frameFileName(state.fileName, i, digits), data: bytes }); return acc; }); });
    }, Promise.resolve([])).then(function (entries) {
      return { bytes: S.zipStore(entries, new Date()), count: entries.length, name: S.safeName(state.fileName).replace(/\.[^.]*$/, '').replace(/ /g, '_') + '_frames_' + a + '-' + b + '.zip' };
    });
  }
  $('zip').addEventListener('click', function () {
    $('zipinfo').textContent = 'Making the zip...';
    buildZip().then(function (z) {
      var url = URL.createObjectURL(new Blob([z.bytes], { type: 'application/zip' })), a = document.createElement('a');
      a.href = url; a.download = z.name; document.body.appendChild(a); a.click(); a.remove();
      setTimeout(function () { URL.revokeObjectURL(url); }, 4000);
      $('zipinfo').textContent = z.name + ': ' + z.count + ' PNG' + (z.count === 1 ? '' : 's') + ', ' + Math.max(1, Math.round(z.bytes.length / 1024)) + ' KB';
    }, function (err) { $('zipinfo').textContent = 'Could not make the zip: ' + (err && err.message || err); });
  });
  window.SSP_APP.buildZip = buildZip;

  // ---------------------------------------------------------------- wiring
  $('file').addEventListener('change', function (e) { loadFile(e.target.files && e.target.files[0]); e.target.value = ''; });
  $('demo').addEventListener('click', loadDemo);
  $('by-size').addEventListener('change', function () { if ($('by-size').checked) selectBy('size', true); });
  $('by-count').addEventListener('change', function () { if ($('by-count').checked) selectBy('count', true); });
  ['fw', 'fh', 'cols', 'rows', 'ox', 'oy', 'sx', 'sy'].forEach(function (id) { $(id).addEventListener('input', function () { recompute({ resetRange: true }); restart(); }); });
  ['first', 'last'].forEach(function (id) {
    $(id).addEventListener('input', function () {
      var v = num(id); if (!(v >= 0)) return;
      state[id] = Math.round(v); state.step = 0; recompute({}); restart();
      setStatus('Frames ' + state.first + ' to ' + state.last + ' selected' + (state.first > state.last ? ', playing backwards.' : '.'));
    });
    $(id).addEventListener('change', function () { $(id).value = state[id]; });
  });
  Array.prototype.forEach.call(document.querySelectorAll('input[name=mode]'), function (r) { r.addEventListener('change', function () { if (r.checked) { state.mode = r.value; state.step = 0; recompute({}); restart(); } }); });
  function showFps() { var v = Number($('fps').value); state.fps = v; $('fps-out').textContent = v + ' FPS'; $('fps').style.setProperty('--p', ((v - 1) / 59 * 100) + '%'); }
  $('fps').addEventListener('input', function () { showFps(); restart(); renderCodes(); });
  $('play').addEventListener('click', function () { setPlaying(!state.playing); });
  $('prev').addEventListener('click', function () { stepBy(-1); });
  $('next').addEventListener('click', function () { stepBy(1); });
  $('zoom').addEventListener('change', function () { state.zoom = $('zoom').value; drawFrame(); });
  $('bg').addEventListener('change', function () { state.bg = $('bg').value; $('bgc-wrap').hidden = state.bg !== 'colour'; drawFrame(); });
  $('bgc').addEventListener('input', function () { state.bgc = $('bgc').value; drawFrame(); });
  $('onion').addEventListener('change', function () { state.onion = $('onion').checked; drawFrame(); });
  $('smooth').addEventListener('change', function () { state.smooth = $('smooth').checked; drawFrame(); });
  document.addEventListener('keydown', function (e) {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    var tag = (e.target && e.target.tagName) || '';
    if (tag === 'INPUT' || tag === 'SELECT' || tag === 'TEXTAREA' || tag === 'BUTTON' || tag === 'A') return;
    if (e.key === ' ') { e.preventDefault(); setPlaying(!state.playing); }
    else if (e.key === 'ArrowLeft') { e.preventDefault(); stepBy(-1); }
    else if (e.key === 'ArrowRight') { e.preventDefault(); stepBy(1); }
  });
  ['dragenter', 'dragover'].forEach(function (ev) { document.addEventListener(ev, function (e) { e.preventDefault(); $('sheetwrap').classList.add('over'); }); });
  ['dragleave', 'dragend'].forEach(function (ev) { document.addEventListener(ev, function (e) { if (e.target === document.documentElement) $('sheetwrap').classList.remove('over'); }); });
  document.addEventListener('drop', function (e) { e.preventDefault(); $('sheetwrap').classList.remove('over'); loadFile(e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0]); });
  var resizeT = 0;
  window.addEventListener('resize', function () { clearTimeout(resizeT); resizeT = setTimeout(function () { drawSheet(); drawFrame(); }, 80); });

  loadDemo(); showFps();
  requestAnimationFrame(tick);
  window.SSP_APP.ready = true;

  // ---------------------------------------------------------------- self test: ?selftest=1 drives the real controls and writes the result into #selftest-out
  if (/[?&]selftest=1\b/.test(location.search)) {
    var checks = [], ok = function (name, cond, got) { checks.push({ name: name, ok: !!cond, got: got }); };
    var fire = function (id, type) { $(id).dispatchEvent(new Event(type, { bubbles: true })); };
    var setVal = function (id, v) { $(id).value = v; fire(id, 'input'); fire(id, 'change'); };
    var wait = function (ms) { return new Promise(function (r) { setTimeout(r, ms); }); };
    var srcPx = function (x, y) { return Array.from(state.img.getContext('2d').getImageData(x, y, 1, 1).data).join(); };
    var animPx = function (x, y) { return Array.from(actx.getImageData(x, y, 1, 1).data).join(); };
    (async function () {
      try {
        var g = state.grid;
        ok('demo sheet: 128 x 64 cut into 4 x 2 frames of 32 x 32', state.w === 128 && state.h === 64 && g.cols === 4 && g.rows === 2 && g.count === 8 && g.fw === 32, g.cols + 'x' + g.rows + ' of ' + g.fw + 'x' + g.fh);
        ok('the range starts as all 8 frames, looping', state.first === 0 && state.last === 7 && state.seq.length === 8, state.seq.join(','));
        var s0 = state.step; await wait(450);
        ok('it plays: the step moved within 450 ms at 10 FPS', state.playing && state.step !== s0, 'from ' + s0 + ' to ' + state.step);
        // pause on frame 2 and compare the big preview with the sheet, pixel for pixel, at 24 opaque points
        $('play').click(); state.step = 2; drawFrame();
        var r = S.frameRect(2, state.grid), sc = state.scale, same = 0, tried = 0;
        for (var y = 0; y < 32 && tried < 24; y += 3) for (var x = 0; x < 32 && tried < 24; x += 3) {
          if (state.img.getContext('2d').getImageData(r.x + x, r.y + y, 1, 1).data[3] !== 255) continue;
          tried++; if (animPx(Math.floor((x + 0.5) * sc), Math.floor((y + 0.5) * sc)) === srcPx(r.x + x, r.y + y)) same++;
        }
        ok('paused on frame 2: the preview matches the sheet pixel for pixel', !state.playing && tried >= 20 && same === tried, same + '/' + tried + ' points at ' + sc + 'x');
        $('next').click();
        ok('the Next button steps to frame 3', state.seq[state.step] === 3, 'frame ' + state.seq[state.step]);
        $('mode-pingpong').click();
        ok('Ping pong plays 0..7..1: 14 steps', state.seq.length === 14 && state.seq.join(',') === '0,1,2,3,4,5,6,7,6,5,4,3,2,1', state.seq.join(','));
        $('mode-loop').click();
        // columns and rows
        $('by-count').click(); setVal('cols', 8); setVal('rows', 1);
        ok('Columns and rows 8 x 1 gives 8 frames of 16 x 64', state.grid.count === 8 && state.grid.fw === 16 && state.grid.fh === 64 && $('fw').value === '16', state.grid.fw + 'x' + state.grid.fh);
        $('by-size').click(); setVal('fw', 32); setVal('fh', 32);
        // break arm: frame width 0
        setVal('fw', 0);
        ok('break arm: frame width 0 is refused with a reason', state.grid === null && /frame width/.test($('status').textContent), $('status').textContent);
        setVal('fw', 32);
        ok('a valid width clears the error', state.grid && state.grid.count === 8 && !/Cannot cut/.test($('status').textContent), $('status').textContent || 'no status');
        setVal('sx', 2);
        ok('spacing 2: 3 columns fit, and the Godot Sprite2D card says hframes cannot skip spacing', state.grid.cols === 3 && /cannot skip/.test(state.codes.godotSprite) && /Separation: 2 x 0/.test(state.codes.godotFrames) && /Padding: X 2  Y 0/.test(state.codes.unity), state.grid.cols + ' cols');
        setVal('sx', 0); setVal('ox', 0);
        ok('Godot Sprite2D: hframes 4, vframes 2 on the clean demo sheet', /hframes = 4\n/.test(state.codes.godotSprite) && /vframes = 2\n/.test(state.codes.godotSprite) && !/region_rect/.test(state.codes.godotSprite), state.codes.godotSprite.split('\n').slice(2, 4).join(' | '));
        // click frames on the sheet view
        var rect = sheet.getBoundingClientRect(), ss = state.sheetScale, f5 = S.frameRect(5, state.grid), f6 = S.frameRect(6, state.grid);
        sheet.dispatchEvent(new MouseEvent('click', { bubbles: true, clientX: rect.left + (f5.x + 10) * ss, clientY: rect.top + (f5.y + 10) * ss }));
        sheet.dispatchEvent(new MouseEvent('click', { bubbles: true, shiftKey: true, clientX: rect.left + (f6.x + 10) * ss, clientY: rect.top + (f6.y + 10) * ss }));
        ok('click frame 5 then Shift and click frame 6 sets the range 5 to 6', state.first === 5 && state.last === 6 && $('first').value === '5' && $('last').value === '6', state.first + '..' + state.last);
        var z = await buildZip(), b = z.bytes, dv = new DataView(b.buffer, b.byteOffset, b.byteLength);
        var eocd = b.length - 22, entries = dv.getUint16(eocd + 10, true), cdOff = dv.getUint32(eocd + 16, true);
        ok('the zip has 2 PNG entries and a valid end record', dv.getUint32(0, true) === 0x04034b50 && dv.getUint32(eocd, true) === 0x06054b50 && entries === 2 && dv.getUint32(cdOff, true) === 0x02014b50 && z.name === 'csaf_demo_slime_frames_5-6.zip', z.name + ', ' + b.length + ' bytes, ' + entries + ' entries');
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
