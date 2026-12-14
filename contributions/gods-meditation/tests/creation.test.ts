import {test} from "node:test";
import assert from "node:assert/strict";
import {createWorld,edit} from "../scripts/creation/world.js";
test("world commands preserve identity, reversibility and independent seeds",()=>{
 let w=createWorld("雨夜暖窗",2);
 const dispatch=(type:string,room="lamp",value?:any)=>{
   const c={worldId:w.id,type,room,value,id:crypto.randomUUID(),revision:w.revision};
   const old=w;w=edit(w,c);assert.equal(edit(w,c),w);assert.throws(()=>edit(w,{...c,id:crypto.randomUUID()}));
   assert.notEqual(old.revision,w.revision);
 };
 dispatch("renew");dispatch("rotate");dispatch("image","lamp","builtin:1");dispatch("grow");
 assert(w.scene.street);const light=structuredClone(w.scene);
 dispatch("remove");assert(!w.scene.street);dispatch("undo");assert.deepEqual(w.scene,light);dispatch("redo");assert(!w.scene.street);
 for(const room of ["bell","film","leaf"]){dispatch("create",room);dispatch("music",room,"builtin:2")}
 dispatch("grow","leaf");assert(w.scene.garden);dispatch("building","leaf",0);dispatch("undo");assert.equal(w.scene.buildings.greenhouse,1);
 assert.equal(createWorld("海湾晨光").scene.rooms.lamp.style,0);
});
