// Local recordings/music and procedural soundscapes; provenance travels with
// sound/SOURCES.json and sound/GENERATED_SOURCES.json. No network service needed.
const themes = new Set(["shore", "deep", "stars", "forest", "spring", "camp", "waves", "aurora", "fireworks", "citynight"]);
export function createAmbience() {
  let context = null, abort = null, generation = 0, wanted = "", volume = 0;
  const tracks = new Map();
  function release(track) {
    clearTimeout(track.retire);track.retire = null;
    try { track.source?.stop(); } catch { /* already stopped */ }
    track.source?.disconnect(); track.gain?.disconnect();
    if (track.source) track.source.buffer = null;
    track.source = null; track.gain = null;
  }
  function gain(track, value) {
    if (!track.gain || !context) return;
    const param = track.gain.gain, now = context.currentTime;
    param.cancelScheduledValues(now);
    param.setTargetAtTime(value, now, .65);
  }
  function stop() {
    ++generation;
    abort?.abort(); abort = null;
    for (const track of tracks.values()) release(track);
    tracks.clear();
    const old = context; context = null; wanted = ""; volume = 0;
    if (old && old.state !== "closed") void old.close().catch(() => {});
  }
  function update(theme, level, enabled) {
    if (!enabled || !themes.has(theme)) { if (context) stop(); return; }
    const next = Math.max(0, Math.min(1, Number.isFinite(level) ? level : 0));
    if (!context && next === 0) return;
    if (!context) {
      const Constructor = globalThis.AudioContext || globalThis.webkitAudioContext;
      if (!Constructor) return;
      try { context = new Constructor(); abort = new AbortController(); }
      catch { return; }
    }
    // Call update from the user's sound gesture as well as transition ticks.
    if (context.state === "suspended") void context.resume().catch(() => {});
    const changed = wanted !== theme || volume !== next;
    wanted = theme; volume = next;
    if (changed) for (const [key, track] of tracks) {
      gain(track, key === wanted ? volume * .55 : 0);
      if (key === wanted) { clearTimeout(track.retire);track.retire = null; }
      else if (!track.retire) {
        // Five gain time constants: let the crossfade finish, then release the
        // decoder buffer and source. Revisiting during the fade reuses it.
        track.retire = setTimeout(() => {
          if (wanted === key || tracks.get(key) !== track) return;
          release(track);tracks.delete(key);
        }, 3250);
      }
    }
    if (tracks.has(theme)) return;
    const track = {}, ctx = context, ticket = generation;
    tracks.set(theme, track);
    // Keep the URL relative to the served creation page, including bundle builds.
    void fetch(new URL(`sound/${theme}.ogg`, document.baseURI), { signal: abort.signal })
      .then(response => { if (!response.ok) throw Error(`Ambience ${response.status}`); return response.arrayBuffer(); })
      .then(bytes => ctx.decodeAudioData(bytes))
      .then(buffer => {
        if (ticket !== generation || context !== ctx || ctx.state === "closed" || tracks.get(theme) !== track) return;
        const source = ctx.createBufferSource(), node = ctx.createGain();
        source.buffer = buffer; source.loop = true; node.gain.value = 0;
        source.connect(node); node.connect(ctx.destination);
        track.source = source; track.gain = node;
        source.start(); gain(track, wanted === theme ? volume * .55 : 0);
      })
      .catch(error => {
        // A failed theme remains a quiet sentinel until stop/re-entry; avoid a
        // request storm if update is called every animation frame.
        if (ticket === generation && error.name !== "AbortError")
          console.warn("Meditation ambience unavailable:", theme, error.message);
      });
  }
  let cueContext;
  function cue(){
    if(!globalThis.AudioContext)return;
    try{
      cueContext??=new AudioContext();void cueContext.resume().catch(()=>{});
      const time=cueContext.currentTime, tone=cueContext.createOscillator(), gain=cueContext.createGain();
      tone.frequency.setValueAtTime(330,time);tone.frequency.exponentialRampToValueAtTime(196,time+.36);
      gain.gain.setValueAtTime(.001,time);gain.gain.exponentialRampToValueAtTime(.07,time+.045);gain.gain.exponentialRampToValueAtTime(.001,time+.36);
      tone.connect(gain);gain.connect(cueContext.destination);tone.start();tone.stop(time+.37);
      tone.onended=()=>{tone.disconnect();gain.disconnect()};
    }catch{/* Playback is optional in runtimes without audio. */}
  }
  return { update, stop, cue };
}
