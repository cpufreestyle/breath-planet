import * as T from "three";
import {withAtelier,loadBakedRoom,releaseModel} from "./atelier.js";
import {makeNature} from "./nature.js";
import {prepareRoomDetail} from "./room-detail.js";

import {makeAperture} from "./aperture.js";
import {makeWildScene} from "./wild-scenes.js";
import {makeNightScene} from "./night-scenes.js";
import {landscapes,familiar} from "./landscapes.js";
import {createStoryEffect,leafArrival} from "./story-effects.js";
import {prepareGroundGrain} from "./terrain-surface.js";
import {prepareDestination} from "./destination-warmup.js";

export function landscape(theme,invalidate,grain){
 if(familiar.includes(theme))return withAtelier(makeNature(theme,invalidate),theme,invalidate);
 const scene=["aurora","citynight","fireworks"].includes(theme)?makeNightScene(theme,grain):makeWildScene(theme,grain);
 return withAtelier({root:scene.root,ready:true,error:"",update(t,bg,visible){scene.root.visible=visible;if(visible)scene.update(t)},dispose:scene.dispose},theme,invalidate);
}

function sceneLights(group){
 const entries=[];
 group.traverse(o=>{if(o.isLight)entries.push([o,o.intensity])});
 return gain=>{for(const [light,intensity] of entries)light.intensity=intensity*gain};
}

