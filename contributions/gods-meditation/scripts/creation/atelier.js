import {GLTFLoader} from "three/examples/jsm/loaders/GLTFLoader.js";
import {MeshoptDecoder} from "three/examples/jsm/libs/meshopt_decoder.module.js";

import {lightForest} from "./forest-light.js";
import {roomDecoder} from "./room-decoder.js";

const loader=new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
export async function loadBakedRoom(signal){
 const {decoder,close}=roomDecoder(signal);
 let scene;
 try{
   const response=await fetch("nature/seated-room.glb",{signal});
   if(!response.ok)throw Error("Room bundle "+response.status);
   const bytes=await response.arrayBuffer();
   signal.throwIfAborted();
   ({scene}=await new GLTFLoader().setMeshoptDecoder(decoder).parseAsync(bytes,new URL(".",response.url).href));
 }finally{close()}
 if(signal.aborted){releaseModel(scene);signal.throwIfAborted()}
 scene.traverse(o=>{
   for(const mat of [].concat(o.material??[])){
     if(mat.userData.drawState)Object.assign(mat,mat.userData.drawState);
     // The bedroom depth prepass already selects the nearest face throughout
     // the MR fade. Three can submit double-sided furniture in a single pass.
     if(!mat.transparent)mat.forceSinglePass=true;
   }
 });
 return scene;
}
const nightLight={forest:.34,camp:.43,aurora:.42,stars:.40,fireworks:.42,citynight:.48};

// Reuse the near tree's decoded cutout and GPU texture on the instanced distant
// tree line. Stems have negative UVs and keep their opaque bark.
function dressDistantTrees(base,leafMap){
 if(!leafMap)return;
 const decorated=new Set();
 base.traverse(o=>{
   const m=o.material;
   if(!o.geometry?.hasAttribute("branchUV")||decorated.has(m))return;
   decorated.add(m);
   const prior=m.onBeforeCompile,key=m.customProgramCacheKey();
   m.onBeforeCompile=function(s,r){
     prior.call(this,s,r);s.uniforms.boughMap={value:leafMap};
     s.vertexShader="attribute vec2 branchUV;varying vec2 boughUV;\n"+s.vertexShader.replace(/void main\s*\(\s*\)\s*\{/,v=>v+"boughUV=branchUV;");
     const apply=`if(boughUV.x>=0.){vec4 leaf=texture2D(boughMap,boughUV);if(leaf.a<.115)discard;
       gl_FragColor.rgb*=.73+.48*clamp(leaf.g*2.5,0.,1.);}
     `;
     s.fragmentShader="uniform sampler2D boughMap;varying vec2 boughUV;\n"+s.fragmentShader.replace("#include <tonemapping_fragment>",apply+"#include <tonemapping_fragment>");
   };
   m.customProgramCacheKey=()=>key+"|bough-cutout";m.needsUpdate=true;
 });
}

export function releaseModel(tree){
 const geometry=new Set(),materials=new Set(),instanced=[];
 tree.removeFromParent();
 tree.traverse(node=>{
   if(node.isInstancedMesh)instanced.push(node);
   if(node.geometry)geometry.add(node.geometry);
   for(const m of [].concat(node.material||[]))materials.add(m);
 });
 instanced.forEach(m=>m.dispose());
 geometry.forEach(g=>g.dispose());
 const textures=new Set();
 materials.forEach(m=>{
   for(const v of Object.values(m))if(v?.isTexture)textures.add(v);
   if(m.uniforms)for(const u of Object.values(m.uniforms))if(u?.value?.isTexture)textures.add(u.value);
   m.dispose();
 });
 textures.forEach(t=>{t.dispose();t.source?.data?.close?.()});
}

// Wait before binding the portal masks so each Blender mesh participates in
// the same per-eye cut as its environment. Keep the base world usable offline
// even when an optional model fails to decode.
export function withAtelier(base,theme,invalidate){
 const controller=new AbortController();
 let updateLight=null,model=null,disposed=false,state="loading";
 const timer=setTimeout(()=>{
   if(state==="loading"){state="fallback";controller.abort();invalidate()}
 },5000);
 async function load(){
   try{
     const response=await fetch("/xr/creation/nature/"+theme+"-atelier.glb",{signal:controller.signal});
     if(!response.ok)throw Error("HTTP "+response.status);
     const bytes=await response.arrayBuffer();
     if(disposed||state!=="loading")return;
     const result=await loader.parseAsync(bytes,new URL(".",response.url).href);
     if(disposed||state!=="loading"){releaseModel(result.scene);return}
     model=result.scene;
     const materials=new Set();
     model.traverse(node=>{for(const mat of [].concat(node.material||[]))materials.add(mat)});
     const propSurface=[...materials].find(m=>m.name==="Glade_PropSurface");
     const textured=[...materials].filter(m=>m.name.startsWith("Boughs ")||m.name.startsWith("Grove bark ")||m.name==="Glade_Canopy"||m.name==="Glade_Bark");
     if(!propSurface?.map||!propSurface.normalMap||!propSurface.roughnessMap||textured.some(m=>!m.map)){
       releaseModel(model);model=null;throw Error("Incomplete landscape surface atlas")
     }
     if(theme==="forest")updateLight=lightForest(model,base.root);
     else{
       materials.forEach(mat=>{
         mat.color.multiplyScalar(nightLight[theme]??1);
         if(theme==="deep")mat.color.multiply({r:.73,g:.93,b:1.05});
       });
       dressDistantTrees(base.root,[...materials].find(m=>m.name.startsWith("Boughs "))?.map);
     }
     base.root.traverse(node=>{if(node.userData.coarseBank)node.visible=false});
     model.visible=false;base.root.add(model);state="ready";invalidate();
   }catch(error){
     if(!disposed&&state==="loading"){state="fallback";console.warn("Blender landscape unavailable",theme,error.message);invalidate()}
   }finally{clearTimeout(timer)}
 }
 void load();
 return {root:base.root,get ready(){return base.ready&&state!=="loading"},get error(){return base.error},
   get detail(){return state},
   update(t,bg,visible){base.update(t,bg,visible);if(model)model.visible=visible;if(visible&&updateLight)updateLight(t)},
   dispose(){disposed=true;clearTimeout(timer);controller.abort();if(model)releaseModel(model);base.dispose()}};
}
