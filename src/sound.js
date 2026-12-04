// ─────────────────────────────────────────────────────────────
//  Synthesized UI sound kit (Web Audio API). No audio files.
//  Two sounds only: the scroll layer (soft detent ticks + airflow
//  that follows scroll speed) and a glass chime on the nav toggle.
//  Off by default; the nav toggle turns it on and remembers it.
// ─────────────────────────────────────────────────────────────

const KEY = 'vsm-sound';
let ctx = null;
let master = null;
let reverb = null;
let noiseBuf = null;
let enabled = false;
const listeners = new Set();
const last = {};

function readPref() {
  try { return localStorage.getItem(KEY) === 'on'; } catch { return false; }
}
function writePref(on) {
  try { localStorage.setItem(KEY, on ? 'on' : 'off'); } catch { /* private mode etc. */ }
}

// Only play when a sound type hasn't fired in the last `ms` milliseconds.
function gate(name, ms) {
  const now = performance.now();
  if (now - (last[name] || 0) < ms) return false;
  last[name] = now;
  return true;
}

// Browsers only allow audio after the visitor has interacted with the page.
function ensure() {
  const activated = navigator.userActivation ? navigator.userActivation.hasBeenActive : true;
  if (!activated) return null;
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();

    const comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -18;
    comp.ratio.value = 3;
    master = ctx.createGain();
    master.gain.value = 0.22; // kept deliberately quiet
    master.connect(comp);
    comp.connect(ctx.destination);

    // small, dark room reverb from a generated impulse response
    const len = Math.floor(ctx.sampleRate * 0.9);
    const ir = ctx.createBuffer(2, len, ctx.sampleRate);
    for (let ch = 0; ch < 2; ch++) {
      const d = ir.getChannelData(ch);
      for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3.2);
    }
    reverb = ctx.createConvolver();
    reverb.buffer = ir;
    const tone = ctx.createBiquadFilter();
    tone.type = 'lowpass';
    tone.frequency.value = 4500;
    reverb.connect(tone);
    tone.connect(master);

    // shared white-noise buffer for clicks, whooshes and airflow
    noiseBuf = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
    const nd = noiseBuf.getChannelData(0);
    for (let i = 0; i < nd.length; i++) nd[i] = Math.random() * 2 - 1;
  }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}

function out(node, wet = 0) {
  node.connect(master);
  if (wet > 0) {
    const send = ctx.createGain();
    send.gain.value = wet;
    node.connect(send);
    send.connect(reverb);
  }
}

// Tactile click: a few milliseconds of band-passed noise.
function click({ freq = 3000, q = 1.4, dur = 0.018, gain = 0.1, wet = 0, delay = 0 }) {
  if (!enabled || !ensure()) return;
  const t = ctx.currentTime + delay;
  const src = ctx.createBufferSource();
  src.buffer = noiseBuf;
  const bp = ctx.createBiquadFilter();
  bp.type = 'bandpass';
  bp.frequency.value = freq;
  bp.Q.value = q;
  const g = ctx.createGain();
  g.gain.setValueAtTime(gain, t);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  src.connect(bp);
  bp.connect(g);
  out(g, wet);
  src.start(t, Math.random() * 1.5);
  src.stop(t + dur + 0.01);
}

// Glass: soft sine partials with a reverb tail, for confirmations.
function glass({ freqs = [1046.5], gap = 0.07, dur = 0.55, gain = 0.05, wet = 0.35 }) {
  if (!enabled || !ensure()) return;
  freqs.forEach((f, i) => {
    const t = ctx.currentTime + i * gap;
    [1, 2.76].forEach((ratio, k) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.frequency.value = f * ratio;
      const peak = k === 0 ? gain : gain * 0.18;
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(peak, t + 0.006);
      g.gain.exponentialRampToValueAtTime(0.0001, t + (k === 0 ? dur : dur * 0.4));
      osc.connect(g);
      out(g, wet);
      osc.start(t);
      osc.stop(t + dur + 0.05);
    });
  });
}

// Low body: a short sine thump that drops in pitch.
function body({ from = 120, to = 70, dur = 0.15, gain = 0.08, delay = 0 }) {
  if (!enabled || !ensure()) return;
  const t = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const g = ctx.createGain();
  osc.frequency.setValueAtTime(from, t);
  osc.frequency.exponentialRampToValueAtTime(to, t + dur);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(gain, t + 0.008);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  osc.connect(g);
  out(g);
  osc.start(t);
  osc.stop(t + dur + 0.02);
}

