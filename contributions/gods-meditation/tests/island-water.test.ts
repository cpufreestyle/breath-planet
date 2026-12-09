import test from "node:test";
import assert from "node:assert/strict";
const threeModule="three",waterModule="../scripts/xr/island-water.js";
const {Group,Mesh,MeshStandardMaterial,PlaneGeometry,Vector3}=await import(threeModule);
const {createIslandWater}=await import(waterModule);

function plane(name:string,span:number,y:number){
 const geo=new PlaneGeometry(span,span);
 geo.rotateX(-Math.PI/2);
 geo.translate(0,y,0);
 const node=new Mesh(geo,new MeshStandardMaterial());
 node.name=name;
 return node;
}

test("water keeps original geometry and masks the dry quay; scaled finger swipes create bounded ripples",()=>{
 const stage=new Group(),city=new Group();
 stage.scale.setScalar(.1);
 stage.position.set(1,1,-1);
 stage.rotation.y=.55;
 stage.add(city);
 const estuary=plane("estuary",200,-1.02),quay=plane("quay",40,.2);
 city.add(estuary,quay);
 const material=estuary.material;
 const splash:{speed:number;strength:number;position:{x:number}}[]=[];
 const water=createIslandWater(city,{onSplash:(event:(typeof splash)[number])=>splash.push(event)});
 const source={hand:{get:()=>({})}};
 const position=new Vector3();
 const frame={session:{visibilityState:"visible",inputSources:[source]},getJointPose:()=>({transform:{position}})};
 function sample(t:number,x:number,y=-1.02,z=40){
   position.set(x,y,z).applyMatrix4(city.matrixWorld);
   water.update(frame,{},t);
 }
 assert.equal(water.heightAt(0,0),null);
 assert.equal(water.heightAt(0,40),-1.02);
 assert.equal(water.heightAt(0,150),null);
 assert.notEqual(estuary.material,material);
 assert.equal(estuary.material.transparent,false);
 sample(0,0,-1.02,0);
 assert.equal(water.status.disturbances,0);
 sample(200,2);
 assert.equal(water.status.contactCount,1);
 assert.equal(water.status.activeRipples,1);
 sample(300,2.05);
 sample(380,3.05);
 assert.equal(water.status.disturbances,2);
 assert.ok(splash[1].speed>.9);
 assert.ok(splash[1].strength>splash[0].strength);
 assert.ok(Math.abs(splash[1].position.x-3.05)<1e-8);
 frame.session.inputSources=[];
 water.update(frame,{},2300);
 assert.equal(water.status.contacts,0);
 assert.equal(water.status.activeRipples,0);
 water.dispose();
 assert.equal(estuary.material,material);
});

test("existing vessels make bounded stern wakes only while their hulls travel",()=>{
 const city=new Group(),boat=new Group(),original=plane("estuary",200,-1.02);
 boat.name="Passenger ferry";
 boat.position.z=25;
 city.add(original,boat);
 const water=createIslandWater(city);
 water.update(null,{},100);
 assert.equal(water.status.boats,1);
 assert.equal(water.status.activeWakes,0);
 boat.position.x=.11;
 boat.rotation.y=Math.PI/2;
 water.update(null,{},200);
 assert.equal(water.status.activeWakes,1);
 water.update(null,{},300);
 assert.equal(water.status.activeWakes,0);
 boat.position.y=.25;
 water.update(null,{},400);
 assert.equal(water.status.activeWakes,0);
 water.dispose();
});

test("a finger wave lifts a nearby boat for the render and leaves the navigation pose intact",()=>{
 const city=new Group(),boat=new Group(),streets=new Group();
 boat.name="Green skiff";boat.position.set(1.2,-.9,15);
 streets.name="District streets";
 streets.add(plane("road",5,.2));
 city.add(plane("estuary",200,-1.02),boat,streets);
 const water=createIslandWater(city);
 assert.equal(water.heightAt(0,0),null);
 const frame={session:{inputSources:[{hand:{get:()=>({})}}]},getJointPose:()=>({transform:{position:new Vector3(0,-1.02,15)}})};
 water.update(frame,{},1000);
 water.update(frame,{},1360);
 water.beforeRender?.();
 assert.equal(water.status.rockingBoats,1);
 assert.notEqual(boat.position.y,-.9);
 water.afterRender?.();
 assert.equal(boat.position.y,-.9);
 assert.equal(boat.rotation.z,0);
 water.dispose();
});
