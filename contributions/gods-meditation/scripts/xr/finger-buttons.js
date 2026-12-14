import {Vector3} from "three";

// All court buttons are children of the tabletop anchor, parallel to its XY plane.
// Require a fingertip approach from in front, then release before another press.
export function createFingerButtons(){
 const tip=new Vector3(),thumb=new Vector3();
 let hands=new WeakMap();
 function sample(source,frame,space,stage,controls,now){
   if(!source.hand||!frame.getJointPose)return;
   const get=name=>{
     const joint=source.hand.get(name);return joint&&frame.getJointPose(joint,space)?.transform.position;
   };
   const index=get("index-finger-tip"),finger=get("thumb-tip");
   let track=hands.get(source);
   if(!track){track={ready:null,until:0};hands.set(source,track)}
   if(!index||!finger){track.ready=null;return}
   tip.copy(index);
   if(tip.distanceTo(thumb.copy(finger))<.027){track.ready=null;return}
   stage.worldToLocal(tip);
   const button=controls.find(({mesh})=>mesh.visible&&mesh.userData.fingerButton&&
     Math.abs(tip.x-mesh.position.x)<.099&&Math.abs(tip.y-mesh.position.y)<.024);
   if(!button){track.ready=null;return}
   const z=tip.z-button.mesh.position.z;
   if(z>.018&&z<.085){track.ready=button;return}
   if(z>.085||z<-.035){track.ready=null;return}
   if(z>.008||track.ready!==button||now<track.until)return;
   track.ready=null;track.until=now+380;button.action();
 }
 return {sample,consumed:(source,now)=>now<(hands.get(source)?.until??0),
   remove:source=>hands.delete(source),reset(){hands=new WeakMap()}};
}
