"""Exercise the shipping UI in Chromium and replay the same view for resource comparisons."""
import json, os, sys, tempfile, threading, subprocess, hashlib
from pathlib import Path
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from playwright.sync_api import sync_playwright

root=Path("android/vr/src/main/assets").resolve()
raw=root.parent/"res/raw"
class Assets(SimpleHTTPRequestHandler):
    def __init__(self,*args,**kwargs):super().__init__(*args,directory=str(root),**kwargs)
    def translate_path(self,path):
        p=Path(super().translate_path(path))
        if p.name=="park-island.glb":return str(root/p.name)
        if p.suffix in {".wav",".flac"}:return str(raw/p.name)
        return str(p)
    def log_message(self,*args):pass
server=ThreadingHTTPServer(("127.0.0.1",0),Assets)
threading.Thread(target=server.serve_forever,daemon=True).start()
prefix=sys.argv[1] if len(sys.argv)>1 else "current"
baseline="c5cc0c5" if "--baseline" in sys.argv else None
folder=Path(tempfile.gettempdir())/"creation-quality"
folder.mkdir(exist_ok=True)
with sync_playwright() as pw:
    browser=pw.chromium.launch(channel="chrome",args=["--enable-unsafe-swiftshader","--autoplay-policy=no-user-gesture-required"])
    p=browser.new_page(viewport={"width":1100,"height":760},device_scale_factor=1)
    p.set_default_timeout(12000)
    p.add_init_script("""window.drawCount=0;for(const k of ['drawElements','drawArrays','drawElementsInstanced','drawArraysInstanced']){const v=WebGL2RenderingContext.prototype[k];WebGL2RenderingContext.prototype[k]=function(...a){drawCount++;return v.apply(this,a)}}""")
    errs=[];p.on("pageerror",lambda e:errs.append(str(e)))
    baseline_files={}
    if baseline:
        baseline=subprocess.check_output(["git","rev-parse",baseline],text=True).strip()
        for name in ("index.html","app.js"):
            data=subprocess.check_output(["git","show",f"{baseline}:android/vr/src/main/assets/xr/creation/{name}"])
            baseline_files[name]=hashlib.sha256(data).hexdigest()
            p.route("**/xr/creation/"+name,lambda route,request,body=data,n=name:route.fulfill(body=body,content_type="text/html" if n.endswith("html") else "application/javascript"))
    p.goto(f"http://127.0.0.1:{server.server_port}/xr/creation/index.html")
    def click(label):
        p.get_by_role("button",name=label,exact=True).click()
        p.wait_for_function("!document.body.hasAttribute('aria-busy')")
    def title(t):p.get_by_role("heading",name=t,exact=True).wait_for()
    def w():return p.evaluate("Object.values(JSON.parse(localStorage.getItem('meditation.creation.v1')).catalog).at(-1)")
    click("创造世界");click("准备放置");click("取消");click("准备放置");click("确认落点")
    click("借光馆");click("进入借光室");click("编辑纸灯");click("创造纸灯");click("取消");assert not w()["scene"]["rooms"]["lamp"]["style"]
    click("编辑纸灯");click("创造纸灯");click("确认改变");click("推演一个傍晚");click("放弃推演");assert not w()["scene"]["street"]
    click("推演一个傍晚");click("留下这次生长");assert w()["scene"]["street"]
    click("图案与声音");click("灯罩纹样");click("换内置候选");click("采用候选");assert w()["scene"]["rooms"]["lamp"]["image"]=="builtin:1"
    click("编辑纸灯");click("毁灭纸灯");click("确认改变");assert not w()["scene"]["street"]
    click("编辑纸灯");click("撤销");assert w()["scene"]["street"];click("返回")
    room_source = None
    if not baseline:
        p.wait_for_function("meditationEnvironment().roomPreview && meditationEnvironment().roomSource === 'baked'")
        room_source = p.evaluate("meditationEnvironment().roomSource")
    p.wait_for_timeout(450)
    p.locator("canvas").screenshot(path=str(folder/(prefix+"-room.png")))
    before=p.evaluate("drawCount");p.wait_for_timeout(1200);draws=p.evaluate("drawCount")-before
    click("坐下冥想");click("听建筑配乐");title("在窗边坐一会儿");p.wait_for_timeout(450)
    p.screenshot(path=str(folder/(prefix+"-quiet.png")))
    if prefix=="final":
        click("起身");click("图案与声音");click("灯罩纹样");click("生成设置")
        # A local test provider returns real decodable media; credentials never leave this fixture.
        p.locator("#endpoint").fill(f"http://127.0.0.1:{server.server_port}/generate")
        p.locator("#secret").fill("qa-synthetic")
        p.locator("#prompt").fill("细雨")
        click("保存设置")
        requests=[]
        def provider(route):
            payload=route.request.post_data_json
            assert route.request.headers["authorization"]=="Bearer qa-synthetic"
            requests.append(payload["kind"])
            if payload["kind"]=="image":
                route.fulfill(content_type="image/png",body=(folder/(prefix+"-quiet.png")).read_bytes())
            else:
                route.fulfill(content_type="audio/flac",body=(raw/"library.flac").read_bytes())
        p.route("**/generate",provider)
        click("外部生成");p.get_by_role("status").filter(has_text="生成完成").wait_for()
        click("采用候选");assert w()["scene"]["rooms"]["lamp"]["image"].startswith("asset:")
        click("图案与声音");click("创作循环配乐");click("外部生成")
        p.get_by_role("status").filter(has_text="生成完成").wait_for()
        click("采用候选");assert w()["scene"]["rooms"]["lamp"]["music"].startswith("asset:")
        assert requests==["image","music"] and "qa-synthetic" not in str(w())
        click("图案与声音");click("灯罩纹样");p.unroute("**/generate");p.route("**/generate",lambda r:r.abort())
        click("外部生成");p.get_by_role("status").filter(has_text="生成未完成").wait_for();click("取消")
        click("坐下冥想")
    click("起身");click("出门");click("回到街上")
    for house,room,obj in [("修理铺","铜作间","风铃"),("温室","育苗间","幼苗"),("借光馆","窗边室","挂画")]:
        click(house);click("进入"+room);click("编辑"+obj);click("创造"+obj);click("确认改变")
        if obj=="幼苗":click("推演一场雨");click("留下这次生长")
        click("出门");click("回到街上")
    click("修理铺");click("拆除建筑");click("确认改变");assert not w()["scene"]["buildings"]["workshop"]
    click("撤销");assert w()["scene"]["buildings"]["workshop"];click("回到街上")
    result=w();p.reload();click("继续这座城");assert w()==result
    sizes=[]
    for width,height in [(390,844),(844,390),(360,800),(840,720),(1024,800)]:
        p.set_viewport_size({"width":width,"height":height});p.wait_for_timeout(100)
        assert p.evaluate("document.documentElement.scrollWidth<=innerWidth")
        click("借光馆");click("回到街上");sizes.append([width,height])
        if width==390:
            from PIL import Image
            import io
            import time
            for _ in range(12):
                pixels=p.screenshot()
                frame=Image.open(io.BytesIO(pixels)).crop((5,90,385,540))
                if len(frame.resize((70,80)).convert("RGB").getcolors(6000))>65:break
                time.sleep(.2)
            else:raise AssertionError("City remained blank after viewport change")
            (folder/(prefix+"-mobile.png")).write_bytes(pixels)
    assert not errs,errs
    report=dict(roomSource=room_source,idleDrawCalls=draws,idleScene="ordinary-room",intervalMs=1200,revision=result["revision"],scene=result["scene"],sizes=sizes,errors=errs,baselineCommit=baseline,baselineFiles=baseline_files)
    (folder/(prefix+".json")).write_text(json.dumps(report,ensure_ascii=False,indent=2),"utf8")
    print(prefix,draws,result["revision"],sizes,folder,flush=True)
    browser.close()
server.shutdown()
