"""Run both original worlds in a virtual 6DoF headset. Requires Playwright Python and Chrome."""
import json,threading,subprocess,tempfile,sys,time
from pathlib import Path
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
from playwright.sync_api import sync_playwright
root=Path("android/vr/src/main/assets").resolve()
class Handler(SimpleHTTPRequestHandler):
    def __init__(self,*a,**k):super().__init__(*a,directory=str(root),**k)
    def translate_path(self,path):
        p=Path(super().translate_path(path))
        if not p.exists() and p.parent==root/"xr/cat-city":p=root/"cat-city"/p.name
        return str(p)
    def log_message(self,*args):pass
server=ThreadingHTTPServer(("127.0.0.1",0),Handler)
threading.Thread(target=server.serve_forever,daemon=True).start()
probe=Path(tempfile.gettempdir())/"meditation-virtual-device.js"
subprocess.run([str(Path("node_modules/.bin/esbuild.cmd").resolve()),"scripts/xr/virtual-device.js","--bundle","--outfile="+str(probe)],check=True)
results={}
with sync_playwright() as pw:
    browser=pw.chromium.launch(channel="chrome",headless=True,args=["--enable-unsafe-swiftshader","--autoplay-policy=no-user-gesture-required"])
    for w in ("cat-city","starlight"):
        for mode in ("mr","vr"):
            name=w+"-"+mode
            if len(sys.argv)>1 and name not in sys.argv:continue
            page=browser.new_page(viewport={"width":700,"height":520},device_scale_factor=1)
            errors=[]
            page.on("pageerror",lambda e:errors.append(str(e)))
            page.add_init_script(path=probe)
            try:
                page.goto(f"http://127.0.0.1:{server.server_port}/xr/{w}/index.html?mode={mode}",wait_until="domcontentloaded")
                catalog={}
                if mode=="mr":
                    if w=="cat-city":
                        page.wait_for_function("!!window.meditationCity")
                        catalog=page.evaluate("""()=>{let g=meditationCity, episodes={};for(const v of g.battle.getState().villains){
                          g.battle.start({villainId:v.id});let acts=[g.battle.getState().actKey];
                          for(let i=0;i<4;i++){g.battle.advanceAct();acts.push(g.battle.getState().actKey)}
                          episodes[v.id]=acts;g.battle.stop();g.battle.restoreCity();
                        }let c=g.justice.triggerCase(0);g.justice.advanceStage();return {episodes,justice:c.caseIndex};}""")
                        assert len(catalog["episodes"])>=5 and all(len(set(acts))==5 for acts in catalog["episodes"].values()),catalog
                    else:
                        page.wait_for_function("document.querySelector('#loading')?.hidden")
                        catalog=page.evaluate("""()=>{let rides=[],features=[];for(const b of document.querySelectorAll('button[data-ride]')){
                           b.click();rides.push({id:b.dataset.ride,active:!document.querySelector('#ride-dock').hidden});document.querySelector('#ride-exit').click()
                        }for(const b of document.querySelectorAll('button[data-feature]')){b.click();features.push(b.dataset.feature)}
                        return {rides,features}}""")
                        assert len(catalog["rides"])>5 and all(r["active"] for r in catalog["rides"]),catalog
                button=page.get_by_role("button",name="进入 "+mode.upper()+" · 放置场景")
                page.wait_for_function("window.meditationSpatial && [...document.querySelectorAll('button')].some(b=>b.textContent.includes('放置场景')&&!b.disabled)",timeout=90000)
                button.click(timeout=30000,force=True)
                page.wait_for_function("meditationSpatial.frames>=3",timeout=50000)
                def tick():
                    frames=page.evaluate("meditationSpatial.frames")
                    page.wait_for_function("n=>meditationSpatial.frames>n+1",arg=frames,timeout=25000)
                page.evaluate("device.controllers.right.updateButtonValue('trigger',1)");tick()
                page.evaluate("device.controllers.right.updateButtonValue('trigger',0)");tick()
                a=page.evaluate("({...meditationSpatial})");assert a["locked"],a
                page.evaluate("device.position.x+=.3;device.position.z-=.12;device.position.y+=.08;device.quaternion.set(.09,.18,.12,.974).normalize()");tick()
                b=page.evaluate("({...meditationSpatial})")
                assert max(abs(i-j) for i,j in zip(a["position"],b["position"]))<.002,(a,b)
                assert abs(b["eye"][0]-a["eye"][0])>.29,(a,b)
                assert b["blend"]==("alpha-blend" if mode=="mr" else "opaque"),b
                assert max(abs(i-j) for i,j in zip(a["orientation"],b["orientation"]))<.002
                def select_button(x,y):
                    page.evaluate("""([x,y])=>{let p=meditationSpatial.position,c=device.controllers.right;c.position.set(p[0]+x,p[1]+y,p[2]+.70);c.quaternion.set(0,0,0,1)}""",[x,y]);tick()
                    assert page.evaluate("meditationSpatial.focused"),"aim feedback"
                    page.evaluate("device.controllers.right.updateButtonValue('trigger',1)");tick()
                    page.evaluate("device.controllers.right.updateButtonValue('trigger',0)");tick()
                select_button(0,-.157)
                large=page.evaluate("meditationSpatial.scale")
                select_button(0,-.157)
                normal=page.evaluate("meditationSpatial.scale")
                assert normal>0 and abs(large/normal-2.5)<.001,"scale toggle ratio"
                select_button(.24,-.232);select_button(0,-.232)
                assert page.evaluate("!!meditationSpatial.lastAction"),"program control"
                select_button(-.36,-.08)
                assert not page.evaluate("meditationSpatial.locked"),"reposition control"
                page.evaluate("device.activeSession.end()");page.wait_for_function("meditationSpatial.mode===null")
                before_retry=page.evaluate("meditationSpatial.frames")
                assert before_retry==0
                if name=="cat-city-mr":
                    page.evaluate("""()=>{window.realRequest=XRSystem.prototype.requestSession;XRSystem.prototype.requestSession=async()=>{throw new DOMException("用户取消","NotAllowedError")}}""")
                    button.click(force=True);page.get_by_role("button",name="重试 · 用户取消").wait_for()
                    page.evaluate("""()=>{XRSystem.prototype.requestSession=window.realRequest;XRFrame.prototype.createAnchor=undefined}""")
                    page.get_by_role("button",name="重试 · 用户取消").click(force=True)
                    page.wait_for_function("meditationSpatial.frames>=3")
                    page.evaluate("device.controllers.right.updateButtonValue('trigger',1)");tick()
                    page.evaluate("device.controllers.right.updateButtonValue('trigger',0)");tick()
                    start=page.evaluate("({...meditationSpatial})");assert start["locked"] and not start["anchor"]
                    page.evaluate("device.position.z+=.2");tick()
                    assert page.evaluate("meditationSpatial.position")==start["position"]
                    page.evaluate("device.activeSession.end()");page.wait_for_function("meditationSpatial.mode===null")
                    catalog["fallback"]=["denial","retry","local-floor without anchors","re-entry","exit"]
                assert not errors,errors
                results[name]={"passed":True,"before":a,"after":b,"catalog":catalog,"controllerChecks":["aim feedback","scale","next program","run program","reposition"],"errors":errors[:4]}
            except Exception as e:
                results[name]={"passed":False,"error":str(e)[:240],"errors":errors[:6],"body":page.locator("body").inner_text(timeout=10000)[:240]}
            print(name,results[name],flush=True);page.close()
            Path("qa/xr-matrix.json").write_text(json.dumps(results,ensure_ascii=False,indent=2),"utf8")
    browser.close()
server.shutdown()
assert all(v["passed"] for v in results.values())
