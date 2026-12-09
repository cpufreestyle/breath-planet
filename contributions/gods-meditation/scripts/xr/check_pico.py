import json,itertools,requests,websocket,sys
import re,subprocess,os
from pathlib import Path
adb=str(Path(os.environ["LOCALAPPDATA"])/"Android/Sdk/platform-tools/adb.exe")
def device(*args):return subprocess.check_output([adb,"-s","emulator-5554",*args]).decode()
sockets=device("shell","cat","/proc/net/unix")
socket=re.findall(r"@(weblayer_devtools_remote_\d+)",sockets)[-1]
device("forward","tcp:19261","localabstract:"+socket)
targets=requests.get("http://127.0.0.1:19261/json",timeout=5).json()
print(next(t for t in targets if t.get("url","").startswith("http://127.0.0.1:18743/xr/"))['url'],flush=True)
ws=websocket.create_connection(next(t for t in targets if t.get("url","").startswith("http://127.0.0.1:18743/xr/"))["webSocketDebuggerUrl"],suppress_origin=True,timeout=80)
ids=itertools.count(1)
def call(method,params=None):
    id=next(ids);ws.send(json.dumps(dict(id=id,method=method,params=params or {})))
    while True:
        m=json.loads(ws.recv())
        if m.get('id')==id:
            if 'error' in m: raise RuntimeError(m)
            return m.get('result')
def ev(js):
    r=call('Runtime.evaluate',dict(expression=js,returnByValue=True,awaitPromise=True,userGesture=True))
    if 'exceptionDetails' in r: raise RuntimeError(r)
    return r['result'].get('value')


from pathlib import Path
import time,json,os,subprocess
adb=os.environ['LOCALAPPDATA']+'/Android/Sdk/platform-tools/adb.exe'
init="""(()=>{const orig=XRSystem.prototype.requestSession;XRSystem.prototype.requestSession=async function(...args){let s=await orig.apply(this,args);window.qaSession=s;return s};window.qaErrors=[];addEventListener('error',e=>qaErrors.push(e.message));const connect=AudioNode.prototype.connect;AudioNode.prototype.connect=function(t,...p){if(t instanceof AudioDestinationNode){window.qaMeter=this.context.createAnalyser();connect.call(this,qaMeter)}return connect.call(this,t,...p)}})()"""
call("Page.addScriptToEvaluateOnNewDocument",{"source":init})
def wait(expr,timeout=40):
    end=time.monotonic()+timeout
    while time.monotonic()<end:
        try:
            r=ev(expr)
            if r:return r
        except Exception:pass
        time.sleep(.65)
    raise RuntimeError("timeout "+expr)
report=Path("qa/pico-worlds.json")
selected=set(sys.argv[1:])
results=json.loads(report.read_text("utf8")) if selected and report.exists() else {}
for w in ['cat-city','starlight']:
 for mode in ['mr','vr']:
    key=w+'-'+mode
    if selected and key not in selected:continue
    try:
        call('Page.navigate',{'url':f'http://127.0.0.1:18743/xr/{w}/index.html?mode={mode}'})
        wait(f"location.pathname.endsWith('/xr/{w}/index.html')&&location.search==='?mode={mode}'&&document.readyState==='complete'&&window.meditationSpatial&&[...document.querySelectorAll('button')].some(b=>b.textContent.includes('放置场景')&&!b.disabled)",100)
        ev(init)
        ev("[...document.querySelectorAll('button')].find(b=>b.textContent.includes('放置场景')).click()")
        wait("meditationSpatial.frames>3",50)
        before=ev("({...meditationSpatial})")
        event="document.querySelector('#street3-random-battle-btn').click();document.querySelector('#street3-audio').click()" if w=='cat-city' else "document.querySelector('#sound').click();document.querySelector('#show-button').click()"
        ev(event)
        if not ev("meditationSpatial.locked"):
            ev("""qaSession.requestAnimationFrame((_,frame)=>{let source=qaSession.inputSources[0];if(source)qaSession.dispatchEvent(new XRInputSourceEvent('select',{frame,inputSource:source}))})""")
        wait("meditationSpatial.frames>12")
        eventState=wait("document.querySelector('#street3-battle-btn').dataset.live==='true'" if w=='cat-city' else "Number(document.querySelector('#show-dock').dataset.bursts)>0",45)
        data=ev("""(()=>{let a=new Float32Array(2048);window.qaMeter?.getFloatTimeDomainData(a);return {space:{...meditationSpatial},audio:window.qaMeter?.context.state,rms:Math.sqrt(a.reduce((n,v)=>n+v*v,0)/2048),errors:qaErrors}})()""")
        assert data['space']['locked'] and data['space']['mode']==('immersive-ar' if mode=='mr' else 'immersive-vr'),data
        assert data['space']['skyAlpha']==(0 if mode=='mr' else 1),data
        assert data['audio']=='running' and data['rms']>0 and not data['errors'],data
        Path('qa',f'pico-{key}.png').write_bytes(subprocess.check_output([adb,'-s','emulator-5554','exec-out','screencap','-p']))
        ev("qaSession.end()"); wait("meditationSpatial.mode===null")
        results[key]=dict(before=before,after=data,event=eventState,exit=True)
    except Exception as e:
        results[key]=dict(error=str(e)[:300])
    print(key,results[key],flush=True)
    Path('qa/pico-worlds.json').write_text(json.dumps(results,ensure_ascii=False,indent=2),'utf8')

assert all(r.get('exit') and r.get('event') and not r['after']['errors'] for r in results.values())
