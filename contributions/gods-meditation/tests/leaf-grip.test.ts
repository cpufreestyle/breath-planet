import assert from "node:assert/strict";
import {test} from "node:test";
const threeModule:string="three";
const {Vector3}=await import(threeModule);
const {createLeafGrip}=await import(new URL("../scripts/creation/leaf-grip.js",import.meta.url).href);
const {createStoryEffect,leafContact}=await import(new URL("../scripts/creation/story-effects.js",import.meta.url).href);
type Point={x:number;y:number;z:number};
type MutablePoint=Point&{add(point:Point):MutablePoint};

function fixture(){
  const handSource=(handedness:string)=>({handedness,hand:new Map([
    ["thumb-tip",new Vector3()],["index-finger-tip",new Vector3()],
  ])});
  const left=handSource("left"),right=handSource("right");
  const seat={
    root:{worldToLocal(point:MutablePoint){return point.add(new Vector3(-2,0,0))}},
    point:new Vector3(0,1,0),
    leafPhase:null as null|string,
    owner:null as null|string,
    releases:0,
    offerLeaf(){
      this.leafPhase??="offered";
      return this.leafPhase==="offered"?this.point:null;
    },
    holdLeaf(hand:string,at:Point){
      this.leafPhase="held";this.owner=hand;this.point.copy(at);return true;
    },
    releaseLeaf(){this.leafPhase="released";this.owner=null;this.releases++;return true},
    cancelLeaf(){
      if(this.leafPhase==="released")return;
      this.leafPhase=null;this.owner=null;this.point.set(0,1,0);
    },
  };
  const grip=createLeafGrip(seat);
  const frame={getJointPose(joint:Point){return {transform:{position:joint}}}};
  const move=(source:typeof left,x:number,gap:number)=>{
    source.hand.get("thumb-tip")!.set(2+x-gap/2,1,0);
    source.hand.get("index-finger-tip")!.set(2+x+gap/2,1,0);
  };
  const step=(...sources:Array<typeof left|{hand:null}>)=>grip.step(frame,{},sources);
  return {seat,grip,frame,left,right,move,step};
}

test("the leaf requires a new pinch near its visible center",()=>{
  const {seat,left,move,step}=fixture();
  move(left,0,.01);step(left);
  assert.equal(seat.leafPhase,"offered");
  move(left,.3,.045);step(left);
  move(left,.3,.01);step(left);
  move(left,0,.01);step(left);
  assert.equal(seat.leafPhase,"offered");
  move(left,0,.045);step(left);
  move(left,0,.01);step(left);
  assert.equal(seat.leafPhase,"held");
});

test("the owning hand moves the leaf and consumes the associated menu select",()=>{
  const {seat,grip,frame,left,right,move,step}=fixture();
  move(left,0,.045);move(right,0,.045);step(left,right);
  move(left,0,.01);
  assert.equal(grip.claimsSelect(frame,{},left),true);
  step(left,right);
  move(left,.30,.027);move(right,0,.01);step(right,left);
  assert.equal(seat.owner,"left");
  assert.ok(Math.abs(seat.point.x-.30)<1e-6);
  assert.equal(grip.claimsSelect(frame,{},right),false);
  move(left,.30,.045);step(left,right);
  assert.equal(seat.leafPhase,"released");
  assert.equal(seat.releases,1);
  assert.equal(grip.claimsSelect(frame,{},left),true);
});

test("loss of the owning source cancels without dropping or reacquiring a closed hand",()=>{
  const {seat,left,right,move,step}=fixture();
  move(left,0,.045);step(left);
  move(left,0,.01);step(left);
  step(right);
  assert.equal(seat.leafPhase,null);
  assert.equal(seat.releases,0);
  step(left);assert.equal(seat.leafPhase,"offered");
  move(left,0,.045);step(left);
  move(left,0,.01);step(left);assert.equal(seat.leafPhase,"held");
});

test("brief optical joint pose dropout within grace keeps the leaf held",()=>{
  const {seat,grip,left,move}=fixture();
  const missingFrame={getJointPose:()=>null};
  const validFrame={getJointPose:(joint:Point)=>({transform:{position:joint}})};
  move(left,0,.045);grip.step(validFrame,{},[left],()=>{},1000);
  move(left,0,.01);grip.step(validFrame,{},[left],()=>{},1020);
  assert.equal(seat.leafPhase,"held");
  grip.step(missingFrame,{},[left],()=>{},1080);
  assert.equal(seat.leafPhase,"held");
  grip.step(missingFrame,{},[left],()=>{},1200);
  assert.equal(seat.leafPhase,null);
  assert.equal(seat.releases,0);
});

test("the hand release starts at the shown leaf and reaches the first ripple continuously",()=>{
  const leaf=createStoryEffect("spring");
  const hand=new Vector3(.21,1.31,.74);
  const [,firstRing,secondRing]=leaf.group.children;
  leaf.grip(hand);leaf.release();
  leaf.update(0,1);
  assert.deepEqual(leaf.position.toArray(),hand.toArray());
  assert.equal(firstRing.visible,false);
  leaf.update(leafContact/2,1);
  assert.ok(leaf.position.y>0&&leaf.position.y<hand.y);
  assert.equal(firstRing.visible,false);
  leaf.update(leafContact,1);
  assert.ok(Math.abs(leaf.position.y+.027)<1e-6);
  assert.equal(firstRing.visible,true);
  assert.equal(secondRing.visible,false);
  leaf.dispose();
});
