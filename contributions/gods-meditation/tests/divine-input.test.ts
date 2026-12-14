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
  const casts:{source:object;origin:Point}[]=[];
  const halos=new Map<object,Point[]>();
  const charging=new Map<object,number>();
  const blocked=new Set<object>(),space={};
  const input=createDivineInput({
    aim:(r:Ray,k:string)=>{record.origin=r.origin.x;record.aim=k},
    begin:(r:Ray,p:Point,k:string)=>{record.origin=r.origin.x;record.grip=p.x;record.aim=k;record.starts++;return true},
    move:(p:Point)=>{record.grip=p.x},end:(cancelled:boolean)=>record.ends.push(cancelled),
    palm:(r:Ray,source:object)=>{record.palms++;record.palmOrigin=r.origin.x;record.palmDirection=point(r.direction.x,r.direction.y,r.direction.z);casts.push({source,origin:point(r.origin.x,r.origin.y,r.origin.z)})},
    palmFocus:(center:Point|null,progress:number,locked:boolean,source:object,outline:Point[]|null)=>{
      record.palmLocked=locked;
      if(outline)halos.set(source,outline);else halos.delete(source);
      if(center&&!locked)charging.set(source,progress);else charging.delete(source);
    },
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
  return {left,right,gaze,intent,hand,poses,joints,record,casts,halos,charging,blocked,frame,input,space,spread,
    tick:(ms:number)=>input.update(frame,space,ms,true),event:(s:object)=>({frame,inputSource:s})};
}

test("gaze selects, the initiating grip drags, menus cannot steal a release",()=>{
  const f=fixture(),e=f.event(f.right);
  f.frame.session.inputSources.push(f.gaze);f.tick(0);
  assert.equal(f.record.aim,"gaze");
  f.blocked.add(f.gaze);assert.equal(f.input.selectStart(e,f.space),false);f.blocked.clear();
  assert(f.input.selectStart(e,f.space));
  assert.deepEqual([f.record.origin,f.record.grip],[3,12]);
  f.blocked.add(f.right);f.poses.set(f.right.gripSpace,transform(21));f.tick(16);
  assert.equal(f.record.grip,21);
  assert(f.input.consumesSelect(e));f.input.selectEnd(e,f.space);
  assert.deepEqual(f.record.ends,[false]);
});

test("transient intent overrides gaze and interrupted selectend cancels",()=>{
  const f=fixture(),e=f.event(f.intent);
  f.frame.session.inputSources=[f.gaze,f.intent];f.tick(0);
  assert(f.input.selectStart(e,f.space));assert.equal(f.record.aim,"transient-pointer");
  f.input.selectEnd(e,f.space);assert.deepEqual(f.record.ends,[true]);
  assert(f.input.selectStart(e,f.space));f.frame.session.inputSources=[];f.tick(16);
  assert.deepEqual(f.record.ends,[true,true]);f.tick(32);assert.equal(f.record.aim,"head");
});

test("hover follows the active controller in a two-controller session",()=>{
  const f=fixture();
  f.tick(0);assert.equal(f.record.origin,2);
  f.poses.set(f.left.targetRaySpace,transform(4));f.tick(33);assert.equal(f.record.origin,4);
  f.poses.set(f.right.targetRaySpace,transform(2.001));f.tick(66);assert.equal(f.record.origin,4);
  assert(f.input.selectStart(f.event(f.right),f.space));assert.equal(f.record.origin,2.001);
  f.frame.session.visibilityState="visible-blurred";f.tick(90);assert.deepEqual(f.record.ends,[true]);
});

test("joint pinch has hysteresis, one owner and explicit re-arm after tracking loss",()=>{
  const f=fixture(),e=f.event(f.hand);f.frame.session.inputSources=[f.hand];
  f.spread(1,.018);f.tick(0);assert.equal(f.record.starts,0);
  f.spread(1,.05);f.tick(20);f.spread(1,.018);f.tick(40);
  assert.equal(f.record.starts,1);assert(f.input.selectStart(e,f.space));assert.equal(f.record.starts,1);
  f.spread(1,.028);f.tick(60);assert.deepEqual(f.record.ends,[]);
  assert(f.input.consumesSelect(e));f.input.selectEnd(e,f.space);
  f.spread(1,.05);f.tick(80);f.spread(1,.018);f.tick(100);f.joints.clear();f.tick(300);
  assert.deepEqual(f.record.ends,[false,true]);f.spread(1,.018);f.tick(320);
  assert.equal(f.record.starts,2);
  f.spread(1,.05);f.tick(340);f.spread(1,.018);f.tick(360);f.spread(1,.05);f.tick(380);
  assert.deepEqual(f.record.ends,[false,true,false]);
});

test("flat palm reports charging for three seconds before showing its outline and following a slow press",()=>{
  const f=fixture();f.frame.session.inputSources=[f.hand];
  const sample=(t:number,y:number)=>{f.spread(y,.08);f.tick(t)};
  for(let t=0;t<3000;t+=100){sample(t,1);assert.equal(f.record.palmLocked,false)}
  sample(2999,1);assert.equal(f.record.palmLocked,false);assert.equal(f.charging.get(f.hand),2999/3000);
  sample(3000,1);
  assert.equal(f.record.palmLocked,true);
  assert.equal(f.charging.size,0);assert.equal(f.halos.size,1);
  f.poses.set(f.hand.targetRaySpace,transform(20));
  for(let i=1;i<=7;i++)sample(3000+i*100,1-i*.01);
  assert.equal(f.record.palms,1);assert.ok(Math.abs(f.record.palmOrigin)<.002);
  assert.deepEqual(f.record.palmDirection,point(0,-1,0));
  assert.equal(f.record.palmLocked,false);
  sample(3770,.86);sample(3820,.8);assert.equal(f.record.palms,1);
  f.blocked.add(f.hand);for(let t=4000;t<=7100;t+=100)sample(t,1);sample(7190,.92);
  assert.equal(f.record.palms,1);
});

test("a relaxed thumb and a side-bent finger can charge and lateral movement repositions a locked aim",()=>{
  const f=fixture();f.frame.session.inputSources=[f.hand];
  for(let i=0;i<=30;i++){
    f.spread(1,.08);
    f.joints.set("thumb-phalanx-distal",point(-.05,.982,-.033));
    f.tick(i*100);
  }
  assert.equal(f.record.palmLocked,true);
  for(let i=0;i<=30;i++){
    f.spread(1,.08);
    f.joints.set("ring-finger-phalanx-distal",point(.045,1,-.111));
    f.tick(3200+i*100);
  }
  assert.equal(f.record.palmLocked,true);
  for(let i=0;i<=30;i++){f.spread(1,.08);f.tick(6400+i*100)}
  assert.equal(f.record.palmLocked,true);
  f.spread(1,.08,.08);f.tick(9490);
  assert.equal(f.record.palmLocked,true);
  f.spread(.91,.08,.13);f.tick(9560);
  assert.equal(f.record.palms,1);
  assert.ok(Math.abs(f.record.palmOrigin-.13)<.002);
});

test("moving or curled palms cannot lock, and loss of joints clears a lock",()=>{
  const f=fixture();f.frame.session.inputSources=[f.hand];
  for(let i=0;i<=30;i++){f.spread(1-i*.016,.08);f.tick(i*100)}
  assert.equal(f.record.palmLocked,false);assert.equal(f.record.palms,0);
  for(let i=0;i<=30;i++){
    f.spread(1,.08);
    for(const finger of ["ring","middle","pinky"])f.joints.set(finger+"-finger-tip",point(.02,.96,-.042));
    f.tick(3200+i*100);
  }
  assert.equal(f.record.palmLocked,false);
  for(let i=0;i<=30;i++){f.spread(1,.08);f.tick(6400+i*100)}
  assert.equal(f.record.palmLocked,true);
  f.joints.delete("wrist");f.tick(9480);assert.equal(f.record.palmLocked,false);
  f.spread(.90,.08);f.tick(9500);assert.equal(f.record.palms,0);
});

test("small drift preserves a lock, but turning around a fixed wrist cancels even during a drop",()=>{
  const f=fixture();f.frame.session.inputSources=[f.hand];
  for(let i=0;i<=30;i++){f.spread(1,.08,i*.0003);f.tick(i*100)}
  assert.equal(f.record.palmLocked,true);
  f.spread(1,.08,.010);f.tick(3050);
  assert.equal(f.record.palmLocked,true);
  f.spread(.90,.08,.010);
  for(const [key,p] of f.joints)f.joints.set(key,point(.010-p.z,p.y,p.x-.010));
  f.tick(3100);
  assert.equal(f.record.palmLocked,false);
  assert.equal(f.record.palms,0);
});

test("left and right palms show separate silhouettes, release together, and clear independently on tracking loss",()=>{
  const f=fixture();
  const left={...pointer("tracked-pointer","left"),hand:{get:(key:string)=>"left:"+key}};
  f.frame.session.inputSources=[left,f.hand];
  function sample(t:number,y:number,offset=0,leftTracked=true){
    f.spread(y,.08,offset);
    for(const [name,p] of Array.from(f.joints).filter(([key])=>!key.startsWith("left:"))){
      if(leftTracked)f.joints.set("left:"+name,point(-p.x-.25,p.y,p.z));
      else f.joints.delete("left:"+name);
    }
    f.tick(t);
  }
  for(let t=0;t<=3000;t+=100)sample(t,1);
  assert.equal(f.halos.size,2);
  assert.equal(f.halos.get(left)?.length,45);
  assert.equal(f.halos.get(f.hand)?.length,45);
  assert.ok(f.halos.get(left)?.every(p=>p.x<-.16));
  for(let i=1;i<=7;i++)sample(3000+i*100,1-i*.01,.15);
  assert.equal(f.halos.size,0);
  assert.deepEqual(f.casts.map(c=>c.source),[left,f.hand]);
  assert.ok(Math.abs(f.casts[0].origin.x+.40)<.002);
  assert.ok(Math.abs(f.casts[1].origin.x-.15)<.002);
  for(let t=3800;t<=6800;t+=100)sample(t,1);
  sample(6870,1,0,false);
  assert.deepEqual([...f.halos.keys()],[f.hand]);
  sample(6930,.9,0,false);
  assert.deepEqual(f.casts.map(c=>c.source),[left,f.hand,f.hand]);
});

test("system pinch works without exposed joints and sticks to its own ray",()=>{
  const f=fixture(),intent={...f.intent,hand:f.hand.hand},e=f.event(intent);
  f.frame.session.inputSources=[f.left,f.gaze,intent];f.tick(0);
  assert(f.input.selectStart(e,f.space));
  assert.deepEqual([f.record.aim,f.record.origin,f.record.grip],["transient-pointer",4,14]);
  f.input.consumesSelect(e);f.input.selectEnd(e,f.space);
  f.poses.delete(intent.gripSpace);
  assert(f.input.selectStart(e,f.space));assert.equal(f.record.grip,4);
  f.input.remove(intent);
  assert.deepEqual(f.record.ends,[false,true]);
  f.poses.delete(intent.targetRaySpace);
  assert.equal(f.input.selectStart(e,f.space),false);
});

test("another hand's transient intent cannot redirect a controller trigger",()=>{
  const f=fixture();f.frame.session.inputSources=[f.intent,f.left];f.tick(0);
  assert(f.input.selectStart(f.event(f.left),f.space));
  assert.deepEqual([f.record.aim,f.record.origin],["controller",1]);
  f.input.remove(f.intent);assert.deepEqual(f.record.ends,[]);
  f.input.remove(f.left);assert.deepEqual(f.record.ends,[true]);
  f.frame.session.inputSources=[f.right];f.tick(16);
  assert(f.input.selectStart(f.event(f.right),f.space));assert.equal(f.record.origin,2);
});

test("a tracked grip cannot jump to a ray when the grip pose drops out",()=>{
  const f=fixture(),e=f.event(f.right);f.tick(0);
  assert(f.input.selectStart(e,f.space));assert.equal(f.record.grip,12);
  f.poses.delete(f.right.gripSpace);f.tick(70);
  assert.equal(f.record.grip,12);assert.deepEqual(f.record.ends,[]);
  f.poses.set(f.right.gripSpace,transform(13));f.tick(120);assert.equal(f.record.grip,13);
  f.poses.delete(f.right.gripSpace);f.tick(280);assert.deepEqual(f.record.ends,[true]);
  f.poses.set(f.right.gripSpace,transform(13));f.poses.delete(f.right.targetRaySpace);
  assert.equal(f.input.selectStart(e,f.space),false);
});

test("an unassigned transient hand charges inside the region despite jitter and a brief tracking gap",()=>{
  const f=fixture();
  const hand={...f.hand,handedness:"none",targetRayMode:"transient-pointer"};
  f.frame.session.inputSources=[hand];
  for(let t=0;t<=3200;t+=100){
    f.spread(1,.08,.036*Math.sin(t/250));
    f.joints.delete("thumb-phalanx-distal");
    f.joints.delete("pinky-finger-phalanx-intermediate");
    if(t===1500)f.joints.delete("index-finger-tip");
    f.tick(t);
    if(t===3000)assert.equal(f.record.palmLocked,false);
  }
  assert.equal(f.record.palmLocked,true);
  assert.equal(f.halos.get(hand)?.length,45);
  f.spread(.94,.08);f.tick(3250);
  assert.equal(f.record.palms,1);
});
