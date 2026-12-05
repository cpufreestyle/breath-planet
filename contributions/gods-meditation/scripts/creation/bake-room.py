"""Bake the authored room once, retaining its full meshes, procedural textures and draw state."""
import json
import subprocess
import tempfile
from pathlib import Path
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[2]
destination=root/'android/vr/src/main/assets/xr/creation/nature/seated-room.glb'
source="""
import {GLTFExporter} from 'three/examples/jsm/exporters/GLTFExporter.js';
import {prepareRoomDetail} from './scripts/creation/room-detail.js';
window.bake=async()=>{
 const generator=prepareRoomDetail();let item;do{item=generator.next()}while(!item.done);
 const group=item.value;
 for(const mesh of group.children){
   const m=mesh.material;
   m.userData.drawState={transparent:m.transparent,opacity:m.opacity,depthWrite:m.depthWrite,
     side:m.side,polygonOffset:m.polygonOffset,polygonOffsetFactor:m.polygonOffsetFactor,polygonOffsetUnits:m.polygonOffsetUnits};
 }
 const bytes=await new GLTFExporter().parseAsync(group,{binary:true,onlyVisible:false});
 return new Promise(resolve=>{let reader=new FileReader();reader.onload=()=>resolve(reader.result.split(',')[1]);reader.readAsDataURL(new Blob([bytes]))});
};
"""
with tempfile.TemporaryDirectory() as temp,sync_playwright() as pw:
 path=Path(temp)/'bake.js'
 options={'stdin':{'contents':source,'resolveDir':str(root)},'bundle':True,'outfile':str(path)}
 subprocess.run(['node','-e','require("esbuild").buildSync('+json.dumps(options)+')'],cwd=root,check=True)
 browser=pw.chromium.launch(channel='chrome',args=['--use-angle=swiftshader','--enable-unsafe-swiftshader'])
 page=browser.new_page();page.add_script_tag(path=path)
 import base64
 raw=base64.b64decode(page.evaluate("bake()"))
 assert raw[:4]==b'glTF'
 descriptor=json.loads(raw[20:20+int.from_bytes(raw[12:16],'little')])
 assert len(descriptor['images'])==6 and all('drawState' in m['extras'] for m in descriptor['materials'])
 destination.write_bytes(raw)
 print(len(raw),destination.stat().st_size,len(descriptor['meshes']))
 browser.close()
