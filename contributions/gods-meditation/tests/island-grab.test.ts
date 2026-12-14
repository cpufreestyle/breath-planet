import test from "node:test";
import assert from "node:assert/strict";
const threeModule = "three";
const { BoxGeometry, BufferAttribute, BufferGeometry, Group, InstancedMesh, Matrix4, Mesh, MeshBasicMaterial, Object3D, Scene, Quaternion, Vector3 } = await import(threeModule);
import { createIslandGrab } from "../scripts/xr/island-grab.js";
import { ISLAND_DEFAULT_SCALE, ISLAND_NATIVE_CENTER_Z } from "../scripts/xr/island-resize.js";

test("Single-hand proximity pinch picks up nearby Cat Island building/person/prop and restores cleanly in afterRender", () => {
  const stage = new Group();
  stage.position.set(0, 1.05, -1.35);
  const model = new Group();
  model.scale.setScalar(ISLAND_DEFAULT_SCALE);
  model.position.set(0, 0, -ISLAND_NATIVE_CENTER_Z * ISLAND_DEFAULT_SCALE);
  stage.add(model);
  stage.updateMatrixWorld(true);

  const cityScene = new Scene();
  const building = new Mesh(new BoxGeometry(4, 6, 4), new MeshBasicMaterial());
  building.position.set(8, 0, ISLAND_NATIVE_CENTER_Z);
  const catActor = new Mesh(new BoxGeometry(1.4, 2, 1.4), new MeshBasicMaterial());
  catActor.position.set(-12, 0, ISLAND_NATIVE_CENTER_Z);
  cityScene.add(building, catActor);

  const targets = [
    { id: "bakery", kind: "building", object: building },
    { id: "cat-1", kind: "resident", object: catActor },
  ];

  const grab = createIslandGrab({
    stage,
    model,
    getScale: () => model.scale.x,
    getTargets: () => targets,
  });

  // Compute world position right next to the building
  const buildingWorld = building.position.clone().applyMatrix4(model.matrixWorld);

  const hands = {
    left: false,
    right: true,
    leftPinch: false,
    rightPinch: false,
    leftPinchPos: new Vector3(),
    rightPinchPos: buildingWorld.clone().add(new Vector3(0.02, 0.08, 0.02)),
    leftInput: null,
    rightInput: null,
    rightRotation: new Quaternion(),
    joints: 25,
  };

  // Frame 1: Proximity hover detects "bakery" building
  const s1 = grab.update(hands, 100, { enabled: true, cityScene });
  assert.equal(s1.touching, true);
  assert.equal(s1.hoveredId, "bakery");
  assert.equal(s1.grabbing, false);

  // Frame 2: Pinch picks up the building!
  hands.rightPinch = true;
  const s2 = grab.update(hands, 130, { enabled: true, cityScene });
  assert.equal(s2.grabbing, true);
  assert.equal(s2.heldId, "bakery");

  // Turn the wrist at a fixed off-center contact. The same local point stays under the fingers.
  const contact = model.worldToLocal(hands.rightPinchPos.clone()).sub(building.position);
  hands.rightRotation.setFromAxisAngle(new Vector3(0, 1, 0), Math.PI / 2);
  for (let t=135; t<335; t+=10) grab.update(hands,t,{enabled:true,cityScene});
  grab.beforeRender(cityScene);
  const contactAfter = contact.clone().applyQuaternion(building.quaternion).add(building.position);
  assert.ok(building.quaternion.angleTo(hands.rightRotation) < 0.01);
  assert.ok(contactAfter.distanceTo(model.worldToLocal(hands.rightPinchPos.clone())) < 0.03);
  grab.afterRender();
  assert.equal(building.quaternion.w, 1);

  // Frame 3..8: Lift hand upward +25cm and sideways -> building follows hand
  hands.rightPinchPos.add(new Vector3(0.18, 0.25, 0.05));
  for (let t = 360; t <= 600; t += 40) {
    grab.update(hands, t, { enabled: true, cityScene });
  }

  const origX = building.position.x;
  const origY = building.position.y;
  const origCatY = catActor.position.y;

  grab.beforeRender(cityScene);
  assert.ok(building.position.y > origY + 4, `expected building lifted in mid-air, got y=${building.position.y}`);
  assert.ok(building.position.x > origX + 3, `expected building moved sideways, got x=${building.position.x}`);
  assert.equal(catActor.position.y, origCatY, "ungrabbed actor should stay untouched");

  grab.afterRender();
  assert.equal(building.position.x, origX);
  assert.equal(building.position.y, origY);

  // Release pinch -> building drops back to ground y=0 while keeping new XZ spot
  hands.rightPinch = false;
  for (let t = 640; t <= 1800; t += 40) {
    grab.update(hands, t, { enabled: true, cityScene });
  }
  assert.equal(grab.grabbing, false);
  grab.beforeRender(cityScene);
  assert.ok(Math.abs(building.position.y - origY) < 0.2, `expected building settled on ground, got y=${building.position.y}`);
  assert.ok(building.position.x > origX + 3, "expected building to stay at dropped XZ location");
  grab.afterRender();

  grab.dispose();
  assert.equal(grab.root.parent, null);
});

