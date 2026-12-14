from pathlib import Path
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
from playwright.sync_api import sync_playwright
import json,threading
root=Path("android/vr/src/main/assets").resolve()
class Handler(SimpleHTTPRequestHandler):
 def __init__(self,*a,**k):super().__init__(*a,directory=str(root),**k)
 def log_message(self,*a):pass
server=ThreadingHTTPServer(("127.0.0.1",0),Handler);threading.Thread(target=server.serve_forever,daemon=True).start()
results={}
with sync_playwright() as p:
 b=p.chromium.launch(channel='chrome',headless=True,args=['--enable-unsafe-swiftshader'])
 for world in ['cat-city','starlight']:
  pg=b.new_page(viewport={'width':840,'height':720},reduced_motion='reduce')
  pg.goto(f'http://127.0.0.1:{server.server_port}/{world}/index.html',wait_until='domcontentloaded')
  pg.wait_for_selector('.street3-guide' if world=='cat-city' else '#loading[hidden]',state='attached',timeout=90000)
  result={}
  for w,h in [(390,844),(844,390),(360,800),(840,720),(1024,800),(1440,900)]:
   pg.set_viewport_size({'width':w,'height':h});pg.wait_for_timeout(230)
   result[str((w,h))]=pg.evaluate("""(()=>{let c=[...document.querySelectorAll('canvas')].find(c=>c.clientWidth>0);return {viewport:[innerWidth,innerHeight],overflow:document.documentElement.scrollWidth>innerWidth+1,canvas:c?[c.clientWidth,c.clientHeight]:null}})()""")
  # Use an isolated QA key to verify storage lifetime, then remove it.
  pg.evaluate("localStorage.setItem('meditation-qa-reload','alive')");pg.reload(wait_until="domcontentloaded")
  result["storage_reload"]=pg.evaluate("localStorage.getItem('meditation-qa-reload')==='alive'")
  pg.evaluate("localStorage.removeItem('meditation-qa-reload')")
  results[world]=result;print(world,result,flush=True);pg.close()
 b.close()
Path("qa/world-viewports.json").write_text(json.dumps(results,indent=2),"utf8")

for world, measurements in results.items():
 assert measurements["storage_reload"], world
 for viewport,sample in measurements.items():
  if viewport=="storage_reload":continue
  assert sample["canvas"] and min(sample["canvas"])>0 and not sample["overflow"], (world,viewport,sample)
