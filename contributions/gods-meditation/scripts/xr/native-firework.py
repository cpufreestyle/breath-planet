"""Original short, soft harbour firework sound for the native SoundPool."""
from pathlib import Path
import numpy as np
from scipy.signal import butter,sosfilt
import subprocess

rate=24000
t=np.arange(round(1.48*rate))/rate
rng=np.random.default_rng(132)
noise=rng.standard_normal(len(t))
bass=sosfilt(butter(2,[78,320],fs=rate,btype='band',output='sos'),noise)
spark=sosfilt(butter(3,[1050,6100],fs=rate,btype='band',output='sos'),noise)
body=(bass*5+.19*spark)*np.exp(-7.4*t)
for at in rng.uniform(.13,1.26,52):
    body+=.055*spark*np.exp(-170*np.abs(t-at))
body+=.23*np.roll(body,int(rate*.148))
result=np.tanh(body*1.42)*.78*np.minimum(t*420,1)*np.minimum((1.48-t)*15,1)
out=Path(__file__).resolve().parents[2]/'android/vr/src/main/assets/xr/island-sound/firework.ogg'
subprocess.run(['ffmpeg','-loglevel','error','-y','-f','f32le','-ar',str(rate),'-ac','1','-i','pipe:0','-c:a','libvorbis','-q:a','5',str(out)],input=result.astype('<f4').tobytes(),check=True)
