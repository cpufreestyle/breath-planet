import assert from "node:assert/strict";
import test from "node:test";

const {createDivineInput}=await import(new URL("../scripts/xr/divine-input.js",import.meta.url).href);
const point=(x=0,y=0,z=0)=>({x,y,z});
const transform=(x=0)=>({position:point(x),orientation:{x:0,y:0,z:0,w:1}});
type Point=ReturnType<typeof point>;
type Ray={origin:Point};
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
  const record={aim:"",origin:0,grip:0,starts:0,ends:[] as boolean[],palms:0};
  const blocked=new Set<object>(),space={};
  const input=createDivineInput({
    aim:(r:Ray,k:string)=>{record.origin=r.origin.x;record.aim=k},
    begin:(r:Ray,p:Point,k:string)=>{record.origin=r.origin.x;record.grip=p.x;record.aim=k;record.starts++;return true},
    move:(p:Point)=>{record.grip=p.x},end:(cancelled:boolean)=>record.ends.push(cancelled),
    palm:()=>record.palms++,blocked:(_:object,s:object)=>blocked.has(s)
  });
  function spread(y:number,gap:number){
    joints.set("wrist",point(0,y,0));
    joints.set("index-finger-phalanx-proximal",point(-.025,y,-.035));
    joints.set("pinky-finger-phalanx-proximal",point(.025,y,-.035));
    for(const [i,finger] of ["index","middle","ring","pinky"].entries()){
      joints.set(finger+"-finger-tip",point(-.025+i*.016,y,-.14));
      joints.set(finger+"-finger-phalanx-intermediate",point(-.025+i*.016,y,-.075));
    }
    joints.set("thumb-tip",point(-.025+gap,y,-.14));
  }
  return {left,right,gaze,intent,hand,poses,joints,record,blocked,frame,input,space,spread,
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

test("open palm requires downward travel over time and respects cooldown",()=>{
  const f=fixture();f.frame.session.inputSources=[f.hand];
  const sample=(t:number,y:number)=>{f.spread(y,.08);f.tick(t)};
  sample(0,1);sample(50,1);sample(110,1);sample(150,.97);sample(190,.90);
  assert.equal(f.record.palms,1);sample(220,.86);sample(280,.8);assert.equal(f.record.palms,1);
  f.blocked.add(f.hand);sample(2000,1);sample(2110,1);sample(2180,.92);assert.equal(f.record.palms,1);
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
