import assert from "node:assert/strict";
import test from "node:test";
const gripModule="../scripts/xr/grip-palm.js";
const {createGripPalm,isGripPalmSource}=await import(gripModule);
type Ray={origin:{x:number;toArray():number[]};direction:{toArray():number[]}};

const point=(x=0,y=1,z=0)=>({x,y,z});
function source(profile="generic-hand-select-grasp",mode="tracked-pointer"){
 return {profiles:[profile],targetRayMode:mode,gripSpace:{},hand:undefined as {size:number;get:(key:string)=>string}|undefined,gamepad:{buttons:[] as {pressed:boolean;value:number}[]}};
}
function fixture(){
 const left=source(),right=source("generic-hand-select"),inputs=[left,right];
 const poses=new Map<object,{emulatedPosition:boolean;transform:{position:ReturnType<typeof point>;orientation:{x:number;y:number;z:number;w:number}}}>();
 const session={visibilityState:"visible",inputSources:inputs};
 const joints=new Map<string,{emulatedPosition:boolean;transform:{position:ReturnType<typeof point>}}>();
 const frame={session,getPose:(space:object)=>poses.get(space),getJointPose:(space:string)=>joints.get(space)};
 const focus=new Map<object,number>(),hits:{source:object;origin:number[];direction:number[]}[]=[];
 const grip=createGripPalm({
   target:(ray:Ray)=>Math.abs(ray.origin.x)<.8,
   palmFocus:(p:object|null,progress:number,_locked:boolean,input:object)=>{if(p)focus.set(input,progress);else focus.delete(input)},
   palm:(ray:Ray,input:object)=>hits.push({source:input,origin:ray.origin.toArray(),direction:ray.direction.toArray()})
 });
 function set(input:typeof left,x:number,y:number,emulatedPosition=false){
   poses.set(input.gripSpace,{emulatedPosition,transform:{position:point(x,y),orientation:{x:0,y:0,z:0,w:1}}});
 }
 return {left,right,frame,grip,focus,hits,poses,joints,set,tick:(t:number,enabled=true)=>grip.update(frame,{},t,enabled)};
}

test("requires explicit hand grip metadata and excludes physical controllers, gaze and ray-only input",()=>{
 assert.ok(isGripPalmSource(source()));
 assert.equal(isGripPalmSource({...source("pico-4-ultra"),profiles:["pico-4-ultra","generic-hand"]}),false);
 assert.equal(isGripPalmSource(source("generic-trigger-squeeze-touchpad")),false);
 assert.equal(isGripPalmSource(source("generic-hand","gaze")),false);
 assert.equal(isGripPalmSource(source("generic-hand","transient-pointer")),false);
 assert.equal(isGripPalmSource({...source(),gripSpace:null}),false);
 assert.equal(isGripPalmSource({...source(),hand:{size:25}}),true);
});

test("hand descriptors with hidden or emulated joints can use grip, but any live joint takes precedence immediately",()=>{
 const f=fixture();f.set(f.left,-.1,1);f.set(f.right,.2,1);
 f.left.hand={size:25,get:name=>"left:"+name};
 f.right.hand={size:25,get:name=>"right:"+name};
 f.joints.set("right:wrist",{emulatedPosition:false,transform:{position:point()}});
 f.joints.set("left:index-finger-tip",{emulatedPosition:true,transform:{position:point()}});
 for(let t=0;t<=3000;t+=100)f.tick(t);
 assert.equal(f.grip.owns(f.left),true);
 assert.equal(f.grip.owns(f.right),false);
 assert.equal(f.focus.get(f.left),1);
 f.joints.set("left:ring-finger-phalanx-distal",{emulatedPosition:false,transform:{position:point()}});
 f.set(f.left,-.1,.93);f.tick(3060);
 assert.equal(f.grip.owns(f.left),false);
 assert.equal(f.focus.has(f.left),false);
 assert.equal(f.hits.length,0);
 f.joints.delete("left:ring-finger-phalanx-distal");f.tick(3100);
 assert.equal(f.grip.owns(f.left),true);
 assert.equal(f.focus.get(f.left),0);
});

test("tracks two grips for three seconds, follows horizontal movement and releases on a slow vertical press",()=>{
 const f=fixture();
 for(let t=0;t<=2900;t+=100){f.set(f.left,t===2900?-.18:-.1,1);f.set(f.right,.2,1);f.tick(t)}
 assert.deepEqual(f.grip.status,{locked:0,charging:2});
 assert.equal(f.focus.get(f.left),2900/3000);
 f.tick(3000);
 assert.deepEqual(f.grip.status,{locked:2,charging:0});
 for(let i=1;i<=6;i++){
   f.set(f.left,-.3,1-i*.01);f.set(f.right,.37,1-i*.01);
   f.poses.get(f.left.gripSpace)!.transform.orientation={x:.6,y:0,z:0,w:.8};
   f.tick(3000+i*100);
 }
 assert.equal(f.focus.size,0);
 assert.deepEqual(f.hits.map(hit=>hit.source),[f.left,f.right]);
 assert.deepEqual(f.hits.map(hit=>hit.origin[0]),[-.3,.37]);
 for(const hit of f.hits)assert.deepEqual(hit.direction,[0,-1,0]);
});

test("leaving the eligible area or loss of tracking cancels an individual charge and requires a fresh dwell",()=>{
 const f=fixture();f.set(f.left,-.1,1);f.set(f.right,.2,1);
 for(let t=0;t<=3000;t+=100)f.tick(t);
 f.set(f.left,-.95,.9);f.set(f.right,.2,.9,true);f.tick(3050);
 assert.equal(f.focus.size,0);assert.deepEqual(f.hits,[]);
 f.set(f.left,-.1,1);f.set(f.right,.2,1);
 f.tick(3100);f.tick(6100);
 assert.deepEqual(f.grip.status,{locked:0,charging:2});
 f.right.gamepad.buttons=[{pressed:true,value:1}];f.tick(6150);
 assert.deepEqual([...f.focus.keys()],[f.left]);
 f.tick(6200,false);
 assert.equal(f.focus.size,0);
});
