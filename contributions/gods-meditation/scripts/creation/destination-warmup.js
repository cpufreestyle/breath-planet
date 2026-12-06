import {Scene} from "three";

// Exercise the real vertex layout, program and texture bindings without touching
// either eye buffer. Program linking alone leaves allocation until the first draw.
export function* prepareDestination(renderer,camera,scene,destination,room,gate,roomMaterials,roomOnly=false){
 const stage=new Scene(),gl=renderer.getContext(),textures=new Set(),nodes=new Set();
 stage.matrixWorldAutoUpdate=false;
 const entries=[];
 function add(node,role){
   if(node.material&&!node.userData.bedroomHit&&!nodes.has(node)){nodes.add(node);entries.push([node,role])}
 }
 destination?.traverse(node=>add(node,"destination"));
 room?.traverse(node=>add(node,"room"));
 if(!roomOnly){
   add(gate.rim,"rim");
   scene.traverseVisible(node=>add(node,"visible"));
 }
 const lights=new Set();
 scene.traverseVisible(o=>{if(o.isLight)lights.add(o)});
 destination?.traverse(o=>{if(o.isLight)lights.add(o)});
 stage.children.push(...lights);
 function draw(node){
   const xr=renderer.xr.enabled,clear=renderer.autoClear,visible=node.visible,cull=node.frustumCulled;
   const discarded=gl.isEnabled(gl.RASTERIZER_DISCARD);
   try{
     renderer.xr.enabled=false;renderer.autoClear=false;
     node.visible=true;node.frustumCulled=false;stage.children.push(node);
     gl.enable(gl.RASTERIZER_DISCARD);
     renderer.render(stage,camera);
   }finally{
     if(!discarded)gl.disable(gl.RASTERIZER_DISCARD);
     stage.children.pop();node.visible=visible;node.frustumCulled=cull;
     renderer.autoClear=clear;renderer.xr.enabled=xr;
   }
 }
 const variants=new Set();
 function signature(node){
   return JSON.stringify([node.type,!!node.isInstancedMesh,!!node.instanceColor,node.geometry.attributes.color?.itemSize,
     ...[].concat(node.material).map(m=>[m.type,m.customProgramCacheKey(),m.vertexShader,m.fragmentShader,m.side,m.transparent,
       !!m.vertexColors,m.alphaTest,!!m.map,!!m.normalMap,!!m.roughnessMap,!!m.metalnessMap,!!m.emissiveMap,!!m.alphaMap,m.flatShading])]);
 }
 function* prime(node){
   const key=signature(node);if(variants.has(key))return;variants.add(key);
   // A parallel link can complete on the driver while the normal XR loop keeps
   // rendering. The fallback still prepares at most one draw in one frame.
   if(renderer.extensions.has("KHR_parallel_shader_compile")){
     let ready=false,error;
     renderer.compileAsync(node,camera,stage).then(()=>{ready=true},e=>{error=e;ready=true});
     while(!ready)yield;
     if(error)throw error;
   }
   draw(node);yield;
 }
 for(const [node,role] of entries){
   const materials=[].concat(node.material);
   for(const m of materials){
     for(const tex of [...Object.values(m),...Object.values(m.uniforms??{}).map(u=>u.value)]){
       if(!tex?.isTexture||textures.has(tex))continue;
       textures.add(tex);renderer.initTexture(tex);yield;
     }
     if(role==="destination"||role==="room")gate.prepare(m,role==="destination"?1:0);
   }
   yield* prime(node);
   if(role==="room"){
     const m=node.material;
     if(Array.isArray(m)||roomMaterials.get(m)?.transparent||(!roomOnly&&!m.transparent))continue;
     const transparent=m.transparent;
     try{
       m.transparent=!transparent;m.needsUpdate=true;
       if(roomOnly){
         // The detailed shell is still detached, so it can wait for the driver.
         yield* prime(node);
       }else{
         const key=signature(node);
         if(!variants.has(key)){variants.add(key);draw(node)}
       }
     }finally{m.transparent=transparent;m.needsUpdate=true}
     yield;
   }
 }
}
