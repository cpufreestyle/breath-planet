import { getSharedAudioContext } from "./shared-audio.js";

const cues = { touch: 0.34, sweep: 0.58, collapse: 0.52 };

// Short cues share decoded buffers and stop immediately on mute or session loss.
export function createIslandSound() {
  const buffers = new Map();
  const decoded = new Map();
  const voices = new Set();
  const charging = new Map();
  let breathWave = null;
  let enabled = false;
  let epoch = 0;
  const status = { enabled: false, last: null, plays: 0, error: null, chargingHands: 0, chargesStarted: 0 };

  function load(context, name) {
    if (!buffers.has(name)) {
      const pending = fetch("/xr/island-sound/" + name + ".ogg")
        .then(response => {
          if (!response.ok) throw Error("HTTP " + response.status);
          return response.arrayBuffer();
        })
        .then(bytes => context.decodeAudioData(bytes))
        .then(buffer => { decoded.set(name, buffer); return buffer; })
        .catch(error => { buffers.delete(name); status.error = String(error); return null; });
      buffers.set(name, pending);
    }
    return buffers.get(name);
  }

  function endCharge(source) {
    const voice = charging.get(source);
    if (!voice) return;
    charging.delete(source);
    status.chargingHands = charging.size;
    const now = voice.gain.context.currentTime;
    voice.gain.gain.cancelScheduledValues(now);
    voice.gain.gain.setTargetAtTime(0, now, 0.016);
    voice.tone.stop(now + 0.08);
    voice.shimmer.stop(now + 0.08);
  }

  function stopCharging() {
    for (const source of charging.keys()) endCharge(source);
  }

  function charge(source, progress, present, locked) {
    if (!source || !present || !enabled) return endCharge(source);
    const context = getSharedAudioContext();
    if (context?.state !== "running") return;
    let voice = charging.get(source);
    if (!voice) {
      // A low tone and a faint high partial converge as the photons collect.
      // Each hand owns its envelope so moving or releasing one leaves the other audible.
      breathWave ??= context.createPeriodicWave(new Float32Array(6),
        new Float32Array([0, 1, 0.28, 0.07, 0.09, 0.03]));
      const tone = context.createOscillator(), shimmer = context.createOscillator();
      tone.setPeriodicWave(breathWave);
      const gain = context.createGain(), overtone = context.createGain();
      const pan = context.createStereoPanner();
      pan.pan.value = source.handedness === "left" ? -0.38 : source.handedness === "right" ? 0.38 : 0;
      gain.gain.value = 0;
      overtone.gain.value = 0.14;
      tone.connect(gain);
      shimmer.connect(overtone).connect(gain);
      gain.connect(pan).connect(context.destination);
      shimmer.onended = () => {
        tone.disconnect(); shimmer.disconnect(); overtone.disconnect(); gain.disconnect(); pan.disconnect();
      };
      voice = { tone, shimmer, gain, step: -1, locked: false };
      charging.set(source, voice);
      status.chargingHands = charging.size;
      status.chargesStarted++;
      tone.start(); shimmer.start();
    }
    const step = Math.max(0, Math.min(48, Math.round(progress * 48)));
    if (voice.step === step && voice.locked === locked) return;
    voice.step = step;
    voice.locked = locked;
    const t = step / 48, now = context.currentTime;
    const pitch = (source.handedness === "left" ? 146.83 : 220) * (1 + 0.5 * t);
    voice.tone.frequency.setTargetAtTime(pitch, now, 0.045);
    voice.shimmer.frequency.setTargetAtTime(pitch * (2.96 + 0.04 * t), now, 0.075);
    voice.gain.gain.setTargetAtTime(locked ? 0.034 : 0.018 + 0.058 * t, now, 0.085);
  }

  function setEnabled(value) {
    enabled = !!value;
    status.enabled = enabled;
    if (!enabled) {
      epoch++;
      stopCharging();
      for (const source of voices) source.stop();
      voices.clear();
      return;
    }
    const context = getSharedAudioContext();
    if (!context) return;
    if (context.state === "suspended") void context.resume().catch(() => {});
    for (const name of Object.keys(cues)) void load(context, name);
  }

  async function play(name) {
    const sample = name === "combined" || name === "impact" ? "collapse" : name;
    if (!enabled || !(sample in cues)) return false;
    const context = getSharedAudioContext();
    if (!context) return false;
    const requestedEpoch = epoch;
    const requestedAt = performance.now();
    if (context.state === "suspended") void context.resume().catch(() => {});
    const buffer = decoded.get(sample) ?? await load(context, sample);
    if (!buffer || context.state !== "running" || requestedEpoch !== epoch ||
        performance.now() - requestedAt > 250) return false;
    const source = context.createBufferSource();
    const gain = context.createGain();
    source.buffer = buffer;
    source.playbackRate.value = name === "combined" ? 0.76 : 1;
    gain.gain.value = cues[sample];
    source.connect(gain).connect(context.destination);
    source.onended = () => { voices.delete(source); source.disconnect(); gain.disconnect(); };
    voices.add(source);
    source.start();
    status.plays++;
    status.last = name;
    return true;
  }
  return { play, charge, stopCharging, setEnabled, status };
}
