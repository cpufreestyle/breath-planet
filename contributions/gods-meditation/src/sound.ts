export const palette = {
  library: { root: 146.83, partial: 2, decay: 1.8, beat: 1.5, melody: [0,7,12,4,9,7,2,4] },
  workshop: { root: 110, partial: 2.71, decay: 1.1, beat: 1.2, melody: [0,12,7,2,0,14,7,5] },
  greenhouse: { root: 196, partial: 3, decay: 0.72, beat: 1, melody: [0,4,7,14,9,7,4,2] }
} as const;
export type Theme = keyof typeof palette;

// Periodic phrases and periodic ambience make every soundtrack a seamless 24 s loop.
export function render(theme: Theme, rate = 24000) {
  const voice = palette[theme];
  const frames = rate * 24;
  const wave = Buffer.alloc(44 + frames * 2);
  wave.write("RIFF"); wave.writeUInt32LE(wave.length-8,4); wave.write("WAVEfmt ",8);
  wave.writeUInt32LE(16,16); wave.writeUInt16LE(1,20); wave.writeUInt16LE(1,22);
  wave.writeUInt32LE(rate,24); wave.writeUInt32LE(rate*2,28); wave.writeUInt16LE(2,32);
  wave.writeUInt16LE(16,34); wave.write("data",36); wave.writeUInt32LE(frames*2,40);
  const tau = Math.PI * 2;
  const count = Math.round(24/voice.beat);
  for (let i=0; i<frames; i++) {
    const t = i/rate;
    let value = .024*Math.sin(tau*Math.round(voice.root*12)*t/24);
    for (let k=0; k<5; k++) {
      const step = Math.floor(t/voice.beat)-k;
      const age = t-step*voice.beat;
      const note = ((step%count)+count)%count;
      const freq = voice.root*2**(voice.melody[note%8]/12);
      const envelope = Math.min(1,age/.065)*Math.exp(-age*voice.decay)*Math.min(1,(5*voice.beat-age)/.1);
      value += .16*envelope*(Math.sin(tau*freq*age)+.21*Math.sin(tau*freq*voice.partial*age));
    }
    wave.writeInt16LE(Math.round(value*32767),44+i*2);
  }
  return wave;
}
