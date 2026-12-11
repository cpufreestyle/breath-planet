import test from "node:test";
import assert from "node:assert/strict";
const three:string="three";
const {Group,Mesh}=await import(three);
const {createFingerButtons}=await import(new URL("../scripts/xr/finger-buttons.js",import.meta.url).href);

test("direct poke needs an open hand, approach and withdrawal before a second activation",()=>{
 const stage=new Group(),mesh=new Mesh();mesh.userData.fingerButton=true;stage.add(mesh);
 const hand=new Map([["index-finger-tip","index"],["thumb-tip","thumb"]]),source={hand};
 let calls=0,now=0;
 const buttons=[{mesh,action:()=>calls++}];
 const hit=createFingerButtons();
 function point(z:number,separation=.04){
   const frame={getJointPose:(name:string)=>({transform:{position:{x:name==="index"?0:separation,y:0,z}}})};
   hit.sample(source,frame,{},stage,buttons,now+=100);
 }
 point(.004);assert.equal(calls,0);
 point(.04);point(.003,.01);assert.equal(calls,0);
 point(.04);point(.002);assert.equal(calls,1);assert.ok(hit.consumed(source,now));
 for(let i=0;i<5;i++)point(.002);
 assert.equal(calls,1);point(.045);point(-.003);assert.equal(calls,2);
 mesh.visible=false;point(.05);point(.001);assert.equal(calls,2);
 mesh.visible=true;point(.04);hit.reset();point(.003);assert.equal(calls,2);
 point(.04);hit.remove(source);point(.003);assert.equal(calls,2);
 point(.04);point(.003);assert.equal(calls,3);
});
