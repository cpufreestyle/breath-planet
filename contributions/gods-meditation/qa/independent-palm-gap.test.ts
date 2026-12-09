import assert from "node:assert/strict";
import test from "node:test";

const {createDivineInput}=await import(new URL("../scripts/xr/divine-input.js",import.meta.url).href);
const point=(x=0,y=0,z=0)=>({x,y,z});
const transform=(x=0)=>({position:point(x),orientation:{x:0,y:0,z:0,w:1}});
type Point=ReturnType<typeof point>;
type Ray={origin:Point;direction:Point};
function pointer(mode:string,handedness="right"){
  return {targetRayMode:mode,handedness,targetRaySpace:{},gripSpace:{}};
}
function fixture(){
  const left=pointer("tracked-pointer","left"),right=pointer("tracked-pointer"),gaze=pointer("gaze"),intent=pointer("transient-pointer");
  const hand={...pointer("tracked-pointer"),hand:{get:(key:string)=>key}};
  const poses=new Map<object,ReturnType<typeof transform>>();
  const joints=new Map<string,Point>();
  for(const [i,s] of [left,right,gaze,intent,hand].entries()){
    poses.set(s.targetRaySpace,transform(i+1));poses.set(s.gripSpace,transform(i+11));
  }
  const frame={
    session:{inputSources:[left,right],visibilityState:"visible"},
    getViewerPose:()=>({transform:transform(99)}),
    getPose:(s:object)=>poses.has(s)?{transform:poses.get(s)}:null,
    getJointPose:(s:string)=>joints.has(s)?{transform:{position:joints.get(s)}}:null
  };
  const record={aim:"",origin:0,grip:0,starts:0,ends:[] as boolean[],palms:0,palmOrigin:0,palmDirection:point(),palmLocked:false};
  const blocked=new Set<object>(),space={};
  const input=createDivineInput({
    aim:(r:Ray,k:string)=>{record.origin=r.origin.x;record.aim=k},
    begin:(r:Ray,p:Point,k:string)=>{record.origin=r.origin.x;record.grip=p.x;record.aim=k;record.starts++;return true},
    move:(p:Point)=>{record.grip=p.x},end:(cancelled:boolean)=>record.ends.push(cancelled),
    palm:(r:Ray)=>{record.palms++;record.palmOrigin=r.origin.x;record.palmDirection=point(r.direction.x,r.direction.y,r.direction.z)},
    palmFocus:(_:Point|null,_progress:number,locked:boolean)=>{record.palmLocked=locked},
    blocked:(_:object,s:object)=>blocked.has(s)
  });
  function spread(y:number,gap:number,offset=0){
    joints.set("wrist",point(offset,y,0));
    for(const [i,finger] of ["index","middle","ring","pinky"].entries()){
      joints.set(finger+"-finger-tip",point(offset-.025+i*.016,y,-.14));
      joints.set(finger+"-finger-phalanx-distal",point(offset-.025+i*.016,y,-.111));
      joints.set(finger+"-finger-phalanx-intermediate",point(offset-.025+i*.016,y,-.075));
      joints.set(finger+"-finger-phalanx-proximal",point(offset-.025+i*.016,y,-.035));
    }
    joints.set("thumb-tip",gap>=.08?point(offset-.064,y,-.052):point(offset-.025+gap,y,-.14));
    joints.set("thumb-phalanx-proximal",point(offset-.027,y,-.020));
    joints.set("thumb-phalanx-distal",point(offset-.047,y,-.036));
  }
  return {left,right,gaze,intent,hand,poses,joints,record,blocked,frame,input,space,spread,
    tick:(ms:number)=>input.update(frame,space,ms,true),event:(s:object)=>({frame,inputSource:s})};
}

test("tracking pause cannot count as observed dwell",()=>{
  const f=fixture(); f.frame.session.inputSources=[f.hand];
  f.spread(1,.08); f.tick(0);
  f.spread(1,.08); f.tick(3000);
  assert.equal(f.record.palmLocked,false,"second sample after 3 s should require fresh dwell");
});
test("rotating a flat hand around a stationary wrist cannot complete dwell",()=>{
 const f=fixture(); f.frame.session.inputSources=[f.hand];
 for(let n=0;n<=30;n++){
   f.spread(1,.08); const a=n*Math.PI/60;
   for (const [key,p] of f.joints) f.joints.set(key,point(p.x*Math.cos(a)-p.z*Math.sin(a),p.y,p.x*Math.sin(a)+p.z*Math.cos(a)));
   f.tick(n*100);
 }
 assert.equal(f.record.palmLocked,false,"palm swept 90 degrees while wrist stayed fixed");
});
test("moving palm around a fixed wrist after lock cancels the aim",()=>{
 const f=fixture(); f.frame.session.inputSources=[f.hand];
 for(let n=0;n<=30;n++){f.spread(1,.08);f.tick(n*100);}
 assert.equal(f.record.palmLocked,true);
 f.spread(1,.08);
 for(const [key,p] of f.joints) f.joints.set(key,point(-p.z,p.y,p.x));
 f.tick(3050);
 assert.equal(f.record.palmLocked,false);
});
