// Called only by the bundled world's renderer, before any XR rendering is installed.
import {Scene,Group,PerspectiveCamera,Vector3,Matrix4,Quaternion,CanvasTexture,MeshBasicMaterial,Mesh,PlaneGeometry,DoubleSide,Raycaster} from "three";
import {cityProgram} from "./city-program.js";
import {parkHarbor,parkActions} from "./park-harbor.js";
import {createSurround,surroundControl} from "./surround.js";
import {createDivineInput,systemAimSource} from "./divine-input.js";
import {bindSpatialSelection} from "./selection.js";
import {createDivineWorld} from "./divine-world.js";
import {divineMenu,cases} from "./divine-menu.js";
import {createDivineSteward} from "./divine-steward.js";
import {openStewardSetup} from "./steward-setup.js";
import {createFingerButtons} from "./finger-buttons.js";
import {islandLesson} from "./island-lesson.js";
import {createDesktopRally,createXrRally} from "./cat-rally.js";
const city=location.pathname.includes("cat-city"), scale=city?.010:.009;
const embeddedPark=!city&&new URLSearchParams(location.search).get("harbor")==="1";
// Three's attribute uploader tests typed arrays with instanceof. The original
// park builds its buffers in a second same-origin document, then the city's
// renderer uploads those very buffers. Allocate them in the renderer's realm.
if(embeddedPark&&window.parent!==window){
 for(const type of ["Float32Array","Float64Array","Int8Array","Uint8Array","Uint8ClampedArray","Int16Array","Uint16Array","Int32Array","Uint32Array"])window[type]=parent[type];
}
let harbor=null,changeMenu=null;
let lesson=null,xrRally=null,lastViewerPose=null;
const rallyTargets=[];
function bootLesson(message){
 const node=document.getElementById("island-lesson");
 if(node){node.hidden=!message;if(message)node.textContent=message}
}
let playMenu=null,powers=null,playInput=null,tool="grab",aimKind="",notice="",noticeUntil=0;
let feedbackRevision=0,feedbackUntil=0,palmCooldownUntil=0;
let capturedInputs=new WeakMap();
const scenes=[
 ["grab","搬场：把居民或道具挪开一点再放下"],
 ["spring","试戏：让一栋大楼跳起来"],
 ["parade","开演：召集失重巡游"],
 ["palm","压轴：一掌给楼下盖个手印"],
 ["undo","收工：撤销掌印，重搭布景"]
];
let take=-1,grabDistance=0;
const gripStart=new Vector3();
const verdictStart=new Vector3(),verdictMove=new Vector3();
let drawingVerdict=false,drawingPalmRune=false,palmRuneSweep=0,pageEpoch=0,steward=null,draft="",recognition=null,stewardEpoch=0,nextCase=0;
const palmRuneLast=new Vector3(),palmAimRayOrigin=new Vector3(),palmAimRayDir=new Vector3();
let fingerButtons=null,selection=null,resumeDesk=false;
let currentHearing="",hearingSince=0;
let servantState={reply:"仆人候命。可以问案情，也可以交给我办。",source:"offline",action:null,executed:false,busy:false};
const caseNames={wind:"逆风送信",orbit:"失重听证",bell:"钟楼还债"};
const verdictHint={wind:"捏住右拨加风，左拨送顺风",orbit:"捏住下压加码，上提准许着陆",bell:"张掌轻拍催钟，捏住上提免单"};
const entry=document.createElement("button");
const islandEntry=city&&new URLSearchParams(location.search).get("entry")==="island";
entry.id="enter-spatial";
const state={frames:0,locked:false,mode:null,anchor:false,rally:null};
window.meditationSpatial=state;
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
  const showRallyXr=city&&!session&&(xrCaps.vr||xrCaps.ar);
  vrRallyBtn.hidden=!showRallyXr;
  mrRallyBtn.hidden=!(showRallyXr&&xrCaps.ar);
}
if(city&&new URLSearchParams(location.search).has("mode")){
 const style=document.createElement("style");
 style.id="spatial-boot-hide";
 style.textContent="html,body{background:transparent!important}body>*:not(#enter-spatial):not(script){visibility:hidden!important}#enter-spatial{top:50%!important;transform:translate(-50%,-50%)!important;border:0}";
 document.head.append(style);
}
function revealPage(){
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
   if(!primaryOk&&!session){entry.hidden=true;revealPage()}
 });
}
document.addEventListener("DOMContentLoaded",()=>{document.body.append(entry,vrRallyBtn,mrRallyBtn);desktopRally?.mount()});
let source,renderer,session,anchor,space,stage,model,camera,pose,reset,placing=true,opening=false;
const controls=[];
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
function stepCallbacks(t){for(const [id,item] of [...callbacks])if(callbacks.delete(id))item.fn(t)}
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
   desktopRally?.showButton(!session);
   if(islandEntry&&!autoRequested){
     autoRequested=true;
     if(navigator.xr){bootLesson("猫岛已就绪 · 准备进入空间");queueMicrotask(()=>begin(true))}
     else{revealPage();entry.hidden=true}
   }
 }
 return embeddedPark;
};
function label(text,x,action){
 const c=document.createElement("canvas");c.width=384;c.height=96;
 const ctx=c.getContext("2d");function paint(title){ctx.clearRect(0,0,384,96);ctx.fillStyle="rgba(25,50,52,.91)";ctx.beginPath();ctx.roundRect(1,1,382,94,39);ctx.fill();
 ctx.fillStyle="#fff1d5";ctx.textAlign="center";ctx.font="40px sans-serif";ctx.fillText(title,192,62,370)} paint(text);
 const mesh=new Mesh(new PlaneGeometry(.215,.054),new MeshBasicMaterial({map:new CanvasTexture(c),side:DoubleSide,transparent:true,depthTest:false,depthWrite:false}));
 mesh.position.set(x,-.08,.28);stage.add(mesh);mesh.renderOrder=10000; controls.push({mesh,action}); return {mesh,rename(title){paint(title);mesh.material.map.needsUpdate=true}};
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
   options.push(["猫岛飞车",()=>{if(xrRally){playMenu&&setPlay(false);xrRally.enter(lastViewerPose,model,"rally")}}]);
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
   if(islandEntry)mesh.position.y+=.36;
   targets.push(mesh);
 }
});
const planeNormal=new Vector3(), forward=new Vector3(), upAxis=new Vector3(0,1,0);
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
     stage.position.set(p.x+1.2*f.x,0,p.z+1.2*f.z);state.placement="floor";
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
function pointedControl(frame,input){
 if(islandEntry)input=systemAimSource(frame,space,input)??input;
 const ray=frame.getPose(input.targetRaySpace,space);
 if(!ray)return;
 const t=ray.transform;
 pointer.ray.origin.copy(t.position);
 pointer.ray.direction.set(0,0,-1).applyQuaternion(aimRotation.copy(t.orientation));
 return nearestButton();
}
function nearestButton(){
 intersections.length=0;
 const list=xrRally?.active?rallyTargets:targets;
 pointer.intersectObjects(list,false,intersections);
 return intersections.find(hit=>hit.object.visible)?.object;
}
function updateFocus(frame){
 const activeList=xrRally?.active?xrRally.controls:controls;
 for(const {mesh} of controls)mesh.userData.focused=false;
 if(xrRally)for(const {mesh} of xrRally.controls)mesh.userData.focused=false;
 if(!placing)for(const input of session.inputSources){
  const mesh=pointedControl(frame,input);
  if(mesh)mesh.userData.focused=true;
 }
 state.focused=activeList.some(({mesh})=>mesh.userData.focused);
 for(const {mesh} of activeList)mesh.material.color.setHex(mesh.userData.focused?0x80ffad:0xffffff);
}
function select(event){
 if(fingerButtons?.consumed(event.inputSource,performance.now()))return;
 if(playInput?.consumesSelect(event)||capturedInputs.has(event.inputSource)){
   capturedInputs.delete(event.inputSource);return;
 }
 if(!space||!state.frames)return;
 if(placing){
   if(event.frame.getPose(event.inputSource.targetRaySpace,space))lock(event.frame);
   return;
 }
 const target=pointedControl(event.frame,event.inputSource);
 const activeList=xrRally?.active?xrRally.controls:controls;
 activeList.find(({mesh})=>mesh===target)?.action();
}
const inputNames={gaze:"视线瞄准",head:"头向瞄准",hand:"手部瞄准",controller:"手柄瞄准","transient-pointer":"系统选择射线"};
function tell(value){
 notice=value;noticeUntil=performance.now()+1650;
}
function worldTarget(ray){
 if(!ray)return powers?.aim(null,null);
 pointer.ray.copy(ray);
 if(nearestButton())return powers?.aim(null,null);
 return powers?.aim(ray.origin,ray.direction,tool);
}
function pulse(input){
 const pulse=input?.gamepad?.hapticActuators?.[0];
 if(pulse)void pulse.pulse(tool==="palm"?.42:.16,tool==="palm"?70:24).catch(()=>{});
}
function advanceTake(action){
 if(scenes[take]?.[0]!==action)return;
 take++;
 if(take===scenes.length){playMenu.challenge("再拍一次");tell("杀青！整座城都是群演")}
}
function cast(ray,input){
 const now=performance.now();
 if(tool==="palm"&&now<palmCooldownUntil)return false;
 if(!worldTarget(ray)||!powers.cast(tool))return false;
 if(tool==="palm")palmCooldownUntil=now+850;
 pulse(input);advanceTake(tool);return true;
}
function stopPlay(){
 drawingVerdict=false;drawingPalmRune=false;palmRuneSweep=0;capturedInputs=new WeakMap();
 playInput?.cancel();powers?.cancelGrab();powers?.cancelRune?.();powers?.aim(null,null);
}
function chooseTool(id){
 if(playMenu.page==="court"&&powers?.status.trial&&powers.status.trial.kind!==id){
   tell("这案仍在审，可以先结案或撤销");return;
 }
 stopPlay();tool=id;notice="";feedbackUntil=0;playMenu.select(id);
}
function visitPage(page){
 pageEpoch++;stopPlay();stopListening();steward?.cancel();stewardEpoch++;servantState.busy=false;
 if(page==="play"){powers?.cancelTrial();tool="grab"}
 else if(!caseNames[tool])tool=powers?.status.trial?.kind??"wind";
 playMenu.setPage(page);playMenu.select(tool);
 if(page==="steward")playMenu.reply(servantState.reply);
}
function decide(verdict){
 const ok=powers?.decideTrial(verdict);
 if(!ok)tell("等仆人宣读完案情再判");
 return !!ok;
}
function command(action){
 if(!playMenu?.opened||playMenu.page!=="steward"||!state.locked)return {ok:false,text:"值班席已关闭。"};
 const trial=powers.status.trial;
 if(action==="status")return {ok:true,text:trial?`${caseNames[trial.kind]}，当事人是${trial.targetName}。${trial.prompt}`:"街区无案。您可以亲自选人，或叫我代开一场。"};
 if(action==="wind"||action==="hearing"||action==="bell"){
   const id=action==="hearing"?"orbit":action;
   if(trial)return {ok:false,text:`${caseNames[trial.kind]}还在审。可以先宽赦或撤销。`};
   const ok=powers.startTrial(id);
   if(ok){tool=id;playMenu.select(tool)}
   return {ok,text:ok?`已替您传到${powers.status.trial.targetName}，开审${caseNames[id]}。可回值班席亲自改判。`:"街上暂时没有合适的当事人。"};
 }
 if(action==="advance"||action==="pardon"){
   const ok=powers.decideTrial(action==="advance"?"press":"pardon");
   return {ok,text:ok?(action==="advance"?"已照您的意思加判，正在执行。":"已宣读宽赦，当事人正在归位。"):trial?"现在还不能改判。"+trial.prompt:"当前没有未结的案子。"};
 }
 if(action==="undo"){const ok=powers.undo();return {ok,text:ok?"已撤销刚才的处置。":"目前没有可撤销的动作。"}}
 return {ok:false,text:"这件事不在我的职权内。"};
}
function reply(text,source="offline",action=null,executed=false){
 servantState={reply:text,source,action,executed,busy:false};playMenu?.reply(text);
}
async function askSteward(text){
 if(!text?.trim()||playMenu?.page!=="steward")return;
 stopListening();const epoch=++stewardEpoch;
 servantState.busy=true;playMenu.reply("仆人正翻阅案簿……");
 try{
   const answer=await steward.ask(text);
   if(epoch!==stewardEpoch||playMenu?.page!=="steward")return;
   reply(answer.text,answer.source,answer.action,answer.executed);
 }catch{if(epoch===stewardEpoch)reply("没能传到。案簿没有变化，可以再试。")}
}
function stopListening(){
 if(!recognition)return;
 const old=recognition;recognition=null;old.onresult=old.onerror=old.onend=null;old.abort();
}
async function dictate(){
 stopListening();
 const Speech=window.SpeechRecognition??window.webkitSpeechRecognition;
 const epoch=pageEpoch;
 try{
   if(!Speech?.available||await Speech.available({langs:["zh-CN"],processLocally:true})!=="available"){
     if(epoch===pageEpoch)reply("本机中文听写不可用。点「退场写口谕」可用系统键盘，写好后回到这里传令。");return;
   }
   if(epoch!==pageEpoch)return;
   const mic=new Speech();recognition=mic;mic.lang="zh-CN";mic.processLocally=true;mic.interimResults=false;
   playMenu.reply("我在听。说完一句后会读回，点「交给仆人」确认。");
   mic.onresult=e=>{draft=e.results[0][0].transcript.slice(0,240);reply("听到："+draft+"。请点「交给仆人」。")};
   mic.onerror=()=>reply("没有听清。可以重试或用系统键盘写口谕。");
   mic.onend=()=>{if(recognition===mic)recognition=null};mic.start();
 }catch{if(epoch===pageEpoch)reply("听写未启动。可以用「退场写口谕」输入。")}
}
async function setupSteward(){
 const ended=session;stopListening();steward?.cancel();stewardEpoch++;
 try{if(ended)await ended.end()}catch{reply("未能退出空间，请稍后重试。");return}
 openStewardSetup(steward,{initialDraft:draft,onDraft:t=>{draft=t},onClose:()=>{
   resumeDesk=true;entry.hidden=false;begin();
 }});
}
function setPlay(value){
 stopPlay();notice="";aimKind="";feedbackUntil=0;palmCooldownUntil=0;
 if(!value){powers?.cancelTrial();tool="grab";pageEpoch++;stewardEpoch++;stopListening();steward?.cancel();servantState.busy=false}
 playMenu.show(value,state.locked,harbor?.visiting||harbor?.loading,controls);
 if(value){
   powers??=createDivineWorld(stage,source.scene);
   playMenu.select(tool);playMenu.status();
 }
}
function divineControls(){
 fingerButtons=createFingerButtons();
 steward??=createDivineSteward({execute:command,context:()=>{
   const t=powers?.status.trial;
   return {trial:t?.kind==="orbit"?"hearing":t?.kind??null,phase:t?.phase??null,revision:powers?.status.actions??0};
 }});
 playMenu=divineMenu(stage,label,setPlay,chooseTool,()=>{
   const wasHeld=!!powers?.status.heldId;
   stopPlay();
   if(wasHeld){tell("已取消抓取");return}
   const ok=powers.undo();tell(ok===false?"还没有可撤销的动作":"已撤销上一步");
   if(ok!==false)advanceTake("undo");
 },()=>{
   take=take<0||take===scenes.length?0:-1;
   playMenu.challenge(take<0?"片场挑战":"退出挑战");
 },{page:visitPage,decide,setup:setupSteward,speak:dictate,
   ask:text=>{
     if(text==="替我开一场新案")text="替我开案："+cases[nextCase++%cases.length][1];
     void askSteward(text);
   },
   sendDraft:()=>{if(draft.trim())void askSteward(draft);else reply("尚未写口谕。可点「说句口谕」或「退场写口谕」。")}
 });
 playInput=createDivineInput({
   blocked:(frame,input)=>!!(input&&(fingerButtons?.consumed(input,performance.now())||pointedControl(frame,input))),
   aim:(ray,kind)=>{
     aimKind=kind;
     if(playMenu.page==="steward"||powers?.status.trial)return powers?.aim(null,null);
     return worldTarget(ray);
   },
   begin:(ray,point,kind,input)=>{
     if(playMenu.page==="steward")return false;
     if(playMenu.page==="court"){
       const trial=powers.status.trial;
       if(trial){
         if(trial.phase!=="choice")return false;
         drawingVerdict=true;verdictStart.copy(point);verdictMove.set(0,0,0);return true;
       }
       const target=worldTarget(ray);
       if(!target||!powers.startTrial(tool,target.id))return false;
       pulse(input);return true;
     }
     if(tool==="palm"&&input?.hand&&input.targetRayMode==="tracked-pointer")return false;
     if(tool==="palm"){
       // Controller / pointer hold-drag draws a glowing fluid rune; quick tap casts immediate comet palm
       palmAimRayOrigin.copy(ray.origin);palmAimRayDir.copy(ray.direction);
       if(!worldTarget(ray))return false;
       drawingPalmRune=true;palmRuneSweep=0;palmRuneLast.copy(point);
       powers.traceRune(point,1);
       return true;
     }
     if(tool!=="grab")return cast(ray,input);
     if(!worldTarget(ray)||!powers.grab(point))return false;
     gripStart.copy(point);grabDistance=0;pulse(input);return true;
   },
   move:point=>{if(drawingVerdict){verdictMove.copy(point).sub(verdictStart).applyQuaternion(aimRotation.copy(stage.quaternion).invert());return}
     if(drawingPalmRune){
       palmRuneSweep+=point.distanceTo(palmRuneLast);palmRuneLast.copy(point);
       powers?.traceRune(point,1);
       return;
     }
     if(tool==="grab"){grabDistance=point.distanceTo(gripStart);powers?.drag(point)}},
   end:cancelled=>{
     if(drawingPalmRune){
       drawingPalmRune=false;
       if(cancelled){powers?.cancelRune();return}
       if(palmRuneSweep<.06)powers?.cancelRune();
       else powers?.finishRune();
       const tempRay={origin:palmAimRayOrigin,direction:palmAimRayDir};
       cast(tempRay,null);
       return;
     }
     if(drawingVerdict){
       drawingVerdict=false;if(cancelled)return;
       const kind=powers?.status.trial?.kind??tool;
       const n=kind==="wind"?verdictMove.x:-verdictMove.y;
       if(Math.abs(n)>=.055)decide(n>0?"press":"pardon");
       else tell("捏住再移动约一掌宽，或点判决按钮");
       return;
     }
     if(tool!=="grab"||!powers)return;
     if(cancelled)powers.cancelGrab();
     else{powers.release();if(grabDistance>=.04)advanceTake("grab")}
   },
   runeDraw:(tip,fingers)=>{
     if(playMenu.page==="play"&&tool==="palm")powers?.traceRune(tip,fingers);
   },
   runeStop:()=>{
     if(playMenu.page==="play"&&tool==="palm")powers?.finishRune();
   },
   palm:(ray,input)=>{
     if(playMenu.page==="court"&&powers.status.trial?.kind==="bell"&&powers.status.trial?.phase==="choice"){
       if(decide("press")){pulse(input);return true}
       return false;
     }
     if(playMenu.page==="play"&&tool==="palm")return cast(ray,input);
     return false;
   }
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
 try{
   const consumed=start?playInput.selectStart(event,space):playInput.selectEnd(event,space);
   if(consumed)capturedInputs.set(input,true);
 }finally{model.remove(s);s.updateMatrixWorld(true)}
}
function cleanup(){
 xrRally?.dispose();xrRally=null;rallyTargets.length=0;lastViewerPose=null;state.rally=null;
 delete state.enterRally;delete state.exitRally;delete state.setRallyImmersion;delete state.setRallyView;
 selection?.dispose();selection=null;
 lesson?.dispose();lesson=null;
 revealPage();
 fingerButtons=null;
 pageEpoch++;stewardEpoch++;stopListening();steward?.cancel();servantState.busy=false;
 stopPlay();playMenu?.dispose();powers?.dispose();
 playMenu=powers=playInput=null;tool="grab";take=-1;feedbackRevision=0;palmCooldownUntil=0;state.divine=null;
 changeMenu=null;
 harbor?.dispose();harbor=null;
 panorama?.dispose();panorama=null;
 hitSource?.cancel();hitSource=null;
 renderer?.setAnimationLoop(null);renderer?.dispose();renderer?.forceContextLoss();renderer=null;
 space?.removeEventListener("reset",reset);unlock();controls.splice(0).forEach(({mesh})=>{mesh.geometry.dispose();mesh.material.map.dispose();mesh.material.dispose()});
 targets.length=0;state.focused=false;state.lastLocked=null;
 session=null;space=null;stage=null;model=null;state.mode=null;state.frames=0;state.programs=0;
 for(const [id,item] of callbacks)item.native=raf(t=>{if(callbacks.delete(id))item.fn(t)});
 entry.disabled=false;entry.hidden=false;
 syncXrLaunchButtons();
 desktopRally?.showButton(true);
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
  const optFeatures=city||islandEntry?["anchors","hit-test","hand-tracking"]:["anchors"];
  session=await navigator.xr.requestSession(sessionMode,{requiredFeatures:["local-floor"],optionalFeatures:optFeatures});
  session.addEventListener("end",()=>queueMicrotask(cleanup),{once:true});
  for(const item of callbacks.values())cancel(item.native);
  renderer=new source.renderer.constructor({alpha:true,antialias:true,powerPreference:"high-performance"});
  renderer.toneMapping=source.renderer.toneMapping;renderer.toneMappingExposure=source.renderer.toneMappingExposure;
  renderer.outputColorSpace=source.renderer.outputColorSpace;
  renderer.xr.enabled=true;renderer.xr.setReferenceSpaceType("local-floor");renderer.xr.setFramebufferScaleFactor(.8);
  await renderer.xr.setSession(session);space=renderer.xr.getReferenceSpace();
  const viewer=await session.requestReferenceSpace("viewer");
  if(islandEntry&&session.requestHitTestSource){
    const owner=session;
    owner.requestHitTestSource({space:viewer,entityTypes:["plane"]}).then(source=>{
      if(session===owner)hitSource=source;else source?.cancel()
    }).catch(()=>{});
  }
  state.mode=sessionMode;state.blend=session.environmentBlendMode;
  if(sessionMode==="immersive-ar"&&state.blend==="opaque")throw Error("当前设备未提供透视合成");
  camera=new PerspectiveCamera(65,1,.025,120);stage=new Group();model=new Group();stage.add(model);
  model.scale.setScalar(scale); model.position.z=city?-.32:0;
  const world=new Scene();world.add(stage);world.environment=source.scene.environment;
  panorama=createSurround(world,sessionMode==="immersive-ar");
  const panoramaButton=surroundControl(sessionMode==="immersive-ar");
  stage.add(panoramaButton.mesh);panoramaButton.mesh.scale.setScalar(.62);panoramaButton.mesh.position.set(.36,.12,.28);
  const audible=()=>harbor?.visiting?harbor.audible:document.querySelector(city?"#street3-audio":"#sound")?.getAttribute("aria-pressed")==="true";
  controls.push({mesh:panoramaButton.mesh,action:()=>panoramaButton.rename(panorama.toggle(audible()))});
  const placementLabel=label("捏合或按扳机放置",-.36,unlock);
  label("场景大小",0,()=>{model.scale.setScalar(model.scale.x>scale*1.01?scale:scale*2.5);state.scale=model.scale.x;harbor?.scale(model.scale.x/scale)});
  controls.at(-1).mesh.position.y-=.077;
  label(city?"城市事件":"烟花演出",-.12,()=>action(city?"#street3-random-battle-btn":document.querySelector("#app.showing")?"#show-exit":"#show-button"));
  label("声音",.12,()=>{if(harbor?.visiting)harbor.sound();else action(city?"#street3-audio":"#sound");if(!audible())panorama.silence()});
  label("退出空间",.36,()=>session.end());
  changeMenu=programMenu();
  let crossing;
  if(islandEntry){
    crossing=label("渡海去幻想乐园",0,()=>{harbor?.open()});crossing.mesh.position.set(0,.10,.28);
    const door=label("进入借光室",-.36,()=>enterIslandRoom("lamp"));door.mesh.position.set(-.36,.10,.28);
    const nursery=label("进入育苗间",-.36,()=>enterIslandRoom("leaf"));nursery.mesh.position.set(-.36,.18,.28);
    const rallyBtn=label("猫岛飞车",.36,()=>{if(playMenu)setPlay(false);xrRally?.enter(lastViewerPose,model,"rally")});rallyBtn.mesh.position.set(.36,.21,.28);
    for(const {mesh} of controls)mesh.position.y+=.36;
  }
  if(city){
    xrRally=createXrRally(world,sessionMode==="immersive-ar");
    rallyTargets.push(...xrRally.controls.map(({mesh})=>mesh));
    state.enterRally=(modeName="rally",opts={})=>{if(playMenu)setPlay(false);xrRally?.enter(lastViewerPose,model,modeName,opts)};
    state.exitRally=()=>xrRally?.exit();
    state.setRallyImmersion=v=>xrRally?.setImmersion(v);
    state.setRallyView=v=>xrRally?.setView(v);
  }
  if(islandEntry)harbor=parkHarbor(stage,state,items=>changeMenu?.(items),source.scene);
  if(islandEntry)divineControls();
  if(islandEntry)lesson=islandLesson(stage);
  targets.push(...controls.map(({mesh})=>mesh));
  selection=bindSpatialSelection(session,{
    tracked:frame=>!!frame.getPose(viewer,space)&&(!anchor||!!frame.getPose(anchor.anchorSpace,space)),
    start:event=>playEvent(event,true),select,end:event=>playEvent(event,false),
    interrupt(){fingerButtons?.reset();stopPlay()},
    remove(input){fingerButtons?.remove(input);playInput?.remove(input);capturedInputs.delete(input)}
  });
  reset=()=>{selection.update(false);if(!anchor)unlock()};space.addEventListener("reset",reset);
  entry.hidden=true;entry.disabled=false;
  bootLesson("");
  renderer.setAnimationLoop((time,frame)=>{
   if(!frame)return;
   const view=frame.getViewerPose(space);if(!view){selection.update(false);return}
   lastViewerPose=view;
   if(pendingStartRally&&xrRally){
     pendingStartRally=false;placing=false;state.locked=true;
     xrRally.enter(view,model,"rally",{immediate:true,immersion:startImmersion});
   }
   stepCallbacks(time);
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
       const rLights=[];
       s.traverseVisible(l=>{if(l.isPointLight||l.isSpotLight){rLights.push([l,l.intensity,l.distance]);l.intensity*=rallyFrame.scaleFactor**l.decay;l.distance*=rallyFrame.scaleFactor}});
       try{renderer.render(world,camera)}
       finally{xrRally.detach(rallyFrame,s);for(const [l,intensity,distance] of rLights){l.intensity=intensity;l.distance=distance} s.updateMatrixWorld(true)}
       state.frames++;state.skyAlpha=rallyFrame.state.immersion??rallyFrame.clearAlpha;state.eye=[view.transform.position.x,view.transform.position.y,view.transform.position.z];
       return;
     }
     stage.visible=true;state.rally=null;
   }
   stage.visible=true;state.rally=null;
   harbor?.tick(time);
   lesson?.update(time,state.locked,state.parkHarbor,playMenu?.opened);
   if(crossing&&crossing.last!==state.parkHarbor){crossing.last=state.parkHarbor;crossing.rename(harbor.visiting?"回到猫岛":harbor.loading?"取消渡海":state.parkHarbor==="retry"?"重试渡海":"渡海去幻想乐园")}
   if(placing)enterPose(frame,space);
   const prompt=state.locked?"重新放置":islandEntry?(state.placement==="surface"?"确认平面位置":"确认地板位置"):"捏合或按扳机放置";
   if(state.lastPrompt!==prompt){placementLabel.rename(prompt);state.lastPrompt=prompt}state.lastLocked=state.locked;
   if(anchor){const a=frame.getPose(anchor.anchorSpace,space);if(!a){selection.update(false);anchorLostAt??=time;if(time-anchorLostAt>=1200)unlock();return}
    anchorLostAt=null;
    anchorPose.fromArray(a.transform.matrix);
    if(!anchorOffset){stage.updateMatrix();anchorOffset=anchorPose.clone().invert().multiply(stage.matrix)}
    resolvedPose.multiplyMatrices(anchorPose,anchorOffset).decompose(stage.position,stage.quaternion,unit)}
   selection.update(true);
   if(resumeDesk&&playMenu&&state.locked){
     resumeDesk=false;setPlay(true);visitPage("steward");
     if(draft)reply("口谕已备好，点「交给仆人」传令。");
   }
   if(playMenu)playMenu.show(playMenu.opened,state.locked,harbor.visiting||harbor.loading,controls);
   stage.updateMatrixWorld(true);updateFocus(frame);
   if(fingerButtons&&state.locked&&session.visibilityState==="visible"&&!powers?.status.heldId&&!drawingVerdict){
     for(const input of session.inputSources)fingerButtons.sample(input,frame,space,stage,controls,performance.now());
   }
   panorama.tick(time,stage,panoramaOrigin);
   state.landscapeDegrees=panorama.degrees;state.surroundMix=panorama.mix;
   world.background=sessionMode==="immersive-ar"?null:s.background;
   world.environment=s.environment;renderer.setClearColor(0x152835,sessionMode==="immersive-ar"?0:1);
   // Reparent only for the eye render. Game simulation keeps its original coordinate system.
   const lights=[];
   s.traverseVisible(l=>{if(l.isPointLight||l.isSpotLight){lights.push([l,l.intensity,l.distance]);l.intensity*=model.scale.x**l.decay;l.distance*=model.scale.x}});
   model.add(s);const parkScene=harbor?.attach();
   try{
     if(powers&&(playMenu.opened||powers.status.active)){
       s.updateWorldMatrix(true,false);
       powers.frame(time);
       playInput.update(frame,space,time,playMenu.opened&&state.locked,view);
       const data=powers.status;
       state.divine={...data,open:playMenu.opened,mode:tool,input:aimKind,take,page:playMenu.page,steward:servantState};
       const device=inputNames[aimKind]??"";
       const now=performance.now();
       if(data.actions!==feedbackRevision){feedbackRevision=data.actions;feedbackUntil=now+1700}
       let hint=now<noticeUntil?notice:(data.heldId||now<feedbackUntil?data.message:"");
       if(!hint&&tool==="palm"&&data.runePhase==="drawing")hint="空中画符中… 松手或推掌砸向街区";
       if(!hint&&tool==="palm"&&data.runePhase==="armed")hint="如来掌符已成！向前推掌或下拍砸向目标";
       if(!hint&&tool==="palm"&&aimKind==="controller")hint="瞄准街面或楼体，按住挥动空中画符，松手砸落";
       if(!hint&&tool==="palm"&&aimKind==="transient-pointer")hint="看向街面或楼体，捏合落掌";
       if(!hint&&tool==="grab"&&aimKind==="controller")hint="对准居民或物件，按住扳机移动";
       let line=scenes[take]?`第 ${take+1} 镜 · ${scenes[take][1]}`:[device,data.targetName].filter(Boolean).join(" · ");
       playMenu.choices(data.trial?.phase==="choice"?data.trial.choices:null);
       if(playMenu.page==="court"){
         if(data.trial){
           hint=now<noticeUntil?notice:data.trial.prompt;
           line=data.trial.phase==="choice"?verdictHint[data.trial.kind]:data.trial.targetName;
           const mark=data.trial.kind+data.trial.phase+data.trial.targetId;
           if(mark!==currentHearing){currentHearing=mark;hearingSince=now}
           if(data.trial.phase==="choice"&&now-hearingSince>7000&&now-hearingSince<11000){
             line="阿簿：也可以点下方判词，或交给我办";
           }
         }else{currentHearing="";line="天庭值班 · "+(data.targetName??"选案件，再指向街区")}
       }else if(playMenu.page==="steward"){
         line=servantState.busy?"正在传令":servantState.source==="deepseek"?"DeepSeek 回话":servantState.source==="fallback"?"离线接办":"本机仆人";
       }
       playMenu.status(hint,line);
       playMenu.clerk(playMenu.opened&&playMenu.page!=="play",time,servantState.busy||data.trial?.phase==="opening");
       if(playMenu.opened){
         const watching=!!data.heldId||(now<feedbackUntil&&["palm","spring","parade"].includes(data.lastAction));
         playMenu.revealAction(watching,state.focused);
       }
     }else if(state.divine)state.divine.open=false;
     renderer.render(world,camera);
   }finally{powers?.afterFrame();harbor?.detach(parkScene);model.remove(s);for(const [l,intensity,distance] of lights){l.intensity=intensity;l.distance=distance} s.updateMatrixWorld(true)}
   state.frames++;state.skyAlpha=sessionMode==="immersive-ar"?0:1;state.orientation=stage.quaternion.toArray();state.position=stage.position.toArray();state.eye=[view.transform.position.x,view.transform.position.y,view.transform.position.z];
  });
 }catch(e){
  if(session)await session.end().catch(()=>{});
  syncXrLaunchButtons();
  desktopRally?.showButton(true);
  if(!navigator.xr||e?.name==="NotSupportedError"){revealPage();entry.hidden=true}
  else if(auto&&(e?.name==="SecurityError"||/user activation/i.test(e?.message||""))){
    revealPage();
    entry.textContent=mode==="immersive-ar"?"进入 MR · 放置猫岛":"进入 VR · 放置猫岛";
    entry.disabled=false;entry.hidden=false;
    syncXrLaunchButtons();
  }
  else{bootLesson("空间尚未开启 · 可点下方按钮重试");entry.textContent="重试 · "+e.message;entry.disabled=false;entry.hidden=false}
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
