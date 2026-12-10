import * as T from "three";
import { GLTFExporter } from "three/addons/exporters/GLTFExporter.js";
import { writeFile } from "node:fs/promises";
import {createLeisureDistrict} from "./leisure-cut.mjs";

// Node provides Blob; the exporter uses this browser adapter to finish binary GLB.
globalThis.FileReader = class {
  readAsArrayBuffer(blob) {
    blob.arrayBuffer().then(bytes => { this.result = bytes; this.onloadend(); });
  }
};
const scene = new T.Scene();
const park = createLeisureDistrict(T,scene);
park.position.set(29.8,0,-42.2);
const shore = new T.Mesh(new T.CylinderGeometry(1, .82,1,22), new T.MeshBasicMaterial({color:0xc8ad80}));
shore.scale.set(12,1.6,9.5);
shore.position.y=-1.35;
scene.add(shore);
const water= new T.Mesh(new T.CylinderGeometry(1,1,.14,36),new T.MeshBasicMaterial({color:0x357b83}));
water.scale.set(14.5,1,11.5);
water.position.y=-2.12;
scene.add(water);
park.traverse(mesh=>{
  if(!mesh.isMesh)return;
  const g=mesh.geometry;
  // Bake directional light into the original vertex palette for predictable MR/VR exposure.
  const col=g.attributes.color, n=g.attributes.normal;
  for(let i=0;i<col.count;i++){
    const shade=.67+.33*Math.max(0,.32*n.getX(i)+.82*n.getY(i)+.46*n.getZ(i));
    col.setXYZ(i,col.getX(i)*shade,col.getY(i)*shade,col.getZ(i)*shade);
  }
  mesh.material=new T.MeshBasicMaterial({vertexColors:true});
});
// Arrange the meditation buildings along the approach to the original pier.
function block(x,y,z,w,h,d,color) {
  const mesh=new T.Mesh(new T.BoxGeometry(w,h,d),new T.MeshBasicMaterial({color}));
  mesh.position.set(x,y,z); scene.add(mesh);
}
block(0,-.1,-8,11,.6,3.8,0xac976e);
for (const [i,wall,height] of [[0,0xa77f58,2.4],[1,0xae6752,1.6],[2,0x59988a,2.0]]) {
  const x=(i-1)*3.5;
  block(x,height/2,-8.2,2.65,height,2.2,wall);
  block(x,height+.1,-8.2,2.85,.2,2.4,0x66594f);
  for(const dx of [-.72,0,.72]) block(x+dx,height*.55,-7.08,.4,.65,.06,0xffd08b);
}
const presentation=new T.Group();
presentation.add(...scene.children.slice());
presentation.rotation.set(.34,-.42,0,"XYZ");
scene.add(presentation);
const binary=await new GLTFExporter().parseAsync(scene,{binary:true});
await writeFile("android/vr/src/main/assets/park-island.glb",Buffer.from(binary));
console.log("Island GLB",binary.byteLength);

