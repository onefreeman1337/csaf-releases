/* SFX Maker app - Core Systems Asset Factory. The page around engine.js: controls, waveform, playback, WAV download. */
(function () {
  'use strict';
  var E = window.SFXM;
  var COLORS = { ui: '#5ad1ff', pickup: '#ffd34d', impact: '#ff6b5a', door: '#e0a46a', step: '#7ee081', magic: '#c39bff' };
  var INK = { ui: '#06202f', pickup: '#2a2000', impact: '#2c0703', door: '#2a1503', step: '#062408', magic: '#1c0a33' };
  var ICONS = {
    ui: '<svg viewBox="0 0 24 24"><path d="M5 3l13 8-6 1.5L9 19z" fill="currentColor"/><path d="M14 15l4 5" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>',
    pickup: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" stroke-width="2.4"/><path d="M12 7.5v9M9.5 10h4a1.8 1.8 0 0 1 0 3.6h-3" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
    impact: '<svg viewBox="0 0 24 24"><path d="M12 2l2.2 6.2L20 6l-3.2 5.3L22 14l-6.3.6L16 21l-4-4.6L8 21l.3-6.4L2 14l5.2-2.7L4 6l5.8 2.2z" fill="currentColor"/></svg>',
    door: '<svg viewBox="0 0 24 24"><path d="M5 21V4a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v17" fill="none" stroke="currentColor" stroke-width="2"/><path d="M5 21h14" stroke="currentColor" stroke-width="2"/><path d="M8 5.5l7 1.6V19L8 20z" fill="currentColor" opacity=".85"/><circle cx="13.3" cy="12.5" r="1" fill="#0d1020"/></svg>',
    step: '<svg viewBox="0 0 24 24"><ellipse cx="8" cy="9" rx="3.2" ry="5" fill="currentColor"/><ellipse cx="8" cy="17.5" rx="2.6" ry="2.3" fill="currentColor"/><ellipse cx="16" cy="5.5" rx="3" ry="4.4" fill="currentColor" opacity=".7"/><ellipse cx="16" cy="13" rx="2.4" ry="2" fill="currentColor" opacity=".7"/></svg>',
    magic: '<svg viewBox="0 0 24 24"><path d="M12 2l1.8 5.6L19.5 9l-5.7 1.4L12 16l-1.8-5.6L4.5 9l5.7-1.4z" fill="currentColor"/><path d="M18.5 14l.9 2.6 2.6.9-2.6.9-.9 2.6-.9-2.6-2.6-.9 2.6-.9zM5.5 15l.7 1.8 1.8.7-1.8.7-.7 1.8-.7-1.8-1.8-.7 1.8-.7z" fill="currentColor" opacity=".8"/></svg>',
  };

  var state = { family: 'ui', params: {}, seeds: {}, current: null, plays: 0, downloads: 0, lastError: null };
  E.FAMILIES.forEach(function (f) { state.params[f.id] = E.defaults(f.id); state.seeds[f.id] = 1; });
  window.SFXM_APP = { state: state };

  var $ = function (id) { return document.getElementById(id); };
  var fams = $('fams'), types = $('types'), sliders = $('sliders'), blurb = $('blurb'), readout = $('readout');
  var canvas = $('wave'), ctx = canvas.getContext('2d');

  // ---- audio ----
  var ac = null, src = null, playStart = 0, raf = 0;
  function audio() {
    if (!ac) { var AC = window.AudioContext || window.webkitAudioContext; if (AC) ac = new AC(); }
    if (ac && ac.state === 'suspended') ac.resume();
    return ac;
  }
  function play() {
    var r = state.current; if (!r) return;
    var a = audio(); if (!a) { state.lastError = 'no Web Audio in this browser'; return; }
    try { if (src) src.stop(); } catch (e) { /* already stopped */ }
    var buf = a.createBuffer(1, r.samples.length, r.sampleRate);
    var ch = buf.getChannelData(0);
    for (var i = 0; i < r.samples.length; i++) ch[i] = r.samples[i];
    src = a.createBufferSource(); src.buffer = buf; src.connect(a.destination);
    src.start(); playStart = a.currentTime; state.plays++;
    var b = $('play'); b.classList.remove('playing'); void b.offsetWidth; b.classList.add('playing');
    cancelAnimationFrame(raf); raf = requestAnimationFrame(tick);
  }
  function tick() {
    var r = state.current; if (!r || !ac) return;
    var t = (ac.currentTime - playStart) / r.durationSec;
    draw(t < 1 ? t : null);
    if (t < 1) raf = requestAnimationFrame(tick);
  }

  // ---- render ----
  function renderNow(andPlay) {
    var f = state.family;
    try {
      state.current = E.render(f, state.params[f], state.seeds[f]);
      state.lastError = null;
    } catch (e) { state.lastError = String(e && e.message || e); state.current = null; }
    draw(null); showReadout();
    if (andPlay) play();
  }
  function showReadout() {
    var r = state.current;
    if (!r) { readout.innerHTML = '<span>Could not make this sound. Try another setting.</span>'; return; }
    readout.innerHTML = '<span>length <b>' + r.durationSec.toFixed(2) + ' s</b></span><span>peak <b>' + r.peakDb.toFixed(1) +
      ' dB</b></span><span>take <b>#' + r.seed + '</b></span><span>file <b>' + E.fileName(r.family, r.params, r.seed) + '</b></span>';
  }
  function draw(playhead) {
    var dpr = window.devicePixelRatio || 1, w = canvas.clientWidth || 560, h = canvas.clientHeight || 200;
    if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) { canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr); }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);
    var col = COLORS[state.family], mid = h / 2, r = state.current;
    ctx.strokeStyle = '#ffffff18'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(0, mid + 0.5); ctx.lineTo(w, mid + 0.5); ctx.stroke();
    if (!r) return;
    var s = r.samples, n = s.length, cols = Math.max(1, Math.floor(w)), per = n / cols, amp = (h / 2 - 8) / Math.pow(10, -1.5 / 20);
    var g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, col); g.addColorStop(0.5, '#ffffff'); g.addColorStop(1, col);
    ctx.fillStyle = g; ctx.globalAlpha = 0.95;
    for (var x = 0; x < cols; x++) {
      var a = Math.floor(x * per), b = Math.min(n, Math.floor((x + 1) * per) + 1), lo = 0, hi = 0;
      for (var i = a; i < b; i++) { var v = s[i]; if (v < lo) lo = v; if (v > hi) hi = v; }
      var y0 = mid - hi * amp, y1 = mid - lo * amp;
      ctx.fillRect(x, y0, 1, Math.max(1, y1 - y0));
    }
    ctx.globalAlpha = 1;
    ctx.shadowColor = col; ctx.shadowBlur = 12; ctx.strokeStyle = col; ctx.globalAlpha = 0.35;
    ctx.strokeRect(0.5, 0.5, w - 1, h - 1); ctx.shadowBlur = 0; ctx.globalAlpha = 1;
    // time ruler
    ctx.fillStyle = '#8e97c4'; ctx.font = '10px Consolas, monospace';
    var step = r.durationSec > 2 ? 0.5 : (r.durationSec > 0.6 ? 0.1 : (r.durationSec > 0.2 ? 0.05 : 0.01));
    var lastLabel = -1e9;
    for (var k = 1; k * step < r.durationSec; k++) {
      var t = k * step, px = t / r.durationSec * w; // ticks by integer count, so 10 x 0.1 is exactly 1 s, never "1000 ms"
      ctx.fillRect(px, h - 6, 1, 6);
      var label = Math.round(t * 1000) < 1000 ? Math.round(t * 1000) + ' ms' : t.toFixed(1) + ' s';
      var lw = ctx.measureText(label).width;
      if (px + 3 + lw < w - 2 && px - lastLabel >= lw + 14) { ctx.fillText(label, px + 3, h - 8); lastLabel = px; } // labels never overlap
    }
    if (playhead != null) { ctx.fillStyle = '#ffffff'; ctx.fillRect(playhead * w, 0, 2, h); }
  }

  // ---- building the controls ----
  function setAccent() {
    var root = document.documentElement.style;
    root.setProperty('--accent', COLORS[state.family]); root.setProperty('--accent-ink', INK[state.family]);
  }
  function buildFamilies() {
    fams.innerHTML = '';
    E.FAMILIES.forEach(function (f) {
      var b = document.createElement('button');
      b.className = 'fam'; b.type = 'button'; b.dataset.family = f.id; b.setAttribute('role', 'tab');
      b.style.setProperty('--fc', COLORS[f.id]);
      b.innerHTML = ICONS[f.id] + '<span>' + f.name + '</span><span class="k">' + f.key + '</span>';
      b.addEventListener('click', function () { selectFamily(f.id, true); });
      fams.appendChild(b);
    });
  }
  function buildPanel() {
    var fam = E.FAMILIES.filter(function (f) { return f.id === state.family; })[0];
    var p = state.params[fam.id];
    blurb.textContent = fam.blurb;
    types.innerHTML = '';
    fam.types.forEach(function (t) {
      var b = document.createElement('button');
      b.className = 'type'; b.type = 'button'; b.dataset.type = t.id; b.setAttribute('role', 'radio');
      b.setAttribute('aria-checked', String(p.type === t.id)); b.textContent = t.name;
      b.addEventListener('click', function () { selectType(t.id, true); });
      types.appendChild(b);
    });
    sliders.innerHTML = '';
    fam.controls.forEach(function (c) {
      var row = document.createElement('div'); row.className = 'sl';
      var id = 'c-' + c.id;
      row.innerHTML = '<label for="' + id + '">' + c.label + '</label><input type="range" id="' + id + '" min="0" max="100" step="1" value="' + p[c.id] +
        '" data-control="' + c.id + '"><span class="val">' + p[c.id] + '</span><div class="ends"><span>' + c.lo + '</span><span>' + c.hi + '</span></div>';
      var inp = row.querySelector('input'), val = row.querySelector('.val');
      inp.style.setProperty('--p', p[c.id] + '%');
      inp.addEventListener('input', function () {
        state.params[state.family][c.id] = Number(inp.value); val.textContent = inp.value; inp.style.setProperty('--p', inp.value + '%');
        renderNow(false);
      });
      inp.addEventListener('change', function () { renderNow(true); });
      sliders.appendChild(row);
    });
  }
  function markFamily() {
    Array.prototype.forEach.call(fams.children, function (b) { b.setAttribute('aria-selected', String(b.dataset.family === state.family)); });
  }
  function selectFamily(id, andPlay) {
    if (!E.FAMILIES.some(function (f) { return f.id === id; })) return;
    state.family = id; setAccent(); markFamily(); buildPanel(); renderNow(andPlay);
  }
  function selectType(id, andPlay) {
    var p = state.params[state.family]; p.type = id;
    Array.prototype.forEach.call(types.children, function (b) { b.setAttribute('aria-checked', String(b.dataset.type === id)); });
    renderNow(andPlay);
  }
  function stepType(dir) {
    var fam = E.FAMILIES.filter(function (f) { return f.id === state.family; })[0];
    var i = fam.types.findIndex(function (t) { return t.id === state.params[state.family].type; });
    selectType(fam.types[(i + dir + fam.types.length) % fam.types.length].id, true);
  }
  function doVary() {
    var f = state.family;
    var v = E.vary(f, state.params[f], state.seeds[f]);
    state.params[f] = v.params; state.seeds[f] = v.seed;
    buildPanel(); renderNow(true);
  }
  function wavBlob() {
    var r = state.current; if (!r) return null;
    return { blob: new Blob([E.encodeWav(r.samples)], { type: 'audio/wav' }), name: E.fileName(r.family, r.params, r.seed) };
  }
  function doDownload() {
    var w = wavBlob(); if (!w) return;
    var url = URL.createObjectURL(w.blob), a = document.createElement('a');
    a.href = url; a.download = w.name; document.body.appendChild(a); a.click(); a.remove();
    state.downloads++;
    setTimeout(function () { URL.revokeObjectURL(url); }, 4000);
  }
  function openWav(e) {
    e.preventDefault();
    var w = wavBlob(); if (!w) return;
    window.open(URL.createObjectURL(w.blob), '_blank', 'noopener');
  }

  // ---- wiring ----
  $('play').addEventListener('click', play);
  $('vary').addEventListener('click', doVary);
  $('download').addEventListener('click', doDownload);
  $('open-wav').addEventListener('click', openWav);
  document.addEventListener('keydown', function (e) {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    var tag = (e.target && e.target.tagName) || '';
    var k = e.key;
    if (k === ' ' || k === 'Enter') { if (tag === 'A') return; e.preventDefault(); play(); return; }
    if (k === 'v' || k === 'V') { doVary(); return; }
    if (k === 'd' || k === 'D') { doDownload(); return; }
    if (k === 'ArrowLeft' && tag !== 'INPUT') { e.preventDefault(); stepType(-1); return; }
    if (k === 'ArrowRight' && tag !== 'INPUT') { e.preventDefault(); stepType(1); return; }
    var fam = E.FAMILIES.filter(function (f) { return f.key === k; })[0];
    if (fam) selectFamily(fam.id, true);
  });
  window.addEventListener('resize', function () { draw(null); });

  buildFamilies(); selectFamily('ui', false);
  window.SFXM_APP.ready = true;
})();
