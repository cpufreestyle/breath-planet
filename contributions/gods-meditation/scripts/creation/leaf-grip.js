import {Vector3} from "three";

const close=.023,open=.036,reach=.075,trackingGrace=140;

export function createLeafGrip(seat){
 const center=new Vector3(),local=new Vector3();
 let hands=new WeakMap(),holder=null,holderLastSeen=0,sampled=false;
 const claimed=new WeakMap();
 function positions(frame,space,input){
   const sample=name=>{
     const joint=input.hand?.get(name);
     return joint&&frame.getJointPose?.(joint,space)?.transform.position;
   };
   const thumb=sample("thumb-tip"),index=sample("index-finger-tip");
   if(!thumb||!index)return null;
   return {thumb,index,gap:Math.hypot(thumb.x-index.x,thumb.y-index.y,thumb.z-index.z)};
 }
 function cancel(){
   if(holder)claimed.set(holder,performance.now()+250);
   holder=null;holderLastSeen=0;
   if(sampled){hands=new WeakMap();sampled=false}
   seat.cancelLeaf();
 }
 function step(frame,space,inputs,visible=()=>{},now=performance.now()){
   if(holder&&seat.leafPhase!=="held")cancel();
   let tracked=false,heldTracked=false,holderPresent=false;
   for(const input of inputs){
     if(!input.hand)continue;
     if(holder===input)holderPresent=true;
     const tips=positions(frame,space,input);
     if(!tips){
       if(holder!==input)hands.delete(input);
       continue;
     }
     tracked=true;sampled=true;
     const {thumb,index,gap}=tips;
     seat.root.worldToLocal(local.copy(center.copy(thumb).lerp(index,.5)));
     const target=seat.offerLeaf();
     const near=!!target&&target.distanceToSquared(local)<=reach*reach;
     visible(tips,input.handedness,near||holder===input);
     if(holder===input){
       heldTracked=true;holderLastSeen=now;
       if(gap>=open){
         seat.releaseLeaf();holder=null;holderLastSeen=0;claimed.set(input,now+250);hands.set(input,true);
       }else seat.holdLeaf(input.handedness,local);
       continue;
     }
     if(gap>=open){hands.set(input,true);continue}
     if(gap>close||!hands.get(input))continue;
     hands.set(input,false);
     if(holder)continue;
     if(near&&seat.holdLeaf(input.handedness,local)){
       holder=input;heldTracked=true;holderLastSeen=now;
     }
   }
   if(holder&&!heldTracked){
     if(!holderPresent||now-holderLastSeen>trackingGrace){cancel();return}
     return;
   }
   if(!tracked)cancel();
 }
 function claimsSelect(frame,space,input){
   if(holder===input||performance.now()<(claimed.get(input)??0))return true;
   if(!input.hand||!hands.get(input))return false;
   const target=seat.offerLeaf(),tips=target&&positions(frame,space,input);
   if(!tips||tips.gap>open)return false;
   seat.root.worldToLocal(local.copy(center.copy(tips.thumb).lerp(tips.index,.5)));
   return target.distanceToSquared(local)<=reach*reach;
 }
 return {step,cancel,claimsSelect};
}