// Swell: low-passed noise that opens and closes, like air moving past.
function swell({ from = 150, peak = 900, dur = 0.7, gain = 0.05, wet = 0.35 }) {
  if (!enabled || !ensure()) return;
  const t = ctx.currentTime;
  const src = ctx.createBufferSource();
  src.buffer = noiseBuf;
  const lp = ctx.createBiquadFilter();
  lp.type = 'lowpass';
  lp.Q.value = 0.7;
  lp.frequency.setValueAtTime(from, t);
  lp.frequency.exponentialRampToValueAtTime(peak, t + dur * 0.45);
  lp.frequency.exponentialRampToValueAtTime(from, t + dur);
  const g = ctx.createGain();
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(gain, t + dur * 0.4);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  src.connect(lp);
  lp.connect(g);
  out(g, wet);
  src.start(t, Math.random());
  src.stop(t + dur + 0.02);
}

// ── Scroll airflow: a looping noise bed whose level follows scroll speed ──
let air = null;
let airTimer = 0;

function airNodes() {
  if (air || !ensure()) return air;
  const src = ctx.createBufferSource();
  src.buffer = noiseBuf;
  src.loop = true;
  const lp = ctx.createBiquadFilter();
  lp.type = 'lowpass';
  lp.frequency.value = 500;
  lp.Q.value = 0.5;
  const hp = ctx.createBiquadFilter();
  hp.type = 'highpass';
  hp.frequency.value = 120;
  const g = ctx.createGain();
  g.gain.value = 0;
  src.connect(hp);
  hp.connect(lp);
  lp.connect(g);
  g.connect(master);
  src.start();
  air = { src, lp, g };
  return air;
}

function airTo(level, cutoff) {
  if (!air) return;
  const t = ctx.currentTime;
  air.g.gain.setTargetAtTime(level, t, 0.09);
  air.lp.frequency.setTargetAtTime(cutoff, t, 0.12);
}

// ── Public sound palette ──
export const sfx = {
  // scroll: detent tick, slightly brighter and louder when scrolling faster
  tick(speed = 0) {
    if (!gate('tick', 38)) return;
    const s = Math.min(speed, 4);
    click({ freq: 3600 + s * 400, q: 4, dur: 0.008, gain: 0.018 + s * 0.006 });
  },
  // scroll: airflow level follows speed (px per ms) and fades out when scrolling stops.
  // Scrolling up sounds a little darker than scrolling down.
  air(speed = 0, up = false) {
    if (!enabled || !airNodes()) return;
    const s = Math.min(speed, 5);
    airTo(Math.min(0.045, s * 0.012), (up ? 260 : 350) + s * (up ? 180 : 260));
    clearTimeout(airTimer);
    airTimer = setTimeout(() => airTo(0, 350), 120);
  },
  // a new section scrolls into view: soft page-turn swell with a faint low tone
  section(up = false) {
    if (!gate('section', 450)) return;
    swell({ peak: up ? 650 : 900, gain: up ? 0.035 : 0.05 });
    body({ from: up ? 95 : 110, to: 65, dur: 0.3, gain: 0.03, delay: 0.08 });
  },
  // a project card slides past in the horizontal work section: paper flick
  card() {
    if (!gate('card', 90)) return;
    click({ freq: 1900, q: 2.5, dur: 0.025, gain: 0.06, wet: 0.12 });
    click({ freq: 2700, q: 3, dur: 0.015, gain: 0.03, delay: 0.018 });
  },
  // hit the very top or bottom of the page: gentle thud
  edge() {
    if (!gate('edge', 700)) return;
    body({ from: 95, to: 55, dur: 0.2, gain: 0.09 });
    click({ freq: 900, dur: 0.02, gain: 0.025 });
  },
};

export const isSoundOn = () => enabled;
export const onSoundChange = (fn) => listeners.add(fn);

export function setSound(on) {
  if (on) {
    enabled = true;
    glass({ freqs: [1046.5, 1568], gap: 0.07, dur: 0.5, gain: 0.05 });
  } else {
    glass({ freqs: [1568, 1046.5], gap: 0.07, dur: 0.35, gain: 0.035, wet: 0.2 });
    if (air) airTo(0, 350);
    enabled = false;
  }
  writePref(on);
  listeners.forEach((fn) => fn(on));
}

export function initSound() {
  enabled = readPref();
  return enabled;
}
