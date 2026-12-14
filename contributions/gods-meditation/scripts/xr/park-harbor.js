import {BoxGeometry, Box3, Group, Matrix4, Mesh, MeshStandardMaterial, PlaneGeometry, ShaderMaterial, Vector3} from "three";
import {GLTFLoader} from "three/examples/jsm/loaders/GLTFLoader.js";
import {parkFireworks} from "./park-fireworks.js";

export function parkActions(doc,inspect){
 const el=id=>doc.getElementById(id);
 const click=id=>el(id)?.click();
 const sourceButtons=selector=>[...doc.querySelectorAll(selector)].map(button=>[
   button.querySelector("strong")?.textContent||button.textContent.trim(),()=>button.click()
 ]);
 const rides=sourceButtons("button[data-ride]"),features=sourceButtons("button[data-feature]");
 return [
   ["游乐设施",null,()=>rides],["花园互动",null,()=>features],
   ["重演或推进装置",()=>click("feature-action")],
   ["城堡导览",()=>click("tour")],["导览站点",null,()=>sourceButtons("button[data-stop]")],
   ["烟花演出",()=>click(el("app").classList.contains("showing")?"show-exit":"show-button")],
   ["日夜切换",()=>click("time")],...(inspect?[
     ["近看车顶僵尸",()=>{doc.querySelector('[data-ride="skyline"]')?.click();inspect("roof-zombie")}],
     ["近看园内僵尸",()=>inspect("zombie")],["返回乐园全景",()=>inspect(null)]
   ]:[]),
   ["暂停或继续乘坐",()=>click("ride-play")],["调节车速",()=>click("ride-speed")],
   ["下车",()=>click("ride-exit")],["离开导览",()=>click("exit")],
   ["回到全景",()=>click("reset")]
 ];
}

// In passthrough the two original ground meshes meet the real floor. Keep the
// source shaders (including wakes, wet pavement and time of day) and every
// gameplay object; only feather the outer, flat portions of these two meshes.
export function shorelineMaterials(state){
 const surfaces=[],amount={value:1};
 function add(mesh,shape){
   if(!mesh||state.mode!=="immersive-ar"||surfaces.some(s=>s.mesh===mesh))return;
   const source=mesh.material;
   if(!source?.isMeshStandardMaterial)return;
   const shore=source.clone();
   shore.color=source.color;shore.emissive=source.emissive;shore.transparent=true;
   shore.onBeforeCompile=(shader,renderer)=>{
     source.onBeforeCompile.call(source,shader,renderer);
     shader.uniforms.mrCoastAmount=amount;
     shader.vertexShader="varying vec3 vMrGround;\n"+shader.vertexShader.replace("#include <project_vertex>",
       "vMrGround=transformed;\n#include <project_vertex>");
     shader.fragmentShader="varying vec3 vMrGround;uniform float mrCoastAmount;\n"+shader.fragmentShader.replace("#include <opaque_fragment>",
       "#include <opaque_fragment>\n"+shape+"\n gl_FragColor.a*=1.-mrCoastAmount*rim;if(gl_FragColor.a<.003)discard;");
   };
   shore.customProgramCacheKey=()=>source.customProgramCacheKey()+shape;
   surfaces.push({mesh,source,shore});
 }
 return {
   city(scene){add(scene?.getObjectByName("estuary"),`
     float radius=length(vMrGround.xz/vec2(96.,87.));
     float rim=max(smoothstep(1.10,1.25,radius),smoothstep(.62,.96,radius)*(1.-smoothstep(-.94,-.73,vMrGround.y)));`)},
   park(scene){scene.traverse(o=>{
     if(!o.isMesh||o.material?.color?.getHex()!==0x739266)return;
     const g=o.geometry;if(!g.boundingBox)g.computeBoundingBox();
     const b=g.boundingBox;
     if(Math.abs(b.max.x-b.min.x-310.)>.02||Math.abs(b.max.z-b.min.z-300.)>.02||b.max.y-b.min.y>.02)return;
     add(o,`float radius=length(vMrGround.xz/vec2(151.,147.));
       float rim=smoothstep(.81,1.,radius);`);
   })},
   tick(){amount.value=1-(state.surroundMix??0);for(const {mesh,shore,source} of surfaces)mesh.material=amount.value>0?shore:source},
   dispose(){for(const {mesh,source,shore} of surfaces){mesh.material=source;shore.dispose()}surfaces.length=0}
 };
}