test("A real building surface takes precedence over a small target inside its shared-batch geometry", () => {
  const stage = new Group();
  const model = new Group();
  model.scale.setScalar(0.04);
  stage.add(model);
  const cityScene = new Scene();
  const building = new Group();
  const wall = new Object3D();
  wall.position.y = 2;
  building.add(wall);
  const material = new MeshBasicMaterial();
  const batch = new InstancedMesh(new BoxGeometry(5, 4, 3), material, 2);
  batch.setMatrixAt(0, new Matrix4().makeTranslation(0, 2, 0));
  const otherBuilding = new Matrix4().makeTranslation(10, 2, 0);
  batch.setMatrixAt(1, otherBuilding);
  wall.userData.xrInstance = { mesh: batch, index: 0 };
  const interiorProp = new Mesh(new BoxGeometry(0.5, 0.5, 0.5), material);
  interiorProp.position.set(2.2, 2, 0);
  cityScene.add(building, batch, interiorProp);
  const events: string[] = [];
  const grab = createIslandGrab({ stage, model, getTargets: () => [
    { object: interiorProp, id: "inside", kind: "prop" },
    { object: building, id: "building", kind: "building" },
  ], onSound: event => events.push(event) });
  const hands = {
    right: true, left: false, rightPinch: true, leftPinch: false,
    leftPinchPos: new Vector3(), leftInput: null, rightInput: null, joints: 25,
    rightPinchPos: new Vector3(0.093, 0.08, 0), rightRotation: new Quaternion(),
  };
  assert.equal(grab.update(hands, 100, { cityScene }).heldId, "building");
  const debris = model.getObjectByName("cat-island-grab-debris");
  assert.ok(debris.count > 0);
  hands.rightPinchPos.y += 0.14;
  grab.update(hands, 116, { cityScene });
  const result = new Matrix4();
  grab.beforeRender(cityScene);
  batch.getMatrixAt(1, result);
  assert.deepEqual(result.elements, otherBuilding.elements);
  batch.getMatrixAt(0, result);
  assert.ok(result.elements[13] > 2);
  grab.afterRender();
  batch.getMatrixAt(0, result);
  assert.equal(result.elements[13], 2);
  hands.rightPinch = false;
  for (let t = 132; t < 2000; t += 16) grab.update(hands, t, { cityScene });
  assert.deepEqual(events, ["grab-building", "release", "land-building"]);
  assert.equal(debris.count, 0);
  grab.dispose();
});

