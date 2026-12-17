"""Build the native waterfront and light rail mixes from local audio only."""
from pathlib import Path
import numpy as np
from scipy.signal import butter, sosfilt
import soundfile as sf
import subprocess

root = Path(__file__).resolve().parents[2] / 'android/vr/src/main/assets/xr'
out = root / 'island-sound'
bed, sr = sf.read(root / 'creation/sound/citynight.ogg')
assert sr == 24000
rng = np.random.default_rng(34)


def band(n, lo, hi):
    signal = sosfilt(butter(3, (lo, hi), fs=sr, btype="bandpass", output="sos"), rng.normal(size=n))
    return signal / signal.std()


def tone(hz):
    return np.sin(np.cumsum(hz / sr) * 2 * np.pi)


def write(key, sample):
    sample = np.tanh(sample * (.115 / np.sqrt(np.mean(sample**2)))) * .83
    channels = 1 if sample.ndim == 1 else sample.shape[1]
    assert len(sample)>sr and np.isfinite(sample).all()
    subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-f", "f32le", "-ar", str(sr), "-ac", str(channels),
                    "-i", "pipe:0", "-c:a", "libvorbis", "-q:a", "5", str(out / (key+'.ogg'))],
                   input=sample.astype("<f4").tobytes(), check=True)
    data, rate = sf.read(out / (key+'.ogg'))
    assert rate == sr and len(data) == len(sample) and np.max(abs(data)) < 1
    print(key, len(data)/sr, round(10*np.log10(np.mean(data*data)),2), np.max(abs(data)))


def mix(at, wave, pan):
    index = (np.arange(len(wave)) + round(sr*at)) % len(bed)
    bed[index, 0] += wave * np.sqrt(.5-.46*pan)
    bed[index, 1] += wave * np.sqrt(.5+.46*pan)


# Slow stereo pass-bys, tyres and engines layered over the original harbour.
for i, at in enumerate([.3, 4.7, 8.3, 11.4, 16.8, 21.1]):
    t = np.arange(sr*5)/sr - 2.5
    pan = np.tanh(t*1.12)
    hz = (81 + 5*i)*(1-.095*pan)
    motor = .036*tone(hz) + .018*tone(2*hz) + .008*tone(3*hz)
    tyres = .024*band(len(t), 380, 2400) + .041*band(len(t), 78, 355)
    mix(at, (motor+tyres)*np.cos(t*np.pi/5)**2/(1+.48*t*t), (-1)**i*pan)

for at in [1.8, 10.2, 18.3]:
    for step in range(9):
        t = np.arange(sr//5)/sr
        tap = band(len(t),120,470)*np.exp(-42*t)+.47*band(len(t),800,3400)*np.exp(-27*t)
        mix(at+.45*step+rng.uniform(-.034,.034), .063*tap*np.sin((step+1)*np.pi/10), .18*(step-4))

for at in [5.8, 15.6]:
    t = np.arange(sr*2)/sr
    horn = tone(177+np.sin(t*7))+.55*tone(264+np.sin(t*4))
    mix(at,.017*horn*np.sin(t*np.pi/2)**3,.34)
write('street',bed)

# Wheel contacts at the rail joints, electric motor glissando and a two-note bell.
t = np.arange(sr*4)/sr
roll = .42*band(len(t),80,390)+.22*band(len(t),640,2600)
rail = roll + .36*tone(169+30*np.cos(t*.74)) + .13*tone(615-56*t)
for at in np.arange(.3,3.8,.47):
    for delta in (0,.092):
        age = t-at-delta
        rail += (age>0)*np.exp(-43*np.abs(age))*band(len(t),260,1800)*1.35
for at, pitch in ((.54,880),(.89,659)):
    age = np.maximum(t-at,0)
    rail += .71*np.sin(2*np.pi*age*pitch)*np.exp(-3.6*age)
write('light-rail',rail*np.sin(t*np.pi/4)**1.42)

# The impact, a low rolling tail and irregular masonry clatter decay separately.
t = np.arange(sr*5)/sr
boom = 1.75*tone(38+102*np.exp(-6*t))*np.exp(-2.4*t)
boom += band(len(t),38,126)*np.exp(-.86*t)
boom += band(len(t),210,2200)*(.85*np.exp(-8*t)+.08*np.exp(-t))
for at in [.19,.42,.83,1.29,1.93,2.41]:
    boom += .28*band(len(t),52,320)*np.exp(-4*np.abs(t-at))/(1+at)
for at in rng.uniform(.34,2.7,40):
    boom += .16*band(len(t),870,3700)*np.exp(-94*np.abs(t-at))/(1+at)
write('thunder',boom*np.minimum(1,t*200)*np.minimum(1,(5-t)*3))
