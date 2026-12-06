import assert from "node:assert/strict";
import test from "node:test";
const {bindSpatialSelection}=await import(new URL("../scripts/xr/selection.js",import.meta.url).href);

function fixture(){
  const session=Object.assign(new EventTarget(),{visibilityState:"visible"});
  const source={},frame={session},log:string[]=[];
  let valid=true;
  const input=bindSpatialSelection(session,{tracked:()=>valid,
    start:()=>log.push("start"),select:()=>log.push("select"),end:()=>log.push("end"),
    interrupt:()=>log.push("interrupt"),remove:()=>log.push("remove")});
  const fire=(type:string,extra={})=>session.dispatchEvent(Object.assign(new Event(type),{frame,inputSource:source,...extra}));
  return {session,source,input,log,fire,pose:(v:boolean)=>{valid=v}};
}

test("events between frames cannot select after pose loss or commit the same hold on recovery",()=>{
  const f=fixture();
  f.fire("select");assert.deepEqual(f.log,[]);
  f.input.update(true);f.fire("selectstart");
  f.pose(false);f.fire("select");f.pose(true);f.input.update(true);
  f.fire("select");f.fire("selectend");
  assert.deepEqual(f.log,["start","interrupt"]);
  f.fire("selectstart");f.fire("select");f.fire("selectend");
  assert.deepEqual(f.log.slice(-3),["start","select","end"]);
});

test("system overlay, reference reset and disconnect interrupt pending selection independently",()=>{
  const f=fixture();f.input.update(true);
  f.fire("selectstart");f.session.visibilityState="visible-blurred";f.fire("visibilitychange");
  f.session.visibilityState="visible";f.fire("visibilitychange");f.input.update(true);
  f.fire("select");f.fire("selectend");
  assert.deepEqual(f.log,["start","interrupt"]);
  f.fire("selectstart");f.input.update(false);f.input.update(true);f.fire("select");f.fire("selectend");
  assert.deepEqual(f.log.slice(2),["start","interrupt"]);
  f.fire("selectstart");f.fire("inputsourceschange",{removed:[f.source]});f.fire("select");
  const replacement={inputSource:{}};
  for(const type of ["selectstart","select","selectend"])f.fire(type,replacement);
  assert.deepEqual(f.log.slice(4),["start","remove","start","select","end"]);
  f.input.dispose();f.log.length=0;
  f.fire("selectstart");f.fire("select");f.fire("selectend");assert.deepEqual(f.log,[]);
});
