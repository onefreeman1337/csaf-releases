/*
 * SFX Maker engine - a small, self-contained procedural sound effect synthesiser.
 * Core Systems Asset Factory. Free tool; see LICENSE.txt beside index.html.
 *
 * Every sound is computed here from oscillators, noise, filters and decaying modes. There are no
 * samples, no recordings and no generative-audio model anywhere in this file.
 *
 * Runs unchanged in a browser (window.SFXM) and in Node (require), so the exact bytes a visitor
 * downloads can be rendered and checked outside the browser.
 *
 *   SFXM.FAMILIES                       six families, each with types and controls
 *   SFXM.render(familyId, params, seed) -> { samples: Float64Array, sampleRate, durationSec, peakDb }
 *   SFXM.encodeWav(samples)             -> Uint8Array (16-bit PCM mono WAV, 44.1 kHz)
 *   SFXM.vary(familyId, params, seed)   -> { params, seed } a nearby take
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.SFXM = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var SR = 44100;
  var TWO_PI = Math.PI * 2;
  var NYQ = SR / 2;

  // ---------- small helpers ----------

  // mulberry32: a deterministic generator returning [0, 1). (Unipolar on purpose; bipolar draws are written as 2u-1.)
  function rng(seed) {
    var a = (seed >>> 0) || 1;
    return function () {
      a = (a + 0x6D2B79F5) >>> 0;
      var t = a;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function ex(p, a, b) { return a * Math.pow(b / a, p); }          // exponential map of p in [0,1]
  function lin(p, a, b) { return a + (b - a) * p; }
  function jit(u, amt) { return 1 + (u() * 2 - 1) * amt; }          // 1 +/- amt
  function clamp01(v) { return v < 0 ? 0 : (v > 1 ? 1 : v); }
  function alloc(sec) { return new Float64Array(Math.ceil(sec * SR)); }

  // Envelope: linear rise over att seconds (a physical onset, never a step), then exponential decay with time constant tau.
  function adExp(att, tau) {
    return function (t) { return t < att ? t / att : Math.exp(-(t - att) / tau); };
  }
  // Length of an adExp event long enough that its own end (8 tau = -69.5 dB) sits below finish()'s -56 dB tail trim, so
  // no event is ever heard stopping. Every recipe buffer is sized so its longest setting ends inside it (audio_test asserts).
  function adLen(att, tau) { return att + 8 * tau; }

  // A band-limited partial list: the fundamental plus odd harmonics weighted by `bright` (0 = sine, 1 = square-like).
  // The waveform is DEFINED as band-limited to 0.45 x the sample rate, so the list is built for the highest frequency the
  // event will reach. tone() still refuses any partial that would fold, as a second guard where the frequency is used.
  function oddPartials(bright, fMax) {
    var list = [[1, 1]];
    for (var k = 3; k <= 15; k += 2) {
      if (k * fMax >= 0.45 * SR) break;
      if (bright > 0) list.push([k, bright / k]);
    }
    return list;
  }
  function sawPartials(fMax, maxK) {
    var list = [];
    for (var k = 1; k <= maxK; k++) {
      if (k * fMax >= 0.45 * SR) break;
      list.push([k, 1 / k]);
    }
    return list;
  }

  // An oscillator event: frequency glides f0 -> f1 (exponential, shaped by `curve`), partials summed, enveloped.
  function tone(out, t0, dur, f0, f1, curve, partials, env, amp) {
    var fMax = Math.max(f0, f1);
    for (var q = 0; q < partials.length; q++) {
      if (partials[q][0] * fMax >= NYQ) throw new Error('tone: partial ' + partials[q][0] + ' x ' + fMax.toFixed(1) + ' Hz folds above Nyquist');
    }
    if (!(f0 > 0) || !(f1 > 0)) throw new Error('tone: non-positive frequency ' + f0 + ' -> ' + f1);
    var i0 = Math.round(t0 * SR), n = Math.round(dur * SR), ph = 0, ratio = f1 / f0;
    for (var i = 0; i < n && i0 + i < out.length; i++) {
      var x = i / n;
      var f = f0 * Math.pow(ratio, curve === 1 ? x : Math.pow(x, curve));
      ph += f / SR; ph -= Math.floor(ph);
      var s = 0;
      for (var p = 0; p < partials.length; p++) s += partials[p][1] * Math.sin(TWO_PI * partials[p][0] * ph);
      out[i0 + i] += amp * s * env(i / SR, x);
    }
  }

  // Struck body: a sum of exponentially decaying sines. Each mode's PEAK is the amplitude written here (no resonator gain).
  function modes(out, t0, f0, ratios, amps, taus, amp) {
    var i0 = Math.round(t0 * SR), att = 0.0005;
    for (var m = 0; m < ratios.length; m++) {
      var f = f0 * ratios[m];
      if (f >= NYQ) throw new Error('modes: mode ' + m + ' at ' + f.toFixed(1) + ' Hz folds above Nyquist');
      var n = Math.round(adLen(att, taus[m]) * SR), a = amp * amps[m];
      for (var i = 0; i < n && i0 + i < out.length; i++) {
        var t = i / SR;
        var e = t < att ? t / att : Math.exp(-(t - att) / taus[m]);
        out[i0 + i] += a * e * Math.sin(TWO_PI * f * t);
      }
    }
  }

  // RBJ biquad, in place. Unknown types are an error, never a silent bandpass.
  function biquad(x, type, f, q) {
    if (!(f > 0) || !Number.isFinite(f)) throw new Error('biquad: bad frequency ' + f);
    if (f > 0.45 * SR) f = 0.45 * SR;
    var w = TWO_PI * f / SR, cw = Math.cos(w), sw = Math.sin(w), al = sw / (2 * q);
    var b0, b1, b2;
    if (type === 'lp') { b0 = (1 - cw) / 2; b1 = 1 - cw; b2 = b0; }
    else if (type === 'hp') { b0 = (1 + cw) / 2; b1 = -(1 + cw); b2 = b0; }
    else if (type === 'bp') { b0 = al; b1 = 0; b2 = -al; }
    else throw new Error('biquad: unknown type ' + type);
    var a0 = 1 + al, a1 = -2 * cw, a2 = 1 - al;
    b0 /= a0; b1 /= a0; b2 /= a0; a1 /= a0; a2 /= a0;
    var x1 = 0, x2 = 0, y1 = 0, y2 = 0;
    for (var i = 0; i < x.length; i++) {
      var xi = x[i];
      var yi = b0 * xi + b1 * x1 + b2 * x2 - a1 * y1 - a2 * y2;
      x2 = x1; x1 = xi; y2 = y1; y1 = yi;
      x[i] = yi;
    }
    return x;
  }
  // Time-varying bandpass or lowpass (coefficients refreshed every 32 samples) for sweeps.
  function sweepFilter(x, type, fFn, q) {
    var x1 = 0, x2 = 0, y1 = 0, y2 = 0, b0 = 0, b1 = 0, b2 = 0, a1 = 0, a2 = 0;
    for (var i = 0; i < x.length; i++) {
      if ((i & 31) === 0) {
        var f = fFn(i / x.length);
        if (!(f > 0) || !Number.isFinite(f)) throw new Error('sweepFilter: bad frequency ' + f);
        if (f > 0.45 * SR) f = 0.45 * SR;
        var w = TWO_PI * f / SR, cw = Math.cos(w), sw = Math.sin(w), al = sw / (2 * q), a0 = 1 + al;
        if (type === 'bp') { b0 = al / a0; b1 = 0; b2 = -al / a0; }
        else if (type === 'lp') { b0 = (1 - cw) / 2 / a0; b1 = (1 - cw) / a0; b2 = b0; }
        else throw new Error('sweepFilter: unknown type ' + type);
        a1 = -2 * cw / a0; a2 = (1 - al) / a0;
      }
      var xi = x[i];
      var yi = b0 * xi + b1 * x1 + b2 * x2 - a1 * y1 - a2 * y2;
      x2 = x1; x1 = xi; y2 = y1; y1 = yi;
      x[i] = yi;
    }
    return x;
  }

  // A noise event: white noise x envelope over `dur`, then a filter chain over a padded copy (so the filter's own ring
  // is kept), added into out. `chain` is a list of [type, f, q].
  function noise(out, t0, dur, u, env, chain, amp, pad) {
    var n = Math.round(dur * SR), padN = Math.round((pad == null ? 0.02 : pad) * SR);
    var tmp = new Float64Array(n + padN);
    for (var i = 0; i < n; i++) tmp[i] = (u() * 2 - 1) * env(i / SR, i / n);
    for (var c = 0; c < chain.length; c++) biquad(tmp, chain[c][0], chain[c][1], chain[c][2]);
    var i0 = Math.round(t0 * SR);
    for (var k = 0; k < tmp.length && i0 + k < out.length; k++) out[i0 + k] += amp * tmp[k];
  }

  function peakOf(x) { var p = 0; for (var i = 0; i < x.length; i++) { var a = Math.abs(x[i]); if (a > p) p = a; } return p; }
  function addScaled(dst, src, g) { for (var i = 0; i < dst.length && i < src.length; i++) dst[i] += g * src[i]; }
  // Mix a layer by ENERGY relative to a reference layer, not by peak (a seed-drawn peak would set the balance otherwise).
  function rms(x) { var s = 0; for (var i = 0; i < x.length; i++) s += x[i] * x[i]; return Math.sqrt(s / Math.max(1, x.length)); }
  function energyMix(dst, layer, ratio) {
    var a = rms(dst), b = rms(layer);
    if (!(b > 0)) return;
    addScaled(dst, layer, a > 0 ? ratio * a / b : ratio);
  }
  // Soft saturation: normalise FIRST, so the drive means the same thing whatever the raw scale was.
  function softClip(x, drive) {
    var p = peakOf(x);
    if (!(p > 0)) return x;
    var k = Math.tanh(drive);
    for (var i = 0; i < x.length; i++) x[i] = Math.tanh(drive * x[i] / p) / k;
    return x;
  }

  // Finish: remove rumble, refuse non-finite audio, trim silence, give the edges a short physical fade, set the level
  // (active RMS -18 dBFS, peak never above -1.5 dBFS), so a sound starts and ends at zero and leaves headroom.
  var TARGET_RMS_DB = -18, PEAK_CEIL = Math.pow(10, -1.5 / 20);
  function finish(y, label) {
    biquad(y, 'hp', 25, 0.707);
    for (var i = 0; i < y.length; i++) if (!Number.isFinite(y[i])) throw new Error('finish: non-finite sample in ' + label + ' at ' + i);
    var peak = peakOf(y);
    if (!(peak > 0)) throw new Error('finish: silent render in ' + label);
    var head = 0, thrHead = peak * 0.002;
    while (head < y.length && Math.abs(y[head]) <= thrHead) head++;
    head = Math.max(0, head - Math.round(0.0005 * SR));
    var tail = y.length - 1, thrTail = peak * 0.0016;
    var endMax = 0;
    for (var e = Math.max(0, y.length - Math.round(0.01 * SR)); e < y.length; e++) endMax = Math.max(endMax, Math.abs(y[e]));
    if (endMax > thrTail) throw new Error('finish: ' + label + ' still rings at the end of its buffer (buffer too short for this setting)');
    while (tail > head && Math.abs(y[tail]) <= thrTail) tail--;
    tail = Math.min(y.length - 1, tail + Math.round(0.002 * SR));
    var out = y.slice(head, tail + 1);
    var fin = Math.round(0.0003 * SR), fout = Math.min(Math.round(0.004 * SR), Math.floor(out.length / 4));
    for (var a = 0; a < fin && a < out.length; a++) out[a] *= 0.5 - 0.5 * Math.cos(Math.PI * a / fin);
    for (var b = 0; b < fout; b++) out[out.length - 1 - b] *= 0.5 - 0.5 * Math.cos(Math.PI * b / fout);
    out[0] = 0; out[out.length - 1] = 0;
    // level
    var win = Math.round(0.01 * SR), pw = [], maxPw = 0;
    for (var s = 0; s + win <= out.length; s += win) {
      var acc = 0; for (var j = s; j < s + win; j++) acc += out[j] * out[j];
      acc /= win; pw.push(acc); if (acc > maxPw) maxPw = acc;
    }
    if (!pw.length) { var acc2 = 0; for (var j2 = 0; j2 < out.length; j2++) acc2 += out[j2] * out[j2]; pw.push(acc2 / out.length); maxPw = pw[0]; }
    var sum = 0, cnt = 0;
    for (var w = 0; w < pw.length; w++) if (pw[w] >= maxPw * 0.01) { sum += pw[w]; cnt++; }
    var activeRms = Math.sqrt(sum / cnt);
    var g = Math.pow(10, TARGET_RMS_DB / 20) / activeRms;
    var pk = peakOf(out);
    if (g * pk > PEAK_CEIL) g = PEAK_CEIL / pk;
    for (var z = 0; z < out.length; z++) out[z] *= g;
    return out;
  }

  // ---------- the six families ----------

  function ctl(id, label, lo, hi) { return { id: id, label: label, lo: lo, hi: hi, min: 0, max: 100, def: 50 }; }

  var FAMILIES = [
    { id: 'ui', name: 'Interface', key: '1', blurb: 'Clicks, confirms, back and error buzzes for menus.',
      types: [{ id: 'click', name: 'Click' }, { id: 'confirm', name: 'Confirm' }, { id: 'back', name: 'Back' }, { id: 'error', name: 'Error' }],
      controls: [ctl('pitch', 'Pitch', 'low', 'high'), ctl('tone', 'Tone', 'soft', 'bright'), ctl('length', 'Length', 'short', 'long'), ctl('snap', 'Snap', 'none', 'sharp')],
      range: [0.02, 1.2] },
    { id: 'pickup', name: 'Pickups', key: '2', blurb: 'Coins, gems, power ups and heals.',
      types: [{ id: 'coin', name: 'Coin' }, { id: 'gem', name: 'Gem' }, { id: 'powerup', name: 'Power up' }, { id: 'heal', name: 'Heal' }],
      controls: [ctl('pitch', 'Pitch', 'low', 'high'), ctl('sparkle', 'Sparkle', 'plain', 'sparkly'), ctl('length', 'Length', 'short', 'long'), ctl('tone', 'Tone', 'soft', 'bright')],
      range: [0.08, 3.0] },
    { id: 'impact', name: 'Impacts', key: '3', blurb: 'Punches, thuds, metal hits and crunches.',
      types: [{ id: 'punch', name: 'Punch' }, { id: 'thud', name: 'Thud' }, { id: 'metal', name: 'Metal hit' }, { id: 'crunch', name: 'Crunch' }],
      controls: [ctl('weight', 'Weight', 'light', 'heavy'), ctl('hardness', 'Hardness', 'soft', 'hard'), ctl('length', 'Length', 'short', 'long'), ctl('grit', 'Grit', 'clean', 'dirty')],
      range: [0.06, 5.5] },
    { id: 'door', name: 'Doors', key: '4', blurb: 'Creaks, slams, iron gates and locks.',
      types: [{ id: 'creak', name: 'Creak open' }, { id: 'slam', name: 'Slam shut' }, { id: 'gate', name: 'Iron gate' }, { id: 'lock', name: 'Lock' }],
      controls: [ctl('size', 'Size', 'small', 'big'), ctl('creak', 'Creak', 'smooth', 'rough'), ctl('metal', 'Material', 'wood', 'metal'), ctl('length', 'Length', 'short', 'long')],
      range: [0.12, 6.0] },
    { id: 'step', name: 'Steps', key: '5', blurb: 'Footsteps on stone, grass, wood and gravel.',
      types: [{ id: 'stone', name: 'Stone' }, { id: 'grass', name: 'Grass' }, { id: 'wood', name: 'Wood' }, { id: 'gravel', name: 'Gravel' }],
      controls: [ctl('weight', 'Weight', 'light', 'heavy'), ctl('shoe', 'Shoe', 'soft', 'hard'), ctl('scuff', 'Scuff', 'clean', 'dragged')],
      range: [0.05, 1.0] },
    { id: 'magic', name: 'Magic', key: '6', blurb: 'Sparkle casts, fire, ice and shadow.',
      types: [{ id: 'sparkle', name: 'Sparkle' }, { id: 'fire', name: 'Fire' }, { id: 'ice', name: 'Ice' }, { id: 'shadow', name: 'Shadow' }],
      controls: [ctl('pitch', 'Pitch', 'low', 'high'), ctl('power', 'Power', 'small', 'big'), ctl('swirl', 'Swirl', 'still', 'swirling'), ctl('length', 'Length', 'short', 'long')],
      range: [0.2, 5.5] },
  ];
  var BY_ID = {};
  FAMILIES.forEach(function (f) { BY_ID[f.id] = f; });

  function defaults(familyId) {
    var fam = BY_ID[familyId];
    if (!fam) throw new Error('unknown family ' + familyId);
    var p = { type: fam.types[0].id };
    fam.controls.forEach(function (c) { p[c.id] = c.def; });
    return p;
  }

  // Normalise a params object: known type, every control a number clamped to [0,100]. Anything else is refused or repaired.
  function clean(familyId, params) {
    var fam = BY_ID[familyId];
    if (!fam) throw new Error('unknown family ' + familyId);
    var p = defaults(familyId), src = params || {};
    if (fam.types.some(function (t) { return t.id === src.type; })) p.type = src.type;
    fam.controls.forEach(function (c) {
      var v = Number(src[c.id]);
      if (Number.isFinite(v)) p[c.id] = Math.max(0, Math.min(100, Math.round(v)));
    });
    return p;
  }

  // ---------- recipes ----------

  function blip(y, t0, f, glide, partials, att, tau, amp) {
    tone(y, t0, adLen(att, tau), f * glide, f, 0.35, partials, adExp(att, tau), amp);
  }

  var R = {};

  R.ui = function (P, u, type) {
    var f = ex(P.pitch, 320, 1900) * jit(u, 0.04);
    var L = ex(P.length, 0.6, 1.9) * jit(u, 0.05);
    var y = alloc(2.0);
    var snap = function (t0, amp) {
      if (P.snap < 0.02) return;
      noise(y, t0, adLen(0.0002, 0.0011), u, adExp(0.0002, 0.0011), [['hp', 2600, 0.7], ['lp', 12000, 0.7]], amp * P.snap, 0.006);
    };
    if (type === 'click') {
      var pc = oddPartials(P.tone * 0.9, f * 1.35);
      blip(y, 0.001, f, 1.3 * jit(u, 0.05), pc, 0.0006, 0.010 * L, 1);
      snap(0.001, 0.8);
    } else if (type === 'confirm') {
      var p2 = oddPartials(P.tone * 0.8, f * 1.6);
      var gap = 0.07 * Math.sqrt(L) * jit(u, 0.06);
      blip(y, 0.001, f, 1.04, p2, 0.001, 0.04 * L, 0.85);
      blip(y, 0.001 + gap, f * 1.5, 1.03, p2, 0.001, 0.06 * L, 1);
      snap(0.001, 0.5);
    } else if (type === 'back') {
      var p3 = oddPartials(P.tone * 0.8, f * 1.3);
      var gap2 = 0.06 * Math.sqrt(L) * jit(u, 0.06);
      blip(y, 0.001, f * 1.2, 1.02, p3, 0.001, 0.035 * L, 1);
      blip(y, 0.001 + gap2, f * 0.8, 1.06, p3, 0.001, 0.045 * L, 0.85);
      snap(0.001, 0.4);
    } else {
      var fb = f * 0.42;
      var p4 = oddPartials(0.5 + P.tone * 0.5, fb);
      var gap3 = 0.11 * Math.sqrt(L) * jit(u, 0.05);
      tone(y, 0.001, adLen(0.002, 0.05 * L), fb, fb * 0.94, 1, p4, adExp(0.002, 0.05 * L), 1);
      tone(y, 0.001 + gap3, adLen(0.002, 0.06 * L), fb * 0.97, fb * 0.9, 1, p4, adExp(0.002, 0.06 * L), 1);
      snap(0.001, 0.3);
    }
    return y;
  };

  R.pickup = function (P, u, type) {
    var f = ex(P.pitch, 500, 2000) * jit(u, 0.04);
    var L = ex(P.length, 0.6, 1.8) * jit(u, 0.05);
    var y = alloc(4.5);
    var pings = function (count, t0, span, lo, hi, amp) {
      for (var i = 0; i < count; i++) {
        var t = t0 + span * u();
        var pf = f * ex(u(), lo, hi);
        var tau = lin(u(), 0.03, 0.10);
        tone(y, t, adLen(0.001, tau), pf, pf, 1, [[1, 1]], adExp(0.001, tau), amp * lin(u(), 0.5, 1));
      }
    };
    if (type === 'coin') {
      var pc = oddPartials(P.tone * 0.7, f * 2.05);
      var gap = 0.065 * Math.sqrt(L) * jit(u, 0.05);
      blip(y, 0.001, f, 1.0, pc, 0.001, 0.03 * L, 0.8);
      blip(y, 0.001 + gap, f * 1.5, 1.0, pc, 0.001, 0.16 * L, 1);
      if (P.sparkle > 0.3) blip(y, 0.001 + gap * 2, f * 2, 1.0, pc, 0.001, 0.10 * L, 0.55 * P.sparkle);
      pings(Math.round(P.sparkle * 5), 0.001 + gap, 0.25 * L, 2.0, 3.5, 0.18);
    } else if (type === 'gem') {
      var t4 = 0.06 + 0.12 * P.tone;
      modes(y, 0.001, f, [1, 2.76, 5.4, 8.1], [1, 0.5, 0.25, t4], [0.2 * L, 0.12 * L, 0.07 * L, 0.04 * L], 1);
      pings(Math.round(2 + P.sparkle * 8), 0.02, 0.35 * L, 2.0, 4.4, 0.25);
    } else if (type === 'powerup') {
      var steps = Math.round(3 + P.sparkle * 7);
      var span = 0.38 * L * jit(u, 0.05);
      var top = f * 2, sd = span / steps;
      var pp = oddPartials(P.tone * 0.7, top * 1.01);
      for (var s = 0; s < steps; s++) {
        var sf = (f * 0.5) * Math.pow(4, s / (steps - 1));
        var last = s === steps - 1;
        blip(y, 0.001 + s * sd, sf, 1.01, pp, 0.001, last ? 0.12 * L : sd * 0.9, last ? 1 : 0.8);
      }
      tone(y, 0.001, span + 7 * 0.05, f * 0.5, f * 2, 1, [[1, 1]], function (t) { return t < span ? 0.3 + 0.7 * t / span : Math.exp(-(t - span) / 0.05); }, 0.3);
    } else {
      var hf = f * 0.75;
      var rise = 0.18 * L, tauH = 0.15 * L;
      var envH = function (t) { return t < rise ? Math.pow(t / rise, 1.5) : Math.exp(-(t - rise) / tauH); };
      var pr = oddPartials(P.tone * 0.3, hf * 1.25);
      tone(y, 0.001, rise + 7 * tauH, hf * 0.8, hf * 1.2, 0.7, pr, envH, 0.7);
      tone(y, 0.001, rise + 7 * tauH, hf * 0.8 * 1.006, hf * 1.2 * 1.006, 0.7, [[1, 1]], envH, 0.5);
      pings(Math.round(3 + P.sparkle * 9), rise * 0.5, rise + tauH, 2.0, 4.0, 0.15);
    }
    return y;
  };

  R.impact = function (P, u, type) {
    var W = P.weight, H = P.hardness;
    var L = ex(P.length, 0.6, 1.8) * jit(u, 0.05);
    var y = alloc(7);
    if (type === 'punch') {
      var fe = ex(1 - W, 52, 115) * jit(u, 0.05);
      var tauT = (0.05 + 0.07 * W) * L;
      tone(y, 0.001, adLen(0.0008, tauT), fe * 2.6, fe, 0.25, [[1, 1]], adExp(0.0008, tauT), 1);
      var cn = alloc(0.2);
      noise(cn, 0, adLen(0.0003, 0.006 + 0.01 * (1 - H)), u, adExp(0.0003, 0.006 + 0.01 * (1 - H)), [['lp', ex(H, 1200, 9000), 0.7]], 1, 0.02);
      energyMix(y, cn, 0.55 + 0.4 * H);
      var sl = alloc(0.3);
      noise(sl, 0, adLen(0.0005, 0.02 * L), u, adExp(0.0005, 0.02 * L), [['bp', 900 * jit(u, 0.1), 1.2]], 1, 0.03);
      energyMix(y, sl, 0.35);
    } else if (type === 'thud') {
      var fe2 = ex(1 - W, 40, 90) * jit(u, 0.05);
      var tauD = (0.08 + 0.12 * W) * L;
      tone(y, 0.001, adLen(0.001, tauD), fe2 * 1.8, fe2, 0.3, [[1, 1]], adExp(0.001, tauD), 1);
      var dn = alloc(0.6);
      noise(dn, 0, adLen(0.0006, 0.03 * L), u, adExp(0.0006, 0.03 * L), [['lp', ex(H, 500, 1600), 0.7]], 1, 0.03);
      energyMix(y, dn, 0.5 + 0.3 * H);
      var wb = alloc(0.6), fw = ex(1 - W, 110, 260) * jit(u, 0.04);
      modes(wb, 0, fw, [1, 1.62, 2.47], [0.4, 0.25, 0.15], [0.05 * L, 0.035 * L, 0.02 * L], 1);
      energyMix(y, wb, 0.4);
    } else if (type === 'metal') {
      var f0 = ex(1 - W, 160, 820) * jit(u, 0.03);
      var base = (0.12 + 0.28 * W) * L;
      modes(y, 0.001, f0, [1, 2.32, 4.25, 6.63, 9.38],
        [1, 0.2 + 0.7 * H, 0.1 + 0.5 * H, 0.05 + 0.35 * H, 0.03 + 0.2 * H],
        [base, 0.7 * base, 0.5 * base, 0.35 * base, 0.25 * base], 1);
      var mn = alloc(0.1);
      noise(mn, 0, adLen(0.0002, 0.004), u, adExp(0.0002, 0.004), [['hp', 2000, 0.7]], 1, 0.01);
      energyMix(y, mn, 0.15 + 0.35 * H);
    } else {
      var fe3 = ex(1 - W, 60, 110) * jit(u, 0.05);
      tone(y, 0.001, adLen(0.001, 0.06 * L), fe3 * 2, fe3, 0.3, [[1, 1]], adExp(0.001, 0.06 * L), 1);
      var gr = alloc(1.2);
      var count = 18 + Math.round(H * 20), span = 0.12 + 0.1 * L;
      for (var g = 0; g < count; g++) {
        // Grain RATE and AMPLITUDE both follow one finite-support envelope, so the take length is the envelope's.
        var x = Math.pow(u(), 1.6);
        var t = x * span, gd = lin(u(), 0.002, 0.012);
        var bc = ex(u(), 700, 5500) * (0.6 + 0.6 * H);
        noise(gr, t, adLen(0.0003, gd / 3), u, adExp(0.0003, gd / 3), [['bp', Math.min(bc, 15000), 1.4]], Math.pow(1 - x, 1.5) * lin(u(), 0.5, 1), 0.01);
      }
      energyMix(y, gr, 1.1);
    }
    if (P.grit > 0.02) softClip(y, 1 + P.grit * 7);
    return y;
  };

  // Stick-slip friction: an impulse train at a wandering rate, rung through a small bank of bandpass formants.
  function friction(y, t0, dur, u, rate0, rough, formants, qs, gains, amp) {
    var n = Math.round(dur * SR), imp = new Float64Array(n + Math.round(0.05 * SR));
    var wob = u() * TWO_PI, wobRate = lin(u(), 2.0, 4.5);
    var t = 0;
    while (t < dur) {
      var x = t / dur;
      // sin^0.7 alone ends steeply (still -13 dB 4% before the end); the last quarter tapers so the creak dies away.
      var taper = x > 0.75 ? Math.pow((1 - x) / 0.25, 1.5) : 1;
      var env = Math.pow(Math.sin(Math.PI * x), 0.7) * taper * (0.65 + 0.35 * Math.sin(TWO_PI * wobRate * x + wob));
      var rate = rate0 * (1 + 0.5 * Math.sin(Math.PI * x)) * (1 + 0.25 * Math.sin(TWO_PI * 1.3 * x + wob));
      var idx = Math.round(t * SR);
      if (idx < n) imp[idx] += env * lin(u(), 1 - rough * 0.6, 1);
      t += (1 / rate) * (1 + (u() * 2 - 1) * rough * 0.35);
    }
    var mix = new Float64Array(imp.length);
    for (var k = 0; k < formants.length; k++) {
      var band = imp.slice();
      biquad(band, 'bp', formants[k], qs[k]);
      addScaled(mix, band, gains[k]);
    }
    var i0 = Math.round(t0 * SR);
    var pk = peakOf(mix) || 1;
    for (var i = 0; i < mix.length && i0 + i < y.length; i++) y[i0 + i] += amp * mix[i] / pk;
  }

  R.door = function (P, u, type) {
    var S = P.size, C = P.creak, Mt = P.metal;
    var L = ex(P.length, 0.6, 1.7) * jit(u, 0.05);
    var y = alloc(7);
    var woodR = [1, 1.58, 2.37, 3.1], metalR = [1, 2.32, 4.25, 6.63];
    var ratios = woodR.map(function (r, i) { return lin(Mt, r, metalR[i]); });
    var fm = 1 + Mt * 1.8, qm = 1 + Mt * 3;
    if (type === 'creak') {
      var dur = (0.6 + 0.9 * S) * L * jit(u, 0.06);
      friction(y, 0.001, dur, u, ex(S, 140, 45) * (1 + Mt * 1.5), C,
        [ex(S, 900, 450) * fm, ex(S, 1900, 1000) * fm, Math.min(3100 * fm, 14000)], [6 * qm, 8 * qm, 10 * qm], [1, 0.6, 0.3], 1);
      var fr = alloc(dur + 0.1);
      noise(fr, 0, dur, u, function (t, x) { return Math.pow(Math.sin(Math.PI * x), 1.2); }, [['bp', 2500 * (1 + Mt * 0.6), 1.5]], 1, 0.02);
      energyMix(y, fr, 0.08 + 0.2 * C);
    } else if (type === 'slam') {
      var cd = 0.18 * L;
      friction(y, 0.001, cd, u, ex(S, 160, 60) * (1 + Mt), C, [ex(S, 1000, 500) * fm, ex(S, 2000, 1100) * fm], [6 * qm, 8 * qm], [1, 0.5], 0.35 + 0.3 * C);
      var t1 = cd * 0.9 + 0.01;
      var body = alloc(5);
      var f0 = ex(S, 150, 70) * (1 + Mt * 1.6) * jit(u, 0.04);
      var tb = (0.07 + 0.12 * S) * L * (1 + Mt);
      modes(body, t1, f0, ratios, [1, 0.6, 0.4, 0.25], [tb, 0.6 * tb, 0.4 * tb, 0.3 * tb], 1);
      var cn = alloc(5);
      noise(cn, t1, adLen(0.0004, 0.008), u, adExp(0.0004, 0.008), [['lp', ex(Mt, 1500, 6000), 0.7]], 1, 0.02);
      energyMix(body, cn, 0.6);
      var latch = alloc(5);
      modes(latch, t1 + 0.05 * jit(u, 0.1), 2300 * jit(u, 0.05), [1, 2.2, 3.4], [0.3, 0.15, 0.08], [0.02, 0.012, 0.008], 1);
      energyMix(body, latch, 0.25);
      var bp = peakOf(body), yp = peakOf(y) || 1;
      addScaled(y, body, (bp > 0 ? 1 / bp : 0) * Math.max(yp, 0.0001) * 2.5);
    } else if (type === 'gate') {
      var sd = 0.45 * L * jit(u, 0.05);
      friction(y, 0.001, sd, u, ex(S, 520, 260), C, [2200 * (1 - 0.25 * S), 3700 * (1 - 0.25 * S), 5200 * (1 - 0.25 * S)], [18, 18, 18], [1, 0.6, 0.35], 0.7);
      var clang = alloc(5);
      var fc = ex(S, 380, 140) * jit(u, 0.04);
      modes(clang, sd + 0.01, fc, metalR.concat([9.38]), [1, 0.7, 0.45, 0.3, 0.15], [0.3 * L, 0.21 * L, 0.15 * L, 0.11 * L, 0.07 * L], 1);
      var cc = alloc(5);
      noise(cc, sd + 0.01, adLen(0.0002, 0.005), u, adExp(0.0002, 0.005), [['hp', 1800, 0.7]], 1, 0.01);
      energyMix(clang, cc, 0.35);
      var cp = peakOf(clang), gp = peakOf(y) || 1;
      addScaled(y, clang, (cp > 0 ? 1 / cp : 0) * gp * 1.6);
    } else {
      var fk = ex(S, 2600, 1300) * jit(u, 0.04);
      var gap = 0.09 * L * jit(u, 0.08);
      modes(y, 0.001, fk, [1, 2.2, 3.9], [1, 0.5, 0.3], [0.015, 0.01, 0.006], 1);
      modes(y, 0.001 + gap, fk * 0.93, [1, 2.2, 3.9], [1, 0.5, 0.3], [0.015, 0.01, 0.006], 0.9);
      var ticks = Math.round(C * 4);
      for (var k = 0; k < ticks; k++) modes(y, 0.001 + gap * (0.2 + 0.6 * u()), fk * lin(u(), 1.2, 1.8), [1, 2.4], [1, 0.4], [0.006, 0.004], 0.25);
      var clunk = alloc(5), tc = 0.001 + gap + 0.07 * L;
      modes(clunk, tc, ex(S, 320, 160) * (1 - 0.3 * (1 - Mt)), [1, 2.1], [1, 0.5], [0.03, 0.02], 1);
      noise(clunk, tc, adLen(0.0003, 0.006), u, adExp(0.0003, 0.006), [['lp', 1200, 0.7]], 0.4, 0.02);
      var kp = peakOf(clunk), lp = peakOf(y) || 1;
      addScaled(y, clunk, (kp > 0 ? 1 / kp : 0) * lp * 0.9);
    }
    return y;
  };

  R.step = function (P, u, type) {
    var W = P.weight, Sh = P.shoe, Sc = P.scuff;
    var y = alloc(1.4);
    var heel = 0.004, toe = heel + ex(W, 0.045, 0.075) * jit(u, 0.1);
    var grains = function (t0, span, count, lo, hi, gdLo, gdHi, amp) {
      for (var g = 0; g < count; g++) {
        // Rate and amplitude share one envelope that dies away (a footstep's grit settles, it does not stop).
        var x = Math.pow(u(), 1.8);
        var t = t0 + x * span, gd = lin(u(), gdLo, gdHi);
        noise(y, t, adLen(0.0002, gd / 3), u, adExp(0.0002, gd / 3), [['bp', ex(u(), lo, hi), 1.6]], amp * Math.pow(1 - x, 2.6) * lin(u(), 0.4, 1), 0.006);
      }
    };
    var thump = function (t0, f, tau, amp) { tone(y, t0, adLen(0.0008, tau), f * 1.6, f, 0.3, [[1, 1]], adExp(0.0008, tau), amp); };
    var events = [[heel, 1], [toe, 0.55 * jit(u, 0.1)]];
    events.forEach(function (ev) {
      var t0 = ev[0], a = ev[1];
      if (type === 'stone') {
        noise(y, t0, adLen(0.0004, 0.004 + 0.006 * (1 - Sh)), u, adExp(0.0004, 0.004 + 0.006 * (1 - Sh)), [['lp', ex(Sh, 1500, 7000) * (a < 1 ? 1.2 : 1), 0.7]], a, 0.01);
        thump(t0, ex(W, 160, 90), 0.025, a * (0.5 + 0.3 * W) * 0.6);
      } else if (type === 'grass') {
        grains(t0, 0.09, 22, 2500 * (1 + Sh * 0.3), 7000, 0.001, 0.004, a * 0.9);
        thump(t0, 90, 0.02, a * 0.35 * W);
      } else if (type === 'wood') {
        noise(y, t0, adLen(0.0003, 0.004), u, adExp(0.0003, 0.004), [['lp', ex(Sh, 1200, 5000), 0.7]], a * 0.6, 0.01);
        modes(y, t0, ex(W, 220, 120) * jit(u, 0.05), [1, 2.08, 3.42, 4.9], [1, 0.55, 0.3, 0.05 + 0.15 * Sh], [0.07, 0.045, 0.03, 0.02], a * 0.5);
      } else {
        grains(t0, 0.15, 30 + Math.round(15 * W), 900, 4200, 0.002, 0.009, a * 0.8);
        thump(t0, 100, 0.02, a * 0.3 * (0.5 + W));
      }
    });
    if (Sc > 0.03) {
      var sd = ex(Sc, 0.04, 0.18);
      var ts = toe + 0.025;
      var scuffBuf = alloc(sd + 0.05);
      // The drag rises over its first 30% and dies away over the rest (a sin^1.5 ended too steeply for a short step).
      noise(scuffBuf, 0, sd, u, function (t, x) { return x < 0.3 ? Math.sin(Math.PI / 2 * x / 0.3) : Math.pow((1 - x) / 0.7, 3); }, [], 1, 0);
      sweepFilter(scuffBuf, 'bp', function (x) { return lin(x, 3200, 1800); }, 1.8);
      var spk = peakOf(scuffBuf) || 1, yp = peakOf(y) || 1;
      var i0 = Math.round(ts * SR);
      for (var i = 0; i < scuffBuf.length && i0 + i < y.length; i++) y[i0 + i] += scuffBuf[i] / spk * yp * 0.5 * Sc;
    }
    return y;
  };

  R.magic = function (P, u, type) {
    var f = ex(P.pitch, 300, 1600) * jit(u, 0.04);
    var Pw = P.power, Sw = P.swirl;
    var L = ex(P.length, 0.6, 1.7) * jit(u, 0.05);
    var y = alloc(7);
    var lfo = function (x, rate, depth, ph) { return 1 - depth * 0.5 * (1 + Math.sin(TWO_PI * rate * x + ph)); };
    if (type === 'sparkle') {
      var dur = (0.35 + 0.4 * Pw) * L;
      var wb = alloc(dur + 0.1), ph = u() * TWO_PI, rate = ex(Sw, 5, 18) * dur;
      noise(wb, 0, dur, u, function (t, x) { var e = x < 0.35 ? Math.pow(x / 0.35, 1.2) : Math.pow((1 - x) / 0.65, 1.6); return e * lfo(x, rate, Sw * 0.6, ph); }, [], 1, 0);
      var top = ex(P.pitch, 3000, 7000);
      sweepFilter(wb, 'bp', function (x) { return ex(Math.min(1, x * 1.6), 600, top); }, 2.5);
      addScaled(y, wb, 1 / (peakOf(wb) || 1));
      var n = Math.round(6 + 14 * Pw);
      for (var i = 0; i < n; i++) {
        var t = dur * lin(u(), 0.05, 0.9), pf = f * ex(u(), 2.2, 6), tau = lin(u(), 0.04, 0.15);
        tone(y, t, adLen(0.001, tau), pf, pf, 1, [[1, 1]], adExp(0.001, tau), 0.3 * lin(u(), 0.5, 1));
      }
      var tt = 0.25 * L;
      tone(y, dur * 0.4, adLen(0.01, tt), f * 3, f * 3, 1, [[1, 1]], adExp(0.01, tt), 0.18);
      tone(y, dur * 0.4, adLen(0.01, tt), f * 3.01, f * 3.01, 1, [[1, 1]], adExp(0.01, tt), 0.18);
    } else if (type === 'fire') {
      var fd = (0.6 + 0.6 * Pw) * L;
      var roar = alloc(fd + 0.2), fph = u() * TWO_PI, frate = ex(Sw, 3, 14) * fd;
      noise(roar, 0, fd, u, function (t, x) { var e = x < 0.15 ? x / 0.15 : (x < 0.6 ? 1 : Math.pow((1 - x) / 0.4, 3)); return e; }, [], 1, 0);
      var bright = ex(P.pitch, 800, 3500);
      sweepFilter(roar, 'lp', function (x) { return bright * (0.55 + 0.45 * Math.sin(Math.PI * Math.min(1, x * 1.4))) * lfo(x, frate, Sw * 0.5, fph) + 120; }, 0.9);
      addScaled(y, roar, 1 / (peakOf(roar) || 1));
      var cr = alloc(fd + 0.2), ccount = 10 + Math.round(30 * Pw);
      for (var c = 0; c < ccount; c++) {
        // Crackles follow the roar's own envelope in level, so none is left alone after the fire has died down.
        var cx = Math.pow(u(), 0.8) * 0.95, ct = fd * cx, cdur = lin(u(), 0.0003, 0.0015);
        var ce = cx < 0.15 ? cx / 0.15 : (cx < 0.6 ? 1 : Math.pow((1 - cx) / 0.4, 3));
        noise(cr, ct, adLen(0.0001, cdur / 2), u, adExp(0.0001, cdur / 2), [['hp', 2000, 0.7]], ce * lin(u(), 0.3, 1), 0.004);
      }
      energyMix(y, cr, 0.35);
      if (Pw > 0.05) tone(y, 0.001, adLen(0.004, 0.15 * L), 70, 45, 1, [[1, 1]], adExp(0.004, 0.15 * L), 0.5 * Pw);
    } else if (type === 'ice') {
      noise(y, 0.001, adLen(0.0002, 0.005), u, adExp(0.0002, 0.005), [['hp', 3500, 0.7]], 1, 0.01);
      var cf = f * 1.6 * jit(u, 0.03), sc = (0.6 + 0.6 * Pw) * L;
      modes(y, 0.003, cf, [1, 2.92, 5.61], [0.8, 0.5, 0.3], [0.25 * sc, 0.15 * sc, 0.09 * sc], 0.9);
      var tk = Math.round(8 + 16 * Pw), spread = 0.5 * L * (0.6 + 0.8 * Sw);
      for (var k = 0; k < tk; k++) {
        var kt = 0.01 + spread * u(), kf = f * ex(u(), 3, 7), ktau = lin(u(), 0.03, 0.08);
        tone(y, kt, adLen(0.0008, ktau), kf, kf, 1, [[1, 1]], adExp(0.0008, ktau), 0.22 * lin(u(), 0.4, 1));
      }
    } else {
      var sdur = (0.6 + 0.7 * Pw) * L;
      var fb = f * 0.18 * jit(u, 0.03);
      var riseT = 0.7 * sdur, tauS = 0.06 * L;
      var drone = alloc(riseT + 8 * tauS + 0.2);
      var envS = function (t) { return t < riseT ? Math.pow(t / riseT, 2) : Math.exp(-(t - riseT) / tauS); };
      var len = riseT + 8 * tauS;
      var ps = sawPartials(fb * 1.01, 12);
      tone(drone, 0.001, len, fb, fb * 0.8, 1, ps, envS, 1);
      tone(drone, 0.001, len, fb * 1.009, fb * 0.8 * 1.009, 1, ps, envS, 0.8);
      var sph = u() * TWO_PI, srate = ex(Sw, 3, 11) * len, topS = ex(Pw, 1500, 4000);
      sweepFilter(drone, 'lp', function (x) { return 400 + (topS - 400) * Math.min(1, x / 0.7); }, 1.2);
      for (var d = 0; d < drone.length; d++) drone[d] *= lfo(d / drone.length, srate, 0.5 * Sw, sph);
      addScaled(y, drone, 1 / (peakOf(drone) || 1));
      var wn = alloc(len + 0.2);
      noise(wn, 0.001, len, u, function (t) { return envS(t); }, [['lp', 600, 0.7]], 1, 0.05);
      energyMix(y, wn, 0.35);
    }
    return y;
  };

  // ---------- public API ----------

  function render(familyId, params, seed) {
    var fam = BY_ID[familyId];
    if (!fam) throw new Error('unknown family ' + familyId);
    var p = clean(familyId, params);
    var s = Math.max(1, Math.min(99999, Math.round(Number(seed)) || 1));
    var u = rng(s * 7919 + familyId.length * 104729 + fam.types.findIndex(function (t) { return t.id === p.type; }) * 15485863);
    var P = {};
    fam.controls.forEach(function (c) { P[c.id] = clamp01(p[c.id] / 100); });
    var raw = R[familyId](P, u, p.type);
    var label = familyId + '/' + p.type + '/seed ' + s;
    var out = finish(raw, label);
    var pk = peakOf(out);
    return { samples: out, sampleRate: SR, durationSec: out.length / SR, peakDb: 20 * Math.log10(pk), params: p, seed: s, family: familyId };
  }

  // Vary: the next seed, and every control nudged a little (deterministically from that seed), type kept.
  function nudge(familyId, p, s) {
    var u = rng(s * 31 + 17);
    var fam = BY_ID[familyId];
    var q = { type: p.type };
    // Every control moves 6 to 16 points (never ~0), reflected at the ends.
    fam.controls.forEach(function (c) {
      var d = (u() < 0.5 ? -1 : 1) * (6 + 10 * u());
      var v = p[c.id] + d;
      if (v > 100 || v < 0) v = p[c.id] - d;
      q[c.id] = Math.max(0, Math.min(100, Math.round(v)));
    });
    return q;
  }
  // Brightness = energy-weighted spectral centroid over Hann frames of up to 2048 (hop half a frame), DC skipped.
  function fftInPlace(re, im) {
    var n = re.length, j = 0, i, k;
    for (i = 1; i < n; i++) { var bit = n >> 1; for (; j & bit; bit >>= 1) j ^= bit; j ^= bit; if (i < j) { var tr = re[i]; re[i] = re[j]; re[j] = tr; var ti = im[i]; im[i] = im[j]; im[j] = ti; } }
    for (var len = 2; len <= n; len <<= 1) {
      var ang = -TWO_PI / len, wr = Math.cos(ang), wi = Math.sin(ang);
      for (i = 0; i < n; i += len) {
        var cr = 1, ci = 0;
        for (k = 0; k < len / 2; k++) {
          var ar = re[i + k + len / 2] * cr - im[i + k + len / 2] * ci, ai = re[i + k + len / 2] * ci + im[i + k + len / 2] * cr;
          re[i + k + len / 2] = re[i + k] - ar; im[i + k + len / 2] = im[i + k] - ai; re[i + k] += ar; im[i + k] += ai;
          var ncr = cr * wr - ci * wi; ci = cr * wi + ci * wr; cr = ncr;
        }
      }
    }
  }
  function brightness(x) {
    var n = 32; while ((n << 1) <= Math.min(2048, x.length)) n <<= 1;
    if (x.length < 32) return 0;
    var win = new Float64Array(n), re = new Float64Array(n), im = new Float64Array(n), ws = 0, wt = 0;
    for (var i = 0; i < n; i++) win[i] = 0.5 - 0.5 * Math.cos(TWO_PI * i / (n - 1));
    for (var st = 0; st + n <= x.length; st += n >> 1) {
      var e = 0;
      for (var a = 0; a < n; a++) { re[a] = x[st + a] * win[a]; im[a] = 0; e += re[a] * re[a]; }
      if (e <= 1e-12) continue;
      fftInPlace(re, im);
      var num = 0, den = 0;
      for (var k = 1; k < n / 2; k++) { var mg = Math.sqrt(re[k] * re[k] + im[k] * im[k]); num += k * SR / n * mg; den += mg; }
      if (den > 0) { ws += num / den * e; wt += e; }
    }
    return wt > 0 ? ws / wt : 0;
  }
  // Vary: a nearby take, type kept. Two nudges can cancel (size down while length goes up), so the candidate is rendered
  // and only returned once it differs from the current sound by >= 5% in length or brightness (up to 8 tries).
  function vary(familyId, params, seed) {
    var p = clean(familyId, params);
    var cur = render(familyId, p, seed);
    var curB = brightness(cur.samples), curN = cur.samples.length;
    var s = Math.round(Number(seed)) || 1, best = null;
    for (var k = 0; k < 8; k++) {
      s = (s * 48271) % 99991 + 1;
      var q = nudge(familyId, p, s);
      var r = render(familyId, q, s);
      var dn = Math.abs(r.samples.length - curN) / Math.max(r.samples.length, curN);
      var b = brightness(r.samples), db = Math.abs(b - curB) / Math.max(b, curB);
      var score = Math.max(dn, db);
      if (!best || score > best.score) best = { params: q, seed: s, score: score };
      if (score >= 0.05) break;
    }
    return { params: best.params, seed: best.seed };
  }

  function encodeWav(samples) {
    var n = samples.length, dataBytes = n * 2;
    var buf = new ArrayBuffer(44 + dataBytes), dv = new DataView(buf);
    var w = function (o, str) { for (var i = 0; i < str.length; i++) dv.setUint8(o + i, str.charCodeAt(i)); };
    w(0, 'RIFF'); dv.setUint32(4, 36 + dataBytes, true); w(8, 'WAVE');
    w(12, 'fmt '); dv.setUint32(16, 16, true); dv.setUint16(20, 1, true); dv.setUint16(22, 1, true);
    dv.setUint32(24, SR, true); dv.setUint32(28, SR * 2, true); dv.setUint16(32, 2, true); dv.setUint16(34, 16, true);
    w(36, 'data'); dv.setUint32(40, dataBytes, true);
    for (var i = 0; i < n; i++) {
      var v = samples[i];
      if (v > 1) v = 1; else if (v < -1) v = -1;
      dv.setInt16(44 + i * 2, Math.round(v * 32767), true);
    }
    return new Uint8Array(buf);
  }

  function fileName(familyId, params, seed) {
    var p = clean(familyId, params);
    return 'sfxmaker_' + familyId + '_' + p.type + '_' + String(seed).padStart(5, '0') + '.wav';
  }

  return { SR: SR, FAMILIES: FAMILIES, defaults: defaults, clean: clean, render: render, vary: vary, encodeWav: encodeWav, fileName: fileName, VERSION: '1.0.0' };
});
