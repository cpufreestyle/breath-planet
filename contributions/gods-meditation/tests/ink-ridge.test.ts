import assert from "node:assert/strict";
import test from "node:test";
const inkModule="../scripts/xr/ink-ridge.js";
const {inkRidgeBreath}=await import(inkModule);

test("Ink Ridge uses the three published timed patterns and leaves the summit free",()=>{
 const phase=(scene:number,t:number)=>{const state=inkRidgeBreath(scene,t);return [state.phase,state.remaining,state.cycle]};
 assert.deepEqual([0,4,8,12].map(t=>phase(0,t)),[["吸气",4,0],["停留",4,0],["呼气",4,0],["吸气",4,1]]);
 assert.deepEqual([0,4,11,19].map(t=>phase(1,t)),[["吸气",4,0],["停留",7,0],["呼气",8,0],["吸气",4,1]]);
 assert.deepEqual([0,4,8,12,16].map(t=>phase(2,t)),[["吸气",4,0],["停留",4,0],["呼气",4,0],["停留",4,0],["吸气",4,1]]);
 assert.deepEqual(phase(3,1000),["自由呼吸",null,0]);
});

test("the breath cue expands on inhale, rests, and contracts to the original size",()=>{
 const size=(t:number)=>inkRidgeBreath(2,t).expansion;
 assert.equal(size(0),0);
 assert.ok(size(3)>size(1));
 assert.equal(size(6),1);
 assert.ok(size(11)<size(9));
 assert.equal(size(15),0);
});
