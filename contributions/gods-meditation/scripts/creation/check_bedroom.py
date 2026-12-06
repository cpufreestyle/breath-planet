"""Read back the actual bedroom through the city door, the bed hit target and the held seat."""
from pathlib import Path
import hashlib, json, threading
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from playwright.sync_api import sync_playwright

assets = Path("android/vr/src/main/assets").resolve()
qa = Path("qa/bedroom")
qa.mkdir(parents=True, exist_ok=True)
class Assets(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(assets), **kwargs)
    def translate_path(self, path):
        file = Path(super().translate_path(path))
        return str(assets / file.name if file.name == "park-island.glb" else file)
    def log_message(self, *args):
        pass

server=ThreadingHTTPServer(("127.0.0.1",0),Assets)
threading.Thread(target=server.serve_forever,daemon=True).start()
with sync_playwright() as pw:
    browser=pw.chromium.launch(channel="chrome",args=["--enable-unsafe-swiftshader"])
    page=browser.new_page(viewport={"width":1040,"height":900})
    page.set_default_timeout(45000)
    errors=[];assets_read=[]
    page.on("pageerror",lambda e:errors.append(str(e)))
    page.on("response",lambda r:assets_read.append(r.url.split("/")[-1]) if "/nature/" in r.url else None)
    page.goto(f"http://127.0.0.1:{server.server_port}/xr/creation/index.html")
    def click(label):
        page.get_by_role("button",name=label,exact=True).click()
    for label in ["创造世界","准备放置","确认落点","借光馆"]:
        click(label)
    assert assets_read==[],assets_read
    click("进入借光室")
    page.wait_for_function("meditationEnvironment().roomPreview && meditationEnvironment().roomSource==='baked'")
    canvas=page.locator("canvas")
    canvas.screenshot(path=str(qa/"room-entry.png"))
    widths=[]
    for width,height in [(390,844),(844,390),(360,800),(840,720),(1024,800)]:
        page.set_viewport_size({"width":width,"height":height})
        canvas.scroll_into_view_if_needed()
        rect=canvas.bounding_box()
        assert 200<rect["width"]<=width and 100<rect["height"]<=height, rect
        control=page.get_by_role("button",name="坐下冥想",exact=True)
        control.scroll_into_view_if_needed()
        assert control.is_visible()
        page.screenshot(path=str(qa/f"viewport-{width}x{height}.png"))
        widths.append({"viewport":[width,height],"canvas":[round(rect["width"]),round(rect["height"])]})
    page.set_viewport_size({"width":1040,"height":900})
    rect=canvas.bounding_box()
    canvas.click(position={"x":rect["width"]*.23,"y":rect["height"]*.66})
    page.get_by_role("button",name="创造纸灯",exact=True).wait_for()
    click("返回")
    # Aim at the middle of the mattress from the documented seat eye.
    canvas.click(position={"x":rect["width"]*.5,"y":rect["height"]*.70})
    page.wait_for_function("meditationEnvironment().inside")
    click("留在房间")
    page.wait_for_function("meditationEnvironment().roomOpacity===1")
    canvas.screenshot(path=str(qa/"room-seated.png"))
    assert assets_read==["seated-room.glb"] and not errors,(assets_read, errors)
    click("起身")
    page.wait_for_function("meditationEnvironment().roomPreview")
    click("出门")
    assert not page.evaluate("meditationEnvironment().roomPreview")
    delayed=[]
    page.route("**/seated-room.glb",lambda route:delayed.append(route))
    click("进入借光室")
    page.wait_for_timeout(150)
    assert len(delayed)==1, delayed
    click("出门")
    assert not page.evaluate("meditationEnvironment().roomPreview")
    delayed[0].abort()
    page.unroute("**/seated-room.glb")
    page.route("**/seated-room.glb",lambda route:route.fulfill(status=503,body="fixture unavailable"))
    click("进入借光室")
    page.wait_for_function("meditationEnvironment().roomSource==='procedural'")
    click("出门")
    page.unroute("**/seated-room.glb")
    click("进入借光室")
    page.wait_for_function("meditationEnvironment().roomSource==='baked'")
    assert not errors,errors
    artifacts={name:hashlib.sha256((assets/"xr/creation"/name).read_bytes()).hexdigest() for name in ("index.html","app.js","nature/seated-room.glb")}
    result={"sha256":artifacts,"cancelledLoadAndReentered":True,"missingModelFallbackAndRecovery":True,"sawBedroomOnEntry":True,"bedHitStartsMeditation":True,"benchOpensEditor":True,"returnedToBedroom":True,"requestsThroughFirstExit":assets_read[:1],"viewports":widths,"errors":errors}
    (qa/"runtime.json").write_text(json.dumps(result,indent=2),encoding="utf8")
    print(result)
    browser.close()
server.shutdown()
