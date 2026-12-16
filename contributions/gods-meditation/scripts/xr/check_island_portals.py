"""Check cat-island portals with an entry-held and then a fresh IWER trigger."""
import hashlib
import json
import os
import subprocess
import tempfile
import threading
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import urlsplit

from playwright.sync_api import sync_playwright


ROOT = Path(__file__).resolve().parents[2]
ASSETS = ROOT / "android/vr/src/main/assets"
OUT = ROOT / "qa/scoring/island-portal-iwer.json"
BUILD = str(ROOT / "node_modules/.bin" / ("esbuild.cmd" if os.name == "nt" else "esbuild"))


def run():
    report = {"status": "running", "runtime": "IWER metaQuest3 controller, desktop Chrome", "cases": []}
    OUT.parent.mkdir(parents=True, exist_ok=True)
    def save():
        OUT.write_text(json.dumps(report, indent=2, ensure_ascii=False), "utf8")

    with tempfile.TemporaryDirectory(prefix="island-portal-") as tmp:
        tmp = Path(tmp)
        bridge = ASSETS / "xr/bridge.js"
        # Append only a read-only pose probe to the application entry for ray aiming.
        spatial = ROOT / "scripts/xr/spatial.js"
        probe = """
        window.portalProbe=key=>{
          const mesh=key==="ink"?guestCabinets[0]?.face:yogaHouse?.face;
          if(!mesh)return null;
          const v=mesh.position.clone();mesh.getWorldPosition(v);
          return {xyz:v.toArray(),focused:!!mesh.userData.focused,name:mesh.name};
        };
        """
        def bundle(source, dest):
            subprocess.run([BUILD, "--bundle", "--minify", "--loader=js", "--outfile="+str(dest)],
                           input=source, cwd=spatial.parent, check=True)
        subprocess.run([BUILD, "scripts/xr/spatial.js", "--bundle", "--minify",
                        "--outfile="+str(tmp/"plain.js")], cwd=ROOT, check=True)
        # The real browser package and the test input must be the same product build.
        assert bridge.read_bytes() == (tmp/"plain.js").read_bytes(), "packaged bridge differs from source"
        report["productionBridgeSha256"] = hashlib.sha256(bridge.read_bytes()).hexdigest()
        bundle(spatial.read_bytes()+probe.encode(), tmp/"probe.js")
        init = (ROOT/"scripts/xr/virtual-device.js").read_text("utf8")+"""
        if(location.pathname.includes("cat-city")){
          window.inputLog=[];
          const req=navigator.xr.requestSession.bind(navigator.xr);
          navigator.xr.requestSession=async(...args)=>{
            device.controllers.right.updateButtonValue("trigger",1);
            const session=await req(...args);
            window.portalTestSession=session;
            for(const type of ["selectstart","selectend","select"])
              session.addEventListener(type,e=>inputLog.push({type,frames:window.meditationSpatial?.frames||0}));
            return session;
          };
        }"""
        bundle(init.encode(),tmp/"iwer.js")
        class Handler(SimpleHTTPRequestHandler):
            def __init__(self,*args,**kw):
                super().__init__(*args,directory=str(ASSETS),**kw)
            def translate_path(self,path):
                p=Path(super().translate_path(path))
                if p.name=="bridge.js": return str(tmp/"probe.js")
                if not p.exists() and p.parent.name=="cat-city":return str(ASSETS/"cat-city"/p.name)
                return str(p)
            def log_message(self,*_): pass
        with ThreadingHTTPServer(("127.0.0.1",0),Handler) as server, sync_playwright() as pw:
            threading.Thread(target=server.serve_forever,daemon=True).start()
            base=f"http://127.0.0.1:{server.server_port}"
            browser=pw.chromium.launch(channel="chrome",args=["--enable-unsafe-swiftshader","--autoplay-policy=no-user-gesture-required"])
            page=browser.new_page(viewport={"width":800,"height":550})
            page.set_default_timeout(90000)
            page.add_init_script(path=tmp/"iwer.js")
            errors=[]
            page.on("pageerror",lambda e:errors.append(str(e)))
            report.update(browser=browser.version,errors=errors)
            save()
            def trigger(value):
                page.evaluate("v=>device.controllers.right.updateButtonValue('trigger',v)",value)
            def aim(key):
                page.evaluate("""key=>{const [x,y,z]=portalProbe(key).xyz,c=device.controllers.right;
                c.position.set(x,y,z+.2);c.quaternion.set(0,0,0,1)}""",key)
                page.wait_for_function("key=>portalProbe(key)?.focused",arg=key)
            try:
                for key in ("ink","yoga"):
                    case={"destination":key};report["cases"].append(case);save()
                    page.goto(base+"/xr/creation/entry.html?mode=mr",wait_until="domcontentloaded")
                    page.wait_for_url("**/cat-city/**")
                    page.wait_for_function("window.meditationSpatial?.frames>=4 || document.querySelector('#enter-spatial:not([disabled]):not([hidden])')?.offsetWidth>0")
                    curtain=page.locator("#enter-spatial")
                    if curtain.is_visible():curtain.click()
                    page.wait_for_function("window.meditationSpatial?.frames>=4")
                    aim("ink")
                    held="Array.from(portalTestSession.inputSources).find(s=>s.handedness==='right')?.gamepad?.buttons[0]?.pressed"
                    assert page.evaluate(held), "entry trigger not held on XRInputSource"
                    pre=page.evaluate("meditationSpatial.frames")
                    page.wait_for_function("n=>meditationSpatial.frames>=n+6",arg=pre)
                    page.wait_for_timeout(520)
                    case["heldFrames"]=page.evaluate("meditationSpatial.frames")-pre
                    trigger(0)
                    page.wait_for_function("!"+held)
                    page.wait_for_function("inputLog.some(e=>e.type==='selectend')")
                    page.wait_for_timeout(350)
                    assert "/cat-city/" in page.url,"release of entry gesture crossed a portal"
                    case["releasedWithoutTravel"]=True;case["entryEvents"]=page.evaluate("inputLog")
                    aim(key);save()
                    trigger(1);page.wait_for_function("inputLog.filter(e=>e.type==='selectstart').length>=1 && "+held)
                    page.wait_for_timeout(240)
                    trigger(0)
                    page.wait_for_url("**/arcade/index.html?game=ink*" if key=="ink" else "**/creation/index.html?visit=yoga*")
                    if key=="ink":page.get_by_role("button",name="进入 VR").wait_for()
                    else:
                        page.wait_for_function("document.body.dataset.yoga==='gallery'")
                        assert "mode=vr" in page.url
                    case["arrived"]=urlsplit(page.url).path+"?"+urlsplit(page.url).query
                    save()
                assert not errors,errors
                report["status"]="passed"
            except Exception as error:
                report.update(status="failed",error=str(error).splitlines()[0],path=urlsplit(page.url).path)
                raise
            finally:
                save();browser.close();server.shutdown()


if __name__=="__main__":
    run()