const eye=new T.Vector3(.12,1.48,1.23), up=new T.Vector3(0,1,0);
const smooth=(a,b,x)=>T.MathUtils.smoothstep(x,a,b);
export function seatedEnvironment(scene,art,invalidate,mix,warmTexture,onStoryChange,renderer,camera,tourVisit=false){
 const root=new T.Group(),room=new T.Group(),shell=new T.Group();scene.add(root);root.add(room);room.add(shell);root.visible=false;
 room.scale.setScalar(3.5);
 const gate=makeAperture(root,eye);
 function createLandscape(key,fromRoom){
   if(key!=="camp"&&key!=="fireworks"){
     const result=landscape(key,invalidate);
     if(!fromRoom||!mode)return result;
     // Use the existing enclosure interval. These destinations keep their own
     // readiness and opening schedule even if warming is interrupted or late.
     let work=null,finished=false;
     result.prepare=()=>{
       if(finished||!result.ready||!roomDetail)return;
       if(level>0||elapsed>=12.8){work?.return();finished=true;return}
       work??=prepareDestination(renderer,camera,scene,result.root,room,gate,roomMaterials);
       finished=work.next().done;
     };
     const release=result.dispose;
     result.dispose=()=>{work?.return();release()};
     return result;
   }
   const host=new T.Group();let detail=null,grain=null,prepared=false;
   function* prepare(){
     grain=yield* prepareGroundGrain();
     warmTexture(grain);yield;
     detail=landscape(key,invalidate,grain);
     host.add(detail.root);
     while(!detail.ready&&!detail.error)yield;
     detail.root.visible=true;
     if(fromRoom)while(!roomDetail)yield;
     yield* prepareDestination(renderer,camera,scene,host,fromRoom?room:null,gate,roomMaterials);
     prepared=true;
   }
   const work=prepare();
   return {root:host,get ready(){return prepared&&detail.ready},get error(){return detail?.error},
     get detail(){return detail?.detail??"loading"},
     prepare(){if(!prepared)work.next()},
     update(t,bg,visible){host.visible=visible;if(prepared)detail.update(t,bg,visible)},
     dispose(){work.return();detail?.dispose();detail=null;grain?.dispose();grain=null;host.removeFromParent()}};
 }
 let voyage=null,roomCut=false,cutScene=null,closing=null;
 let story=null,storyActive=false,storyAmount=0,storyTime=0,lastStoryKey="";
 let downstream=false,journeyError=false,leafPhase=null,leafOwner=null;
 function storyReady(){return active&&tracking&&!suspended&&!held&&!voyage&&!pending&&!holdUntilRoom&&level>=.999&&environment?.ready}
 function journeyAction(){
   if(!storyReady())return null;
   if(downstream)return "return";
   return theme==="spring"&&storyActive&&storyTime>=leafArrival?"follow":null;
 }
 function notifyStory(){
   const key=storyReady()?JSON.stringify([theme,storyActive,journeyAction(),journeyError,leafPhase]):"";
   if(lastStoryKey===key)return;
   lastStoryKey=key;queueMicrotask(onStoryChange);
 }
 function clearStory(){
   if(story){root.remove(story.group);story.dispose();story=null}
   storyActive=false;storyAmount=0;storyTime=0;downstream=false;journeyError=false;leafPhase=null;leafOwner=null;
 }
 function setStory(key){
   story=createStoryEffect(key);root.add(story.group);
 }
 function offerLeaf(){
   if(!storyReady()||theme!=="spring"||storyActive||storyAmount>0)return null;
   if(!story){
     setStory("spring");leafPhase="offered";story.grip();notifyStory();
   }
   return leafPhase==="offered"?story.position:null;
 }
 function holdLeaf(owner,position){
   if(leafPhase!=="offered"&&leafPhase!=="held")return false;
   if(!storyReady()||theme!=="spring")return false;
   leafPhase="held";leafOwner=owner;story.grip(position);notifyStory();return true;
 }
 function releaseLeaf(){
   if(leafPhase!=="held"||!storyReady())return false;
   story.release();storyActive=true;leafPhase="released";leafOwner=null;notifyStory();return true;
 }
 function cancelLeaf(){
   if(leafPhase==="offered"||leafPhase==="held"){clearStory();notifyStory()}
 }
 function toggleStory(){
   if(!storyReady()||downstream||leafPhase==="held")return;
   if(!story||(!storyActive&&theme==="spring")){
     clearStory();setStory(theme);story.update(0,0)
   }
   journeyError=false;
   storyActive=!storyActive;
   if(!storyActive)leafPhase=null;
   notifyStory();invalidate();
 }
 function endVoyage(){
   voyage?.warmup?.return();voyage?.arrival?.dispose();voyage?.scene.dispose();voyage=null;
 }
 function travelLeaf(){
   const action=journeyAction();
   if(action)choose(action==="follow"?"shore":"spring",action);
 }
 function resetCut(){roomCut=false;cutScene=null;gate.update(0,0)}
 let roomDetail=null,depthShell=null,building=null,preview=false;
 // A just-seated player always has four walls and a roof, even if detail is still preparing.
 const shellGeometry=new T.BoxGeometry(),shellMaterial=new T.MeshStandardMaterial({color:0xd6c5a7,roughness:1});
 const simpleShell=new T.Group();shell.add(simpleShell);
 for(const [x,y,z,w,h,d] of [[.84,.385,0,.055,.77,1.18],[0,.385,.57,1.72,.77,.055],[0,.754,0,1.74,.045,1.18]]){
   const part=new T.Mesh(shellGeometry,shellMaterial);part.position.set(x,y,z);part.scale.set(w,h,d);simpleShell.add(part)
 }
 let finishingRoom=null,roomRequest=null,bakeFailed=false;
 const draftTextures=new Set();
 function cancelRoomRequest(){roomRequest?.abort();roomRequest=null}
 function prepareStep(){
   if(roomDetail||!active||document.hidden)return;
   if(finishingRoom){
     const {detail,work,depthMaterials}=finishingRoom;
     if(!work.next().done)return;
     finishingRoom=null;attachRoom(detail,depthMaterials);return;
   }
   if(!bakeFailed){
     if(!roomRequest){
       const controller=new AbortController();roomRequest=controller;
       const timeout=setTimeout(()=>{if(roomRequest===controller){bakeFailed=true;controller.abort();invalidate()}},12000);
       loadBakedRoom(controller.signal).then(detail=>{
         if(controller.signal.aborted||roomRequest!==controller){releaseModel(detail);return}
         detail.userData.roomSource="baked";
         building?.return();building=null;
         for(const texture of draftTextures)texture.dispose();draftTextures.clear();
         const depthMaterials=new Map();
         detail.traverse(({material})=>{
           if(material&&!material.transparent&&!depthMaterials.has(material.side)){
             depthMaterials.set(material.side,new T.MeshBasicMaterial({side:material.side,colorWrite:false,depthWrite:true}));
           }
         });
         const entry={depthMaterials,blended:()=>opacity<.999};
         finishingRoom={detail,depthMaterials,work:prepareDestination(renderer,camera,scene,null,detail,gate,roomMaterials,true,entry)};
         invalidate();
       }).catch(()=>{if(roomRequest===controller)bakeFailed=true}).finally(()=>{
         clearTimeout(timeout);if(roomRequest===controller){roomRequest=null;invalidate()}
       });
     }
     return;
   }
   cancelRoomRequest();
   building??=prepareRoomDetail();
   const until=performance.now()+2;
   do{
     const step=building.next();
     if(step.done){
       const detail=step.value;building=null;
       if(active&&(theme==="camp"||theme==="fireworks")){
         finishingRoom={detail,work:prepareDestination(renderer,camera,scene,null,detail,gate,roomMaterials,true)};
       }else attachRoom(detail);
       return;
     }
     if(step.value?.isTexture){draftTextures.add(step.value);warmTexture(step.value);break}
   }while(performance.now()<until);
 }
 function attachRoom(detail,depthMaterials){
   draftTextures.clear();
   roomDetail=detail;shell.remove(simpleShell);shell.add(roomDetail);
   if(detail.userData.roomSource==="baked"){
     // XR passthrough needs the alpha of the nearest surface. Material-sorted
     // transparent batches alone also blend the far wall through the mattress.
     depthShell=detail.clone(true);
     const overlays=[];
     depthShell.traverse(node=>{
       if(!node.isMesh)return;
       if(node.material.transparent){overlays.push(node);return}
       node.material=depthMaterials.get(node.material.side);node.userData.roomDepth=true;node.renderOrder=-100;
     });
     // Light shafts and sheer overlays must never occlude their receiving surfaces.
     for(const node of overlays)node.removeFromParent();
     depthShell.visible=false;shell.add(depthShell);
   }
   if(active){refreshArt();invalidate()}
 }
 let active=false,aligned=false,theme="shore",pending=null,elapsed=0,level=0,opacity=.4,bg=0,phase="outside",held=false,holdUntilRoom=false,environment=null,prevTime=null,mode=null;
 let desiredAudio=false,suspended=false,roomMaterials=new Map(),origin=null,tracking=true;
 const temp=new T.Vector3(),rot=new T.Quaternion(),basis=new T.Matrix4(),stageNow=new T.Matrix4(),worldPose=new T.Matrix4(),unit=new T.Vector3(1,1,1);
 let anchored=false;
 let lastRoomOpacity=null;
 function restoreMaterials(){
   lastRoomOpacity=null;
   for(const [mat,original] of roomMaterials){gate.disable(mat);Object.assign(mat,original);mat.needsUpdate=true}roomMaterials.clear()
 }
 function bindMaterials(){
   lastRoomOpacity=null;
   for(const group of [shell,art.group])group.traverse(obj=>{
     if(obj.userData.roomDepth||obj.userData.bedroomHit)return;
     for(const mat of [].concat(obj.material||[]))if(!roomMaterials.has(mat))roomMaterials.set(mat,{opacity:mat.opacity,transparent:mat.transparent,depthWrite:mat.depthWrite});
   });
   if(roomCut)gate.assign(room,-1);
 }
 function roomAlpha(a){
   if(lastRoomOpacity===a)return;
   lastRoomOpacity=a;
   room.visible=a>.001;
   if(depthShell)depthShell.visible=room.visible&&a<.999;
   for(const [mat,original] of roomMaterials){
     mat.opacity=original.opacity*a;const blend=a<.999||original.transparent;
     if(blend!==mat.transparent){mat.transparent=blend;mat.depthWrite=blend?false:original.depthWrite;mat.needsUpdate=true}
   }
 }
 function setPlace(p,q){
   temp.set(0,0,-1).applyQuaternion(q);const yaw=Math.atan2(-temp.x,-temp.z);
   root.quaternion.setFromAxisAngle(up,yaw);root.position.copy(p).sub(temp.copy(eye).applyQuaternion(root.quaternion));root.updateMatrixWorld(true);
   aligned=true;origin=root.position.toArray()
 }
 function stageMatrix(stage){return stageNow.compose(stage.position,stage.quaternion,unit)}
 function updatePlace(view,stage,locked){
   if(!aligned||(!locked&&anchored))setPlace(view.transform.position,view.transform.orientation);
   if(locked){
     if(!anchored){root.updateMatrix();basis.copy(stageMatrix(stage)).invert().multiply(root.matrix);anchored=true}
     worldPose.multiplyMatrices(stageMatrix(stage),basis).decompose(root.position,root.quaternion,temp);
   }else anchored=false;
 }
 function refreshArt(){if(!active)return;art.bedroom(roomDetail?.userData.roomSource==="baked");room.add(art.group);bindMaterials();roomAlpha(opacity)}
 function resetClock(){prevTime=null}
 function start(xrMode,previewOnly=false){
   preview=previewOnly;closing=null;
   active=true;aligned=false;anchored=false;root.visible=true;mode=xrMode;elapsed=0;level=0;bg=0;opacity=.4;phase="room";prevTime=null;held=false;holdUntilRoom=false;pending=null;
   if(preview){held=true;opacity=xrMode==="immersive-ar"?.4:1;phase="preview"}
   // Begin I/O on door selection, ahead of the first immersive render callback.
   if(!roomDetail&&!finishingRoom&&!roomRequest&&!bakeFailed)prepareStep();
   if(!xrMode)setPlace(eye,new T.Quaternion());refreshArt();mix(theme,0,false);invalidate()
 }
 function stop(stage,unload=false){
   // Sitting down, standing up and opening XR keep the same room. Only
   // crossing its door cancels a pending download, decode or GPU warmup.
   if(unload){
     cancelRoomRequest();
     if(finishingRoom){
       finishingRoom.work.return();
       finishingRoom.depthMaterials?.forEach(material=>material.dispose());
       releaseModel(finishingRoom.detail);finishingRoom=null;
     }
     building?.return();building=null;
     for(const texture of draftTextures)texture.dispose();
     draftTextures.clear();bakeFailed=false;
   }
   clearStory();
   endVoyage();resetCut();active=false;root.visible=false;stage.add(art.group);restoreMaterials();environment?.dispose();environment=null;
   if(unload&&roomDetail){
     if(depthShell){
       const mats=new Set();
       depthShell.traverse(node=>{if(node.material)mats.add(node.material)});
       depthShell.removeFromParent();mats.forEach(mat=>mat.dispose());depthShell=null;
     }
     releaseModel(roomDetail);roomDetail=null;shell.add(simpleShell);
   }
   theme="shore";pending=null;phase="outside";level=0;bg=0;held=false;aligned=false;anchored=false;prevTime=null;mix(theme,0,false)
   notifyStory();
 }
 function choose(next,journey=null){
   if(!active)return;
   if(next!=="room"&&!Object.hasOwn(landscapes,next))return;
   if(!journey&&(next!==theme||theme==="spring"||downstream||voyage?.journey))clearStory();
   if(voyage){
     voyage.request=next;
     if(voyage.journey){voyage.cancelled=true;voyage.warmup?.return();voyage.warmup=null}
   }else if(next==="room"){
     held=true;holdUntilRoom=true;pending=null;
   }else if(environment?.ready&&level>=.999&&next!==theme){
     const destination=createLandscape(next,false);root.add(destination.root);destination.root.visible=false;
     const arrival=journey==="follow"?createStoryEffect("downstream"):null;
     if(arrival){destination.root.add(arrival.group);arrival.update(0,1)}
     voyage={scene:destination,to:next,request:next,time:0,progress:0,masked:false,journey,arrival,
       warmed:!journey,fromLight:sceneLights(environment.root),toLight:sceneLights(destination.root)};
     voyage.toLight(0);
     journeyError=false;
     held=false;holdUntilRoom=false;pending=null;
   }else{
     if(closing&&next===theme){
       // Inverse smoothstep resumes the opening at its current angular width.
       elapsed=13+12*(.5-Math.sin(Math.asin(1-2*level)/3));
       closing=null;
     }
     held=false;holdUntilRoom=false;pending=next!==theme?next:null;
     if(elapsed>=13&&level===0)elapsed=13;
   }
   notifyStory();invalidate()
 }
 function advanceStory(dt){
   if(!story||leafPhase==="offered"||leafPhase==="held")return;
   if(storyActive)storyTime+=dt;
   storyAmount=theme==="spring"&&storyActive?1:T.MathUtils.clamp(storyAmount+(storyActive?1:-1)*dt/1.25,0,1);
   story.update(theme==="spring"||downstream?storyTime:elapsed,smooth(0,1,storyAmount));
   if(!storyActive&&storyAmount===0)clearStory();
 }
 function advance(t,canTrack=true){
   if(!active)return;
   tracking=canTrack;root.visible=canTrack;
   if(!canTrack||suspended){resetClock();mix(theme,0,false);notifyStory();return}
   const dt=prevTime===null?0:Math.max(0,Math.min(1,(t-prevTime)/1000));prevTime=t;
   prepareStep();if(preview)return;elapsed+=dt*(tourVisit?4:1);
   // Hold inside the complete room while the chosen environment loads or fails.
   if(environment&&!environment.ready&&elapsed>13)elapsed=13;
   // Only transitions begun during enclosure return through the room.
   if(voyage){
     const v=voyage;
     const reversing=v.cancelled||v.request!==v.to;
     if(!reversing)v.scene.prepare?.();
     if(!reversing&&v.scene.ready&&!v.warmed){
       try{
         v.warmup??=prepareDestination(renderer,camera,scene,v.scene.root,null,gate,roomMaterials);
         v.warmed=v.warmup.next().done;
       }catch(error){v.warmupError=error}
     }
     const ready=v.scene.ready&&v.warmed;
     if(ready&&!v.masked){
       v.toLight=sceneLights(v.scene.root);
       gate.assign(environment.root,-1);gate.assign(v.scene.root,1);v.masked=true;
       if(story)gate.assign(story.group,-1);
     }
     if(ready||reversing)v.time=T.MathUtils.clamp(v.time+(reversing?-dt:dt)/5,0,1);
     v.progress=smooth(0,1,v.time);v.fromLight(1-v.progress);v.toLight(v.progress);
     gate.update(v.progress,elapsed);environment.update(elapsed,1,true);
     advanceStory(dt);
     if(ready){v.scene.root.visible=true;v.scene.update(elapsed,1,true)}
     mix(v.progress>=.5?v.to:theme,1,desiredAudio);
     if(v.time>=1){
       clearStory();
       environment.dispose();environment=v.scene;theme=v.to;voyage=null;level=1;
       if(v.arrival){story=v.arrival;storyActive=true;storyAmount=1;downstream=true}
       gate.assign(environment.root,0);resetCut();
     }else if((reversing&&v.time<=0)||v.scene.error||v.warmupError){
       const request=v.request,failed=!!(v.scene.error||v.warmupError);
       endVoyage();gate.assign(environment.root,0);if(story)gate.assign(story.group,0);resetCut();
       if(failed&&v.journey&&!v.cancelled)journeyError=true;
       else if(!failed||request!==v.to)choose(request);
     }
     notifyStory();return;
   }
   if((pending||holdUntilRoom)&&level>0){
     closing??={start:level,time:0};closing.time+=dt;
     level=closing.start*(1-smooth(0,3.2,closing.time));
   }
   else if(pending){closing=null;environment?.dispose();environment=null;theme=pending;pending=null;if(elapsed>13)elapsed=13;}
   else if(!held)level=environment?.ready?smooth(13,25,elapsed):0;
   else {level=0;closing=null}
   const enclosed=smooth(2,10,elapsed);
   bg=smooth(2,10,elapsed);opacity=(.40+.60*enclosed)*(1-smooth(.82,1,level));
   if(!environment&&!held&&(elapsed>=6||theme==="camp"||theme==="fireworks")){environment=createLandscape(theme,true);root.add(environment.root)}
   environment?.prepare?.();
   environment?.update(elapsed,bg,level>.00001);
   const cutting=level>.00001&&level<.99999;
   if(cutting!==roomCut){roomCut=cutting;gate.assign(room,cutting?-1:0)}
   if(environment?.ready&&cutScene!==(cutting?environment:null)){
     gate.assign(environment.root,cutting?1:0);cutScene=cutting?environment:null
   }
   gate.update(level,elapsed);
   roomAlpha(opacity);
   phase=level>=.999?"nature":level>.001?"dissolving":elapsed<2?"room":elapsed<10?"enclosing":"enclosed";
   mix(theme,level,desiredAudio);
   advanceStory(dt);
   notifyStory();
 }
 return {root,eye,start,stop,beforeArt:restoreMaterials,choose,advance,updatePlace,refreshArt,resetClock,toggleStory,travelLeaf,
   offerLeaf,holdLeaf,releaseLeaf,cancelLeaf,get leafPhase(){return leafPhase},
   get springReady(){return theme==="spring"&&storyReady()},
   readLeaf(){
     return leafPhase?{phase:leafPhase,owner:leafOwner,position:root.localToWorld(story.position.clone()).toArray()}:null;
   },
   get loadingHint(){
     if(!active||!tracking||suspended||held)return "";
     if(voyage&&(!voyage.scene.ready||!voyage.warmed))return "下一处风景正在准备 · 可继续环顾眼前的风景";
     if(environment?.error)return "风景暂未就绪 · 可从菜单另选一处";
     if(level===0&&!environment?.ready)return "坐稳后环顾房间 · 可从菜单选择风景";
     return "";
   },
   get bedroomLight(){return active&&roomDetail?.userData.roomSource==="baked"?1-level:0},
   get active(){return active},get animated(){if(preview)return active&&!roomDetail&&!roomRequest;return active&&(!!pending||(!held&&!environment?.error)||elapsed<12||level>0)},
   audio(value){desiredAudio=value;if(active)mix(theme,level,value&&!suspended)},
   pause(value){suspended=value;resetClock();if(value)mix(theme,0,false);else invalidate()},
   read(){return {theme,roomSource:roomDetail?.userData.roomSource??(roomDetail?"procedural":"loading"),storyReady:!!storyReady(),storyActive,storyAmount,journeyAction:journeyAction(),journeyDestination:voyage?.journey?voyage.to:null,journeyError,blenderDetail:environment?.detail??null,destination:voyage?.to||pending||null,portalProgress:voyage?.progress??level,phase,elapsed,roomOpacity:opacity,backgroundOpacity:bg,nature:level,paused:held,inside:active&&!preview,roomPreview:active&&preview,origin,mode,tracking,modelReady:environment?.ready||false,assetError:environment?.error||""}}
 };
}
