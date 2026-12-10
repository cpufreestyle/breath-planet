import test from "node:test";
import assert from "node:assert/strict";
import {createWorld,edit} from "../scripts/creation/world.js";
const {makeScenery}=await import(new URL("../scripts/creation/scenery.js",import.meta.url).href);
const {interpretGardenInstruction,applyGardenSteward}=await import(new URL("../scripts/creation/garden-steward.js",import.meta.url).href);

test("nursery rain preview stays inside leaf room, animates rain & window blossoms, preserves window on bedroom(true), and colors all 5 leaves",()=>{
  let w=createWorld("雨夜暖窗");
  w=edit(w,{id:crypto.randomUUID(),worldId:w.id,revision:w.revision,type:"create",room:"leaf"});
  w=edit(w,{id:crypto.randomUUID(),worldId:w.id,revision:w.revision,type:"renew",room:"leaf"});
  const scenery=makeScenery(()=>{});
  try{
    // Enter nursery room (not yet grown)
    scenery.show(w.scene,"leaf",null,w.seed);
    // Calling bedroom(true) must NOT strip the greenhouse nursery fixture
    scenery.bedroom(true);
    const windowGarden=scenery.group.getObjectByName("nursery-window-garden");
    assert.ok(windowGarden,"nursery window garden stays attached even when bedroom(true) is called");
    assert.equal(scenery.group.getObjectByName("nursery-rain-preview"),undefined);

    // Verify all 5 seedling leaves share the customized artMaterial (not just the 5th leaf)
    const leafArt=scenery.group.children.find((c:any)=>c.children?.some((m:any)=>m.userData?.artHit));
    assert.ok(leafArt);
    const leafMeshes=leafArt.children.filter((m:any)=>m.geometry?.type==="SphereGeometry");
    assert.equal(leafMeshes.length,5);
    const mats=new Set(leafMeshes.map((m:any)=>m.material));
    assert.equal(mats.size,1,"all 5 seedling leaves share the unified customizable artMaterial");

    // Start rain preview inside nursery room ("推演一场雨")
    const previewWorld=edit(w,{id:crypto.randomUUID(),worldId:w.id,revision:w.revision,type:"grow",room:"leaf"});
    scenery.show(previewWorld.scene,"leaf","leaf",previewWorld.seed);
    assert.equal(scenery.animated(),true,"rain preview activates animation loop");
    const rainGroup=scenery.group.getObjectByName("nursery-rain-preview");
    const previewGarden=scenery.group.getObjectByName("nursery-window-garden");
    assert.ok(rainGroup&&rainGroup.children.length>=18,"falling rain streaks appear outside nursery window");
    assert.ok(previewGarden);
    const firstShoot=previewGarden.children[2];
    const startScale=firstShoot.scale.x;
    scenery.tick(1.0);
    scenery.tick(2.4);
    assert.ok(firstShoot.scale.x>startScale+0.4,"window garden shoots grow visibly during rain preview");

    // Discard preview: original world remains untouched; city has no rain garden yet
    assert.equal(w.scene.garden,false);
    scenery.show(w.scene,null,null,w.seed);
    assert.equal(scenery.group.getObjectByName("city-rain-garden"),undefined);

    // Commit rain growth, persist JSON roundtrip, revisit city district landmark, then undo
    let committed=edit(w,{id:crypto.randomUUID(),worldId:w.id,revision:w.revision,type:"grow",room:"leaf"});
    committed=JSON.parse(JSON.stringify(committed));
    assert.equal(committed.scene.garden,true);
    scenery.show(committed.scene,null,null,committed.seed);
    assert.ok(scenery.group.getObjectByName("city-rain-garden"),"confirmed rain garden landmark is visible from city street");

    const undone=edit(committed,{id:crypto.randomUUID(),worldId:committed.id,revision:committed.revision,type:"undo",room:"leaf"});
    assert.equal(undone.scene.garden,false);
    scenery.show(undone.scene,null,null,undone.seed);
    assert.equal(scenery.group.getObjectByName("city-rain-garden"),undefined,"undo removes city garden landmark consistently");
  }finally{scenery.dispose()}
});

test("bell room applies customizable artMaterial to all 3 chime tubes",()=>{
  let w=createWorld("秋日铜声");
  w=edit(w,{id:crypto.randomUUID(),worldId:w.id,revision:w.revision,type:"create",room:"bell"});
  const scenery=makeScenery(()=>{});
  try{
    scenery.show(w.scene,"bell",null,w.seed);
    const bellArt=scenery.group.children.find((c:any)=>c.children?.some((m:any)=>m.userData?.artHit));
    assert.ok(bellArt);
    const tubes=bellArt.children.filter((m:any)=>m.geometry?.type==="CylinderGeometry");
    assert.equal(tubes.length,3);
    assert.equal(new Set(tubes.map((m:any)=>m.material)).size,1);
  }finally{scenery.dispose()}
});

test("garden steward only explains on questions and commits only on explicit confirmation",()=>{
  let w=createWorld("海湾晨光");
  w=edit(w,{id:crypto.randomUUID(),worldId:w.id,revision:w.revision,type:"create",room:"leaf"});
  const ask=applyGardenSteward("会发生什么",w,"leaf");
  assert.equal(ask.committed,false);
  assert.equal(ask.world,w);
  assert.equal(ask.intent.action,"explain");
  assert.ok(ask.intent.reply.includes("预演"));

  const confirm=applyGardenSteward("留下这次生长",w,"leaf");
  assert.equal(confirm.committed,true);
  assert.equal(confirm.world.scene.garden,true);
  assert.equal(confirm.world.revision,w.revision+1);

  const dup=interpretGardenInstruction("留下这次生长",confirm.world,"leaf");
  assert.equal(dup.commits,false);

  const undoRes=applyGardenSteward("撤销这次生长",confirm.world,"leaf");
  assert.equal(undoRes.committed,true);
  assert.equal(undoRes.world.scene.garden,false);
});
