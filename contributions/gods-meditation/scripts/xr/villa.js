import * as T from "three";
import {GLTFLoader} from "three/examples/jsm/loaders/GLTFLoader.js";
import {landscape} from "../creation/seated.js";
import {familiar,landscapes} from "../creation/landscapes.js";
import {prepareGroundGrain} from "../creation/terrain-surface.js";
import {createStoryEffect} from "../creation/story-effects.js";
import {releaseModel} from "../creation/atelier.js";
import {shorelineMaterials} from "./park-harbor.js";
import {villaTargets} from "./villa-aim.js";
import {createVillaSensory} from "./villa-sensory.js";
import {createVillaPortal,villaCrossing} from "./villa-portal.js";
import {createGuestCabinet,GUEST_GAMES,openGuestGame} from "./guest-arcade.js";

const marquee={
 shore:"海边 · 听潮看灯塔",deep:"深海 · 珊瑚与游鱼",stars:"星空 · 观星与流星",
 forest:"森林 · 萤火秘境",spring:"山泉 · 溪涧与落叶",camp:"营地 · 篝火夜话",
 waves:"海浪 · 礁岸逐浪",aurora:"极光 · 冰原天幕",fireworks:"烟花 · 海湾夜空",
 citynight:"夜城 · 港湾万家灯火"
};
const guestKey=game=>"guest-"+game.id;
const guestGames=new Map(GUEST_GAMES.map(game=>[guestKey(game),game]));

function sign(text,width,height,islandEmblem=false){
 const root=new T.Group(),canvas=document.createElement("canvas");
 canvas.width=640;canvas.height=Math.round(640*height/width);
 const ctx=canvas.getContext("2d"),w=canvas.width,h=canvas.height;
 const texture=new T.CanvasTexture(canvas);texture.colorSpace=T.SRGBColorSpace;
 const material=new T.MeshBasicMaterial({map:texture,transparent:true,depthWrite:false,side:T.DoubleSide,toneMapped:false});
 const face=new T.Mesh(new T.PlaneGeometry(width,height),material);root.add(face);
 const panel=root.userData.panel={width,height,face,scale:1};
 root.userData.write=value=>{
   ctx.clearRect(0,0,w,h);
   ctx.beginPath();ctx.roundRect(5,5,w-10,h-10,h*.22);ctx.fillStyle="rgba(14,54,54,.94)";ctx.fill();
   ctx.lineWidth=5;ctx.strokeStyle="#ffcb78";ctx.stroke();
   ctx.beginPath();ctx.roundRect(13,13,w-26,h-26,h*.16);ctx.lineWidth=2;ctx.strokeStyle="#b99057";ctx.stroke();
   if(islandEmblem){
     const x=w*.18,y=h*.51;
     ctx.fillStyle="#efca84";ctx.beginPath();ctx.arc(x,y,h*.22,Math.PI,0);ctx.fill();
     ctx.beginPath();ctx.moveTo(x-h*.29,y+h*.09);ctx.quadraticCurveTo(x,y+h*.16,x+h*.29,y+h*.09);ctx.stroke();
   }
   ctx.fillStyle="#fff5d8";ctx.textAlign="center";ctx.textBaseline="middle";
   ctx.font="600 "+Math.round(h*.44)+"px sans-serif";
   ctx.fillText(value,w*(islandEmblem?.60:.5),h*.51,w*(islandEmblem?.66:.91));texture.needsUpdate=true;
 };
 root.userData.feedback=(hover,pressed)=>{
   panel.scale=pressed?.97:hover?1.06:1;
   face.scale.setScalar(panel.scale);
   material.color.setHex(hover?0xffffff:0xdccfb5);
 };
 root.userData.write(text);root.userData.feedback(false,false);return root;
}

