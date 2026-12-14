import {Ray, Vector3} from "three";

const handProfiles=new Set([
 "generic-hand-select-grasp","generic-hand-select","generic-hand",
 "hand-interaction","hand-interaction-ext","/interaction_profiles/ext/hand_interaction_ext",
 "pico-hand-interaction","pico-hand-tracking"
]);
const dwell=3000,trackingGap=140,holdRadius=.085,pressDepth=.055;
const handJoints=[
 "wrist","thumb-metacarpal","thumb-phalanx-proximal","thumb-phalanx-distal","thumb-tip",
 ...["index","middle","ring","pinky"].flatMap(finger=>[
  finger+"-finger-metacarpal",finger+"-finger-phalanx-proximal",finger+"-finger-phalanx-intermediate",
  finger+"-finger-phalanx-distal",finger+"-finger-tip"
 ])
];

export function isGripPalmSource(source){
 return source?.targetRayMode==="tracked-pointer"&&!!source.gripSpace&&
  handProfiles.has(source.profiles?.[0]);
}

function hasTrackedJoint(frame,ref,hand){
 if(!hand||!frame.getJointPose)return false;
 for(const name of handJoints){
   const space=hand.get?.(name);
   if(!space)continue;
   const pose=frame.getJointPose(space,ref),position=pose?.transform?.position;
   if(!pose?.emulatedPosition&&position&&Number.isFinite(position.x+position.y+position.z))return true;
 }
 return false;
}

// The grip pose represents a tracked hand location. It cannot establish whether
// individual fingers are straight, so it emits an area preview rather than a silhouette.
export function createGripPalm({palm,palmFocus=null,blocked=()=>false,target=()=>true}){
 const states=new Map();
 const owned=new Set();
 const point=new Vector3(),ray=new Ray(new Vector3(),new Vector3(0,-1,0));
 const status={charging:0,locked:0};
 let sample=0;
 function clear(source){
   if(states.delete(source))palmFocus?.(null,0,false,source,null);
 }
 function cancel(){
   owned.clear();
   for(const source of states.keys())clear(source);
   status.charging=status.locked=0;
 }
 function update(frame,ref,time,enabled=true){
   if(!enabled||!frame||frame.session.visibilityState!=="visible"){cancel();return}
   sample++;
   owned.clear();
   status.charging=status.locked=0;
   for(const source of frame.session.inputSources){
     if(!isGripPalmSource(source)||hasTrackedJoint(frame,ref,source.hand))continue;
     const pose=frame.getPose(source.gripSpace,ref);
     if(!pose||pose.emulatedPosition)continue;
     point.copy(pose.transform.position);
     if(!Number.isFinite(point.lengthSq()))continue;
     owned.add(source);
     if(blocked(frame,source)||source.gamepad?.buttons?.some(button=>button.pressed||button.value>.35))continue;
     ray.origin.copy(point);
     if(!target(ray,source))continue;
     let hand=states.get(source);
     const interrupted=hand&&(time<hand.last||time-hand.last>trackingGap);
     const moved=hand&&!hand.locked&&hand.anchor.distanceToSquared(point)>holdRadius**2;
     if(interrupted||moved){clear(source);hand=null}
     if(!hand){
       hand={anchor:point.clone(),since:time,last:time,height:point.y,locked:false};
       states.set(source,hand);
     }
     hand.last=time;
     hand.sample=sample;
     if(hand.locked){
       if(hand.height-point.y>=pressDepth){
         palm(ray,source);
         clear(source);continue;
       }
       hand.height=Math.max(hand.height,point.y);
     }
     const progress=Math.min(1,(time-hand.since)/dwell);
     if(!hand.locked&&progress===1){
       hand.locked=true;hand.height=point.y;
     }
     if(hand.locked)status.locked++;
     else status.charging++;
     palmFocus?.(point,progress,hand.locked,source,null);
   }
   for(const [source,hand] of states)if(hand.sample!==sample)clear(source);
 }
 return {update,cancel,status,owns:source=>owned.has(source)};
}
