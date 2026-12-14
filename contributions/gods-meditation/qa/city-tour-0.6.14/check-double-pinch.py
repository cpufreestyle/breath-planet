from pathlib import Path
import json,tempfile,threading,subprocess,math
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
from playwright.sync_api import sync_playwright
root=Path.cwd()
out=root/'qa/city-tour-0.6.14'
out.mkdir(parents=True,exist_ok=True)
class Handler(SimpleHTTPRequestHandler):
 def __init__(self,*args,**kw):super().__init__(*args,directory=str(root/'android/vr/src/main/assets'),**kw)
 def translate_path(self,path):
  if path.endswith('park-island.glb'):return str(root/'android/vr/src/main/assets/park-island.glb')
  return super().translate_path(path)
 def log_message(self,*args):pass
server=ThreadingHTTPServer(('127.0.0.1',0),Handler)
threading.Thread(target=server.serve_forever,daemon=True).start()
with tempfile.TemporaryDirectory() as td,sync_playwright() as pw:
 shim=Path(td)/'iwer.js'
 subprocess.run([str(root/'node_modules/.bin/esbuild.cmd'),'scripts/xr/virtual-device.js','--bundle','--outfile='+str(shim)],check=True)
 b=pw.chromium.launch(channel='chrome',args=['--enable-unsafe-swiftshader'])
 url=f'http://127.0.0.1:{server.server_port}/xr/creation/index.html?visit=tour&mode=vr'
 p=b.new_page(viewport={'width':900,'height':680});p.add_init_script(path=shim);p.set_default_timeout(35000)
 err=[];p.on('pageerror',lambda e:err.append(str(e)))
 p.goto(url)
 p.wait_for_function("document.body.dataset.yoga==='city' && window.device?.activeSession")
 p.evaluate('window.originalSession=device.activeSession')
 def tick():p.evaluate('()=>new Promise(done=>device.activeSession.requestAnimationFrame(()=>device.activeSession.requestAnimationFrame(()=>done())))')
 def state(screen):p.wait_for_function("s=>document.body.dataset.yoga===s&&!document.body.hasAttribute('aria-busy')",arg=screen)
 def press(x,y,z,yaw=0):
  p.evaluate('([x,y,z,yaw])=>{const c=device.controllers.right;c.position.set(x,y,z);c.quaternion.set(0,Math.sin(yaw/2),0,Math.cos(yaw/2))}',[x,y,z,yaw]);tick()
  p.evaluate("device.controllers.right.updateButtonValue('trigger',1)");tick()
  p.evaluate("device.controllers.right.updateButtonValue('trigger',0)");tick()
 p.evaluate("""()=>{device.primaryInputMode='hand'; const yaw=.232,pitch=.51;device.quaternion.set(Math.sin(pitch/2)*Math.cos(yaw/2),Math.sin(yaw/2)*Math.cos(pitch/2),-Math.sin(yaw/2)*Math.sin(pitch/2),Math.cos(yaw/2)*Math.cos(pitch/2));}""")
 tick()
 p.evaluate("device.hands.left.updatePinchValue(1)");tick()
 assert p.evaluate("document.body.dataset.yoga==='city'")
 p.evaluate("device.hands.right.updatePinchValue(1)");tick()
 state('room')
 p.evaluate("device.hands.left.updatePinchValue(0);device.hands.right.updatePinchValue(0);device.primaryInputMode='controller'")
 p.wait_for_function("meditationEnvironment().roomSource==='baked'")
 tick()
 assert p.evaluate('device.activeSession===originalSession') and not err,err
 p.close()
 p=b.new_page()
 errors=[];p.on('pageerror',lambda e:errors.append(str(e)))
 p.goto(url)
 sizes=[]
 for w,h in [(390,844),(844,390),(360,800),(840,720),(1024,800)]:
  p.set_viewport_size(dict(width=w,height=h))
  assert p.get_by_role('button',name='进入窗边卧室').is_visible()
  assert p.evaluate('document.documentElement.scrollWidth===innerWidth')
  sizes.append([w,h])
 p.get_by_role('button',name='进入窗边卧室').click()
 p.wait_for_function("meditationEnvironment().roomSource==='baked'")
 p.wait_for_function("!document.body.hasAttribute('aria-busy')")
 p.locator('canvas').screenshot(path=out/'bedroom.png')
 p.mouse.move(140,460);p.mouse.down();p.mouse.move(390,460,steps=12);p.mouse.up()
 p.locator('canvas').screenshot(path=out/'bedroom-wall.png')
 assert not errors,errors
 (out/'double-pinch.json').write_text(json.dumps(dict(route=['city','single-pinch stayed in city','double-pinch opened bedroom'], sameSession=True, pageErrors=err+errors, viewports=sizes),indent=2),'utf8')
 b.close()
server.shutdown()


