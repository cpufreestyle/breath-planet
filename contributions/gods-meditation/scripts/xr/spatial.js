import {createSceneCurtain} from "./scene-curtain.js";
import {createPortalInput} from "./portal-input.js";
import {yogaExterior} from "../creation/yoga-gallery.js";
import {createGuestCabinet,GUEST_GAMES,openGuestGame} from "./guest-arcade.js";
import {createCityCadence} from "./city-cadence.ts";
import {WebGLRenderer} from "three";
import {createVilla} from "./villa.js";
import {bindIslandLayer} from "./villa-portal.js";
// Called only by the bundled world's renderer, before any XR rendering is installed.
import {BoxGeometry,Scene,Group,PerspectiveCamera,Vector3,Matrix4,Quaternion,CanvasTexture,MeshBasicMaterial,Mesh,PlaneGeometry,SphereGeometry,DoubleSide,Raycaster,SRGBColorSpace} from "three";
import {cityProgram} from "./city-program.js";
import {parkHarbor,parkActions} from "./park-harbor.js";
import {createSurround,surroundControl} from "./surround.js";
import {createDivineInput,systemAimSource} from "./divine-input.js";
import {bindSpatialSelection} from "./selection.js";
import {createDivineWorld} from "./divine-world.js";
import {divineMenu} from "./divine-menu.js";
import {createFingerButtons} from "./finger-buttons.js";
import {islandLesson} from "./island-lesson.js";
import {createDesktopRally,createXrRally} from "./cat-rally.js";
import {createHandVisuals} from "./hand-visuals.js";
import {createIslandResize,ISLAND_DEFAULT_SCALE,ISLAND_NATIVE_CENTER_Z,ISLAND_WAIST_DISTANCE,estimateIslandFovDeg} from "./island-resize.js";
import {createIslandWater} from "./island-water.js";
import {createIslandGrab} from "./island-grab.js";
import {createIslandSound} from "./island-sound.js";
import {createEyeBuildingHighlight} from "./eye-highlight.js";
const city=location.pathname.includes("cat-city"), scale=city?.010:.009;
const embeddedPark=!city&&new URLSearchParams(location.search).get("harbor")==="1";
// Three's attribute uploader tests typed arrays with instanceof. The original
// park builds its buffers in a second same-origin document, then the city's
// renderer uploads those very buffers. Allocate them in the renderer's realm.
if(embeddedPark&&window.parent!==window){
 for(const type of ["Float32Array","Float64Array","Int8Array","Uint8Array","Uint8ClampedArray","Int16Array","Uint16Array","Int32Array","Uint32Array"])window[type]=parent[type];
}
let harbor=null,changeMenu=null;
let villa=null,villaCanvasEvents=null;
let lesson=null,xrRally=null,lastViewerPose=null;
let islandWater=null;
let handVisuals=null,islandResize=null,islandGrab=null,eyeHighlight=null,menuCursor=null,lastHandPinchClickAt=-1e9,lastNativeSelectAt=-1e9;
let menuExpanded=false,menuToggle=null,lastSimTick=-1e9;
const rallyTargets=[],collapsibleControls=[],cachedPerf={scene:null,childCount:-1,pointLights:[],dirLights:[],hemiLights:[],points:[]};
const pressedMenuButtons=new Map();
function refreshScenePerfCache(s){
 if(cachedPerf.scene===s&&cachedPerf.childCount===s.children.length)return;
 cachedPerf.scene=s;cachedPerf.childCount=s.children.length;
 cachedPerf.pointLights.length=0;cachedPerf.dirLights.length=0;cachedPerf.hemiLights.length=0;cachedPerf.points.length=0;
 s.traverse(o=>{
   if(o.isPointLight||o.isSpotLight)cachedPerf.pointLights.push({l:o,v:o.visible,i:o.intensity,d:o.distance});
   else if(o.isDirectionalLight)cachedPerf.dirLights.push({l:o,i:o.intensity,sh:o.castShadow});
   else if(o.isHemisphereLight)cachedPerf.hemiLights.push({l:o,i:o.intensity});
   else if(o.isPoints)cachedPerf.points.push({o,v:o.visible});
 });
}
function applyTurboLighting(s,scaleVal,turbo){
 refreshScenePerfCache(s);
 for(let k=0;k<cachedPerf.pointLights.length;k++){
   const e=cachedPerf.pointLights[k];e.v=e.l.visible;e.i=e.l.intensity;e.d=e.l.distance;
   if(turbo){e.l.visible=false}
   else if(e.v){e.l.intensity*=scaleVal**e.l.decay;e.l.distance*=scaleVal}
 }
 if(turbo){
   for(let k=0;k<cachedPerf.dirLights.length;k++){
     const e=cachedPerf.dirLights[k];e.i=e.l.intensity;e.sh=e.l.castShadow;
     e.l.intensity*=1.28;e.l.castShadow=false;
   }
   for(let k=0;k<cachedPerf.hemiLights.length;k++){
     const e=cachedPerf.hemiLights[k];e.i=e.l.intensity;e.l.intensity*=1.34;
   }
   for(let k=0;k<cachedPerf.points.length;k++){
     const e=cachedPerf.points[k];e.v=e.o.visible;e.o.visible=false;
   }
 }
}
function restoreTurboLighting(turbo){
 for(let k=0;k<cachedPerf.pointLights.length;k++){
   const e=cachedPerf.pointLights[k];e.l.visible=e.v;e.l.intensity=e.i;e.l.distance=e.d;
 }
 if(turbo){
   for(let k=0;k<cachedPerf.dirLights.length;k++){
     const e=cachedPerf.dirLights[k];e.l.intensity=e.i;e.l.castShadow=e.sh;
   }
   for(let k=0;k<cachedPerf.hemiLights.length;k++){
     const e=cachedPerf.hemiLights[k];e.l.intensity=e.i;
   }
   for(let k=0;k<cachedPerf.points.length;k++){
     const e=cachedPerf.points[k];e.o.visible=e.v;
   }
 }
}
function bootLesson(message){
 const node=document.getElementById("island-lesson");
 if(node){node.hidden=!message;if(message)node.textContent=message}
}
let playMenu=null,powers=null,playInput=null,aimKind="",notice="",noticeUntil=0;
let feedbackRevision=0,feedbackUntil=0;
let capturedInputs=new WeakMap();
const lockedPalms=new Set();
const palmCharge=new Map();
let palmFrameTime=0,palmWorldReady=false,palmTargetsReady=false;
let fingerButtons=null,selection=null;
const entry=document.createElement("button");
const islandEntry=city&&new URLSearchParams(location.search).get("entry")==="island";
const villaEntry=islandEntry&&new URLSearchParams(location.search).get("villa")==="1";
const baseScale=islandEntry&&!villaEntry?ISLAND_DEFAULT_SCALE:scale;
entry.id="enter-spatial";
const state={frames:0,locked:false,mode:null,anchor:false,rally:null,hands:null,eyeResize:null,islandGrab:null,eyeBuilding:null,scale:0,fovDeg:0};
const islandSound=createIslandSound();
let streetWanted=true;
try{streetWanted=localStorage.getItem("catIslandStreetSound")!=="off"}catch{}
function applyStreetSound(){
 const audible=streetWanted && session?.visibilityState==="visible" && !harbor?.visiting;
 window.setIslandStreetSound?.(!!audible);
 window.meditationCity?.sfx?.setEnabled?.(!!audible);
 islandSound.setEnabled(!!audible);
 state.streetAudio=islandSound.status;
}
function toggleStreetSound(){
 streetWanted=!streetWanted;
 try{localStorage.setItem("catIslandStreetSound",streetWanted?"on":"off")}catch{}
 applyStreetSound();
 tell(streetWanted?"街景与交互音已开启":"街景与交互音已静音");
}
window.meditationSpatial=state;
const tapCurtain=document.createElement("button");
tapCurtain.id="island-tap-curtain";
tapCurtain.type="button";
tapCurtain.hidden=true;
tapCurtain.innerHTML='<div style="text-align:center;padding:28px 38px;border-radius:22px;background:rgba(12,30,36,.92);border:2px solid rgba(123,232,255,.78);box-shadow:0 16px 48px rgba(0,0,0,.55)"><div style="font:700 30px/1.35 system-ui,sans-serif;color:#fff2d6;margin-bottom:10px">点击或捏合任意位置 · 进入无框猫岛</div><div style="font:500 18px/1.5 system-ui,sans-serif;color:#9ce8ff">单手捏住物体可移动、转动 · 双手捏住可平移、旋转、缩放猫岛</div></div>';
Object.assign(tapCurtain.style,{position:"fixed",inset:"0",width:"100vw",height:"100vh",margin:"0",padding:"0",border:"0",zIndex:2147483647,display:"none",alignItems:"center",justifyContent:"center",background:"radial-gradient(circle at 50% 45%, rgba(18,46,56,.62), rgba(6,14,18,.88))",cursor:"pointer",touchAction:"manipulation",visibility:"visible"});
function showTapCurtain(visible){
  tapCurtain.hidden=!visible;
  tapCurtain.style.display=visible?"flex":"none";
}
tapCurtain.addEventListener("click",e=>{e.preventDefault();showTapCurtain(false);void begin(false)});
const xrCaps={ar:false,vr:false};
const desktopRally=city?createDesktopRally(()=>source,()=>{
  if(xrCaps.vr||xrCaps.ar){
    void begin(false,{sessionMode:xrCaps.ar?"immersive-ar":"immersive-vr",startRally:true,immersion:1.0});
    return true;
  }
  return false;
}):null;
if(desktopRally)window.meditationRally=desktopRally;
Object.assign(entry.style,{position:"fixed",top:"7px",left:"50%",transform:"translateX(-50%)",zIndex:2147483646,background:"#172e32",color:"white",borderRadius:"12px",padding:"10px 18px",cursor:"pointer"});
const mode=new URLSearchParams(location.search).get("mode")==="vr"?"immersive-vr":"immersive-ar";
entry.title="进入后，面向放置位置，按扳机或捏合固定。"; entry.textContent=mode==="immersive-ar"?"进入 MR · 放置场景":"进入 VR · 放置场景";
entry.disabled=true;
// Direct frameless XR rally launchers (shown only on WebXR-capable headsets like PICO Space Pro)
const vrRallyBtn=document.createElement("button");
vrRallyBtn.id="enter-vr-rally";vrRallyBtn.type="button";vrRallyBtn.textContent="全 VR 猫岛飞车";vrRallyBtn.hidden=true;
Object.assign(vrRallyBtn.style,{position:"fixed",top:"7px",left:"calc(50% + 148px)",transform:"translateX(-50%)",zIndex:2147483646,background:"#ff6b18",color:"#0b0d11",fontWeight:"800",border:"2px solid #f5f3ee",borderRadius:"12px",padding:"9px 15px",cursor:"pointer"});
const mrRallyBtn=document.createElement("button");
mrRallyBtn.id="enter-mr-rally";mrRallyBtn.type="button";mrRallyBtn.textContent="MR 渐变飞车";mrRallyBtn.hidden=true;
Object.assign(mrRallyBtn.style,{position:"fixed",top:"7px",left:"calc(50% - 148px)",transform:"translateX(-50%)",zIndex:2147483646,background:"#153642",color:"#ffefd3",fontWeight:"800",border:"2px solid #ff6b18",borderRadius:"12px",padding:"9px 15px",cursor:"pointer"});
vrRallyBtn.onclick=()=>begin(false,{sessionMode:xrCaps.vr?"immersive-vr":"immersive-ar",startRally:true,immersion:1.0});
mrRallyBtn.onclick=()=>begin(false,{sessionMode:"immersive-ar",startRally:true,immersion:0.55});
function syncXrLaunchButtons(){
  const showRallyXr=city&&!islandEntry&&!session&&(xrCaps.vr||xrCaps.ar);
  vrRallyBtn.hidden=!showRallyXr;
  mrRallyBtn.hidden=!(showRallyXr&&xrCaps.ar);
}
if(city&&new URLSearchParams(location.search).has("mode")){
 const style=document.createElement("style");
 style.id="spatial-boot-hide";
 style.textContent="html,body{background:transparent!important}body>*:not(#enter-spatial):not(#island-tap-curtain):not(#island-lesson):not(script){visibility:hidden!important}#enter-spatial{top:50%!important;transform:translate(-50%,-50%)!important;border:0}";
 document.head.append(style);
}
function revealPage(){
 if(islandEntry){document.documentElement.dataset.islandBoot="";return}
 delete document.documentElement.dataset.islandBoot;
 document.getElementById("spatial-boot-hide")?.remove();
 bootLesson("");
}
if(!navigator.xr){entry.hidden=true;revealPage()}
else{
 Promise.all([
   navigator.xr.isSessionSupported("immersive-ar").catch(()=>false),
   navigator.xr.isSessionSupported("immersive-vr").catch(()=>false)
 ]).then(([ar,vr])=>{
   xrCaps.ar=!!ar;xrCaps.vr=!!vr;
   syncXrLaunchButtons();
   const primaryOk=mode==="immersive-ar"?xrCaps.ar:xrCaps.vr;
   if(!primaryOk&&!session){entry.hidden=true;revealPage();if(islandEntry)bootLesson("当前设备未提供 MR 透视")}
 });
}
document.addEventListener("DOMContentLoaded",()=>{document.body.append(entry,vrRallyBtn,mrRallyBtn,tapCurtain);if(!islandEntry)desktopRally?.mount()});
let source,renderer,session,anchor,space,stage,model,camera,pose,reset,placing=true,opening=false;
const controls=[];
const portalInput=createPortalInput();
let switchingPortal=false,doorCurtain=null;
function leaveThrough(name,action){
 if(switchingPortal)return;
 switchingPortal=true;reportIslandPhase("door-"+name);
 Promise.resolve().then(()=>doorCurtain?doorCurtain.cross(action):action()).catch(()=>{switchingPortal=false;bootLesson("入口未能打开，请再点一次")});
}
let guestPier=null,yogaHouse=null;
async function enterYogaHouse(visit="yoga"){
 const target=new URL("../creation/index.html",location.href);target.searchParams.set("visit",visit);
 target.searchParams.set("mode","vr");
 if(session)await session.end();
 location.assign(target.href);
}
const guestCabinets=[];
function addGuestPlaza(){
 yogaHouse=yogaExterior();model.add(yogaHouse.root);
 yogaHouse.root.position.set(-13,0,37);yogaHouse.root.rotation.y=.16;
 yogaHouse.face.userData.portal=true;
 controls.push({mesh:yogaHouse.face,action:()=>leaveThrough("yoga",enterYogaHouse)});
 guestPier=new Mesh(new BoxGeometry(19,.75,5.5),new MeshBasicMaterial({color:0x435d62}));
 guestPier.name="游戏广场";guestPier.position.set(18,-.18,37);
 model.add(guestPier);
 for(const [index,game] of GUEST_GAMES.entries()){
   const cabinet=createGuestCabinet(game);
   cabinet.root.position.set((index-1)*6,.38,0);
   cabinet.root.scale.setScalar(5.25);
   cabinet.root.rotation.y=-.18;
   guestPier.add(cabinet.root);guestCabinets.push(cabinet);
   cabinet.face.userData.portal=true;
   controls.push({mesh:cabinet.face,action:()=>leaveThrough(game.id,()=>openGuestGame(game.id,session))});
 }
}
function disposeGuestPlaza(){
 if(yogaHouse){
   const index=controls.findIndex(item=>item.mesh===yogaHouse.face);
   if(index>=0)controls.splice(index,1);
   yogaHouse.dispose();yogaHouse=null;
 }
 if(!guestPier)return;
 for(const cabinet of guestCabinets){
   const index=controls.findIndex(item=>item.mesh===cabinet.face);
   if(index>=0)controls.splice(index,1);
   cabinet.dispose();
 }
 guestCabinets.length=0;
 guestPier.removeFromParent();guestPier.geometry.dispose();guestPier.material.dispose();guestPier=null;
}
let anchorOffset=null;
let anchorLostAt=null;
let panorama=null;
const panoramaOrigin=new Vector3(0,.39,1.2);
let hitSource=null,placementEpoch=0,autoRequested=false;
const anchorPose=new Matrix4(), resolvedPose=new Matrix4(), unit=new Vector3(1,1,1);
const callbacks=new Map();
const raf=window.requestAnimationFrame.bind(window),cancel=window.cancelAnimationFrame.bind(window);
let nextId=0;
// PICO can expose a visible page before it starts delivering window RAF.
// End this timer fallback as soon as the first city scene is captured.
window.islandBootFrame=fn=>{
 if(!islandEntry||source){raf(fn);return}
 let complete=false;
 const run=t=>{if(!complete){complete=true;clearTimeout(timeout);cancel(id);fn(t)}};
 const id=raf(run),timeout=setTimeout(()=>run(performance.now()),120);
};
window.worldRAF=fn=>{
 const id=++nextId;
 const item={fn,native:0}; callbacks.set(id,item);
 if(!session&&!embeddedPark){
   const run=t=>{if(callbacks.delete(id))fn(t)};
   if(islandEntry&&!source)window.islandBootFrame(run);else item.native=raf(run);
 }
 return id;
};
window.worldCancel=id=>{const item=callbacks.get(id);if(item){cancel(item.native);callbacks.delete(id)}};
function stepCallbacks(t){
 const last=nextId;
 for(const id of callbacks.keys()){
   if(id>last)break;
   const item=callbacks.get(id);callbacks.delete(id);item.fn(t);
 }
}
if(embeddedPark){
 // During immersive presentation PICO suspends window RAF in the child frame.
 // Drive the original loading screen as well as the game from the parent XR clock.
 window.requestAnimationFrame=window.worldRAF;
 window.cancelAnimationFrame=window.worldCancel;
 window.parkPierRuntime={get scene(){return source?.scene},tick:stepCallbacks};
}
window.meditationCapture=(r,s)=>{
 if(desktopRally?.active)return true;
 if(session && source?.renderer===r)return true;
 if(!s?.isScene || !s.children.some(o=>o.isGroup)||s.children.length<3)return;
 if(!source||s.children.length>source.scene.children.length){
   source={scene:s,renderer:r};entry.disabled=false;
   if(!islandEntry)desktopRally?.showButton(!session);
   if(islandEntry&&!autoRequested){
     autoRequested=true;
     if(navigator.xr){bootLesson("猫岛已就绪 · 正在无框进入空间");queueMicrotask(()=>begin(true))}
     else{bootLesson("需要支持 MR 透视的头显才能进入无框猫岛");entry.hidden=true}
   }
 }
 return embeddedPark;
};
function label(text,x,action){
 const c=document.createElement("canvas");c.width=384;c.height=96;
 const ctx=c.getContext("2d");
 const w=islandEntry?.238:.215,h=islandEntry?.066:.054;
 const map=new CanvasTexture(c);
 map.colorSpace=SRGBColorSpace;
 const mesh=new Mesh(new PlaneGeometry(w,h),new MeshBasicMaterial({map,side:DoubleSide,transparent:true,depthTest:false,depthWrite:false,toneMapped:false}));
 let title=text,appearance="rest";
 function paint(){
   const pressed=appearance==="pressed",focused=appearance==="focus";
   ctx.clearRect(0,0,384,96);
   const y=pressed?6:2;
   ctx.beginPath();ctx.roundRect(3,7,378,87,22);ctx.fillStyle="#102e30";ctx.fill();
   ctx.beginPath();ctx.roundRect(3,y,378,86,22);
   const fill=ctx.createLinearGradient(0,y,0,86+y);
   fill.addColorStop(0,pressed?"#c1f4d4":focused?"#437c70":"#2e5456");
   fill.addColorStop(1,pressed?"#8cdbb8":focused?"#225049":"#17373b");
   ctx.fillStyle=fill;ctx.fill();
   ctx.lineWidth=3;ctx.strokeStyle=pressed?"#edffec":focused?"#b2efd2":"#6f9a8e";ctx.stroke();
   ctx.fillStyle=pressed?"#17372f":"#fff1d5";ctx.textAlign="center";ctx.textBaseline="middle";
   ctx.font="600 38px sans-serif";ctx.fillText(title,192,y+45,354);
   map.needsUpdate=true;
 }
 mesh.position.set(x,-.08,.28);stage.add(mesh);mesh.renderOrder=10000;
 controls.push({mesh,action(){
   mesh.userData.pressedUntil=performance.now()+180;
   action();
 },appearance(next){if(next!==appearance){appearance=next;paint()}}});
 paint();
 return {mesh,rename(next){if(next!==title){title=next;paint()}}};
}
function positionMenuButton(mesh,x,y){
 mesh.position.set(x,y,.22);mesh.rotation.x=.18;
}
function setMenuExpanded(value){
 menuExpanded=value;
 for(const mesh of collapsibleControls){
   mesh.userData.menuHidden=!value;
   mesh.visible=value&&!placing&&!playMenu?.opened;
 }
 menuToggle?.rename(value?"收起功能 ▴":"功能菜单 ▾");
}
const returnToHost=window.history.back.bind(window.history);
const fromCreation=new URLSearchParams(location.search).get("from")==="creation";
const roomDoors={"memory":["lamp","借光室"],"film":["film","窗边室"],"skill-learning":["bell","铜作间"],"absorber":["leaf","育苗间"]};
function enterCreationDoor(){
 const role=window.meditationCity?.activeInterior?.(),door=roomDoors[role];
 if(!door)return;
 sessionStorage.setItem("creation.returnRoom",door[0]);const leave=returnToHost;
 if(session)session.end().then(leave);else leave()
}
function enterIslandRoom(room="lamp"){
 sessionStorage.setItem("creation.returnRoom",room);
 if(session)session.end().then(returnToHost);else returnToHost()
}
function programMenu(){
 const options=[];
 if(city){
   const game=window.meditationCity;
   if(game)options.push(...cityProgram(game,window.catIslandCatalogue));
   if(fromCreation&&game)for(const [role,[,title]] of Object.entries(roomDoors)){
     options.push(["进"+title,()=>{if(game.activeInterior?.()!==role)game.enterInterior(role);sessionStorage.setItem("creation.returnRoom",roomDoors[role][0]);session.end().then(returnToHost)}]);
   }
   if(!islandEntry)options.push(["猫岛飞车",()=>xrRally?.enter(lastViewerPose,model,"rally")]);
 }else{
  options.push(...parkActions(document));
 }
 if(!options.length)return;
 let list=options,i=0;const stack=[];
 function submenu(next){
   stack.push([list,i]);list=[...next,["返回上级",()=>{[list,i]=stack.pop()}]];i=0;
 }
 const choose=label(list[0][0],0,()=>{
   const [name,run,children]=list[i];
   if(children)submenu(children());else run();
   state.lastAction=name;choose.rename(list[i][0]);
 });
 choose.mesh.position.y-=.152;
 for(const delta of [-1,1]){
   const button=label(delta<0?"上一项":"下一项",delta*.24,()=>{
     i=(i+delta+list.length)%list.length;choose.rename(list[i][0]);
   });button.mesh.position.y-=.152;
 }
 state.programs=options.length;
 return items=>{list=items??options;i=0;stack.length=0;state.programs=list.length;choose.rename(list[0][0])};
}
function action(selector){document.querySelector(selector)?.click()}
// The first city draw can precede resolution of its public simulation API.
// Auto-entry may already have an XR session when the event catalogue arrives.
window.addEventListener("meditation-city-ready",()=>{
 if(!city||!session||!stage||state.programs)return;
 const start=controls.length;
 changeMenu=programMenu();
 for(const {mesh} of controls.slice(start)){
   if(islandEntry){
     positionMenuButton(mesh,mesh.position.x*(.28/.24),1.075);
     collapsibleControls.push(mesh);
   }
   targets.push(mesh);
 }
 if(islandEntry)setMenuExpanded(menuExpanded);
});
const planeNormal=new Vector3(), forward=new Vector3(), upAxis=new Vector3(0,1,0);
function placeAtWaist(view){
 if(!view||!stage)return;
 const t=view.transform,p=t.position,q=t.orientation;
 const f=forward.set(0,0,-1).applyQuaternion(q);
 f.y=0;if(f.lengthSq()<.001)f.set(0,0,-1);f.normalize();
 const waistY=Math.max(.55,p.y-.50);
 stage.position.set(p.x+f.x*ISLAND_WAIST_DISTANCE,waistY,p.z+f.z*ISLAND_WAIST_DISTANCE);
 stage.rotation.set(0,Math.atan2(-f.x,-f.z),0);
 state.placement="waist";
}
function applyIslandScale(nextScale){
 if(!model)return;
 model.scale.setScalar(nextScale);
 model.position.z=islandEntry&&!villaEntry?-ISLAND_NATIVE_CENTER_Z*nextScale:(city?-.32:0);
 state.scale=nextScale;
 state.fovDeg=estimateIslandFovDeg(nextScale,ISLAND_WAIST_DISTANCE);
 harbor?.scale(nextScale/baseScale);
}
function enterPose(frame,ref){
 const view=frame.getViewerPose(ref);if(!view)return;
 const t=view.transform,p=t.position,q=t.orientation;
 const f=forward.set(0,0,-1).applyQuaternion(q);
 if(islandEntry){
   const hits=hitSource?frame.getHitTestResults(hitSource):[];
   let surface;
   for(const hit of hits){
     const transform=hit.getPose(ref)?.transform;
     if(transform&&planeNormal.copy(upAxis).applyQuaternion(transform.orientation).y>.966){surface=transform;break}
   }
   const floorDistance=f.y<-.06?-p.y/f.y:Infinity;
   if(surface){stage.position.copy(surface.position);state.placement="surface"}
   else if(floorDistance>0&&floorDistance<=4){
     stage.position.copy(p).addScaledVector(f,floorDistance);stage.position.y=0;state.placement="floor";
   }else{
     f.y=0;if(f.lengthSq()<.001)f.set(0,0,-1);f.normalize();
     if(villa){
       stage.position.set(p.x+1.45*f.x,p.y-.65,p.z+1.45*f.z);
       state.placement="room";
     }else{
       stage.position.set(p.x+1.2*f.x,0,p.z+1.2*f.z);state.placement="floor";
     }
   }
   stage.rotation.y=Math.atan2(-f.x,-f.z);return
 }
 f.y=0;if(f.lengthSq()<.001)f.set(0,0,-1);f.normalize();
 stage.position.set(p.x+f.x*1.2,p.y-.39,p.z+f.z*1.2);
 stage.rotation.y=Math.atan2(-f.x,-f.z);
}
async function lock(frame){
 if(!placing)return;
 placing=false;state.locked=true;
 const epoch=session, attempt=++placementEpoch;
 if(frame.createAnchor && typeof XRRigidTransform!=="undefined"){
   try{
     const p=stage.position,q=stage.quaternion;
     const result=await frame.createAnchor(new XRRigidTransform({x:p.x,y:p.y,z:p.z},{x:q.x,y:q.y,z:q.z,w:q.w}),space);
     if(epoch!==session||attempt!==placementEpoch||placing){result.delete();return}
     anchor=result;anchorOffset=null;state.anchor=true;
   }catch{/* local-floor keeps the pose fixed for this session. */}
 }
}
function unlock(){selection?.update(false);placementEpoch++;anchor?.delete();anchor=null;anchorLostAt=null;anchorOffset=null;placing=true;state.anchor=false;state.locked=false}
const pointer=new Raycaster(), aimRotation=new Quaternion();
const intersections=[], targets=[];
function hitButtonWithRay(origin,dir){
 pointer.ray.origin.set(origin.x,origin.y,origin.z);
 pointer.ray.direction.set(dir.x,dir.y,dir.z).normalize();
 return nearestButtonHit();
}
function pointedControlHit(frame,input,side=null){
 const h=state.hands;
 if(h){
   const useSide=side||(input&&input===h.leftInput?"left":input&&input===h.rightInput?"right":input?.handedness==="left"?"left":input?.handedness==="right"?"right":null);
   if(useSide==="left"&&h.leftRayActive)return hitButtonWithRay(h.leftRayOrigin,h.leftRayDir);
   if(useSide==="right"&&h.rightRayActive)return hitButtonWithRay(h.rightRayOrigin,h.rightRayDir);
 }
 if(!input)return null;
 if(islandEntry&&!input.hand)input=systemAimSource(frame,space,input)??input;
 const ray=frame.getPose(input.targetRaySpace,space);
 if(!ray)return null;
 const t=ray.transform;
 pointer.ray.origin.copy(t.position);
 pointer.ray.direction.set(0,0,-1).applyQuaternion(aimRotation.copy(t.orientation));
 return nearestButtonHit();
}
function pointedControl(frame,input,side=null){
 return pointedControlHit(frame,input,side)?.object;
}
function nearestButtonHit(){
 intersections.length=0;
 const list=xrRally?.active?rallyTargets:targets;
 pointer.intersectObjects(list,false,intersections);
 return intersections.find(hit=>hit.object.visible)||null;
}
function nearestButton(){
 return nearestButtonHit()?.object;
}
function updateFocus(frame){
 const activeList=xrRally?.active?xrRally.controls:controls;
 for(const {mesh} of controls)mesh.userData.focused=false;
 if(xrRally)for(const {mesh} of xrRally.controls)mesh.userData.focused=false;
 let bestHit=null;
 if(!placing){
   const h=state.hands;
   if(h?.rightRayActive){
     const hit=hitButtonWithRay(h.rightRayOrigin,h.rightRayDir);
     if(hit){hit.object.userData.focused=true;bestHit??=hit}
   }
   if(h?.leftRayActive){
     const hit=hitButtonWithRay(h.leftRayOrigin,h.leftRayDir);
     if(hit){hit.object.userData.focused=true;bestHit??=hit}
   }
   for(const input of session.inputSources){
     if((input===h?.rightInput && h.rightRayActive)||(input===h?.leftInput && h.leftRayActive))continue;
     const hit=pointedControlHit(frame,input);
     if(hit){hit.object.userData.focused=true;bestHit??=hit}
   }
 }
 state.focused=activeList.some(({mesh})=>mesh.userData.focused);
 const now=performance.now();
 const heldButtons=pressedMenuButtons.size?Array.from(pressedMenuButtons.values()):null;
 for(const {mesh,appearance} of activeList){
   const pressed=mesh.visible&&(now<(mesh.userData.pressedUntil??0)||heldButtons?.includes(mesh));
   if(appearance)appearance(pressed?"pressed":mesh.userData.focused?"focus":"rest");
   else mesh.material.color.setHex(pressed?0xe5ffbd:mesh.userData.focused?0x80ffad:0xffffff);
   if(islandEntry&&!mesh.userData.pick){
     const base=mesh.userData.baseScale??1;
     mesh.scale.setScalar(base*(pressed ? .95 : mesh.userData.focused ? 1.025 : 1));
   }
 }
 if(menuCursor){
   if(bestHit){menuCursor.visible=true;menuCursor.position.copy(bestHit.point)}
   else menuCursor.visible=false;
 }
}
function select(event){
 if(islandResize?.dragging)return;
 if(fingerButtons?.consumed(event.inputSource,performance.now()))return;
 if((playMenu?.opened&&playInput?.consumesSelect(event))||capturedInputs.has(event.inputSource)){
   capturedInputs.delete(event.inputSource);return;
 }
 if(!space||!state.frames)return;
 if(placing){
   if(event.frame.getPose(event.inputSource.targetRaySpace,space))lock(event.frame);
   return;
 }
 const now=performance.now();
 if(event.inputSource?.hand&&now-lastHandPinchClickAt<160)return;
 const target=pointedControl(event.frame,event.inputSource);
 const activeList=xrRally?.active?xrRally.controls:controls;
 const item=activeList.find(({mesh})=>mesh===target);
 if(item){
   if(target.userData.portal&&!portalInput.select(event.inputSource,target))return;
   lastNativeSelectAt=now;item.action();
 }
}
const inputNames={gaze:"视线瞄准",head:"头向瞄准",hand:"手部瞄准",controller:"手柄瞄准","transient-pointer":"系统选择射线"};
function tell(value){
 notice=value;noticeUntil=performance.now()+1650;
}
function worldTarget(ray,{checkControls=true}={}){
 if(!ray)return powers?.aim(null,null);
 if(checkControls){
   pointer.ray.copy(ray);
   if(nearestButton())return powers?.aim(null,null);
 }
 return powers?.aim(ray.origin,ray.direction,"palm");
}
function ensurePalmWorld(){
 powers??=createDivineWorld(stage,source.scene,{
   getPlacedBuildingTargets:()=>islandGrab?.getPlacedBuildingTargets()??[],
   onPalmImpact:({combined})=>{void islandSound.play(combined?"combined":"impact")}
 });
 return powers;
}
function preparePalmWorld(){
 ensurePalmWorld();
 if(!palmWorldReady){powers.preparePalm(palmFrameTime);palmWorldReady=true}
}
function castPalm(ray,input,gesture=false){
 preparePalmWorld();
 if(!palmTargetsReady){powers.samplePalmTargets();palmTargetsReady=true}
 const side=input&&input===state.hands?.leftInput?"left":input&&input===state.hands?.rightInput?"right":input?.handedness;
 if(!worldTarget(ray,{checkControls:!gesture})||!powers.cast("palm",{source:input,side}))return false;
 void islandSound.play("sweep");
 const actuator=input?.gamepad?.hapticActuators?.[0];
 if(actuator)void actuator.pulse(.42,70).catch(()=>{});
 return true;
}
function stopPlay(){
 capturedInputs=new WeakMap();
 playInput?.cancel();
 lockedPalms.clear();
 palmCharge.clear();
 palmWorldReady=palmTargetsReady=false;
 islandSound.stopCharging();
 powers?.aim(null,null);
}
function setPlay(value){
 stopPlay();notice="";aimKind="";feedbackUntil=0;
 if(value){
   setMenuExpanded(false);
   ensurePalmWorld();
 }
 playMenu.show(value,state.locked,harbor?.visiting||harbor?.loading,controls);
 if(value)playMenu.status();
}
function divineControls(){
 fingerButtons=createFingerButtons();
 playMenu=divineMenu(stage,label,setPlay,()=>{
   stopPlay();powers.reset();tell("街区已复原");
 });
 playInput=createDivineInput({
   blocked:(frame,input,gesture)=>!!(input&&(pressedMenuButtons.has(input)||fingerButtons?.consumed(input,performance.now())||
     gesture!=="palm"&&playMenu.opened&&pointedControl(frame,input))),
   aim:(ray,kind)=>{if(playMenu.opened){aimKind=kind;return worldTarget(ray)}},
   begin:(ray,_point,_kind,input)=>playMenu.opened&&!(input?.hand&&input.targetRayMode==="tracked-pointer")&&castPalm(ray,input),
   move:()=>{},
   end:()=>{},
   palmEnabled:()=>!islandGrab?.grabbing&&!islandResize?.dragging,
   palmFocus:(point,progress,locked,input,outline)=>{
     if(point&&locked)lockedPalms.add(input);else lockedPalms.delete(input);
     if(point){palmCharge.set(input,progress);preparePalmWorld()}
     else palmCharge.delete(input);
     islandSound.charge(input,progress,!!point,locked);
     powers?.palmFocus(point,progress,locked,input,outline);
   },
   palm:(ray,input)=>castPalm(ray,input,true)
 });
 playMenu.show(false,false,false,controls);
}
// Original simulation callbacks run with the authored coordinate system. Input
// events can arrive between eye frames, so restore the anchored transform here.
function playEvent(event,start){
 const input=event.inputSource;
 if(start)capturedInputs.delete(input);
 if(!playMenu?.opened||!state.locked)return;
 const s=source.scene;
 model.add(s);s.updateMatrixWorld(true);
 palmWorldReady=palmTargetsReady=false;
 try{
   const consumed=start?playInput.selectStart(event,space):playInput.selectEnd(event,space);
   if(consumed)capturedInputs.set(input,true);
 }finally{model.remove(s);s.updateMatrixWorld(true)}
}
function cleanup(){
 portalInput.reset();
 if(islandEntry&&!villaEntry){
   session?.removeEventListener("visibilitychange",applyStreetSound);
   window.setIslandStreetSound?.(false);
   islandSound.setEnabled(false);
   delete window.islandAudioVisible;
 }
 disposeGuestPlaza();
 villaCanvasEvents?.abort();villaCanvasEvents=null;
 villa?.dispose();villa=null;delete state.villa;
 handVisuals?.dispose();handVisuals=null;state.hands=null;
 islandResize?.dispose();islandResize=null;state.eyeResize=null;
 islandWater?.dispose();islandWater=null;state.water=null;
 islandGrab?.dispose();islandGrab=null;state.islandGrab=null;
 eyeHighlight?.dispose();eyeHighlight=null;state.eyeBuilding=null;
 if(menuCursor){menuCursor.removeFromParent();menuCursor.geometry.dispose();menuCursor.material.dispose();menuCursor=null}
 collapsibleControls.length=0;menuExpanded=false;menuToggle=null;pressedMenuButtons.clear();lastSimTick=-1e9;cachedPerf.scene=null;
 xrRally?.dispose();xrRally=null;rallyTargets.length=0;lastViewerPose=null;state.rally=null;
 delete state.enterRally;delete state.exitRally;delete state.setRallyImmersion;delete state.setRallyView;
 selection?.dispose();selection=null;
 lesson?.dispose();lesson=null;
 revealPage();
 fingerButtons=null;
 stopPlay();playMenu?.dispose();powers?.dispose();
 playMenu=powers=playInput=null;feedbackRevision=0;state.divine=null;
 changeMenu=null;
 harbor?.dispose();harbor=null;
 panorama?.dispose();panorama=null;
 hitSource?.cancel();hitSource=null;
 renderer?.setAnimationLoop(null);renderer?.dispose();renderer?.forceContextLoss();renderer=null;
 space?.removeEventListener("reset",reset);unlock();controls.splice(0).forEach(({mesh})=>{mesh.geometry.dispose();mesh.material.map.dispose();mesh.material.dispose()});
 targets.length=0;state.focused=false;state.lastLocked=null;
 session=null;space=null;stage=null;model=null;state.mode=null;state.frames=0;state.programs=0;
 for(const [id,item] of callbacks)item.native=raf(t=>{if(callbacks.delete(id))item.fn(t)});
 entry.disabled=false;entry.hidden=islandEntry;
 syncXrLaunchButtons();
 if(islandEntry){showTapCurtain(true);bootLesson("")}
 else desktopRally?.showButton(true);
}
function reportIslandPhase(phase){
 if(islandEntry&&location.origin==="http://127.0.0.1:18743"){
   void fetch("/xr/island-phase/"+phase,{cache:"no-store",keepalive:true}).catch(()=>{});
 }
}
async function begin(auto=false,launchOpts=null){
 if(!source||opening||session)return;
 const sessionMode=launchOpts?.sessionMode||mode;
 const startRally=!!launchOpts?.startRally;
 const startImmersion=typeof launchOpts?.immersion==="number"?launchOpts.immersion:1.0;
 let pendingStartRally=startRally;
 desktopRally?.close();desktopRally?.showButton(false);
 vrRallyBtn.hidden=true;mrRallyBtn.hidden=true;
 opening=true;entry.disabled=true;
 try{
  if(!navigator.xr||!await navigator.xr.isSessionSupported(sessionMode)){
    const err=new Error("当前运行环境不支持所选 XR 模式");err.name="NotSupportedError";throw err;
  }
  const optFeatures=villaEntry?["anchors","hit-test","hand-tracking"]:islandEntry?["hand-tracking"]:city?["anchors","hit-test","hand-tracking"]:["anchors"];
  doorCurtain?.dispose();doorCurtain=null;switchingPortal=false;portalInput.reset();
  session=await navigator.xr.requestSession(sessionMode,{requiredFeatures:["local-floor"],optionalFeatures:optFeatures});
  if(islandEntry&&!villaEntry){
    window.islandAudioVisible=()=>session?.visibilityState==="visible";
    applyStreetSound();
    session.addEventListener("visibilitychange",applyStreetSound);
    // Some runtimes only unlock audio on the first trusted XR selection.
    session.addEventListener("selectstart",applyStreetSound,{once:true});
  }
  state.enabledFeatures=session.enabledFeatures?[...session.enabledFeatures]:[];
  session.addEventListener("inputsourceschange",()=>{
    const srcs=session?.inputSources||[];
    const desc=Array.from(srcs,i=>(i.hand?"H":i.targetRayMode==="transient-pointer"?"T":"C")+(i.handedness?.[0]||"n")).join("")||"0";
    reportIslandPhase("inputs-"+srcs.length+"-"+desc.slice(0,24));
  });
  showTapCurtain(false);
  reportIslandPhase("session-"+session.environmentBlendMode);
  session.addEventListener("end",()=>{reportIslandPhase("ended");queueMicrotask(cleanup)},{once:true});
  for(const item of callbacks.values())cancel(item.native);
  const Renderer=villaEntry&&!launchOpts?WebGLRenderer:source.renderer.constructor;
  function makeRenderer(stencil){
    const r=new Renderer({alpha:true,antialias:!islandEntry,powerPreference:"high-performance",stencil});
    r.toneMapping=source.renderer.toneMapping;r.toneMappingExposure=source.renderer.toneMappingExposure;
    r.outputColorSpace=source.renderer.outputColorSpace;
    r.shadowMap.enabled=false;
    r.xr.enabled=true;r.xr.setReferenceSpaceType("local-floor");r.xr.setFramebufferScaleFactor(islandEntry?.62:.8);
    return r;
  }
  reportIslandPhase("renderer");
  if(villaEntry){
    try{
      renderer=makeRenderer(true);
      await bindIslandLayer(renderer,session);
    }catch(error){
      if(renderer && !["NotSupportedError","OperationError","TypeError"].includes(error.name))throw error;
      renderer?.dispose();renderer?.forceContextLoss();
      renderer=makeRenderer(false);await renderer.xr.setSession(session);
    }
  }else{
    renderer=makeRenderer(false);await renderer.xr.setSession(session);
  }
  space=renderer.xr.getReferenceSpace();
  if(islandEntry){
    // Some compositors expose a read-only or unsupported foveation hint.
    try{renderer.xr.setFoveation?.(1)}catch{}
  }
  reportIslandPhase("bound");
  const viewer=await session.requestReferenceSpace("viewer");
  if(villaEntry&&session.requestHitTestSource){
    const owner=session;
    owner.requestHitTestSource({space:viewer,entityTypes:["plane"]}).then(source=>{
      if(session===owner)hitSource=source;else source?.cancel()
    }).catch(()=>{});
  }
  state.mode=sessionMode;state.blend=session.environmentBlendMode;
  if(sessionMode==="immersive-ar"&&state.blend==="opaque")throw Error("当前设备未提供透视合成");
  camera=new PerspectiveCamera(65,1,.025,120);stage=new Group();model=new Group();stage.add(model);
  applyIslandScale(baseScale);
  const world=new Scene();doorCurtain=createSceneCurtain(world);world.add(stage);world.environment=source.scene.environment;
  handVisuals=createHandVisuals(world);
  state.hands=handVisuals.status;
  menuCursor=new Mesh(new SphereGeometry(.010,10,8),new MeshBasicMaterial({color:0x80ffad,transparent:true,opacity:.95,depthTest:false,depthWrite:false,toneMapped:false}));
  menuCursor.visible=false;menuCursor.renderOrder=10010;world.add(menuCursor);
  if(villaEntry&&sessionMode==="immersive-ar"&&!launchOpts){
    reportIslandPhase("building");
    villa=createVilla({world,stage,model,camera,renderer,state,cityScene:source.scene,reportPhase:reportIslandPhase});
    let active=null,held=null,placementInput=null;
    const motion=new WeakMap(),owner=session,canvas=renderer.domElement;
    function cancelInput(){
      active=held=placementInput=null;villa.interrupt();
    }
    function pointerPose(frame,input){
      return input&&frame.getPose(input.targetRaySpace,space)?.transform;
    }
    // A held gesture owns the ray until release or interruption. Between
    // gestures, follow deliberate movement without letting resting-hand jitter steal focus.
    function hoverSource(frame,time){
      if(held)return held;
      let first=null,moved=null,trackedActive=null,currentMoved=-Infinity;
      const sources=frame.session.inputSources;
      for(let i=0;i<sources.length;i++){
        const input=sources[i],pose=pointerPose(frame,input);
        if(!pose)continue;
        if(input.targetRayMode==="transient-pointer")return input;
        first??=input;
        let sample=motion.get(input);
        if(!sample){
          sample={p:new Vector3().copy(pose.position),q:new Quaternion().copy(pose.orientation),time:-Infinity};
          motion.set(input,sample);
        }else if(sample.p.distanceToSquared(pose.position)>.000225||
                 Math.abs(sample.q.dot(aimRotation.copy(pose.orientation)))<.9998){
          sample.p.copy(pose.position);sample.q.copy(pose.orientation);sample.time=time;moved=input;
        }
        if(input===active){trackedActive=input;currentMoved=sample.time}
      }
      return moved&&time-currentMoved>280?moved:trackedActive??first;
    }
    function route(type,event){
      const input=event.inputSource;
      if(type!=="start"&&held!==input)return;
      if(type==="start"&&held&&held!==input)return;
      const pointer=pointerPose(event.frame,input),eye=event.frame.getPose(viewer,space)?.transform;
      if(!pointer||!eye){cancelInput();return}
      if(type==="start"){held=active=input;if(placing)placementInput=input}
      if(placing){
        if(type==="select"&&placementInput===input){placementInput=null;villa.placed(input);lock(event.frame)}
      }else villa.input(type,input,pointer,eye);
      if(type==="end"){held=placementInput=null}
    }
    selection=bindSpatialSelection(session,{
      tracked:f=>state.villaContext==="ready"&&!!f.getPose(viewer,space)&&
        (placing||!anchor||villa.inside||!!f.getPose(anchor.anchorSpace,space)),
      start:e=>route("start",e),select:e=>route("select",e),end:e=>route("end",e),
      interrupt:cancelInput,
      remove(input){motion.delete(input);if(input===active||input===held)cancelInput()}
    });
    state.villaContext="ready";
    villaCanvasEvents=new AbortController();
    const canvasOptions={signal:villaCanvasEvents.signal};
    function retryContext(status){
      state.villaContext=status;selection.update(false);
      entry.textContent="图形会话已中断 · 点击重进 MR";
      bootLesson("请重新进入猫岛");entry.hidden=false;
    }
    canvas.addEventListener("webglcontextlost",event=>{
      event.preventDefault();retryContext("lost");
      // A fresh session creates a fresh compositor layer even if this canvas never restores.
      void owner.end().catch(()=>{entry.disabled=false});
    },canvasOptions);
    canvas.addEventListener("webglcontextrestored",()=>retryContext("restored"),canvasOptions);
    reset=()=>{selection.update(false);villa.backToIsland();unlock()};
    space.addEventListener("reset",reset);
    entry.hidden=true;bootLesson("");
    renderer.setAnimationLoop((time,frame)=>{
      if(!frame||state.villaContext!=="ready")return;
      const started=performance.now();
      const view=frame.getViewerPose(space);
      if(!view){selection.update(false);return}
      let anchorTracked=true;
      if(!villa.inside){
        stepCallbacks(time);
        if(placing)enterPose(frame,space);
        if(anchor){
          const pose=frame.getPose(anchor.anchorSpace,space);
          if(!pose){
            anchorTracked=false;anchorLostAt??=time;
            if(time-anchorLostAt>1200)unlock();
          }else{
            anchorLostAt=null;
            anchorPose.fromArray(pose.transform.matrix);
            if(!anchorOffset){stage.updateMatrix();anchorOffset=anchorPose.clone().invert().multiply(stage.matrix)}
            resolvedPose.multiplyMatrices(anchorPose,anchorOffset).decompose(stage.position,stage.quaternion,unit);
          }
        }
      }
      let available=anchorTracked&&owner.visibilityState==="visible";
      active=available?hoverSource(frame,time):null;
      const pointer=pointerPose(frame,active);
      if(held&&!pointer){available=false;cancelInput()}
      selection.update(available);
      villa.tracking(!anchorTracked&&!placing);
      villa.frame(time,view.transform,!placing,pointer,available,started,active);
      if(state.frames===0)reportIslandPhase("rendered");
      state.frames++;stage.position.toArray(state.position??=[]);state.skyAlpha=0;
    });
    return;
  }
  let needsWaistSnap=islandEntry;
  placing=!islandEntry;
  state.locked=islandEntry;
  panorama=createSurround(world,sessionMode==="immersive-ar");
  const audible=()=>harbor?.visiting?harbor.audible:document.querySelector(city?"#street3-audio":"#sound")?.getAttribute("aria-pressed")==="true";
  if(islandEntry){
    const panoramaButton=label("展开 360°",0,()=>panoramaButton.rename(panorama.toggle(audible())?"返回 180°":"展开 360°"));
  }else{
    const panoramaButton=surroundControl(sessionMode==="immersive-ar");
    stage.add(panoramaButton.mesh);panoramaButton.mesh.scale.setScalar(.62);panoramaButton.mesh.position.set(.36,.12,.28);
    controls.push({mesh:panoramaButton.mesh,action:()=>panoramaButton.rename(panorama.toggle(audible()))});
  }
  const placementLabel=label(islandEntry?"重新回正":"捏合或按扳机放置",-.36,islandEntry?()=>{if(lastViewerPose)placeAtWaist(lastViewerPose)}:unlock);
  label("场景大小",0,()=>{
    if(islandEntry){
      const cur=model.scale.x;
      const next=cur<ISLAND_DEFAULT_SCALE*1.15?ISLAND_DEFAULT_SCALE*1.45:cur>ISLAND_DEFAULT_SCALE*1.2?ISLAND_DEFAULT_SCALE*.55:ISLAND_DEFAULT_SCALE;
      if(islandResize)islandResize.setScale(next);else applyIslandScale(next);
    }else{
      model.scale.setScalar(model.scale.x>scale*1.01?scale:scale*2.5);
      state.scale=model.scale.x;harbor?.scale(model.scale.x/scale);
    }
  });
  controls.at(-1).mesh.position.y-=.077;
  label(city?"城市事件":"烟花演出",-.12,()=>action(city?"#street3-random-battle-btn":document.querySelector("#app.showing")?"#show-exit":"#show-button"));
  label("声音",.12,()=>{if(harbor?.visiting)harbor.sound();else if(islandEntry&&!villaEntry)toggleStreetSound();else action(city?"#street3-audio":"#sound");if(!audible())panorama.silence()});
  label("退出空间",.36,()=>session.end());
  changeMenu=programMenu();
  let crossing;
  function ensureHarbor(){
    if(!harbor&&islandEntry)harbor=parkHarbor(stage,state,items=>changeMenu?.(items),source.scene);
    return harbor;
  }
  if(islandEntry){
    collapsibleControls.length=0;
    menuExpanded=false;
    // Collect existing controls into the collapsible overhead drawer
    const [panBtn,placeBtn,scaleBtn,eventBtn,soundBtn,exitBtn,...progBtns]=controls;
    crossing=label("渡海去幻想乐园",0,()=>{ensureHarbor()?.open()});
    const door=label("进入借光室",-.23,()=>enterIslandRoom("lamp"));
    const nursery=label("进入育苗间",0,()=>enterIslandRoom("leaf"));
    menuToggle=label("功能菜单 ▾",.15,()=>setMenuExpanded(!menuExpanded));
    positionMenuButton(menuToggle.mesh,.15,.76);
    const bedroom=label("回窗边卧室",0,()=>leaveThrough("bedroom",()=>enterYogaHouse("bedroom")));
    const rows=[
      [placeBtn,scaleBtn,eventBtn,soundBtn,exitBtn],
      [crossing,door,nursery,panBtn,bedroom],
    ];
    rows.forEach((row,i)=>row.forEach((item,j)=>{
      positionMenuButton(item.mesh,(j-(row.length-1)/2)*.28,.865+i*.105);
      collapsibleControls.push(item.mesh);
    }));
    for(const {mesh} of progBtns){
      positionMenuButton(mesh,mesh.position.x*(.28/.24),1.075);
      collapsibleControls.push(mesh);
    }
    setMenuExpanded(false);
    islandResize=createIslandResize({world,stage,initialScale:baseScale,distance:ISLAND_WAIST_DISTANCE,onScale:applyIslandScale});
    let nextTargetRead=0,cityObjects=[],buildings=[];
    const cityTargets=()=>{
      const now=performance.now();
      if(now>=nextTargetRead){
        cityObjects=window.meditationCity?.xrTargets?.()||[];
        buildings=cityObjects.filter(t=>t.kind==="building");
        nextTargetRead=now+250;
      }
      return cityObjects;
    };
    islandWater=createIslandWater(source.scene);
    state.water=islandWater.status;
    islandGrab=createIslandGrab({stage,model,onSound:type=>{if(type.startsWith("grab-"))void islandSound.play("touch")},getScale:()=>model.scale.x,getTargets:cityTargets});
    eyeHighlight=createEyeBuildingHighlight({model,getObjectMatrix:islandGrab.getObjectMatrix,getBuildings:()=>{cityTargets();return buildings}});
  }
  if(city){
    xrRally=createXrRally(world,sessionMode==="immersive-ar");
    rallyTargets.push(...xrRally.controls.map(({mesh})=>mesh));
    state.enterRally=(modeName="rally",opts={})=>{if(playMenu)setPlay(false);xrRally?.enter(lastViewerPose,model,modeName,opts)};
    state.exitRally=()=>xrRally?.exit();
    state.setRallyImmersion=v=>xrRally?.setImmersion(v);
    state.setRallyView=v=>xrRally?.setView(v);
  }
  if(islandEntry&&!villaEntry)addGuestPlaza();
  if(islandEntry)divineControls();
  if(islandEntry)lesson=islandLesson(stage);
  if(lesson?.mesh)lesson.mesh.position.set(0,.60,.22);
  targets.push(...controls.map(({mesh})=>mesh));
  selection=bindSpatialSelection(session,{
    tracked:frame=>!!frame.getPose(viewer,space)&&(!anchor||!!frame.getPose(anchor.anchorSpace,space)),
    start:event=>{
      handVisuals?.setPointerPinch(event.inputSource,true);
      if(islandEntry&&!placing){
        const target=pointedControl(event.frame,event.inputSource);
        portalInput.start(event.inputSource,target?.userData.portal?target:null,performance.now());
        if(target)pressedMenuButtons.set(event.inputSource,target);
      }
      if(!xrRally?.active&&islandResize?.startSelect(event,space))return;
      playEvent(event,true);
    },
    select,
    end:event=>{
      pressedMenuButtons.delete(event.inputSource);
      handVisuals?.setPointerPinch(event.inputSource,false);
      if(islandResize?.endSelect(event))return;
      playEvent(event,false);
    },
    interrupt(){portalInput.reset();pressedMenuButtons.clear();fingerButtons?.reset();islandResize?.cancel();islandGrab?.cancel();stopPlay()},
    remove(input){portalInput.remove(input);pressedMenuButtons.delete(input);handVisuals?.setPointerPinch(input,false);fingerButtons?.remove(input);playInput?.remove(input);capturedInputs.delete(input)}
  });
  reset=()=>{
    selection.update(false);
    if(islandEntry){islandResize?.cancel();islandGrab?.cancel();needsWaistSnap=true}
    else if(!anchor)unlock();
  };
  space.addEventListener("reset",reset);
  entry.hidden=true;entry.disabled=false;
  bootLesson("");
  const shouldStepCity=createCityCadence();
  renderer.setAnimationLoop((time,frame)=>{
   if(!frame)return;
   const view=frame.getViewerPose(space);if(!view){selection.update(false);return}
   lastViewerPose=view;
   if(needsWaistSnap){placeAtWaist(view);needsWaistSnap=false}
   if(pendingStartRally&&xrRally){
     pendingStartRally=false;placing=false;state.locked=true;
     xrRally.enter(view,model,"rally",{immediate:true,immersion:startImmersion});
   }
   const frameStart=performance.now();
   state.hands=handVisuals.update(session,frame,space,time,{
     showRays:!xrRally?.active&&!islandGrab?.grabbing&&!islandResize?.dragging,
     onHandPinch(input,side){
       // Grip-only sources report their selection through the native select event.
       if(!input.hand||placing||islandResize?.dragging)return;
       const now=performance.now();
       if(now-lastNativeSelectAt<140||now-lastHandPinchClickAt<180)return;
       const target=pointedControl(frame,input,side);
       if(target){
         const activeList=xrRally?.active?xrRally.controls:controls;
         const item=activeList.find(({mesh})=>mesh===target);
         if(item&&(!target.userData.portal||portalInput.pinch(input,now))){lastHandPinchClickAt=now;item.action()}
       }
     }
   });
   if(state.frames>0&&state.locked&&session.visibilityState==="visible"){
     for(const input of session.inputSources){
       const h=state.hands,side=input===h.leftInput?"left":input===h.rightInput?"right":null;
       if(input.hand){if(side&&h[side+"RayActive"])portalInput.sample(input,h[side+"Pinch"])}
       else if(input.gamepad?.buttons.length)portalInput.sample(input,input.gamepad.buttons[0].pressed);
     }
   }
   if(state.frames%30===0){
     state.inputDebug=Array.from(session.inputSources,inp=>({h:inp.handedness,m:inp.targetRayMode,p:inp.profiles,hand:!!inp.hand,handSize:inp.hand?.size||0,grip:!!inp.gripSpace,ray:!!inp.targetRaySpace}));
   }
   const stepCity=shouldStepCity(time,session.frameRate,state.perf?.jsMs??0);
   if(xrRally?.active ? time-lastSimTick>=45 : !islandEntry||stepCity){
     lastSimTick=time;
     stepCallbacks(time);
   }
   const s=source.scene;
   if(xrRally?.active){
     stage.visible=false;
     selection.update(true);
     updateFocus(frame);
     const rallyFrame=xrRally.step(time,session,frame,space,s,model);
     if(rallyFrame){
       state.rally=rallyFrame.state;
       world.background=rallyFrame.skyColor;
       world.environment=s.environment;
       renderer.setClearColor(rallyFrame.skyColor?rallyFrame.skyColor.getHex():0x000000,rallyFrame.clearAlpha);
       applyTurboLighting(s,rallyFrame.scaleFactor,islandEntry);
       try{renderer.render(world,camera)}
       finally{xrRally.detach(rallyFrame,s);restoreTurboLighting(islandEntry);s.updateMatrixWorld(true)}
       state.perf={calls:renderer.info.render.calls,triangles:renderer.info.render.triangles,jsMs:Math.round((performance.now()-frameStart)*10)/10};
       state.frames++;state.skyAlpha=rallyFrame.state.immersion??rallyFrame.clearAlpha;state.eye=[view.transform.position.x,view.transform.position.y,view.transform.position.z];
       return;
     }
     stage.visible=true;state.rally=null;
   }
   stage.visible=true;state.rally=null;
   harbor?.tick(time);
   lesson?.update(time,state.locked,state.parkHarbor,playMenu?.opened);
   if(crossing&&crossing.last!==state.parkHarbor){crossing.last=state.parkHarbor;applyStreetSound();crossing.rename(harbor?.visiting?"回到猫岛":harbor?.loading?"取消渡海":state.parkHarbor==="retry"?"重试渡海":"渡海去幻想乐园")}
   if(placing)enterPose(frame,space);
   const prompt=islandEntry?"重新回正":state.locked?"重新放置":"捏合或按扳机放置";
   if(state.lastPrompt!==prompt){placementLabel.rename(prompt);state.lastPrompt=prompt}state.lastLocked=state.locked;
   if(anchor){const a=frame.getPose(anchor.anchorSpace,space);if(!a){selection.update(false);anchorLostAt??=time;if(time-anchorLostAt>=1200)unlock();return}
    anchorLostAt=null;
    anchorPose.fromArray(a.transform.matrix);
    if(!anchorOffset){stage.updateMatrix();anchorOffset=anchorPose.clone().invert().multiply(stage.matrix)}
    resolvedPose.multiplyMatrices(anchorPose,anchorOffset).decompose(stage.position,stage.quaternion,unit)}
   selection.update(true);
   if(playMenu)playMenu.show(playMenu.opened,state.locked,!!(harbor?.visiting||harbor?.loading),controls);
   if(guestPier){
     guestPier.visible=state.locked&&!playMenu?.opened&&!harbor?.visiting&&!harbor?.loading;
     for(const cabinet of guestCabinets)cabinet.face.visible=guestPier.visible;
     yogaHouse.root.visible=yogaHouse.face.visible=guestPier.visible;
   }
   stage.updateMatrixWorld(true);
   updateFocus(frame);
   if(islandResize){
     state.eyeResize=islandResize.update(session,frame,space,view,state.locked&&!playMenu?.opened?state.hands:null,time);
     if(islandResize.dragging && anchor && anchorOffset){
       stage.updateMatrix();
       anchorOffset.copy(anchorPose).invert().multiply(stage.matrix);
     }
   }
   if(islandGrab){
     const grabEnabled=state.locked&&!playMenu?.opened&&!islandResize?.dragging&&(islandGrab.grabbing||!state.focused);
     state.islandGrab=islandGrab.update(state.hands,time,{enabled:grabEnabled,cityScene:s});
   }
   if(eyeHighlight){
     state.eyeBuilding=eyeHighlight.update(session,frame,space,view,time,{enabled:state.locked&&!xrRally?.active,ignoreObject:islandGrab?.heldObject});
   }
   if(fingerButtons&&state.locked&&session.visibilityState==="visible"&&!islandResize?.dragging&&!islandGrab?.grabbing){
     for(const input of session.inputSources)fingerButtons.sample(input,frame,space,stage,controls,performance.now());
   }
   panorama.tick(time,stage,panoramaOrigin);
   state.landscapeDegrees=panorama.degrees;state.surroundMix=panorama.mix;
   world.background=sessionMode==="immersive-ar"?null:s.background;
   world.environment=s.environment;renderer.setClearColor(0x152835,sessionMode==="immersive-ar"?0:1);
   // Reparent only for the eye render. Game simulation keeps its original coordinate system.
   applyTurboLighting(s,model.scale.x,islandEntry);
   model.add(s);const parkScene=harbor?.attach();
   try{
     if(islandWater&&!harbor?.visiting){
       s.updateWorldMatrix(true,false);
       islandWater.update(frame,space,time,{handsEnabled:state.locked&&!islandResize?.dragging&&!islandGrab?.grabbing});
       islandWater.beforeRender?.();
     }
     islandGrab?.beforeRender(s);
     const palmMenuOpen=!!playMenu?.opened;
     const palmAvailable=state.locked&&!harbor?.visiting&&!harbor?.loading;
     palmFrameTime=time;palmWorldReady=palmTargetsReady=false;
     if(powers&&(palmMenuOpen||powers.status.effects>0)){
       powers.frame(time);
       palmWorldReady=palmTargetsReady=true;
     }
     playInput?.update(frame,space,time,palmAvailable,view,{passive:!palmMenuOpen});
     if(palmCharge.size)preparePalmWorld();
     if(powers){
       const data=powers.status;
       const palmLocked=lockedPalms.size>0;
       let chargeProgress=0;
       for(const progress of palmCharge.values())chargeProgress=Math.max(chargeProgress,progress);
       state.divine={...data,open:palmMenuOpen,mode:"palm",input:!palmMenuOpen&&palmCharge.size?"hand":aimKind,palmLocked,chargeProgress};
       if(palmMenuOpen){
         const now=performance.now();
         if(data.actions!==feedbackRevision){feedbackRevision=data.actions;feedbackUntil=now+1700}
         let hint=now<noticeUntil?notice:now<feedbackUntil?data.message:"";
         if(!hint&&palmLocked)hint=lockedPalms.size>1?"双掌已定 · 向下拍":"已定掌 · 向下拍";
         if(!hint&&palmCharge.size)hint=`聚气 · ${Math.floor(chargeProgress*3)} / 3 秒`;
         if(!hint&&aimKind==="controller")hint="瞄准街面或楼体，按一下扳机";
         if(!hint&&aimKind==="transient-pointer")hint="看向街面或楼体，捏合落掌";
         playMenu.status(hint,[inputNames[aimKind],data.targetName].filter(Boolean).join(" · "));
       }
     }
     eyeHighlight?.beforeRender();
     doorCurtain?.update();renderer.render(world,camera);
   }finally{eyeHighlight?.afterRender();powers?.afterFrame();islandGrab?.afterRender();islandWater?.afterRender?.();harbor?.detach(parkScene);model.remove(s);restoreTurboLighting(islandEntry);s.updateMatrixWorld(true)}
   state.perf={calls:renderer.info.render.calls,triangles:renderer.info.render.triangles,jsMs:Math.round((performance.now()-frameStart)*10)/10};
   if(state.locked&&session.visibilityState==="visible")portalInput.rendered(performance.now());
   if(state.frames===0)reportIslandPhase("rendered");
   state.frames++;state.skyAlpha=sessionMode==="immersive-ar"?0:1;state.orientation=stage.quaternion.toArray();state.position=stage.position.toArray();state.eye=[view.transform.position.x,view.transform.position.y,view.transform.position.z];
  });
 }catch(e){
  reportIslandPhase("error-"+String(e?.name||"unknown").replace(/[^a-zA-Z]/g,"").slice(0,30));
  if(session)await session.end().catch(()=>{});
  syncXrLaunchButtons();
  if(!islandEntry)desktopRally?.showButton(true);
  if(!navigator.xr||e?.name==="NotSupportedError"){revealPage();entry.hidden=true;showTapCurtain(false)}
  else if(auto&&(e?.name==="SecurityError"||/user activation/i.test(e?.message||""))){
    if(islandEntry){
      bootLesson("");
      entry.hidden=true;
      showTapCurtain(true);
    }else{
      revealPage();
      entry.textContent=mode==="immersive-ar"?"进入 MR · 放置猫岛":"进入 VR · 放置猫岛";
      entry.disabled=false;entry.hidden=false;
      syncXrLaunchButtons();
    }
  }
  else{
    showTapCurtain(false);
    bootLesson("空间尚未开启 · 可点下方按钮重试");
    entry.textContent="重试 · "+e.message;entry.disabled=false;entry.hidden=false;
  }
 }finally{opening=false}
}
entry.onclick=()=>begin(false);
if(new URLSearchParams(location.search).get("from")==="creation"){
 document.addEventListener("DOMContentLoaded",()=>{
   const back=document.createElement("button");back.textContent="返回创世海湾";
   Object.assign(back.style,{position:"fixed",top:"8px",left:"8px",zIndex:2147483646});back.onclick=returnToHost;document.body.append(back);
   if(city){
     const door=back.cloneNode(false);door.style.top="58px";door.onclick=enterCreationDoor;document.body.append(door);
     const refresh=()=>{const d=roomDoors[window.meditationCity?.activeInterior?.()];door.hidden=!d;if(d)door.textContent="进入"+d[1]};
     refresh();const watcher=setInterval(refresh,450);window.addEventListener("pagehide",()=>clearInterval(watcher),{once:true});
   }
 });
}
