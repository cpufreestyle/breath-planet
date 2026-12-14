import {Ray,Vector3} from "three";
import {createGripPalm,isGripPalmSource} from "./grip-palm.js";

const fingers=["index","middle","ring","pinky"];
const pinchClose=.023,pinchOpen=.036,trackingGrace=140;
const palmDwell=3000,palmStationaryRadius=.085,palmPressDepth=.055,palmSampleGap=300;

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

function palmOutline(outline,wrist,indexBase,pinkyBase,thumbBase,thumbMiddle,thumb,chains,normal,across,forward,side){
 const span=distance(indexBase,pinkyBase);
 across.subVectors(pinkyBase,indexBase).normalize();
 let cursor=0;
 outline[cursor++].copy(wrist).addScaledVector(across,-span*.34);
 for(const [i,points] of [[thumbBase,thumbMiddle,thumb],...chains].entries()){
   const width=span*(i===0?.16:i===4?.105:.135);
   forward.subVectors(points.at(-1),points[0]).normalize();
   side.crossVectors(normal,forward).normalize();
   if(side.dot(across)<0)side.negate();
   for(const p of points)outline[cursor++].copy(p).addScaledVector(side,-width);
   outline[cursor++].copy(points.at(-1)).addScaledVector(forward,width*.72);
   for(let j=points.length-1;j>=0;j--)outline[cursor++].copy(points[j]).addScaledVector(side,width);
 }
 outline[cursor].copy(wrist).addScaledVector(across,span*.34);
 return outline;
}

