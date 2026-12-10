import {test} from "node:test";
import assert from "node:assert/strict";
import {createWorld,edit} from "../scripts/creation/world.js";

// Independent contract tests. A red test is a release gate, not an expected failure.
const fresh=()=>createWorld("雨夜暖窗");
const command=(w:any,type:string,room="lamp",value?:any)=>
  ({worldId:w.id,id:crypto.randomUUID(),revision:w.revision,type,room,value});
const act=(w:any,type:string,room="lamp",value?:any)=>edit(w,command(w,type,room,value));
const roundtrip=(w:any)=>JSON.parse(JSON.stringify(w));

test("AD01 exact retry is idempotent, including after JSON reload",()=>{
 const w=fresh(),c=command(w,"create"),next=edit(w,c);
 assert.equal(edit(next,c),next);
 const restored=roundtrip(next);assert.deepEqual(edit(restored,c),restored);
});
test("AD02 two clients at one revision: only first accepted by latest snapshot",()=>{
 const w=fresh(),a=command(w,"create"),b=command(w,"create","bell");
 const next=edit(w,a);assert.throws(()=>edit(next,b));
 assert.equal(next.scene.rooms.bell.style,0);assert.equal(w.revision,0);
 // Pure reducers cannot serialize two independent writers; persistence needs its own CAS test.
});
test("AD03 retry with reused ID and different payload must reject",()=>{
 const w=fresh(),c=command(w,"create"),next=edit(w,c);
 assert.throws(()=>edit(next,{...c,type:"remove"}));
});
test("AD04 old retry after receipt window must not execute again",()=>{
 let w=fresh();const c=command(w,"visit","bell");w=edit(w,c);
 for(let i=0;i<55;i++)w=act(w,"visit",i%2?"lamp":"leaf");
 const before=structuredClone(w);
 // Sender might refresh a transport version on retry; ID remains the operation identity.
 try{w=edit(w,{...c,revision:w.revision});}catch{}
 assert.deepEqual(w,before);
});
test("AD05 command for another world cannot mutate this world",()=>{
 const a=fresh(),b=fresh();assert.notEqual(a.id,b.id);
 assert.throws(()=>edit(b,command(a,"create")));
});
test("AD06 missing world identity must reject",()=>{
 const w=fresh(),c:any=command(w,"create");delete c.worldId;
 assert.throws(()=>edit(w,c));
});
for(const bad of [undefined,null,"",1,{},[]])test(`AD07 invalid command ID ${JSON.stringify(bad)} rejects`,()=>{
 const w=fresh();assert.throws(()=>edit(w,{...command(w,"create"),id:bad as string}));
 assert.equal(w.revision,0);
});
test("AD08 prototype names are not registered rooms",()=>{
 for(const room of ["__proto__","constructor","toString"]){
  const w=fresh();assert.throws(()=>edit(w,command(w,"visit",room)),room);
 }
});
test("AD09 invalid numeric building values and asset strings reject atomically",()=>{
 const w=act(fresh(),"create"),before=structuredClone(w);
 for(const value of [-1,4,1.5,NaN,Infinity,"1",null])
  assert.throws(()=>edit(w,command(w,"building","lamp",value)));
 for(const value of ["", "builtin:3", "builtin:01", "https://example.com/x", "asset:"+"a".repeat(63),{},null])
  for(const type of ["image","music"])assert.throws(()=>edit(w,command(w,type,"lamp",value)));
 assert.deepEqual(w,before);
});
test("AD10 undo undo redo redo restores all dependent scene fields",()=>{
 let w=act(fresh(),"create");w=act(w,"image","lamp","builtin:2");
 w=act(w,"music","lamp","builtin:1");w=act(w,"rotate");w=act(w,"grow");
 const lit=structuredClone(w.scene);w=act(w,"remove");const removed=structuredClone(w.scene);
 w=act(w,"undo");assert.deepEqual(w.scene,lit);w=act(w,"undo");assert.equal(w.scene.street,false);
 w=act(w,"redo");assert.deepEqual(w.scene,lit);w=act(w,"redo");assert.deepEqual(w.scene,removed);
});
test("AD11 new edit after undo invalidates redo; visits preserve it",()=>{
 let w=act(fresh(),"create");w=act(w,"renew");w=act(w,"undo");
 w=act(w,"visit","bell");assert.equal(w.future.length,1);
 w=act(w,"create","bell");assert.throws(()=>act(w,"redo"));
});
test("AD12 old snapshot mutation cannot corrupt next snapshot history",()=>{
 const old=fresh(),next=act(old,"create");
 old.scene.rooms.lamp.style=3;
 assert.equal(act(next,"undo").scene.rooms.lamp.style,0);
});
test("AD13 JSON save roundtrip preserves undo/redo and independent worlds",()=>{
 const a=fresh();let b=fresh();const untouched=structuredClone(a);
 b=act(b,"create","leaf");b=act(b,"grow","leaf");
 const saved=roundtrip(b);b=act(saved,"undo");assert.equal(b.scene.garden,false);
 b=act(roundtrip(b),"redo");assert.equal(b.scene.garden,true);assert.deepEqual(a,untouched);
});
test("AD14 invalid saved revision cannot be committed",()=>{
 for(const revision of [-1,1.5,Infinity,NaN,"0",Number.MAX_SAFE_INTEGER]){
  const w:any=fresh();w.revision=revision;assert.throws(()=>edit(w,command(w,"visit")),String(revision));
 }
});
test("AD15 histories remain bounded; exhausted undo is atomic",()=>{
 let w=act(fresh(),"create");for(let i=0;i<60;i++)w=act(w,"rotate");
 assert(w.past.length<=24);assert(w.receipts.length<=48);
 for(let i=0;i<24;i++)w=act(w,"undo");
 const before=structuredClone(w);assert.throws(()=>act(w,"undo"));assert.deepEqual(w,before);
});
test("AD16 retired IDs remain bounded and demolishing a building clears orphaned state atomically",()=>{
 let w=act(fresh(),"create","leaf");w=act(w,"grow","leaf");
 assert.equal(w.scene.garden,true);
 w=act(w,"building","leaf",0);
 assert.equal(w.scene.buildings.greenhouse,0);
 assert.equal(w.scene.garden,false);
 assert.equal(w.scene.rooms.leaf.style,0);
 assert.throws(()=>act(w,"visit","leaf"));
 assert.throws(()=>act(w,"create","leaf"));
 w=act(w,"undo");
 assert.equal(w.scene.buildings.greenhouse,1);
 assert.equal(w.scene.garden,true);
 assert.equal(w.scene.rooms.leaf.style,1);
 for(let i=0;i<320;i++)w=act(w,"visit",i%2?"lamp":"leaf");
 assert(w.retired.length<=256);
});
