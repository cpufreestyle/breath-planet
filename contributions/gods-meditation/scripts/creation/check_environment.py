"""Check the normal desktop entry, three visual stages and interruption; no virtual clock."""
from pathlib import Path
import json,threading
from PIL import Image,ImageFilter,ImageChops
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
from playwright.sync_api import sync_playwright
root=Path("android/vr/src/main/assets").resolve()
class Assets(SimpleHTTPRequestHandler):
    def __init__(self,*args,**kwargs):super().__init__(*args,directory=str(root),**kwargs)
    def translate_path(self,path):
        p=Path(super().translate_path(path))
        if p.name=="park-island.glb":return str(root/p.name)
        if p.suffix==".flac":return str(root.parent/"res/raw"/p.name)
        return str(p)
    def log_message(self,*args):pass
server=ThreadingHTTPServer(("127.0.0.1",0),Assets)
threading.Thread(target=server.serve_forever,daemon=True).start()
qa=Path("qa");shots={};errors=[];requests=[]
with sync_playwright() as pw:
 b=pw.chromium.launch(channel="chrome",args=["--enable-unsafe-swiftshader","--autoplay-policy=no-user-gesture-required"])
 p=b.new_page(viewport={"width":960,"height":720});p.set_default_timeout(45000)
 p.on("pageerror",lambda e:errors.append(str(e)))
 p.on("console",lambda m:errors.append(f"{m.text[:500]} {m.location.get('url','')}") if m.type=="error" else None)
 p.on("response",lambda r:requests.append([r.url.split("/")[-1],r.status]) if "/sound/" in r.url or "/nature/" in r.url else None)
 p.goto(f"http://127.0.0.1:{server.server_port}/xr/creation/index.html")
 def click(t):p.get_by_role("button",name=t,exact=True).click();p.wait_for_function("!document.body.hasAttribute('aria-busy')")
 def state():return p.evaluate("meditationEnvironment()")
 def wait(expr):p.wait_for_function("()=>{const e=meditationEnvironment();return "+expr+"}")
 def capture(k):
    shots[k]=state()
    p.locator("canvas").screenshot(path=str(qa/("环境-"+k+".png")))
 for t in ["创造世界","准备放置","确认落点","借光馆","进入借光室","编辑纸灯","创造纸灯","确认改变"]:click(t)
 wait('e.roomPreview&&e.roomSource==="baked"');capture("卧室")
 assert requests==[["seated-room.glb",200]],requests
 save=p.evaluate("localStorage.getItem('meditation.creation.v1')");click("坐下冥想")
 assert state()["inside"] and state()["phase"]=="room";capture("入座")
 click("听建筑配乐")
 wait("e.phase==='enclosed'");capture("完整房间")
 wait("e.nature>.36 && e.nature<.8");capture("海边过渡")
 for name,key in [("海边","shore"),("水下","deep"),("星空","stars")]:
    if key!="shore":click(name)
    wait(f"e.theme==='{key}'&&e.phase==='nature'&&e.modelReady");capture(name)
    assert state()["roomOpacity"]<.01 and not state()["assetError"]
 # A ready star mesh can still disappear behind the transparent sky dome.
 sky=Image.open(qa/"环境-星空.png").convert("L")
 sky=sky.crop((0,0,sky.width,int(sky.height*.42)))
 high=ImageChops.subtract(sky,sky.filter(ImageFilter.MedianFilter(5)))
 assert sum(high.histogram()[30:])>50, "Star points are hidden in the final render"
 click("留在房间");wait("e.paused&&e.nature===0");assert state()["roomOpacity"]==1
 click("起身");assert not state()["inside"];assert save==p.evaluate("localStorage.getItem('meditation.creation.v1')")
 n_requests=len(requests);click("坐下冥想");click("留在房间");wait("e.elapsed>=12");assert state()["paused"] and state()["nature"]==0
 assert requests[n_requests:]==[], "Held room loaded unselected nature assets"
 click("水下");wait("e.nature>.12");click("起身");assert not state()["inside"]
 for f in ["evening-sky.jpg","water-detail.png","shore.ogg","deep.ogg","stars.ogg","emperor_angelfish.glb","coast_land_rocks_03_lod2.glb"]:
    assert [f,200] in requests,(f,requests)
 # A missing environment must keep the seat usable, including on a narrow display.
 p.route("**/nature/coast_land_rocks_03_lod2.glb", lambda route:route.fulfill(status=404,body="missing model"))
 click("坐下冥想");wait("!!e.assetError && e.roomOpacity===1")
 for width,height in [(390,844),(844,390),(360,800),(840,720),(1024,800)]:
    p.set_viewport_size({"width":width,"height":height})
    controls=p.get_by_role("button",name="起身",exact=True)
    controls.scroll_into_view_if_needed();box=controls.bounding_box()
    assert box and 0<=box["x"] and box["x"]+box["width"]<=width+1
    canvas=p.locator("canvas");canvas.scroll_into_view_if_needed()
    box=canvas.bounding_box();x=box["x"]+box["width"]*.5;y=box["y"]+box["height"]*.5
    p.mouse.move(x,y);p.mouse.down();p.mouse.move(x+35,y+15,steps=3);p.mouse.up()
    assert state()["inside"] and state()["nature"]==0
 click("星空");wait("e.theme==='stars'&&e.nature>.97");click("起身")
 errors=[e for e in errors if "favicon" not in e and ("404" not in e or ("Not Found" not in e and "File not found" not in e))]
 assert not errors,errors
 (qa/"环境-桌面回归.json").write_text(json.dumps(dict(states=shots,requests=requests,errors=errors,storeUnchanged=True,modelFailureRecovery=True,seatedViewports=[[390,844],[844,390],[360,800],[840,720],[1024,800]]),indent=2),"utf8")
 print("PASS: seated room, enclosure, transitions, three environments, return and interruption")
 b.close()
server.shutdown()
