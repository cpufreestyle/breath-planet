import assert from "node:assert/strict";
import test from "node:test";
const moduleUrl="../scripts/xr/portal-input.js";
const {createPortalInput}=await import(moduleUrl);

test("entry press, held hand and orphan select never navigate out of the first island frames",()=>{
 const gate=createPortalInput(),hand={hand:new Map()},cabinet={};
 gate.rendered(1000);
 gate.start(hand,cabinet,1030);
 assert.equal(gate.pinch(hand,1065),false);
 assert.equal(gate.select(hand,cabinet),false);
 gate.sample(hand,true);
 assert.equal(gate.pinch(hand,2500),false);
 gate.sample(hand,false);
 assert.equal(gate.select(hand,cabinet),false);
 assert.equal(gate.pinch(hand,2600),true);
});
test("portal confirmation matches source and target; interruption needs a fresh selection",()=>{
 const gate=createPortalInput(),a={},b={},ink={},yoga={};
 gate.rendered(1000);gate.sample(a,false);gate.start(a,ink,1500);
 assert.equal(gate.select(b,ink),false);
 assert.equal(gate.select(a,yoga),false);
 gate.start(a,yoga,1700);assert.equal(gate.select(a,yoga),true);
 assert.equal(gate.select(a,yoga),false);
 gate.start(a,ink,1800);gate.reset();assert.equal(gate.select(a,ink),false);
 const transient={targetRayMode:"transient-pointer"};
 gate.rendered(2000);gate.start(transient,ink,2450);assert.equal(gate.select(transient,ink),true);
 const gripOnly={targetRayMode:"tracked-pointer"};
 assert.equal(gate.select(gripOnly,ink),false);
 gate.start(gripOnly,ink,2600);assert.equal(gate.select(gripOnly,ink),true);
});
