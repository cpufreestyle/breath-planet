// Procedural WebAudio Rally Soundscape built on shared-audio.js (single AudioContext!).
// Synthesizes dual-harmonic boxer engine, cabin lowpass muffler, drift tire screech,
// rain-on-roof noise, exhaust backfire pop, and optional throttled Chinese pace callouts.

import { getSharedAudioContext } from "./shared-audio.js";

function createPinkNoiseBuffer(ctx, seconds = 2) {
  const len = Math.floor(ctx.sampleRate * seconds);
  const buf = ctx.createBuffer(1, len, ctx.sampleRate);
  const out = buf.getChannelData(0);
  let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
  for (let i = 0; i < len; i++) {
    const white = Math.random() * 2 - 1;
    b0 = 0.99886 * b0 + white * 0.0555179;
    b1 = 0.99332 * b1 + white * 0.0750759;
    b2 = 0.96900 * b2 + white * 0.1538520;
    b3 = 0.86650 * b3 + white * 0.3104856;
    b4 = 0.55000 * b4 + white * 0.5329522;
    b5 = -0.7616 * b5 - white * 0.0168980;
    out[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.045;
    b6 = white * 0.115926;
  }
  return buf;
}

export function createRallyAudio() {
  let active = false;
  let muted = false;
  let nodes = null;
  let lastSpokenKey = "";
  let lastSpokenAt = 0;

  function ensureStarted() {
    if (nodes) return nodes;
    const ctx = getSharedAudioContext();
    if (!ctx) return null;
    if (ctx.state === "suspended") ctx.resume().catch(() => {});

    const master = ctx.createGain();
    master.gain.value = 0.0001;
    master.connect(ctx.destination);

    // Engine dual-harmonic boxer rumble (sawtooth + sub triangle -> resonant lowpass)
    const engFilter = ctx.createBiquadFilter();
    engFilter.type = "lowpass";
    engFilter.frequency.value = 380;
    engFilter.Q.value = 2.4;

    const engGain = ctx.createGain();
    engGain.gain.value = 0.16;
    engFilter.connect(engGain);
    engGain.connect(master);

    const oscMain = ctx.createOscillator();
    oscMain.type = "sawtooth";
    oscMain.frequency.value = 62;
    const oscSub = ctx.createOscillator();
    oscSub.type = "triangle";
    oscSub.frequency.value = 31;
    const subGain = ctx.createGain();
    subGain.gain.value = 0.85;
    oscMain.connect(engFilter);
    oscSub.connect(subGain);
    subGain.connect(engFilter);

    // Shared pink noise for wet drift hiss & rain patter on roof
    const pinkBuf = createPinkNoiseBuffer(ctx, 2);

    const driftSrc = ctx.createBufferSource();
    driftSrc.buffer = pinkBuf;
    driftSrc.loop = true;
    const driftBand = ctx.createBiquadFilter();
    driftBand.type = "bandpass";
    driftBand.frequency.value = 980;
    driftBand.Q.value = 1.8;
    const driftGain = ctx.createGain();
    driftGain.gain.value = 0.0001;
    driftSrc.connect(driftBand);
    driftBand.connect(driftGain);
    driftGain.connect(master);

    const rainSrc = ctx.createBufferSource();
    rainSrc.buffer = pinkBuf;
    rainSrc.loop = true;
    const rainFilter = ctx.createBiquadFilter();
    rainFilter.type = "lowpass";
    rainFilter.frequency.value = 950;
    const rainGain = ctx.createGain();
    rainGain.gain.value = 0.0001;
    rainSrc.connect(rainFilter);
    rainFilter.connect(rainGain);
    rainGain.connect(master);

    oscMain.start();
    oscSub.start();
    driftSrc.start();
    rainSrc.start();

    nodes = {
      ctx,
      master,
      engFilter,
      engGain,
      oscMain,
      oscSub,
      driftSrc,
      driftBand,
      driftGain,
      rainSrc,
      rainFilter,
      rainGain,
    };
    return nodes;
  }

  function triggerBackfire() {
    if (!nodes || muted || !active) return;
    const { ctx, master } = nodes;
    const t = ctx.currentTime;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(145, t);
    osc.frequency.exponentialRampToValueAtTime(38, t + 0.09);
    g.gain.setValueAtTime(0.28, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.11);
    osc.connect(g);
    g.connect(master);
    osc.start(t);
    osc.stop(t + 0.12);
  }

  function speakPace(paceNote) {
    if (muted || !active || !paceNote || paceNote.severity === "fast") return;
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    const now = performance.now();
    const key = `${paceNote.label}:${Math.floor((paceNote.dist || 0) / 25)}`;
    if (key === lastSpokenKey || now - lastSpokenAt < 3400) return;
    lastSpokenKey = key;
    lastSpokenAt = now;
    try {
      const utt = new SpeechSynthesisUtterance(`${paceNote.label}，${paceNote.mod}`);
      utt.lang = "zh-CN";
      utt.rate = 1.25;
      utt.volume = 0.45;
      window.speechSynthesis.cancel();
      window.speechSynthesis.speak(utt);
    } catch {
      // Ignore speech synthesis errors on locked headsets
    }
  }

  function update(physics, { isCockpit = true, voice = false } = {}) {
    if (!active) return;
    const n = ensureStarted();
    if (!n) return;
    const t = n.ctx.currentTime;
    const tel = physics.getTelemetry();

    n.master.gain.setTargetAtTime(muted ? 0.0001 : 0.34, t, 0.06);

    const baseHz = 44 + tel.rpmNorm * 135 + (physics.boosting ? 26 : 0);
    n.oscMain.frequency.setTargetAtTime(baseHz, t, 0.04);
    n.oscSub.frequency.setTargetAtTime(baseHz * 0.5, t, 0.04);
    // Cabin acoustics: warmer muffled lowpass inside cockpit vs brighter exterior
    const cutoff = (isCockpit ? 310 : 620) + tel.rpmNorm * (isCockpit ? 420 : 880) + (physics.boosting ? 350 : 0);
    n.engFilter.frequency.setTargetAtTime(cutoff, t, 0.05);
    n.engGain.gain.setTargetAtTime(0.16 + tel.rpmNorm * 0.18, t, 0.05);

    const driftMag = Math.min(1, Math.max(0, (Math.abs(physics.driftAngle) - 0.08) * 2.6)) * Math.min(1, physics.speed / 16);
    n.driftGain.gain.setTargetAtTime(driftMag * (physics.weather === "rain" ? 0.34 : 0.24), t, 0.05);
    n.driftBand.frequency.setTargetAtTime(physics.weather === "rain" ? 720 + physics.speed * 18 : 1180 + driftMag * 450, t, 0.06);

    const rainTarget = physics.weather === "rain" ? (isCockpit ? 0.22 : 0.32) : 0.0001;
    n.rainGain.gain.setTargetAtTime(rainTarget, t, 0.12);
    n.rainFilter.frequency.setTargetAtTime(isCockpit ? 620 : 1650, t, 0.12);

    if (physics.backfireEvent) triggerBackfire();
    if (voice && physics.mode === "rally") speakPace(tel.paceNote);
  }

  function start() {
    active = true;
    ensureStarted();
  }

  function stop() {
    active = false;
    if (nodes) {
      const t = nodes.ctx.currentTime;
      nodes.master.gain.setTargetAtTime(0.0001, t, 0.04);
    }
    try {
      window.speechSynthesis?.cancel?.();
    } catch {}
  }

  function setMuted(v) {
    muted = !!v;
    if (muted) {
      try {
        window.speechSynthesis?.cancel?.();
      } catch {}
    }
  }

  function dispose() {
    stop();
    if (!nodes) return;
    const n = nodes;
    nodes = null;
    for (const src of [n.oscMain, n.oscSub, n.driftSrc, n.rainSrc]) {
      try {
        src.stop();
        src.disconnect();
      } catch {}
    }
    for (const node of [n.engFilter, n.engGain, n.driftBand, n.driftGain, n.rainFilter, n.rainGain, n.master]) {
      try {
        node.disconnect();
      } catch {}
    }
  }

  return {
    start,
    stop,
    update,
    setMuted,
    get muted() {
      return muted;
    },
    dispose,
  };
}