test("The isolated resident struggles, follows a ballistic throw, and reacts to landing", () => {
  const stage = new Group();
  const model = new Group();
  model.scale.setScalar(0.04);
  stage.add(model);
  const cityScene = new Scene();
  const resident = new Group();
  const limb = new Mesh(new BoxGeometry(0.2, 1, 0.2), new MeshBasicMaterial());
  limb.position.y = 0.5;
  resident.add(limb);
  cityScene.add(resident);
  const events: string[] = [];
  const grab = createIslandGrab({ stage, model, getTargets: () => [
    { object: resident, id: "person", kind: "person", limbs: [limb] },
  ], onSound: event => events.push(event) });
  const hands = {
    right: true, left: false, rightPinch: true, leftPinch: false,
    leftPinchPos: new Vector3(), leftInput: null, rightInput: null, joints: 25,
    rightPinchPos: new Vector3(0, 0.02, 0), rightRotation: new Quaternion(),
  };
  assert.equal(grab.update(hands, 100, { cityScene }).heldId, "person");
  for (let t = 116; t <= 196; t += 16) {
    hands.rightPinchPos.x += 0.025;
    hands.rightPinchPos.y += 0.018;
    grab.update(hands, t, { cityScene });
  }
  const neutral = new Quaternion();
  const pose = new Matrix4();
  const beforeX = grab.getObjectMatrix(resident, pose).elements[12];
  grab.beforeRender(cityScene);
  assert.ok(limb.quaternion.angleTo(neutral) > 0.1);
  grab.afterRender();
  assert.equal(limb.quaternion.angleTo(neutral), 0);

  hands.rightPinch = false;
  grab.update(hands, 212, { cityScene });
  assert.ok(grab.getObjectMatrix(resident, pose).elements[12] > beforeX + 0.1);
  for (let t = 228; !events.includes("land-person") && t <= 1300; t += 16) grab.update(hands, t, { cityScene });
  assert.deepEqual(events, ["grab-person", "release", "land-person"]);
  grab.beforeRender(cityScene);
  assert.ok(limb.quaternion.angleTo(neutral) > 0.1);
  grab.afterRender();
  assert.equal(limb.quaternion.angleTo(neutral), 0);
  for (let t = 1300; t < 2000; t += 16) grab.update(hands, t, { cityScene });
  assert.ok(grab.getObjectMatrix(resident, pose).elements[13] < 0.01);
  grab.dispose();
});
test("grab splits one indexed building, restores its source, and ignores hidden children", () => {
  const stage = new Group(), model = new Group(), cityScene = new Scene();
  stage.add(model);
  model.scale.setScalar(ISLAND_DEFAULT_SCALE);
  const district = new Group(), hidden = new Group();
  hidden.visible = false;
  cityScene.add(district, hidden);
  const geometry = new BoxGeometry(4,6,4).translate(10,3,0);
  // The source index buffer has a second draw of the same vertices.
  const draw = Array.from(geometry.index!.array);
  geometry.setIndex([...draw,...draw]);
  geometry.userData.islandGrabRanges = [{id:"inner-tower",start:0,count:draw.length}];
  const batch = new Mesh(geometry,new MeshBasicMaterial());
  const concealed = new Mesh(new BoxGeometry(2,2,2),new MeshBasicMaterial());
  concealed.position.set(10,3,0);
  hidden.add(concealed);
  district.add(batch);
  const grab=createIslandGrab({stage,model,getTargets:()=>[{id:"hidden",kind:"building",object:concealed}]});
  const hands = {left:false,right:true,leftPinch:false,rightPinch:false,leftPinchPos:new Vector3(),rightPinchPos:model.localToWorld(new Vector3(10,3,0)),leftInput:null,rightInput:null,rightRotation:new Quaternion(),joints:25};
  assert.equal(grab.update(hands,100,{cityScene}).hoveredId,"inner-tower");
  hands.rightPinch=true;
  assert.equal(grab.update(hands,120,{cityScene}).heldId,"inner-tower");
  const picked=district.getObjectByName("grab:inner-tower");
  assert.ok(picked);
  assert.equal(batch.geometry.drawRange.count,draw.length);
  assert.deepEqual(Array.from(batch.geometry.index!.array).slice(0,draw.length),draw);
  hands.rightPinchPos.y+=.20;
  hands.rightRotation.setFromAxisAngle(new Vector3(0,1,0),Math.PI/2);
  for(let t=160;t<=400;t+=40)grab.update(hands,t,{cityScene});
  grab.beforeRender(cityScene);
  assert.ok(picked.position.y>8);
  assert.ok(picked.quaternion.angleTo(hands.rightRotation)<.02);
  assert.equal(batch.position.y,0);
  grab.afterRender();
  grab.dispose();
  assert.equal(batch.geometry,geometry);
  assert.equal(picked.parent,null);
});

