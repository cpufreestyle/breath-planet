"""Original short procedural MR cues. python -m pip install numpy soundfile"""
from pathlib import Path
import numpy as np
import soundfile as sf
out=Path(__file__).resolve().parents[2]/'android/vr/src/main/assets/xr/island-sound'
fs=24000
for name,length in [('charge',3.02),('motor',.9),('water',.48),('siren',1.45)]:
 t=np.arange(round(fs*length))/fs
 f=t/length
 def tone(freq):
  return np.sin(np.cumsum(freq+0*t)*2*np.pi/fs)
 if name=='charge':
  hz=184+240*f*f
  y=(.45*tone(hz)+.22*tone(hz*1.5)+.07*tone(hz*4+8*np.sin(t*17)))*(.22+.6*f)
 elif name=='water':
  y=sum(tone((650+i*180)*(1+f))*.16*np.exp(-6*np.abs(f-.12*i)) for i in range(5))
 elif name=='siren':
  y=tone(465+210*np.sin(3*f)**2)*.22
 else:y=tone(77+f*26)*.2+tone(153+f*52)*.09
 sf.write(out/(name+'.ogg'),y*np.minimum(1,np.minimum(f,1-f)*16),fs,subtype='VORBIS')