// All coordinates are in the session's reference space. The borrowed Ray and
// Vector3 arguments, including the outline, are valid only during their callback.
export function createDivineInput({aim,begin,move,end,palm,palmFocus=null,palmEnabled=()=>true,runeDraw=null,runeStop=null,blocked=()=>false}){
 const ray=new Ray(),headRay=new Ray(),handPoint=new Vector3(),sideA=new Vector3(),sideB=new Vector3(),runeTip=new Vector3();
 const palmNormal=new Vector3(),palmCenter=new Vector3(),palmAxis=new Vector3(),fingerBase=new Vector3(),fingerTip=new Vector3();
 const palmRay=new Ray(new Vector3(),new Vector3(0,-1,0));
 const palmHoverPoint=new Vector3();
 const hands=new Map(),events=new WeakMap(),controllerMotion=new WeakMap();
 const gripPalm=createGripPalm({palm,palmFocus,blocked:(frame,source)=>!palmEnabled(source)||blocked(frame,source,"palm")});
 const motionDirection=new Vector3();
 let holder=null,nativeOwner=null,confirmed=false,aimSource=null,pointerHand=null;
 let motionSpace=null;
 let passive=false,enabled=false,hasHead=false,lastTime=0,lastGood=0,palmHover=false;
 function clearPalm(source){
   const hand=hands.get(source);
   if(!hand)return;
   if(hand.steadySince!==null)palmFocus?.(null,0,false,source,null);
   hand.steadySince=hand.pressHeight=hand.lastPalmSample=null;
   hand.gapStart=null;
 }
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
   if(passive||!enabled||holder||blocked(frame,source))return false;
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
   finish(true);
   gripPalm.cancel();
   for(const source of hands.keys())clearPalm(source);
   hands.clear();enabled=false;hasHead=false;aimSource=pointerHand=null;
 }
 function sampleHand(frame,ref,source,time){
   let hand=hands.get(source);
   if(!hand){
     hand={armed:false,down:false,steadySince:null,pressHeight:null,lastSeen:time,lastPalmSample:null,gapStart:null,
       estimates:Array.from({length:10},()=>new Vector3()),
       steadyCenter:new Vector3(),steadyNormal:new Vector3(),steadyAxis:new Vector3()};
     hands.set(source,hand);
   }
   function missingPalm(){
     if(hand.pressHeight!==null||hand.lastPalmSample===null||time-hand.lastPalmSample>palmSampleGap)clearPalm(source);
     else hand.gapStart??=hand.lastPalmSample;
   }
   const thumb=joint(frame,ref,source,"thumb-tip"),index=joint(frame,ref,source,"index-finger-tip");
   if(!thumb||!index){
     if(time-hand.lastSeen>trackingGrace){hand.armed=false;hand.down=false}
     missingPalm();
     return;
   }
   if(hand.lastPalmSample!==null&&time-hand.lastPalmSample>palmSampleGap)clearPalm(source);
   hand.lastSeen=time;
   const gap=distance(thumb,index);
   if(gap>=pinchOpen){
     if(hand.down&&holder===source&&nativeOwner!==source)finish(false);
     hand.down=false;hand.armed=true;
   }else if(gap<=pinchClose&&hand.armed&&!hand.down){
     hand.down=true;events.set(source,holder===source);
     if(!holder)start(frame,ref,source,time);
   }
   if(gap<pinchOpen||holder===source||!palmEnabled(source)||blocked(frame,source,"palm")){
     clearPalm(source);return;
   }
   const wrist=joint(frame,ref,source,"wrist");
   const left=joint(frame,ref,source,"index-finger-phalanx-proximal");
   const right=joint(frame,ref,source,"pinky-finger-phalanx-proximal");
   if(!wrist||!left||!right){missingPalm();return}
   sideA.subVectors(left,wrist);sideB.subVectors(right,wrist);
   palmNormal.copy(sideA).cross(sideB).normalize().multiplyScalar(source.handedness==="left"?-1:1);
   palmCenter.copy(left).lerp(right,.5).lerp(wrist,.27);
   palmAxis.subVectors(palmCenter,wrist).normalize();
   const extended={};
   const chains=[];
   let openFingers=0;
   for(const [i,finger] of fingers.entries()){
     const base=joint(frame,ref,source,finger+"-finger-phalanx-proximal");
     const tip=finger==="index"?index:joint(frame,ref,source,finger+"-finger-tip");
     if(!base||!tip){missingPalm();return}
     const middle=joint(frame,ref,source,finger+"-finger-phalanx-intermediate")??
       hand.estimates[2*i].copy(base).lerp(tip,.45);
     const distal=joint(frame,ref,source,finger+"-finger-phalanx-distal")??
       hand.estimates[2*i+1].copy(base).lerp(tip,.75);
     chains.push([base,middle,distal,tip]);
     fingerTip.subVectors(tip,base);
     // Reach beyond the knuckle along the hand, relative to palm width.
     // Natural finger curvature or one resting finger is acceptable.
     extended[finger]=fingerTip.dot(palmAxis)>distance(left,right)*.48;
     if(extended[finger])openFingers++;
   }
   // Harry-Potter style 1-finger or 2-finger air rune drawing (index extended, ring & pinky curled)
   if(runeDraw&&extended.index&&!extended.ring&&!extended.pinky&&!blocked(frame,source)){
     const middleTip=extended.middle?joint(frame,ref,source,"middle-finger-tip"):null;
     const fingerCount=middleTip?2:1;
     runeTip.copy(index);
     if(middleTip)runeTip.lerp(middleTip,.5);
     hand.drawingRune=true;
     runeDraw(runeTip,fingerCount,source,time);
     clearPalm(source);
     return;
   }else if(hand.drawingRune){
     hand.drawingRune=false;
     runeStop?.(source,time);
   }
   const thumbBase=joint(frame,ref,source,"thumb-phalanx-proximal")??hand.estimates[8].copy(wrist).lerp(thumb,.42);
   const thumbMiddle=joint(frame,ref,source,"thumb-phalanx-distal")??hand.estimates[9].copy(thumbBase).lerp(thumb,.5);
   if(openFingers<3||distance(left,right)<.012){clearPalm(source);return}
   if(hand.gapStart!==null && hand.steadySince!==null)hand.steadySince+=time-hand.gapStart;
   hand.gapStart=null;
   hand.lastPalmSample=time;
   if(hand.pressHeight!==null){
     if(hand.steadyNormal.dot(palmNormal)<.45||hand.steadyAxis.dot(palmAxis)<.45){
       clearPalm(source);return;
     }
     if(hand.pressHeight-palmCenter.y>=palmPressDepth){
       if(palmFocus && hand.outline) {
         palmFocus(palmCenter,1,true,source,palmOutline(hand.outline,wrist,left,right,thumbBase,thumbMiddle,thumb,chains,palmNormal,sideA,sideB,fingerBase));
       }
       palmRay.origin.copy(palmCenter);
       palm(palmRay,source);
       clearPalm(source);return;
     }
     hand.pressHeight=Math.max(hand.pressHeight,palmCenter.y);
   }else if(hand.steadySince!==null&&(hand.steadyCenter.distanceToSquared(palmCenter)>palmStationaryRadius**2||
     hand.steadyNormal.dot(palmNormal)<.45||hand.steadyAxis.dot(palmAxis)<.45)){
     clearPalm(source);
   }
   if(hand.steadySince===null){
     hand.steadySince=time;
     hand.lastPalmSample=time;
     hand.steadyCenter.copy(palmCenter);
     hand.steadyNormal.copy(palmNormal);
     hand.steadyAxis.copy(palmAxis);
   }
   if(hand.pressHeight===null){
     const progress=(time-hand.steadySince)/palmDwell;
     if(progress<1){
       palmFocus?.(palmCenter,progress,false,source,null);
       return;
     }
     hand.steadyNormal.copy(palmNormal);
     hand.steadyAxis.copy(palmAxis);
     hand.pressHeight=palmCenter.y;
   }
   palmHoverPoint.copy(palmCenter);
   palmHover=true;
   if(palmFocus){
     // Wrist corners plus seven points for the thumb and nine per finger.
     hand.outline??=Array.from({length:45},()=>new Vector3());
     palmFocus(palmCenter,1,true,source,palmOutline(hand.outline,wrist,left,right,thumbBase,thumbMiddle,thumb,chains,palmNormal,sideA,sideB,fingerBase));
   }
 }
 return {
   update(frame,ref,time,active=true,viewPose,options){
     passive=!!options?.passive;
     if(!active||frame.session.visibilityState==="hidden"||frame.session.visibilityState==="visible-blurred"){
       if(enabled)cancel();
       return;
     }
     const view=viewPose??frame.getViewerPose(ref);
     if(!view){if(enabled)cancel();return}
     enabled=true;hasHead=true;lastTime=time;
     setRay(headRay,view.transform);
     const sources=frame.session.inputSources;
     gripPalm.update(frame,ref,time);
     palmHover=false;
     let present=false;
     for(const source of sources){
       if(source===holder)present=true;
       if(gripPalm.owns(source)){
         // A source can keep its XRHand descriptor after its joints vanish.
         // Discard skeletal dwell without erasing the grip preview just emitted.
         hands.delete(source);
       }else if(source.hand&&source.targetRayMode!=="gaze"&&source.targetRayMode!=="screen"){
         sampleHand(frame,ref,source,time);
       }
     }
     for(const source of hands.keys()){
       let found=false;for(const item of sources)if(item===source){found=true;break}
       if(!found){clearPalm(source);hands.delete(source)}
     }
     if(holder){
       // A source may have acquired the hold inside sampleHand above.
       if(!present)for(const s of sources)if(s===holder){present=true;break}
       const point=present&&gripPoint(frame,ref,holder,true);
       if(point){lastGood=time;move(point)}
       else if(!present||time-lastGood>trackingGrace)finish(true);
     }else if(passive){
       return;
     }else if(palmHover){
       palmRay.origin.copy(palmHoverPoint);
       aim(palmRay,"hand");
     }else{
       const kind=chooseRay(frame,ref,activePointer(frame,ref,time));
       if(kind)aim(ray,kind);
     }
   },
   selectStart(event,ref){
     const source=event.inputSource;
     if(isGripPalmSource(source))return false;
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
     clearPalm(source);
     hands.delete(source);events.delete(source);controllerMotion.delete(source);
     if(pointerHand===source)pointerHand=null;
   },
   cancel
 };
}