test("a gondola leaves its animated slot, lands, and its neighbors stay put", () => {
  const stage = new Group(), model = new Group(), cityScene = new Scene();
  stage.add(model);model.scale.setScalar(ISLAND_DEFAULT_SCALE);
  const cable = new InstancedMesh(new BoxGeometry(1,1,1),new MeshBasicMaterial(),2);
  cable.name="leisure-cable-gondolas";
  const first=new Matrix4().makeTranslation(4,12,8),second=new Matrix4().makeTranslation(15,12,8);
  cable.setMatrixAt(0,first);cable.setMatrixAt(1,second);cityScene.add(cable);
  const grab=createIslandGrab({stage,model});
  const hands={left:false,right:true,leftPinch:false,rightPinch:false,leftPinchPos:new Vector3(),rightPinchPos:model.localToWorld(new Vector3(4,12,8)),leftInput:null,rightInput:null,rightRotation:new Quaternion(),joints:25};
  grab.update(hands,100,{cityScene});
  hands.rightPinch=true;
  assert.equal(grab.update(hands,120,{cityScene}).heldId,"leisure-cable-gondolas-1");
  first.makeTranslation(-5,12,8);
  cable.setMatrixAt(0,first); // Original route advances while the cabin is held.
  hands.rightPinchPos.x+=.12;
  for(let t=160;t<=400;t+=40)grab.update(hands,t,{cityScene});
  const rendered=new Matrix4();
  grab.beforeRender(cityScene);
  cable.getMatrixAt(0,rendered);
  assert.ok(rendered.elements[12]>7);
  cable.getMatrixAt(1,rendered);
  assert.deepEqual(rendered.elements,second.elements);
  grab.afterRender();
  cable.getMatrixAt(0,rendered);
  assert.deepEqual(rendered.elements,first.elements);
  hands.rightPinch=false;
  for(let t=440;t<=2200;t+=40)grab.update(hands,t,{cityScene});
  grab.beforeRender(cityScene);
  cable.getMatrixAt(0,rendered);
  assert.ok(Math.abs(rendered.elements[13]-.7)<.05,"gondola lands above the island surface");
  grab.afterRender();
  grab.dispose();
});
test("a rail loop only wins contact near its actual triangles", () => {
  const stage=new Group(), model=new Group(), cityScene=new Scene();
  stage.add(model);model.scale.setScalar(ISLAND_DEFAULT_SCALE);
  const rails=new BufferGeometry().setAttribute("position",new BufferAttribute(new Float32Array([
    -8,5,-4,-8,5,4,-7.5,5,0,
    8,5,-4,8,5,4,7.5,5,0
  ]),3));
  rails.userData.islandGrabRanges=[{id:"rail:test",start:0,count:6}];
  cityScene.add(new Mesh(rails,new MeshBasicMaterial()));
  const person=new Mesh(new BoxGeometry(1,1,1),new MeshBasicMaterial());
  person.position.set(0,4,0);cityScene.add(person);
  const grab=createIslandGrab({stage,model,getTargets:()=>[{id:"inside-loop",kind:"resident",object:person}]});
  const hands={left:false,right:true,leftPinch:false,rightPinch:false,leftPinchPos:new Vector3(),rightPinchPos:model.localToWorld(new Vector3(0,5,0)),leftInput:null,rightInput:null,rightRotation:new Quaternion(),joints:25};
  assert.equal(grab.update(hands,100,{cityScene}).hoveredId,"inside-loop");
  hands.rightPinchPos.copy(model.localToWorld(new Vector3(-7.75,5,0)));
  hands.rightPinch=true;
  assert.equal(grab.update(hands,120,{cityScene}).heldId,"rail:test");
  grab.dispose();
});
