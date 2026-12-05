"""Rebuild the three CC0 soundscape edits; Python 3 and FFmpeg required."""
import hashlib, json, pathlib, subprocess, urllib.request

HERE = pathlib.Path(__file__).resolve().parent
REV = 'f298bf5d4fa9a0f1552ce8ca437ea1d940b42d4f'
BASE = f'https://raw.githubusercontent.com/euuuuuuan/todak-public/{REV}/'
SOURCES = {
    'waves': 'assets/ambience/waves_calm.ogg',
    'music': 'assets/music/ambient/Ambient_Soundscape.ogg',
}

def fetch(path):
    return urllib.request.urlopen(BASE + path, timeout=90).read()

def main():
    import tempfile
    manifest = {'repository': 'https://github.com/euuuuuuan/todak-public', 'revision': REV, 'inputs': [], 'outputs': []}
    licences = json.loads(fetch('assets/music/LICENCES.json'))
    music = next(r for r in licences if r['file'] == 'Ambient_Soundscape.ogg')
    manifest['music_credit'] = music
    manifest['recording_credit'] = {'author': 'profispiesser', 'source': 'https://freesound.org/people/profispiesser/sounds/543819/', 'licence': 'CC0 1.0', 'licence_url': 'https://creativecommons.org/publicdomain/zero/1.0/'}
    (HERE/'upstream-CREDITS.md').write_bytes(fetch('CREDITS.md'))
    with tempfile.TemporaryDirectory(prefix='meditation-sound-') as temp:
        for key, path in SOURCES.items():
            data = fetch(path)
            pathlib.Path(temp, key+'.ogg').write_bytes(data)
            manifest['inputs'].append({'id': key, 'url': BASE+path, 'sha256': hashlib.sha256(data).hexdigest(), 'bytes': len(data)})
        for theme, wavefilter, musicfilter in [
            ('shore', 'highpass=f=80,lowpass=f=6500,volume=0.64', 'highpass=f=110,lowpass=f=4000,volume=0.20'),
            ('deep', 'highpass=f=65,lowpass=f=650,volume=0.65', 'highpass=f=80,lowpass=f=1500,volume=0.26'),
            ('stars', 'highpass=f=350,lowpass=f=1800,volume=0.035', 'highpass=f=110,lowpass=f=5500,volume=0.46'),
        ]:
            graph = f'[0:a]{wavefilter}[w];[1:a]{musicfilter}[m];[w][m]amix=inputs=2:normalize=0,alimiter=limit=0.85:level=0,atrim=end=26,asplit[a][b];[a]atrim=start=24:end=26,asetpts=PTS-STARTPTS[tail];[b]atrim=end=24,asetpts=PTS-STARTPTS[body];[tail][body]acrossfade=d=2:c1=tri:c2=tri[out]'
            cmd = ['ffmpeg','-hide_banner','-loglevel','error','-y','-i',str(pathlib.Path(temp,'waves.ogg')),'-i',str(pathlib.Path(temp,'music.ogg')),'-filter_complex',graph,'-map','[out]','-ar','32000','-ac','2','-c:a','libvorbis','-q:a','3',str(HERE/(theme+'.ogg'))]
            subprocess.run(cmd, check=True)
            subprocess.run(['ffmpeg','-v','error','-i',str(HERE/(theme+'.ogg')),'-f','null','-'],check=True)
            data = (HERE/(theme+'.ogg')).read_bytes()
            manifest['outputs'].append({'file':theme+'.ogg','sha256':hashlib.sha256(data).hexdigest(),'bytes':len(data),'filter_complex':graph,'sample_rate':32000,'channels':2,'seconds':24,'codec':'Vorbis quality 3','decode':'ffmpeg exit 0'})
    (HERE/'SOURCES.json').write_text(json.dumps(manifest,ensure_ascii=False,indent=2)+'\n',encoding='utf-8')
    print(json.dumps(manifest['outputs'],indent=2))

if __name__ == '__main__':
    main()