// Keep the landing, gangway and the park fixed in the island's placement frame.
// Only a visit opens the complete second game; it never asks for another XR session.
export function parkHarbor(stage,state,changeMenu,cityScene){
 const coast=shorelineMaterials(state);coast.city(cityScene);
 const harbor=new Group(),park=new Group(),pier=new Group();
 stage.add(harbor);harbor.add(pier,park);
 park.position.set(1.59,.012,-.45);park.scale.setScalar(.005);
 const exhibit=new Group();exhibit.position.set(.22,.32,-.06);harbor.add(exhibit);
 const actors=new Map(),mirrors=[];
 function inspect(kind){
   exhibit.traverse(o=>{if(o.isInstancedMesh)o.dispose()});exhibit.clear();mirrors.length=0;state.parkInspect=kind;state.parkInspectDrawn=0;
   const originals=actors.get(kind)??[];
   originals.forEach((node,i)=>{
     const basis=kind==="roof-zombie"?node.parent:node;
     const image=basis.clone(true),frame=new Group();
     frame.position.set((i-(originals.length-1)/2)*(kind==="roof-zombie"?.40:.17),0,0);
     frame.scale.setScalar(kind==="roof-zombie"?.095:.15);frame.rotation.y=-.71;
     image.visible=true;image.position.set(0,0,0);image.quaternion.identity();frame.add(image);exhibit.add(frame);
     const before=[],after=[];basis.traverse(o=>before.push(o));image.traverse(o=>after.push(o));
     for(let j=1;j<before.length;j++)mirrors.push([before[j],after[j],before[j]===node]);
     const actor=after[before.indexOf(node)];actor.visible=true;let first;
     actor.traverse(part=>{if(!first&&part.isMesh)first=part});
     if(first)first.onAfterRender=function(){state.parkInspectDrawn++;this.onAfterRender=()=>{}};

   });
 }
 const box=new BoxGeometry(),materials=[];
 function surface(color){const m=new MeshStandardMaterial({color,roughness:.89});materials.push(m);return m}
 const board=surface(0x8e765b),posts=surface(0x66584c),paint=surface(0xe4ce9f);
 function beam(material,x,y,z,w,h,d){
   const mesh=new Mesh(box,material);mesh.position.set(x,y,z);mesh.scale.set(w,h,d);pier.add(mesh);
 }
 const waterGeo=new PlaneGeometry(2,2);waterGeo.rotateX(-Math.PI/2);
 const tide={value:0};
 const waterMat=new ShaderMaterial({uniforms:{tide},transparent:true,depthWrite:false,
   vertexShader:"varying vec2 coast;void main(){coast=position.xz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
   fragmentShader:`varying vec2 coast;uniform float tide;void main(){
     float r=length(coast)+.03*sin(7.*coast.x+1.)*cos(8.*coast.y);
     float wave=.5+.5*sin(54.*coast.y+2.6*sin(9.*coast.x+tide*.34)+tide*.85);
     vec3 water=mix(vec3(.027,.112,.144),vec3(.10,.32,.34),smoothstep(.22,1.,r));
     water+=vec3(.06,.09,.081)*smoothstep(.90,1.,wave)*(.45+.40*cos(15.*coast.x));
     gl_FragColor=vec4(water,.87*(1.-smoothstep(.86,1.,r)));
     #include <tonemapping_fragment>
     #include <colorspace_fragment>
   }`});
 const water=new Mesh(waterGeo,waterMat);water.position.set(1.08,-.02,-.45);water.scale.set(1.40,1,.80);pier.add(water);

 beam(board,.97,.012,-.43,1.23,.018,.085);
 for(const side of [-1,1]){
   const z=-.43+side*.047;
   beam(paint,.97,.067,z,1.23,.006,.006);
   for(let i=0;i<9;i++)beam(posts,.37+i*.15,.025,z,.012,.091,.012);
 }
 let disposed=false,preview=null,frame=null,live=null,visiting=false,loading=false,elapsed=0;
 let lastReady=0;
 state.parkHarbor="anchored";
 const disposables=new Set();
 function releasePreview(model){model.traverse(o=>{
   if(o.geometry)disposables.add(o.geometry);
   for(const m of [].concat(o.material||[])){
     disposables.add(m);
     for(const v of Object.values(m))if(v?.isTexture)disposables.add(v);
   }
   if(o.isInstancedMesh)disposables.add(o);
 });for(const item of disposables)item.dispose();disposables.clear()}
 // This is the user's Dream Bay funfair model at the entrance to the full park.
 let previewFrames=0,previewRequested=false;
 function requestPreview(){
   previewRequested=true;
   new GLTFLoader().load("/xr/creation/park-island.glb",({scene:model})=>{
   if(disposed){releasePreview(model);return}
   const bounds=new Box3().setFromObject(model),center=bounds.getCenter(new Vector3()),size=bounds.getSize(new Vector3());
   const k=.72/Math.max(size.x,size.z);
   model.scale.setScalar(k);model.position.set(1.59-center.x*k,-bounds.min.y*k,-.45-center.z*k);
   preview=model;preview.visible=!visiting;harbor.add(model);
   },undefined,()=>{});
 }
 function close(){
   if(loading){frame?.remove();frame=null;live=null}
   inspect(null);visiting=false;loading=false;if(preview)preview.visible=true;
   const doc=frame?.contentDocument;
   if(doc?.getElementById("app")?.classList.contains("showing"))doc.getElementById("show-exit")?.click();
   frame?.contentWindow?.parkFireworks?.clear();
   if(doc?.getElementById("sound")?.getAttribute("aria-pressed")==="true")doc.getElementById("sound").click();
   changeMenu(null);state.parkHarbor="anchored";
 }
 function open(){
   if(visiting||loading){close();return}
   if(!frame){
     frame=document.createElement("iframe");frame.title="幻想乐园原作";
     frame.setAttribute("aria-hidden","true");frame.tabIndex=-1;
     frame.style.cssText="position:fixed;left:-200vw;top:0;width:640px;height:400px;border:0;pointer-events:none";
     frame.src="/xr/starlight/index.html?harbor=1";document.body.append(frame);
   }
   loading=true;lastReady=performance.now();state.parkHarbor="loading";
 }
 function tick(time){
   tide.value=time*.001;coast.tick();
   // Give placement and passthrough the first three presented frames.
   if(!previewRequested&&!visiting&&!loading&&++previewFrames>3)requestPreview();
   if(!loading&&!visiting)return;
   live=frame?.contentWindow?.parkPierRuntime;
   live?.tick(frame.contentWindow.performance.now());
   if(loading&&live?.scene&&frame.contentDocument.querySelector("#loading")?.hidden){
     loading=false;visiting=true;elapsed=time;if(preview)preview.visible=false;
     // The city ships Three r186, the unmodified original park ships r180.
     // Supply r186's culling dispatch on the embedded game's own Object3D
     // prototype, including actors and fireworks spawned after first entry.
     let base=Object.getPrototypeOf(live.scene);
     while(base&&!Object.hasOwn(base,"traverse"))base=Object.getPrototypeOf(base);
     if(base&&!base.intersectsFrustum)Object.defineProperty(base,"intersectsFrustum",{value:function(frustum){
       return this.isSprite?frustum.intersectsSprite(this):frustum.intersectsObject(this)
     }});
     const matrixType=Object.getPrototypeOf(live.scene.matrixWorld);
     if(!matrixType.determinantAffine)Object.defineProperty(matrixType,"determinantAffine",{value:Matrix4.prototype.determinantAffine});
     coast.park(live.scene);coast.tick();
     frame.contentWindow.parkFireworks ??= parkFireworks(live.scene);
     actors.clear();
     live.scene.traverse(node=>{
       const kind=node.userData.parkActor;
       if(kind!=="zombie"&&kind!=="roof-zombie")return;
       if(!actors.has(kind))actors.set(kind,[]);actors.get(kind).push(node);
     });
     state.parkActors=Object.fromEntries([...actors].map(([kind,nodes])=>[kind,nodes.length]));
     const doc=frame.contentDocument;changeMenu(parkActions(doc,inspect));
     state.parkHarbor="visiting";state.parkRideCount=doc.querySelectorAll("button[data-ride]").length;
     state.parkFeatureCount=doc.querySelectorAll("button[data-feature]").length;
   }else if(loading&&performance.now()-lastReady>45000){
     frame.remove();frame=null;live=null;close();state.parkHarbor="retry";
   }
   for(const [original,image,isSubject] of mirrors){
     image.position.copy(original.position);image.quaternion.copy(original.quaternion);image.scale.copy(original.scale);image.visible=isSubject||original.visible;
   }
   if(visiting)state.parkTime=Math.round((time-elapsed)/1000);
 }
 return {open,tick,get visiting(){return visiting},get loading(){return loading},
   get audible(){return frame?.contentDocument?.getElementById("sound")?.getAttribute("aria-pressed")==="true"},
   sound(){frame?.contentDocument?.getElementById("sound")?.click()},
   attach(){if(visiting&&live?.scene){park.add(live.scene);return live.scene}},
   detach(scene){if(scene){park.remove(scene);scene.updateMatrixWorld(true)}},
   scale(k){harbor.scale.setScalar(k)},
   dispose(){disposed=true;coast.dispose();inspect(null);harbor.removeFromParent();frame?.contentWindow?.parkFireworks?.dispose();frame?.remove();waterGeo.dispose();waterMat.dispose();if(preview)releasePreview(preview);box.dispose();for(const m of materials)m.dispose()}
 };
}
