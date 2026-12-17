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
 p.add_init_script('let seed=39;Math.random=()=>((seed=Math.imul(1664525,seed)+1013904223)>>>0)/4294967296')
 p.route('**/bridge.js',lambda r:r.fulfill(content_type="application/javascript",body=(assets/'xr/bridge.js').read_text('utf8')+';const cap=window.meditationCapture;window.meditationCapture=(r,s)=>{if(s.isScene&&(!window.city||s.children.length>window.city.children.length))window.city=s;return cap(r,s)};const tick=window.worldRAF;let queue=[];window.worldRAF=cb=>tick(t=>{if(window.recording)queue.push(cb);else cb(t)});window.tickCity=t=>{window.worldRAF=cb=>queue.push(cb);const prev=queue;queue=[];for(const cb of prev)cb(t)}'))
 p.goto(f'http://127.0.0.1:{server.server_port}/xr/cat-city/index.html?entry=island&mode=mr')
 p.wait_for_function('!!window.city && !!window.meditationCity')
 p.wait_for_timeout(600)
 script=Path(td)/'interior.js'
 subprocess.run([str(root/'node_modules/.bin'/('esbuild.cmd' if os.name=='nt' else 'esbuild')),'--bundle','--outfile='+str(script)],cwd=root,check=True,input=b"""
 import * as T from "three";
 import { GLTFExporter } from "three/addons/exporters/GLTFExporter.js";
 window.exportInside=async id=>{
   const api=meditationCity;
   if(!api.enterInterior(id))throw Error(id);
   await new Promise(r=>setTimeout(r,250));
   const inside=city.getObjectByName('interior-'+id);
   const model=inside.clone();
   model.visible=true;model.position.set(0,0,0);model.rotation.set(0,0,0);model.scale.setScalar(1);
   const trash=[];
   model.traverse(o=>{if(o.isLight||o.isSprite||o.material?.isShaderMaterial)trash.push(o)});
   trash.forEach(o=>o.removeFromParent());
   const box=new T.Box3().setFromObject(model);
   const pivot=box.getCenter(new T.Vector3());
   model.position.sub(pivot);
   const glb=await new GLTFExporter().parseAsync(model,{binary:true,maxTextureSize:384});
   const data=await new Promise(resolve=>{const r=new FileReader();r.onload=()=>resolve(r.result.split(',')[1]);r.readAsDataURL(new Blob([glb]))});
   api.exitInterior();
   return {data,size:box.getSize(new T.Vector3()).toArray()};
 }
 """)
 p.add_script_tag(path=str(script))
 for key in p.evaluate('catIslandCatalogue.interiors'):
  value=p.evaluate('key=>exportInside(key)',key)
  binary=base64.b64decode(value['data'])
  print(key,len(binary),value['size'],flush=True)
  (assets/'mr-places'/('inside-'+key+'.glb')).write_bytes(binary)
  p.wait_for_timeout(550)
 b.close()
server.shutdown()
