import test from "node:test";
import assert from "node:assert/strict";
const threeModule:string="three";
const {BoxGeometry,Group,Mesh,MeshBasicMaterial,Scene,Vector3,Matrix4}=await import(threeModule);
const {createDivineWorld}=await import(new URL("../scripts/xr/divine-world.js",import.meta.url).href);

function fixture(){
  const scene=new Scene(),person=new Group(),house=new Mesh(new BoxGeometry(6,9,5),new MeshBasicMaterial());
  house.position.set(-12,4.5,-4);person.position.set(8,0,3);scene.add(house,person);
  const targets=[{kind:"person",id:"courier",object:person},{kind:"building",id:"clock",object:house}];
  const previous=Object.getOwnPropertyDescriptor(globalThis,"meditationCity");
  Object.defineProperty(globalThis,"meditationCity",{configurable:true,value:{xrTargets:()=>targets}});
  const world=createDivineWorld(new Group(),scene);
  let stamp=0;
  function frame(step=100,inspect?:()=>void){
    stamp+=step;world.frame(stamp);inspect?.();world.afterFrame();
  }
  frame();
  return {world,scene,house,person,frame,dispose(){
    world.dispose();house.geometry.dispose();house.material.dispose();
    if(previous)Object.defineProperty(globalThis,"meditationCity",previous);
    else Reflect.deleteProperty(globalThis,"meditationCity");
  }};
}

for(const kind of ["wind","orbit","bell"]){
  test(kind+" offers two distinct verdicts, restores the original actor and frees its props",()=>{
    const {world,scene,house,person,frame,dispose}=fixture();
    try{
      for(const verdict of ["press","pardon"]){
        const actor=kind==="bell"?house:person,original=actor.matrix.clone();
        assert.equal(world.startTrial(kind,"missing"),false);
        assert.equal(world.startTrial(kind),true);
        assert.equal(world.status.trial.targetId,kind==="bell"?"clock":"courier");
        assert.equal(world.startTrial("wind"),false);
        assert.equal(world.decideTrial(verdict),false);
        const rig=scene.getObjectByName("trial-"+kind);
        assert.ok(rig);
        type Prop={isMesh:boolean,geometry:EventTarget,material:EventTarget};
        const meshes:Prop[]=[];rig.traverse((o:Prop)=>{if(o.isMesh)meshes.push(o)});
        const geometries=new Set(meshes.map(m=>m.geometry));
        const materials=new Set(meshes.map(m=>m.material));
        let released=0;for(const asset of [...geometries,...materials])asset.addEventListener("dispose",()=>released++);
        for(let i=0;i<130;i++)frame();
        assert.equal(world.status.trial.phase,"choice");
        assert.equal(world.decideTrial("unknown"),false);
        assert.equal(world.decideTrial(verdict),true);
        assert.equal(world.decideTrial(verdict),false);
        let moved=false;
        for(let i=0;i<31;i++)frame(100,()=>{if(!actor.matrix.equals(original))moved=true});
        assert.ok(moved);
        assert.equal(world.status.trial,null);assert.equal(world.status.effects,0);
        assert.equal(world.status.lastAction,"trial-complete");
        assert.equal(scene.getObjectByName("trial-"+kind),undefined);
        assert.equal(released,geometries.size+materials.size);
        assert.ok(actor.matrix.equals(original));
      }
    }finally{dispose()}
  });
}
test("undo, cancellation, lost targets and session exit clear the current trial",()=>{
  const {world,scene,person,frame,dispose}=fixture();
  try{
    assert.equal(world.startTrial("wind","clock"),false);
    assert.ok(world.startTrial("wind","courier"));frame();
    assert.ok(world.undo());assert.equal(world.status.undos,1);assert.equal(world.status.trial,null);
    assert.ok(world.startTrial("orbit","courier"));
    person.visible=false;frame();assert.equal(world.status.trial,null);person.visible=true;
    assert.ok(world.startTrial("bell","clock"));for(let i=0;i<12;i++)frame();
    assert.ok(world.decideTrial("pardon"));frame();
    assert.ok(world.cancelTrial());assert.equal(world.cancelTrial(),false);
    assert.ok(world.startTrial("wind","courier"));world.reset();
    assert.equal(world.status.trial,null);assert.ok(world.startTrial("bell","clock"));
  }finally{dispose()}
  assert.equal(scene.getObjectByName("divine-session-effects"),undefined);
});

test("palm and court verdicts stage colored bursts and clear pending particles on withdrawal",()=>{
  const {world,scene,person,frame,dispose}=fixture();
  try{
    const batch=scene.getObjectByName("divine-action-particles");
    const aim=()=>world.aim(new Vector3(-12,16,10),new Vector3(0,-11,-14).normalize(),"palm");
    assert.ok(aim());
    assert.ok(world.cast("palm"));
    frame(100);assert.equal(batch.count,24);
    frame(102);assert.ok(batch.count>=65);
    frame(100);assert.ok(batch.count>=100);
    assert.ok(world.undo());assert.equal(batch.count,0);
    frame(100);assert.equal(batch.count,0);
    for(let i=0;i<8;i++){assert.ok(aim());assert.ok(world.cast("palm"))}
    frame(310);assert.ok(batch.count>=100&&batch.count<=128);
    world.reset();frame(400);assert.equal(batch.count,0);

    for(const verdict of ["press","pardon"]){
      assert.ok(world.startTrial("orbit","courier"));
      for(let i=0;i<10;i++)frame();
      assert.ok(world.decideTrial(verdict));
      frame(100);assert.equal(batch.count,20);
      frame(210);assert.ok(batch.count>50);
      assert.ok(batch.instanceColor.getX(0)>0);
      const matrix=new Matrix4();
      batch.getMatrixAt(0,matrix);
      assert.ok(new Vector3().setFromMatrixPosition(matrix).distanceTo(person.position)<8);
      frame(1300);assert.equal(batch.count,0);
      assert.ok(world.cancelTrial());frame(200);assert.equal(batch.count,0);
    }
  }finally{dispose()}
});

test("expired ephemerals self-clean without zombie undo or evicting persistent palms",()=>{
  const {world,house,frame,dispose}=fixture();
  try{
    const aim=(mode:string)=>world.aim(new Vector3(-12,16,10),new Vector3(0,-11,-14).normalize(),mode);
    assert.ok(aim("palm"));assert.ok(world.cast("palm"));
    frame(500);
    assert.equal(world.status.effects,1);
    for(let i=0;i<9;i++){
      assert.ok(aim("spring"));assert.ok(world.cast("spring"));
      frame(400);
      let composedScaleY=1;
      frame(200,()=>{const s=new Vector3();s.setFromMatrixScale(house.matrix);composedScaleY=s.y});
      assert.ok(composedScaleY<0.6,"spring over crushed building should compose instead of snapping to full height");
      frame(3500);
    }
    assert.equal(world.status.effects,1);
    assert.equal(world.undo(),true);
    assert.equal(world.status.effects,0);
    assert.equal(world.undo(),false);
  }finally{dispose()}
});
