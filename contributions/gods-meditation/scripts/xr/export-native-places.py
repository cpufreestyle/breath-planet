"""Split the live city by gameplay identity and sample the original animation tracks for the native mixed stage."""
from pathlib import Path
import threading,tempfile,subprocess,os,base64
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[2]
assets=root/'android/vr/src/main/assets'
class Handler(SimpleHTTPRequestHandler):
 def __init__(self,*args,**kw):super().__init__(*args,directory=str(assets),**kw)
 def translate_path(self,path):
  asset=Path(super().translate_path(path))
  if not asset.exists() and asset.parent.name=="cat-city":return str(assets/'cat-city'/asset.name)
  return str(asset)
 def log_message(self,*args):pass
server=ThreadingHTTPServer(('127.0.0.1',0),Handler)
threading.Thread(target=server.serve_forever,daemon=True).start()
with tempfile.TemporaryDirectory() as td,sync_playwright() as pw:
 b=pw.chromium.launch(channel='chrome',args=['--enable-unsafe-swiftshader'])
 p=b.new_page(viewport={'width':1000,'height':680})
 import json
 out=assets/'mr-places';out.mkdir(exist_ok=True)
 p.goto(f'http://127.0.0.1:{server.server_port}/xr/creation/nature/../index.html?visit=bedroom')
 p.evaluate("history.replaceState({},'', '/xr/creation/index.html')")
 script=Path(td)/'dest.js'
 subprocess.run([str(root/'node_modules/.bin'/('esbuild.cmd' if os.name=='nt' else 'esbuild')),'scripts/xr/native-places.js','--bundle','--outfile='+str(script)],cwd=root,check=True)
 p.add_script_tag(path=str(script))
 import sys
 for key in sys.argv[1:] or 'ink-0 ink-1 ink-2 ink-3 lamp leaf bell room shore aurora waves camp forest fireworks citynight deep spring stars'.split():
  try:
   r=p.evaluate('key=>window.destination(key)',key)
   binary=base64.b64decode(r['data'])
   (out/(key+'.glb')).write_bytes(binary)
   if key=='room':(out/'frames.json').write_text(json.dumps(r['targets']),encoding='utf8')
   print(key,len(binary),flush=True)
  except Exception as e:raise RuntimeError(key) from e
 b.close()
server.shutdown()
