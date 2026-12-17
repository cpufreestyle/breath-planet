"""Original instrumental loop for the harbour. All tones are generated locally."""
from pathlib import Path
import numpy as np
import soundfile as sf
import subprocess
from scipy.signal import butter,sosfilt

out = Path(__file__).resolve().parents[2]/'android/vr/src/main/assets/xr/island-sound/carol.ogg'
rate=24000
step=60/84/3
n=round(32*6*step*rate)
rng=np.random.default_rng(243)
music=np.zeros((n,2))

def note(when,key,gain,pan,kind='chime',length=2.15):
    t=np.arange(round(rate*length))/rate
    f=440*2**((key-69)/12)
    a=2*np.pi*t*f
    if kind=='chime':
        v=np.sin(a)+.37*np.sin(a*2.001)*np.exp(-3*t)+.25*np.sin(a*3.96)*np.exp(-5*t)+.11*np.sin(a*5.35)*np.exp(-8*t)
        v*=np.exp(-2.65*t)*(1-np.exp(-360*t))
    elif kind=='strings':
        v=(np.sin(a*.998)+np.sin(a*1.002)+.39*np.sin(a*2))*.48
        v*=np.sin(np.pi*t/length)**1.7
    elif kind=='sleigh':
        v=sosfilt(butter(3,[5300,9600],fs=rate,btype='band',output='sos'),rng.normal(size=len(t)))
        v=(v+.52*np.sin(a)+.24*np.sin(a*1.34))*np.exp(-17*t)*(1-np.exp(-260*t))
    else:
        v=(np.sin(a)+.36*np.sin(2*a)+.14*np.sin(3*a))*np.exp(-4*t)*(1-np.exp(-110*t))
    v*=gain*np.minimum(1,(length-t)*65)
    idx=(round(when*step*rate)+np.arange(len(t)))%n
    music[idx]+=v[:,None]*np.sqrt([.5-pan*.44,.5+pan*.44])

chords=[[48,55,64,67],[43,55,62,71],[45,57,64,72],[41,57,60,69],
        [50,57,65,69],[43,55,62,71],[48,55,64,67],[43,59,62,67]]
theme=[[76,79,84,83],[81,79,74],[76,81,84,88],[86,84,81],
       [77,81,86,84],[83,79,74,77],[76,72,79],[74,71,67]]
for bar in range(32):
    k=bar%8
    c=chords[k]
    s=bar*6
    for i in range(1,4):
        note(s-1,c[i],.12,(i-2)*.56,'strings',8*step)
    for offset,key in [(0,c[0]-12),(3,c[1]-12)]:
        note(s+offset,key,.47 if not offset else .26,.04,'bass',1.3)
    for j in [1,2,4,5]:
        note(s+j,c[[0,1,2,0,2,3][j]],.145,-.49,'bass',1)
    for j in [0,2,3,5]:
        note(s+j+rng.uniform(-.035,.035),100+j%2,.068 if j%3 else .105,.61 if j<3 else -.58,'sleigh',.38)
    phrase=theme[k]
    if 16<=bar<24:phrase=[c[2]+12,c[1]+12,c[3]+12]
    if bar in (15,31):phrase=[74,79,72]
    for j,key in enumerate(phrase):
        offset=([0,2,3,5] if len(phrase)==4 else [0,2,3])[j]
        note(s+offset,key,.29 if j==0 else .225,.24)
        if bar>=8 and j==0:note(s+offset,key-12,.14,-.41)
        if bar>=24 and j==2:note(s+offset+.04,key+12,.074,-.32)
echo=music.copy()
for ms,g in [(73,.19),(157,.15),(234,.12),(358,.075),(547,.055)]:
    music+=np.roll(echo[:,::-1],int(rate*ms/1000),axis=0)*g
music*=.104/np.sqrt(np.mean(music**2))
subprocess.run(['ffmpeg','-loglevel','error','-y','-f','f32le','-ar',str(rate),'-ac','2','-i','pipe:0','-c:a','libvorbis','-q:a','5',str(out)],input=music.astype('<f4').tobytes(),check=True)
result,sr=sf.read(out)
assert len(result)==n and sr==rate and result.shape[1]==2 and np.max(np.abs(result))<.95
print('seconds',len(result)/sr,'peak',np.max(abs(result)),'rms',np.sqrt(np.mean(result**2)),'loop seam',np.max(abs(result[0]-result[-1])))
