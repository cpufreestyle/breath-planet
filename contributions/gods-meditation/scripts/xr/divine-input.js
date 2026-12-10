import {Ray,Vector3} from "three";

const fingers=["index","middle","ring","pinky"];
const pinchClose=.023,pinchOpen=.036,trackingGrace=140;

function joint(frame,ref,source,name){
 const space=source.hand?.get(name);
 return space&&frame.getJointPose?.(space,ref)?.transform.position;
}
function distance(a,b){return Math.hypot(a.x-b.x,a.y-b.y,a.z-b.z)}
function pose(frame,space,ref){return space&&frame.getPose(space,ref)?.transform}
function sourceKind(source){
 if(source.targetRayMode==="gaze"||source.targetRayMode==="transient-pointer")return source.targetRayMode;
 return source.hand?"hand":"controller";
}

// An OS intent belongs to one selection. A continuous gaze source may aim
// either hand. Never use a second hand's transient intent to aim the first.
export function systemAimSource(frame,ref,source){
 if(source?.targetRayMode==="transient-pointer")return source;
 for(const candidate of frame.session.inputSources){
   if(candidate.targetRayMode==="gaze"&&pose(frame,candidate.targetRaySpace,ref))return candidate;
 }
 return null;
}

// All coordinates are in the session's reference space. The borrowed Ray and
// Vector3 arguments are valid only during their callback. No gaze history is kept.
export function createDivineInput({aim,begin,move,end,palm,runeDraw=null,runeStop=null,blocked=()=>false}){
 const ray=new Ray(),headRay=new Ray(),handPoint=new Vector3(),sideA=new Vector3(),sideB=new Vector3(),runeTip=new Vector3();
 const hands=new Map(),events=new WeakMap(),controllerMotion=new WeakMap();
 const motionDirection=new Vector3();
 let holder=null,nativeOwner=null,confirmed=false,aimSource=null,pointerHand=null;
 let motionSpace=null;
 let enabled=false,hasHead=false,lastTime=0,lastGood=0,palmReadyAt=0;
 function setRay(out,t){
   out.origin.copy(t.position);out.direction.set(0,0,-1).applyQuaternion(t.orientation).normalize();
 }
 function activePointer(frame,ref,time){
   let current=null,moving=null,fallback=null,currentMoved=-Infinity;
   for(const source of frame.session.inputSources){
     if(source.targetRayMode!=="tracked-pointer")continue;
     const t=pose(frame,source.targetRaySpace,ref);
     if(!t)continue;
     if(!fallback||source.handedness==="right")fallback=source;
     let track=controllerMotion.get(source);
     motionDirection.set(0,0,-1).applyQuaternion(t.orientation);
     if(!track){
       track={point:new Vector3().copy(t.position),direction:motionDirection.clone(),moved:-Infinity};
       controllerMotion.set(source,track);
     }else if(track.point.distanceToSquared(t.position)>.000225||track.direction.dot(motionDirection)<.999){
       track.point.copy(t.position);track.direction.copy(motionDirection);track.moved=time;
       moving=source;
     }
     if(source===pointerHand){current=source;currentMoved=track.moved}
   }
   // Prefer the working hand. Ordinary tracking jitter in the resting hand
   // cannot steal the reticle. The user can also switch instantly by pressing.
   pointerHand=moving&&time-currentMoved>280?moving:current??fallback;
   return pointerHand;
 }
 function chooseRay(frame,ref,preferred){
   const sources=frame.session.inputSources;
   // An OS gaze-pinch intent is already targeted at its selected item. A
   // separate gaze source can instead aim a conventional tracked hand's pinch.
   let selected=systemAimSource(frame,ref,preferred);
   let position=selected&&pose(frame,selected.targetRaySpace,ref);
   if(preferred?.targetRayMode==="transient-pointer"&&!position)return null;
   if(!position&&preferred){selected=preferred;position=pose(frame,preferred.targetRaySpace,ref)}
   if(!position&&!preferred)for(const s of sources){
     const t=pose(frame,s.targetRaySpace,ref);
     if(t){selected=s;position=t;break}
   }
   aimSource=position?selected:null;
   if(position){setRay(ray,position);return sourceKind(selected)}
   if(preferred?.targetRayMode==="tracked-pointer"&&!preferred.hand)return null;
   if(hasHead){ray.copy(headRay);return "head"}
   return null;
 }
 function gripPoint(frame,ref,source,continuing=false){
   if(source.hand&&(!continuing||motionSpace==="joints")){
     const a=joint(frame,ref,source,"thumb-tip"),b=joint(frame,ref,source,"index-finger-tip");
     if(a&&b){motionSpace="joints";return handPoint.copy(a).lerp(b,.5)}
     // An OS selection can expose a hand object while withholding joint poses.
     // It still carries its own grip/ray. A skeletal pinch must keep both tips.
     if(continuing||source.targetRayMode!=="transient-pointer")return null;
   }
   if(!continuing||motionSpace==="grip"){
     const grip=pose(frame,source.gripSpace,ref);
     if(grip){motionSpace="grip";return handPoint.copy(grip.position)}
     if(continuing)return null;
   }
   const target=pose(frame,source.targetRaySpace,ref);
   if(!target)return null;
   motionSpace="ray";
   return handPoint.set(0,0,-.35).applyQuaternion(target.orientation).add(target.position);
 }
 function start(frame,ref,source,time){
   if(!enabled||holder||blocked(frame,source))return false;
   const kind=chooseRay(frame,ref,source),point=gripPoint(frame,ref,source);
   if(!kind||!point||(aimSource&&aimSource!==source&&blocked(frame,aimSource))||!begin(ray,point,kind,source))return false;
   holder=source;nativeOwner=null;confirmed=false;lastGood=time;events.set(source,true);
   return true;
 }
 function finish(cancelled){
   if(!holder)return;
   holder=nativeOwner=motionSpace=null;confirmed=false;
   end(cancelled);
 }
 function cancel(){
   finish(true);hands.clear();enabled=false;hasHead=false;aimSource=pointerHand=null;palmReadyAt=0;
 }
 function sampleHand(frame,ref,source,time){
   let hand=hands.get(source);
   if(!hand){
     hand={armed:false,down:false,openSince:null,peak:null,lastSeen:time};
     hands.set(source,hand);
   }
   const thumb=joint(frame,ref,source,"thumb-tip"),index=joint(frame,ref,source,"index-finger-tip");
   if(!thumb||!index){
     if(time-hand.lastSeen>trackingGrace){hand.armed=false;hand.down=false}
     hand.openSince=hand.peak=null;
     return;
   }
   hand.lastSeen=time;
   const gap=distance(thumb,index);
   if(gap>=pinchOpen){
     if(hand.down&&holder===source&&nativeOwner!==source)finish(false);
     hand.down=false;hand.armed=true;
   }else if(gap<=pinchClose&&hand.armed&&!hand.down){
     hand.down=true;events.set(source,holder===source);
     if(!holder)start(frame,ref,source,time);
   }
   if(gap<pinchOpen||holder||time<palmReadyAt){
     hand.openSince=hand.peak=null;return;
   }
   const wrist=joint(frame,ref,source,"wrist");
   const left=joint(frame,ref,source,"index-finger-phalanx-proximal");
   const right=joint(frame,ref,source,"pinky-finger-phalanx-proximal");
   if(!wrist||!left||!right){hand.openSince=hand.peak=null;return}
   const extended={};
   for(const finger of fingers){
     const tip=finger==="index"?index:joint(frame,ref,source,finger+"-finger-tip");
     const middle=joint(frame,ref,source,finger+"-finger-phalanx-intermediate");
     extended[finger]=!!(tip&&middle&&distance(tip,wrist)>distance(middle,wrist)+.012);
   }
   // Harry-Potter style 1-finger or 2-finger air rune drawing (index extended, ring & pinky curled)
   if(runeDraw&&extended.index&&!extended.ring&&!extended.pinky&&!blocked(frame,source)){
     const middleTip=extended.middle?joint(frame,ref,source,"middle-finger-tip"):null;
     const fingerCount=middleTip?2:1;
     runeTip.copy(index);
     if(middleTip)runeTip.lerp(middleTip,.5);
     hand.drawingRune=true;
     runeDraw(runeTip,fingerCount,source,time);
     hand.openSince=hand.peak=null;
     return;
   }else if(hand.drawingRune){
     hand.drawingRune=false;
     runeStop?.(source,time);
   }
   sideA.subVectors(left,wrist);sideB.subVectors(right,wrist);
   const downNormal=sideA.cross(sideB).normalize().y*(source.handedness==="left"?-1:1);
   let open=downNormal<-.42&&extended.index&&extended.middle&&extended.ring&&extended.pinky;
   if(!open){hand.openSince=hand.peak=null;return}
   hand.openSince??=time;
   if(hand.peak===null||wrist.y>=hand.peak||time-hand.peakTime>600){
     hand.peak=wrist.y;hand.peakTime=time;hand.peakX=wrist.x;hand.peakZ=wrist.z;return;
   }
   const drop=hand.peak-wrist.y,dt=time-hand.peakTime;
   const pushDist=Math.hypot(wrist.x-hand.peakX,wrist.y-hand.peak,wrist.z-hand.peakZ);
   const downwardSlap=drop>=.065&&dt>0&&drop/dt>=.00022&&Math.hypot(wrist.x-hand.peakX,wrist.z-hand.peakZ)<=drop;
   const forwardPush=runeDraw&&pushDist>=.085&&dt>0&&pushDist/dt>=.00026;
   if(time-hand.openSince<95||(!downwardSlap&&!forwardPush)||blocked(frame,source))return;
   if(chooseRay(frame,ref,source)&&!(aimSource&&aimSource!==source&&blocked(frame,aimSource))){
     if(palm(ray,source)!==false)palmReadyAt=time+850;
     hand.openSince=hand.peak=null;
   }
 }
 return {
   update(frame,ref,time,active=true,viewPose){
     if(!active||frame.session.visibilityState==="hidden"||frame.session.visibilityState==="visible-blurred"){
       if(enabled)cancel();
       return;
     }
     const view=viewPose??frame.getViewerPose(ref);
     if(!view){if(enabled)cancel();return}
     enabled=true;hasHead=true;lastTime=time;
     setRay(headRay,view.transform);
     const sources=frame.session.inputSources;
     let present=false;
     for(const source of sources){
       if(source===holder)present=true;
       if(source.hand&&source.targetRayMode==="tracked-pointer")sampleHand(frame,ref,source,time);
     }
     for(const source of hands.keys()){
       let found=false;for(const item of sources)if(item===source){found=true;break}
       if(!found)hands.delete(source);
     }
     if(holder){
       // A source may have acquired the hold inside sampleHand above.
       if(!present)for(const s of sources)if(s===holder){present=true;break}
       const point=present&&gripPoint(frame,ref,holder,true);
       if(point){lastGood=time;move(point)}
       else if(!present||time-lastGood>trackingGrace)finish(true);
     }else{
       const kind=chooseRay(frame,ref,activePointer(frame,ref,time));
       if(kind)aim(ray,kind);
     }
   },
   selectStart(event,ref){
     const source=event.inputSource;
     if(source.targetRayMode==="tracked-pointer")pointerHand=source;
     if(holder===source){nativeOwner=source;return true}
     events.set(source,false);
     if(!start(event.frame,ref,source,lastTime))return false;
     nativeOwner=source;return true;
   },
   selectEnd(event,ref){
     const source=event.inputSource;
     if(holder===source){
       const point=gripPoint(event.frame,ref,source,true);
       if(point&&confirmed)move(point);
       // A normal XR release dispatches select before selectend. Losing a
       // system gesture can dispatch selectend alone, even with a valid pose.
       finish(!point||!confirmed);
     }
     return events.get(source)===true;
   },
   consumesSelect(event){
     if(holder===event.inputSource)confirmed=true;
     return events.get(event.inputSource)===true;
   },
   remove(source){
     if(holder===source)finish(true);
     hands.delete(source);events.delete(source);controllerMotion.delete(source);
     if(pointerHand===source)pointerHand=null;
   },
   cancel
 };
}