function frameProbe(targets){
 const phases=["placing","island","hall","seated","preview","game"];
 const keys=[null,"villa","sit","back","enter","retry","return",...Object.keys(landscapes),...guestGames.keys(),"story"];
 const capacity=256,stride=7,samples=new Float32Array(capacity*stride);
 let previous=null;
 return {capacity,stride,samples,phases,keys,reasons:targets.reasons,
   columns:["phase","intervalMs","jsMs","candidate","winner","reason","drawCalls"],next:0,count:0,jsMs:0,
   record(time,started,phase,winner,drawCalls){
     const i=this.next*stride;
     samples[i]=phases.indexOf(phase);samples[i+1]=previous===null?0:time-previous;
     samples[i+2]=this.jsMs=performance.now()-started;samples[i+3]=keys.indexOf(targets.candidate);
     samples[i+4]=keys.indexOf(winner);samples[i+5]=targets.reason;samples[i+6]=drawCalls;
     previous=time;this.next=(this.next+1)%capacity;this.count=Math.min(this.count+1,capacity);
   }
 };
}

export function createVilla({world,stage,model,camera,renderer,state,cityScene,reportPhase}){
 const targets=villaTargets(),telemetry=frameProbe(targets);
 const detail=state.villa={phase:"placing",theme:null,modelReady:false,previewFrames:0,enterVisible:false,telemetry,
   portalMode:"auto",activePortalMode:"parallax",
   get aim(){return targets.snapshot(this.phase)}};
 const coast=shorelineMaterials(state);coast.city(cityScene);
 const overview=new T.Group();stage.add(overview);overview.add(model);
 const shore=new T.Group();overview.add(shore);shore.position.set(.39,.015,.12);
 const marker=sign("海边游戏别墅",.25,.047);shore.add(marker);marker.position.y=.15;
 const prompt=sign("捏合放置猫岛",.30,.055);overview.add(prompt);prompt.position.set(0,.22,.10);
 const room=new T.Group();world.add(room);room.visible=false;
 const light=new T.HemisphereLight(0xfff1d4,0x657e78,2.3);
 const sun=new T.DirectionalLight(0xffe1b7,2);sun.position.set(-4,6,4);
 room.add(light,sun);shore.add(light.clone());
 const sit=sign("入座 · 选择游戏",1.08,.23);room.add(sit);sit.position.set(0,.85,0);
 const back=sign("回到猫岛",.56,.162,true);room.add(back);back.position.set(0,.64,-1.12);back.rotation.x=-44*Math.PI/180;
 const porch=sign("回到猫岛",1.04,.24,true);porch.position.set(0,2.12,-.22);porch.rotation.y=Math.PI;
 for(const panel of [back,porch]){
   const material=panel.userData.panel.face.material;
   material.alphaTest=.1;material.depthWrite=true;
 }
 const enter=sign("进入场景",.49,.10);enter.visible=false;
 const retry=sign("载入失败 · 点此重试",.67,.15);retry.visible=false;
 const loading=sign("",.66,.125);loading.name="loading";loading.position.z=.040;loading.visible=false;
 const hoverTag=sign("",.92,.22);hoverTag.name="hoverTag";hoverTag.position.set(0,.455,.17);hoverTag.visible=false;
 const returnSign=sign("回到游戏厅",.62,.14);world.add(returnSign);returnSign.visible=false;
 const storySign=sign("点亮景中物",.52,.14);world.add(storySign);storySign.visible=false;
 const sensory=createVillaSensory();
 const cursor=new T.Mesh(new T.SphereGeometry(.008,10,8),new T.MeshBasicMaterial({color:0xffdf91,transparent:true,depthTest:false,depthWrite:false}));
 cursor.renderOrder=20;world.add(cursor);cursor.visible=false;
 const rimShape=new T.Shape();rimShape.moveTo(-.38,-.25);rimShape.lineTo(.38,-.25);rimShape.lineTo(.38,.25);rimShape.lineTo(-.38,.25);rimShape.closePath();
 const hole=new T.Path();hole.moveTo(-.362,-.232);hole.lineTo(-.362,.232);hole.lineTo(.362,.232);hole.lineTo(.362,-.232);hole.closePath();rimShape.holes.push(hole);
 const rim=new T.Mesh(new T.ShapeGeometry(rimShape),new T.MeshBasicMaterial({color:0xffcc72,toneMapped:false,transparent:true,depthWrite:false}));
 rim.name="rim";rim.position.z=.035;rim.visible=false;
 const ember=new T.Mesh(new T.BoxGeometry(.218,1,.218),new T.MeshBasicMaterial({
   color:0xffbf70,transparent:true,depthWrite:false,toneMapped:false
 }));
 ember.visible=false;shore.add(ember);
 const display=new T.Mesh(new T.PlaneGeometry(.70,.44),new T.MeshBasicMaterial({toneMapped:false}));
 const content=new T.Scene(),previewCamera=new T.PerspectiveCamera(67,.70/.44,.025,100);
 content.add(new T.HemisphereLight(0xfff5df,0x829588,1.7));
 const skyLight=new T.DirectionalLight(0xffedda,1.5);skyLight.position.set(-3,5,2);content.add(skyLight);
 const vec=new T.Vector3(),heading=new T.Vector3(),q=new T.Quaternion();
 const hallEye=new T.Vector3(0,1.58,2.65),seatEye=new T.Vector3(0,1.18,0),gameEye=new T.Vector3(.12,1.48,1.23);
 const portal=createVillaPortal(renderer,display,[enter,retry,rim,cursor],gameEye),crossing=villaCrossing();
 detail.activePortalMode=portal.mode(detail.portalMode);
 const savedPosition=new T.Vector3(),savedRotation=new T.Quaternion(),machines=new Map();
 const cabinets=[],guestCabinets=[],localEye=new T.Vector3(),cadenceEpsilon=.00001;
 const seatedPhases=["seated","preview"];
 let layout,mini,destination,machine,dead=false,now=0,lastPreview=-Infinity,firstPaint=null,viewer=null,phase="placing";
 let generation=0,intent=null,highlight=null,trackingLost=false;
 let tagKey=null,memoryUntil=-Infinity;
 let paintedAt=-Infinity,previewInterval=1/24;
 let hovered=null,roof=null,lift=0,previousTime=null,story=null,storyStart=0;
 let grain=null,grainWork=null,hot=null,selectionId=0,waitingForGrain=false;
 let warmId=0,warmDirty=false;
 const pendingNodes=[],pendingTextures=[],uploaded=new WeakMap(),warmScenes=new WeakSet();
 const pressDirection=new T.Vector3();
 const lamps=[],weather=cityScene.children.filter(o=>o.isPoints),weatherVisible=new Uint8Array(weather.length);
 // The city simulation may add or remove lights. Reuse the slots each draw.
 let lampCount=0;
 function scaleLamp(node){
   if(!node.isPointLight&&!node.isSpotLight)return;
   const slot=lamps[lampCount]??(lamps[lampCount]={});lampCount++;
   slot.light=node;slot.intensity=node.intensity;slot.distance=node.distance;
   node.intensity*=model.scale.x**node.decay;node.distance*=model.scale.x;
 }
 function paint(hit,source){
   const key=hit?.target.key??null;
   if(key&&key!==hovered)sensory.feedback("hover",source);
   hovered=key;
   const next=hit?.target.feedback;
   if(highlight!==next)highlight?.userData.feedback?.(false,false);
   highlight=next;highlight?.userData.feedback?.(true,!!intent);
   const aimed=machines.get(key);
   hoverTag.visible=phase==="seated"&&!!aimed;
   if(hoverTag.visible&&tagKey!==key){
     tagKey=key;hoverTag.userData.write(marquee[key]);aimed.screen.add(hoverTag);
   }
   if(aimed&&key!==detail.lastPlayedTheme)memoryUntil=-Infinity;
   const remembered=phase==="seated"&&now<memoryUntil?machines.get(detail.lastPlayedTheme):null;
   const cabinet=aimed??remembered??(phase==="preview"&&display.visible?machine:null);
   const remaining=memoryUntil-now;
   rim.material.opacity=remembered&&!aimed
     ? (.55+.16*Math.cos((2.2-remaining)*4))*Math.min(1,remaining/.35) : 1;
   if(cabinet&&rim.parent!==cabinet.screen)cabinet.screen.add(rim);
   rim.visible=!!cabinet;cursor.visible=!!hit;
   if(hit){
     cursor.position.copy(hit.point);
     if(cursor.parent===content)content.worldToLocal(cursor.position);
   }
 }
 function interrupt(){intent=null;memoryUntil=-Infinity;paint(null);crossing.stop()}
 function invalidate(){generation++;interrupt()}
 function change(value){
   if(phase!==value){invalidate();reportPhase(value)}
   phase=value;detail.phase=value;
 }
 targets.register("sit",sit,["hall"]);
 targets.register("back",back,seatedPhases);
 targets.register("return",returnSign,["game"]);
 targets.register("story",storySign,["game"]);
 targets.register("enter",enter,["preview"]);
 targets.register("retry",retry,["preview"]);
 targets.register("enter",display,["preview"],{feedback:enter,enabled:()=>enter.visible});
 targets.register("retry",display,["preview"],{feedback:retry,enabled:()=>retry.visible});
 const markerTarget=targets.register("villa",marker,["island"]);
 function load(){
   marker.userData.write("海边游戏别墅");detail.loadError=false;
   new GLTFLoader().load("/xr/creation/cat-island-arcade.glb",({scene})=>{
     if(dead){releaseModel(scene);return}
     layout=scene;layout.visible=false;room.add(layout);
     const nodes=new Map();layout.traverse(node=>nodes.set(node.name,node));
     mini=new T.Group();mini.scale.setScalar(.022);shore.add(mini);
     for(const name of ["Roof","Deck_and_aisle","Pavilion_piers_and_open_clerestory","Door"]){
       mini.add(nodes.get(name).clone(true));
     }
     roof=markerTarget.anchor=mini.getObjectByName("Roof");
     targets.register("villa",mini,["island"],{anchor:markerTarget.anchor,feedback:marker,boxOnly:true});
     targets.register("sit",nodes.get("Seat"),["hall"],{feedback:sit});
     const door=nodes.get("Door");
     targets.register("back",door,seatedPhases,{feedback:porch});door.add(porch);
     targets.register("back",porch,seatedPhases);
     for(const key of Object.keys(landscapes)){
       const cabinet=nodes.get("Arcade_"+key),screen=nodes.get("Screen_"+key);
       // Local coordinates remain the logical slot used by existing callers.
       // A translation on this parent damps the whole visible and hittable subtree.
       const slide=new T.Group();cabinet.parent.add(slide);slide.add(cabinet);
       const name=sign(marquee[key].split(" · ")[0],.88,.224);
       const titleMaterial=name.userData.panel.face.material;
       titleMaterial.alphaTest=.5;titleMaterial.transparent=false;titleMaterial.depthWrite=true;
       name.name="CabinetTitle_"+key;name.position.set(0,1.966,.632);cabinet.add(name);
       const item={key,cabinet,screen,slide,art:nodes.get("ScreenArt_"+key),home:cabinet.position.clone()};
       machines.set(key,item);cabinets.push(item);
       targets.register(key,cabinet,seatedPhases,{anchor:screen});
     }
     // Use the right side gaps in the cabinet ring, keeping the central aisle
     // and the original cabinet faces open from the entrance and the seat.
     const parent=nodes.get("CatIslandArcade");
     GUEST_GAMES.forEach((game,index)=>{
       const guest=createGuestCabinet(game);
       const angle=T.MathUtils.degToRad(34*(index+1));
       guest.root.position.set(3.63*Math.sin(angle),0,-3.63*Math.cos(angle));
       guest.root.scale.y=1.18;
       guest.root.rotation.y=-angle;
       guest.root.userData.feedback=(hover,pressed)=>guest.face.material.color.setHex(pressed?0xc9e7db:hover?0xe4fff4:0xffffff);
       parent.add(guest.root);guestCabinets.push(guest);
       targets.register(guestKey(game),guest.face,["hall",...seatedPhases],{feedback:guest.root});
     });
     invalidate();detail.modelReady=true;
   },undefined,()=>{if(!dead){marker.userData.write("点此重试载入");detail.loadError=true}});
 }
 load();
 function align(group,local){
   heading.set(0,0,-1).applyQuaternion(q.copy(viewer.orientation));group.rotation.y=Math.atan2(-heading.x,-heading.z);
   group.position.copy(viewer.position).sub(vec.copy(local).applyQuaternion(group.quaternion));
   group.updateMatrixWorld(true);
 }
 function setSlot(item,selected){
   const p=item.cabinet.position,s=item.slide.position,home=item.home;
   s.x+=p.x;s.z+=p.z;
   p.x=home.x*(selected?.545:1);p.z=home.z*(selected?.545:1);
   s.x-=p.x;s.z-=p.z;
 }
 function animateCabinets(dt){
   const alpha=1-Math.exp(-10*dt);
   for(let i=0;i<cabinets.length;i++){
     const item=cabinets[i],s=item.slide.position;
     const approach=item!==machine&&hovered===item.key ? .09/Math.hypot(item.home.x,item.home.z) : 0;
     s.x+=(-item.home.x*approach-s.x)*alpha;
     s.z+=(-item.home.z*approach-s.z)*alpha;
   }
   if(rim.visible)rim.material.color.setRGB(1,.57+.11*Math.sin(now*3),.19);
 }
 function clearStory(){
   if(story){story.dispose();story=null;storySign.userData.write("点亮景中物")}
 }
 function resetGame(cache=false){
   invalidate();portal.reset();
   selectionId++;waitingForGrain=false;warmDirty=false;pendingNodes.length=pendingTextures.length=0;
   clearStory();sensory.select(null);
   if(destination&&cache&&destination.ready&&!destination.error&&!detail.failedTheme){
     hot?.scene.dispose();
     destination.root.removeFromParent();hot={key:machine.key,scene:destination};
   }else destination?.dispose();
   if(!cache){hot?.scene.dispose();hot=null}
   if(machine){setSlot(machine,false);machine.art.visible=true;machine=null}
   display.removeFromParent();enter.removeFromParent();retry.removeFromParent();loading.removeFromParent();
   loading.visible=false;
   enter.visible=retry.visible=detail.enterVisible=false;
   destination=null;detail.theme=null;detail.failedTheme=null;detail.previewFrames=0;
   world.add(returnSign,storySign,cursor);returnSign.visible=storySign.visible=false;
   content.position.set(0,0,0);content.quaternion.identity();content.updateMatrixWorld(true);
 }
 function hall(seated,restore=false){
   resetGame(restore);stage.visible=false;room.visible=true;layout.visible=true;
   if(restore){room.position.copy(savedPosition);room.quaternion.copy(savedRotation)}
   else if(seated){
     // Move the seated viewpoint to the seat without taking a new head yaw.
     room.position.copy(viewer.position).sub(vec.copy(seatEye).applyQuaternion(room.quaternion));
   }else align(room,hallEye);
   sit.visible=!seated;back.visible=porch.visible=seated;change(seated?"seated":"hall");
   if(restore){memoryUntil=now+2.2;paint(null)}
   crossing.begin(world);
   room.updateMatrixWorld(true);
 }
 function backToIsland(){
   const leavingRoom=room.visible;
   resetGame();room.visible=false;stage.visible=true;change("island");
   if(leavingRoom)crossing.begin(world);
 }
 function failPreview(){
   invalidate();loading.visible=false;detail.failedTheme=machine.key;retry.visible=true;enter.visible=false;
 }
 function openDestination(id){
   if(dead||id!==selectionId)return;
   const key=machine.key;
   try{
     const scene=landscape(key,()=>{
       warmScenes.delete(scene);if(destination===scene){warmDirty=true;portal.lightsChanged()}
     },grain);
     destination=scene;content.add(scene.root);warmDirty=true;
   }catch{failPreview()}
 }
 function scheduleDestination(){
   waitingForGrain=false;
   const id=selectionId,run=()=>openDestination(id);
   // XR window animation frames can pause. Yield input dispatch to the browser.
   if(globalThis.scheduler?.postTask)void scheduler.postTask(run,{priority:"user-visible"});
   else queueMicrotask(run);
 }
 function prepareGrain(){
   if(grain)return;
   grainWork??=prepareGroundGrain();
   const until=performance.now()+1;
   do{
     const step=grainWork.next();
     if(step.done){
       grain=step.value;grainWork=null;
       if(waitingForGrain)scheduleDestination();
       return;
     }
   }while(performance.now()<until);
 }
 function queueMaterial(material){
   for(const key in material)if(material[key]?.isTexture)pendingTextures.push(material[key]);
   for(const key in material.uniforms){
     const tex=material.uniforms[key].value;
     if(tex?.isTexture)pendingTextures.push(tex);
   }
 }
 function warmTextures(){
   if(!renderer.initTexture||warmScenes.has(destination))return true;
   if(warmDirty){
     warmId=selectionId;warmDirty=false;
     pendingNodes.length=pendingTextures.length=0;pendingNodes.push(destination.root);
   }
   const deadline=performance.now()+2;
   while(warmId===selectionId&&(pendingTextures.length||pendingNodes.length)){
     if(performance.now()>=deadline)return false;
     if(pendingTextures.length){
       const tex=pendingTextures.pop();
       if(uploaded.get(tex)===tex.version||renderer.properties?.get(tex)?.__version===tex.version)continue;
       try{renderer.initTexture(tex);uploaded.set(tex,tex.version)}
       catch{failPreview()}
       // One driver upload is indivisible. Never submit a second in this frame.
       return false;
     }
     const node=pendingNodes.pop(),material=node.material;
     if(Array.isArray(material)){for(let i=0;i<material.length;i++)queueMaterial(material[i])}
     else if(material)queueMaterial(material);
     for(let i=0;i<node.children.length;i++)pendingNodes.push(node.children[i]);
   }
   warmScenes.add(destination);return true;
 }
 function preview(key){
   const reuse=hot?.key===key?hot.scene:null;
   const title=marquee[key].split(" · ")[0];
   if(reuse)hot=null;
   resetGame(true);machine=machines.get(key);detail.theme=key;setSlot(machine,true);
   machine.screen.add(display,enter,retry,loading);display.visible=false;
   loading.visible=!reuse;
   if(loading.visible){
     loading.userData.write("正在唤醒 · "+title+"…");
     loading.userData.panel.face.material.opacity=.92;
   }
   display.position.set(0,0,.029);enter.position.set(0,-.12,.040);retry.position.set(0,0,.040);
   enter.userData.write("进入 · "+title);
   if(reuse){destination=reuse;content.add(reuse.root);warmDirty=true}
   else if(grain||familiar.includes(key)||key==="forest")scheduleDestination();
   else waitingForGrain=true;
   sensory.select(key);
   firstPaint=null;lastPreview=paintedAt=-Infinity;change("preview");room.updateMatrixWorld(true);
 }
 function enterGame(){
   if(!enter.visible||!destination?.ready)return;
   savedPosition.copy(room.position);savedRotation.copy(room.quaternion);detail.lastPlayedTheme=machine.key;
   room.visible=false;align(content,gameEye);
   returnSign.position.set(0,-.39,-1.45).applyQuaternion(content.quaternion).add(viewer.position);
   returnSign.quaternion.copy(content.quaternion);returnSign.visible=true;
   storySign.position.set(.82,-.39,-1.45).applyQuaternion(content.quaternion).add(viewer.position);
   storySign.quaternion.copy(content.quaternion);storySign.rotateY(-.40);storySign.visible=true;
   content.attach(returnSign);content.attach(storySign);content.attach(cursor);
   sensory.game(true);change("game");crossing.begin(content);
 }
 function commit(key){
   reportPhase("select-"+key);
   if(key==="villa"){if(layout)hall(false);else if(detail.loadError)load()}
   else if(key==="sit"||key==="return")hall(true,key==="return");
   else if(key==="back")backToIsland();
   else if(key==="enter")enterGame();
   else if(key==="story"){
     if(story)clearStory();
     else{
       story=createStoryEffect(machine.key);content.add(story.group);storyStart=now;
       story.update(0,1);storySign.userData.write("收回景中物");
     }
   }
   else if(key==="retry")preview(machine.key);
   else if(guestGames.has(key))void openGuestGame(guestGames.get(key).id,renderer.xr.getSession());
   else if(machines.has(key)&&detail.theme!==key)preview(key);
 }
 function resolveAim(pointerTransform,viewerTransform,phase){
   // If a trigger starts on the knee sign using the gaze fallback, keep that
   // ray for this press. PICO can acquire the controller pose mid-gesture.
   if(intent?.viewerBack)return targets.resolveAim(null,viewerTransform,phase,detail.theme);
   return targets.resolveAim(pointerTransform,viewerTransform,phase,detail.theme);
 }
 function stillAimed(hit){
   return intent&&hit?.target.key===intent.key&&
     vec.copy(hit.point).sub(viewer.position).normalize().dot(pressDirection)>.978;
 }
 function input(type,source,pointer,eye){
   viewer=eye;
   const hit=resolveAim(pointer,eye,phase),key=hit?.target.key;
   if(type==="start"){
     intent=key?{key,inputSource:source,generation,viewerBack:key==="back"&&targets.reason===2}:null;
     if(intent)pressDirection.copy(hit.point).sub(eye.position).normalize();
   }else if(type==="select"){
     const valid=stillAimed(hit)&&intent.inputSource===source&&intent.generation===generation;
     intent=null;
     if(valid){
       sensory.unlock();sensory.feedback(key==="enter"?"enter":key==="back"||key==="return"?"back":"confirm",source);
       commit(key);return;
     }
   }else if(intent?.inputSource===source)intent=null;
   paint(hit,source);
 }
 function tracking(lost){
   if(trackingLost!==lost){
     trackingLost=lost;prompt.userData.write(lost?"定位暂失 · 正在重连":"捏合放置猫岛");
   }
 }
 function renderIsland(){
   lampCount=0;
   cityScene.traverseVisible(scaleLamp);
   for(let i=0;i<weather.length;i++){weatherVisible[i]=weather[i].visible;weather[i].visible=false}
   model.add(cityScene);
   try{renderer.render(world,camera)}
   finally{
     model.remove(cityScene);
     for(let i=0;i<weather.length;i++)weather[i].visible=!!weatherVisible[i];
     for(let i=0;i<lampCount;i++){
       const slot=lamps[i];slot.light.intensity=slot.intensity;slot.light.distance=slot.distance;slot.light=null;
     }
   }
 }
 function frame(time,pose,locked,aimPose,canAim,started,source=null){
   now=time/1000;viewer=pose;
   const dt=previousTime===null?0:T.MathUtils.clamp(now-previousTime,0,.25);
   previousTime=now;
   let previewCalls=0,stereo=false;
   if(stage.visible){
     if(!locked){
       const dx=pose.position.x-stage.position.x,dz=pose.position.z-stage.position.z;
       const elevation=Math.atan2(pose.position.y-stage.position.y,Math.hypot(dx,dz));
       overview.rotation.x=T.MathUtils.clamp(70*Math.PI/180-elevation,0,70*Math.PI/180);
       overview.position.y=.44*Math.sin(overview.rotation.x);
     }
     change(locked?"island":"placing");prompt.visible=!locked||trackingLost;
     marker.lookAt(vec.copy(pose.position));prompt.lookAt(vec.copy(pose.position));coast.tick();
     if(roof){
       lift+=((hovered==="villa"?.008:0)-lift)*(1-Math.exp(-12*dt));
       roof.position.y=lift/mini.scale.y;
       ember.visible=lift>.0001;
       if(ember.visible){
         ember.scale.y=lift;ember.position.y=2.91*mini.scale.y+lift*.5;
         ember.material.opacity=(lift/.008)*(.38+.07*Math.sin(now*3));
       }
     }
   }else if(phase!=="game"){
     prepareGrain();animateCabinets(dt);
   }
   if(loading.visible)loading.userData.panel.face.material.opacity=.86+.10*Math.sin(now*3);
   if(destination){
     if(phase==="game"){destination.update(now,1,true);story?.update(now-storyStart,1)}
     if(phase==="preview"&&destination.error&&!retry.visible)failPreview();
     if(phase==="preview"&&!retry.visible&&destination.ready){
       const lastMode=detail.activePortalMode;
       detail.activePortalMode=portal.mode(detail.portalMode);
       const interval=telemetry.jsMs>6?1/15:1/24;
       if(interval!==previewInterval){previewInterval=interval;lastPreview=paintedAt}
       const warm=warmTextures();
       if(!retry.visible&&(warm||detail.previewFrames>0)){
         if(detail.activePortalMode==="stencil"){
           loading.visible=false; // This draw presents the landscape; failure presents parallax or retry.
           stereo=true;destination.update(now,1,true);
           display.visible=true;machine.art.visible=false;
         }else if(lastMode==="stencil"||warm&&now-lastPreview+cadenceEpsilon>=interval){
           destination.update(now,1,true);
           previewCalls=paintParallax(pose);
           lastPreview=now-lastPreview<1.5*interval?lastPreview+interval:now;
           paintedAt=now;
         }
       }
       if(!retry.visible&&firstPaint!==null&&detail.previewFrames+(stereo?1:0)>=3&&now-firstPaint>=.75){
         enter.visible=true;
         const t=Math.min(1,(now-firstPaint-.75)/.25),panel=enter.userData.panel;
         panel.face.material.opacity=t*t*(3-2*t);
       }
     }
   }
   if(phase==="game"){returnSign.updateWorldMatrix(true,false);storySign.updateWorldMatrix(true,false)}
   else if(stage.visible)overview.updateWorldMatrix(true,true);
   else room.updateWorldMatrix(true,true);
   const hit=resolveAim(canAim&&locked?aimPose:null,canAim&&locked?pose:null,phase);
   if(intent&&!stillAimed(hit))intent=null;
   paint(hit,source);sensory.update(pose,machine?.screen);
   if(enter.visible){
     const panel=enter.userData.panel,t=Math.min(1,(now-firstPaint-.75)/.25);
     panel.face.scale.setScalar(panel.scale*(1-.09*(1-t)+.045*Math.sin(Math.PI*t)));
   }
   crossing.update(now);
   if(!stereo)portal.otherDraw();
   if(phase==="game")renderer.render(content,camera);
   else{
     world.background=null;renderer.setClearColor(0,0);
     if(stereo){
       try{
         const calls=portal.stereo(world,content,camera,machine.screen,room.localToWorld(localEye.copy(seatEye)));
         previewCalls=calls-renderer.info.render.calls;
         detail.previewFrames++;firstPaint??=now;
       }catch{
         portal.failed();detail.activePortalMode="parallax";
         previewCalls=paintParallax(pose);paintedAt=lastPreview=now;
         renderer.render(world,camera);
       }
     }else if(stage.visible)renderIsland();else renderer.render(world,camera);
   }
   detail.enterVisible=phase==="preview"&&enter.visible;
   telemetry.record(time,started,phase,hit?.target.key??null,previewCalls+renderer.info.render.calls);
 }
 function paintParallax(pose){
   room.worldToLocal(localEye.copy(pose.position));previewCamera.position.copy(gameEye);
   previewCamera.position.x+=T.MathUtils.clamp(localEye.x-seatEye.x,-.45,.45)*.24;
   previewCamera.position.y+=T.MathUtils.clamp(localEye.y-seatEye.y,-.3,.3)*.12;
   previewCamera.lookAt(0,1,-4);
   try{
     const calls=portal.parallax(content,previewCamera);
     detail.previewFrames++;firstPaint??=now;
     loading.visible=false;display.visible=true;machine.art.visible=false;
     return calls;
   }catch{
     display.visible=false;machine.art.visible=true;failPreview();return 0;
   }
 }
 return {input,interrupt,tracking,frame,backToIsland,placed(source){
   sensory.unlock();sensory.feedback("confirm",source);
 },get inside(){return !stage.visible},dispose(){
   if(dead)return;
   dead=true;sensory.dispose();resetGame();coast.dispose();mini?.removeFromParent();
   grainWork?.return();grainWork=null;grain?.dispose();grain=null;
   for(const guest of guestCabinets)guest.dispose();
   porch.removeFromParent();rim.removeFromParent();hoverTag.removeFromParent();if(layout)releaseModel(layout);
   for(const obj of [sit,enter,retry,loading,hoverTag,back,porch,returnSign,storySign,prompt,marker]){
     const face=obj.userData.panel.face;
     face.geometry.dispose();face.material.map.dispose();face.material.dispose();obj.removeFromParent();
   }
   for(const obj of [display,cursor,rim,ember]){obj.geometry.dispose();obj.material.dispose();obj.removeFromParent()}
   portal.dispose();room.removeFromParent();stage.add(model);overview.removeFromParent();
 }};
}
