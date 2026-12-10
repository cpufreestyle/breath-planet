import {test} from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import vm from "node:vm";

// Run actual storage module against explicit browser adapters. No emulator/network used.
const source=readFileSync(new URL("../scripts/creation/storage.js",import.meta.url),"utf8");
function fixture(hosted=false){
 let disk:string|null=null,tail=Promise.resolve(),writes=0,failWrite=false;
 const responses:any[]=[];const requests:any[]=[];
 const context:any={location:{hash:hosted?"#test-session":"",port:hosted?"18743":"8080"},
  indexedDB:{open:()=>({})},
  localStorage:{getItem:()=>disk,setItem:(_k:string,v:string)=>{if(failWrite)throw Error("quota");disk=v;writes++;}},
  navigator:{locks:{request:(_key:string,fn:any)=>{const run=tail.then(fn);tail=run.catch(()=>{});return run;}}},
  fetch:async(...args:any[])=>{requests.push(args);const r=responses.shift();if(r instanceof Error)throw r;return r;},
  URL,crypto,Blob,console};
 vm.runInNewContext(source.replace(/export /g,"")+"\nthis.api={loadCatalog,saveCatalog};",context);
 return {api:context.api,responses,requests,read:()=>disk,writes:()=>writes,setDisk:(s:string)=>{disk=s},fail:()=>{failWrite=true}};
}
test("ST01 local concurrent writes use one CAS winner",async()=>{
 const f=fixture(),old=await f.api.loadCatalog();
 const r=await Promise.allSettled([f.api.saveCatalog(old,{a:{}}),f.api.saveCatalog(old,{b:{}})]);
 assert.equal(r.filter(x=>x.status==="fulfilled").length,1);assert.equal(f.writes(),1);
});
test("ST02 local quota error preserves disk and rejects save",async()=>{
 const f=fixture(),old=await f.api.loadCatalog();f.fail();
 await assert.rejects(f.api.saveCatalog(old,{}));assert.equal(f.read(),null);
});
test("ST03 hosted conflict sends session header and does not write fallback disk",async()=>{
 const f=fixture(true);f.responses.push({ok:false,status:409});
 await assert.rejects(f.api.saveCatalog({version:0},{}));
 assert.equal(f.requests[0][1].headers["X-World-Session"],"test-session");assert.equal(f.writes(),0);
});
test("ST04 hosted payload is ASCII for byte-counted reader",async()=>{
 const f=fixture(true);f.responses.push({ok:true,json:async()=>({version:1})});
 await f.api.saveCatalog({version:0},{title:"雨夜🌧️"});
 const body=f.requests[0][1].body;assert(/^[\x00-\x7f]*$/.test(body));
 assert.equal(JSON.parse(body).catalog.title,"雨夜🌧️");
});
test("ST05 local corrupted revision is not silently advanced",async()=>{
 for(const version of [-1,1.5,"0",Number.MAX_SAFE_INTEGER]){
  const f=fixture();f.setDisk(JSON.stringify({version,legacy:0,catalog:{}}));
  // Load may reject; if accepted, save must reject before altering persisted state.
  let previous:any;try{previous=await f.api.loadCatalog()}catch{continue}
  await assert.rejects(f.api.saveCatalog(previous,{}),String(version));assert.equal(f.writes(),0);
 }
});
test("ST06 hosted success requires an advancing valid revision receipt",async()=>{
 for(const reply of [{},{version:0},{version:"1"},{version:-1}]){
  const f=fixture(true);f.responses.push({ok:true,json:async()=>reply});
  await assert.rejects(f.api.saveCatalog({version:0},{}),JSON.stringify(reply));
 }
});
test("ST07 non-UUID URL hash stays local and save works without navigator.locks",async()=>{
 let disk:string|null=null,writes=0;
 const context:any={location:{hash:"#section",port:"18764"},
  indexedDB:{open:()=>({})},
  localStorage:{getItem:()=>disk,setItem:(_k:string,v:string)=>{disk=v;writes++}},
  navigator:{},
  fetch:async()=>{throw Error("should not fetch hosted state")},
  URL,crypto,Blob,console};
 vm.runInNewContext(source.replace(/export /g,"")+"\nthis.api={loadCatalog,saveCatalog};",context);
 const loaded=await context.api.loadCatalog();
 const saved=await context.api.saveCatalog(loaded,{demo:{}});
 assert.equal(saved.version,1);assert.equal(writes,1);
});
