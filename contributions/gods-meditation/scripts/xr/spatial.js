// Called only by the bundled world's renderer, before any XR rendering is installed.
import {Scene,Group,PerspectiveCamera,Vector3,Matrix4,Quaternion,CanvasTexture,MeshBasicMaterial,Mesh,PlaneGeometry,DoubleSide,Raycaster} from "three";
const city=location.pathname.includes("cat-city"), scale=city?.010:.009;
const entry=document.createElement("button");
const state={frames:0,locked:false,mode:null,anchor:false};
window.meditationSpatial=state;
Object.assign(entry.style,{position:"fixed",top:"7px",left:"50%",transform:"translateX(-50%)",zIndex:2147483646,background:"#172e32",color:"white",borderRadius:"12px",padding:"10px 18px"});
const mode=new URLSearchParams(location.search).get("mode")==="vr"?"immersive-vr":"immersive-ar";
entry.title="进入后，面向放置位置，按扳机或捏合固定。"; entry.textContent=mode==="immersive-ar"?"进入 MR · 放置场景":"进入 VR · 放置场景";
entry.disabled=true;
document.addEventListener("DOMContentLoaded",()=>document.body.append(entry));
let source,renderer,session,anchor,space,stage,model,camera,pose,reset,placing=true,opening=false;
const controls=[];
let anchorOffset=null;
const anchorPose=new Matrix4(), resolvedPose=new Matrix4(), unit=new Vector3(1,1,1);
const callbacks=new Map();
const raf=window.requestAnimationFrame.bind(window),cancel=window.cancelAnimationFrame.bind(window);
let nextId=0;
window.worldRAF=fn=>{
 const id=++nextId;
 const item={fn,native:0}; callbacks.set(id,item);
 if(!session)item.native=raf(t=>{if(callbacks.delete(id))fn(t)});
 return id;
};
window.worldCancel=id=>{const item=callbacks.get(id);if(item){cancel(item.native);callbacks.delete(id)}};
window.meditationCapture=(r,s)=>{
 if(session && source?.renderer===r)return true;
 if(!s?.isScene || !s.children.some(o=>o.isGroup)||s.children.length<3)return;
 if(!source||s.children.length>source.scene.children.length){
   source={scene:s,renderer:r};entry.disabled=false;
 }
};
function label(text,x,action){
 const c=document.createElement("canvas");c.width=384;c.height=96;
 const ctx=c.getContext("2d");function paint(title){ctx.fillStyle="#193234";ctx.fillRect(0,0,384,96);
 ctx.fillStyle="#fff1d5";ctx.textAlign="center";ctx.font="40px sans-serif";ctx.fillText(title,192,62,370)} paint(text);
 const mesh=new Mesh(new PlaneGeometry(.215,.054),new MeshBasicMaterial({map:new CanvasTexture(c),side:DoubleSide,depthTest:false,depthWrite:false}));
 mesh.position.set(x,-.08,.28);stage.add(mesh);mesh.renderOrder=10000; controls.push({mesh,action}); return {mesh,rename(title){paint(title);mesh.material.map.needsUpdate=true}};
}
const fromCreation=new URLSearchParams(location.search).get("from")==="creation";
const roomDoors={"memory":["lamp","借光室"],"film":["film","窗边室"],"skill-learning":["bell","铜作间"],"absorber":["leaf","育苗间"]};
function enterCreationDoor(){
 const role=window.meditationCity?.activeInterior?.(),door=roomDoors[role];
 if(!door)return;
 sessionStorage.setItem("creation.returnRoom",door[0]);const leave=()=>history.back();
 if(session)session.end().then(leave);else leave()
}
function programMenu(){
 const options=[];
 if(city){
  const game=window.meditationCity;
  if(game){
   for(const v of game.battle.getState().villains) options.push([v.name,()=>game.battle.start({villainId:v.id})]);
   options.push(["下一幕",()=>game.battle.advanceAct()],["结束事件",()=>game.battle.stop()],["复原建筑",()=>game.battle.restoreCity()],
    ["警务事件",()=>game.justice.triggerCase(0)],["推进警务",()=>game.justice.advanceStage()]);
   const interiors={"dispatch":"调度所","memory":"档案馆","film":"放映港","desk-assistant":"市政厅","reading-radar":"向量矩阵","project-atlas":"作品星云","skill-alignment":"规则实验室","tongpin-knowledge":"同频书屋","skill-learning":"学学工坊","absorber":"外事馆"};
   for(const [id,title] of Object.entries(interiors))if(game.hasInterior(id)) options.push([title,()=>game.enterInterior(id)]);
   options.push(["回街区",()=>game.exitInterior()]);
   if(fromCreation)for(const [role,[,title]] of Object.entries(roomDoors))options.push(["进"+title,()=>{if(game.activeInterior?.()!==role)game.enterInterior(role);sessionStorage.setItem("creation.returnRoom",roomDoors[role][0]);session.end().then(()=>history.back())}]);
  }
 }else{
  options.push(["烟花演出",()=>action(document.querySelector("#app.showing")?"#show-exit":"#show-button")]);
  for(const el of document.querySelectorAll("button[data-ride],button[data-feature]")){
   options.push([el.querySelector("strong")?.textContent||el.textContent,()=>{
    el.click();if(el.hasAttribute("data-feature")&&!document.querySelector("#feature-action")?.hidden)action("#feature-action");
   }]);
  }
 }
 if(!options.length)return;
 let i=0;const choose=label(options[0][0],0,()=>{options[i][1]();state.lastAction=options[i][0]});
 choose.mesh.position.y-=.152;
 for(const delta of [-1,1]){
  const button=label(delta<0?"上一项":"下一项",delta*.24,()=>{
   i=(i+delta+options.length)%options.length;choose.rename(options[i][0]);
  });button.mesh.position.y-=.152;
 }
 state.programs=options.length;
}
function action(selector){document.querySelector(selector)?.click()}
function enterPose(frame,ref){
 const view=frame.getViewerPose(ref);if(!view)return;
 const t=view.transform,p=t.position,q=t.orientation;
 const f=new Vector3(0,0,-1).applyQuaternion(new Quaternion(q.x,q.y,q.z,q.w));
 f.y=0;if(f.lengthSq()<.001)f.set(0,0,-1);f.normalize();
 stage.position.set(p.x+f.x*1.2,p.y-.39,p.z+f.z*1.2);
 stage.rotation.y=Math.atan2(-f.x,-f.z);
}
async function lock(frame){
 if(!placing)return;
 placing=false;state.locked=true;
 const epoch=session;
 if(frame.createAnchor && typeof XRRigidTransform!=="undefined"){
   try{
     const p=stage.position,q=stage.quaternion;
     const result=await frame.createAnchor(new XRRigidTransform({x:p.x,y:p.y,z:p.z},{x:q.x,y:q.y,z:q.z,w:q.w}),space);
     if(epoch!==session||placing){result.delete();return}
     anchor=result;anchorOffset=null;state.anchor=true;
   }catch{/* local-floor keeps the pose fixed for this session. */}
 }
}
function unlock(){anchor?.delete();anchor=null;anchorOffset=null;placing=true;state.anchor=false;state.locked=false}
const pointer=new Raycaster(), aimRotation=new Quaternion();
const intersections=[], targets=[];
function pointedControl(frame,input){
 const ray=frame.getPose(input.targetRaySpace,space);
 if(!ray)return;
 const t=ray.transform;
 pointer.ray.origin.copy(t.position);
 pointer.ray.direction.set(0,0,-1).applyQuaternion(aimRotation.copy(t.orientation));
 intersections.length=0;
 pointer.intersectObjects(targets,false,intersections);
 return intersections[0]?.object;
}
function updateFocus(frame){
 for(const {mesh} of controls)mesh.userData.focused=false;
 if(!placing)for(const input of session.inputSources){
  const mesh=pointedControl(frame,input);
  if(mesh)mesh.userData.focused=true;
 }
 state.focused=controls.some(({mesh})=>mesh.userData.focused);
 for(const {mesh} of controls)mesh.material.color.setHex(mesh.userData.focused?0x80ffad:0xffffff);
}
function select(event){
 if(!event.frame.getViewerPose(space))return;
 if(anchor&&!event.frame.getPose(anchor.anchorSpace,space))return;
 if(placing){enterPose(event.frame,space);lock(event.frame);return}
 const target=pointedControl(event.frame,event.inputSource);
 controls.find(({mesh})=>mesh===target)?.action();
}
function cleanup(){
 renderer?.setAnimationLoop(null);renderer?.dispose();renderer?.forceContextLoss();renderer=null;
 space?.removeEventListener("reset",reset);unlock();controls.splice(0).forEach(({mesh})=>{mesh.geometry.dispose();mesh.material.map.dispose();mesh.material.dispose()});
 targets.length=0;state.focused=false;state.lastLocked=null;
 session=null;space=null;stage=null;model=null;state.mode=null;state.frames=0;
 for(const [id,item] of callbacks)item.native=raf(t=>{if(callbacks.delete(id))item.fn(t)});
 entry.disabled=false;entry.hidden=false;
}
async function begin(){
 if(!source||opening||session)return;
 opening=true;entry.disabled=true;
 try{
  if(!navigator.xr||!await navigator.xr.isSessionSupported(mode))throw Error("当前运行环境不支持所选 XR 模式");
  session=await navigator.xr.requestSession(mode,{requiredFeatures:["local-floor"],optionalFeatures:["anchors"]});
  session.addEventListener("end",()=>queueMicrotask(cleanup),{once:true});
  for(const item of callbacks.values())cancel(item.native);
  renderer=new source.renderer.constructor({alpha:true,antialias:true,powerPreference:"high-performance"});
  renderer.toneMapping=source.renderer.toneMapping;renderer.toneMappingExposure=source.renderer.toneMappingExposure;
  renderer.outputColorSpace=source.renderer.outputColorSpace;
  renderer.xr.enabled=true;renderer.xr.setReferenceSpaceType("local-floor");renderer.xr.setFramebufferScaleFactor(.8);
  await renderer.xr.setSession(session);space=renderer.xr.getReferenceSpace();
  state.mode=mode;state.blend=session.environmentBlendMode;
  if(mode==="immersive-ar"&&state.blend==="opaque")throw Error("当前设备未提供透视合成");
  camera=new PerspectiveCamera(65,1,.025,120);stage=new Group();model=new Group();stage.add(model);
  model.scale.setScalar(scale); model.position.z=city?-.32:0;
  const world=new Scene();world.add(stage);world.environment=source.scene.environment;
  const placementLabel=label("捏合或按扳机放置",-.36,unlock);
  label("场景大小",0,()=>{model.scale.setScalar(model.scale.x>scale*1.01?scale:scale*2.5);state.scale=model.scale.x});
  controls.at(-1).mesh.position.y-=.077;
  label(city?"城市事件":"烟花演出",-.12,()=>action(city?"#street3-random-battle-btn":document.querySelector("#app.showing")?"#show-exit":"#show-button"));
  label("声音",.12,()=>action(city?"#street3-audio":"#sound"));
  label("退出空间",.36,()=>session.end());
  programMenu();targets.push(...controls.map(({mesh})=>mesh));
  reset=()=>{if(!anchor)unlock()};space.addEventListener("reset",reset);
  session.addEventListener("select",select);
  entry.hidden=true;entry.disabled=false;
  renderer.setAnimationLoop((time,frame)=>{
   if(!frame)return;
   const view=frame.getViewerPose(space);if(!view)return;
   for(const [id,item] of [...callbacks]){if(callbacks.delete(id))item.fn(time)}
   if(placing)enterPose(frame,space);
   if(state.lastLocked!==state.locked){placementLabel.rename(state.locked?"重新放置":"捏合或按扳机放置");state.lastLocked=state.locked}
   if(anchor){const a=frame.getPose(anchor.anchorSpace,space);if(!a)return;
    anchorPose.fromArray(a.transform.matrix);
    if(!anchorOffset){stage.updateMatrix();anchorOffset=anchorPose.clone().invert().multiply(stage.matrix)}
    resolvedPose.multiplyMatrices(anchorPose,anchorOffset).decompose(stage.position,stage.quaternion,unit)}
   stage.updateMatrixWorld(true);updateFocus(frame);
   const s=source.scene;
   world.background=mode==="immersive-ar"?null:s.background;
   world.environment=s.environment;renderer.setClearColor(0x152835,mode==="immersive-ar"?0:1);
   // Reparent only for the eye render. Game simulation keeps its original coordinate system.
   const lights=[];
   s.traverseVisible(l=>{if(l.isPointLight||l.isSpotLight){lights.push([l,l.intensity,l.distance]);l.intensity*=model.scale.x**l.decay;l.distance*=model.scale.x}});
   model.add(s);
   try{renderer.render(world,camera)}finally{model.remove(s);for(const [l,intensity,distance] of lights){l.intensity=intensity;l.distance=distance} s.updateMatrixWorld(true)}
   state.frames++;state.skyAlpha=mode==="immersive-ar"?0:1;state.orientation=stage.quaternion.toArray();state.position=stage.position.toArray();state.eye=[view.transform.position.x,view.transform.position.y,view.transform.position.z];
  });
 }catch(e){
  if(session)await session.end().catch(()=>{});entry.textContent="重试 · "+e.message;entry.disabled=false;entry.hidden=false;
 }finally{opening=false}
}
entry.onclick=begin;
if(new URLSearchParams(location.search).get("from")==="creation"){
 document.addEventListener("DOMContentLoaded",()=>{
   const back=document.createElement("button");back.textContent="返回创世海湾";
   Object.assign(back.style,{position:"fixed",top:"8px",left:"8px",zIndex:2147483646});back.onclick=()=>history.back();document.body.append(back);
   if(city){
     const door=back.cloneNode(false);door.style.top="58px";door.onclick=enterCreationDoor;document.body.append(door);
     const refresh=()=>{const d=roomDoors[window.meditationCity?.activeInterior?.()];door.hidden=!d;if(d)door.textContent="进入"+d[1]};
     refresh();const watcher=setInterval(refresh,450);window.addEventListener("pagehide",()=>clearInterval(watcher),{once:true});
   }
 });
}
