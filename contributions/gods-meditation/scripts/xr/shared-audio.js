let sharedContext = null;

/**
 * Returns a single lazily-created shared AudioContext to avoid WebView
 * AudioContext cap exhaustion and audio-thread spin-up spikes on mobile XR.
 */
export function getSharedAudioContext() {
  if (sharedContext && sharedContext.state !== "closed") return sharedContext;
  const AudioCtor = globalThis.AudioContext || globalThis.webkitAudioContext;
  if (!AudioCtor) return null;
  try {
    sharedContext = new AudioCtor();
    return sharedContext;
  } catch {
    return null;
  }
}
