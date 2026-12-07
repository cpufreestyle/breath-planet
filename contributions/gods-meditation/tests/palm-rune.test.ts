import test from "node:test";
import assert from "node:assert/strict";
const threeModule:string="three";
const {BoxGeometry,Group,Mesh,MeshBasicMaterial,Scene,Vector3}=await import(threeModule);
const {createDivineWorld}=await import(new URL("../scripts/xr/divine-world.js",import.meta.url).href);
const {createDivineInput}=await import(new URL("../scripts/xr/divine-input.js",import.meta.url).href);

function streetFixture(){
  const scene=new Scene();
  const house=new Mesh(new BoxGeometry(6,9,5),new MeshBasicMaterial());
  house.position.set(-18,4.5,-10);
  const postbox=new Group();postbox.position.set(2,0,3);
  const person=new Group();person.position.set(5,0,4);
  scene.add(house,postbox,person);
  const targets=[
    {kind:"building",id:"clock",object:house},
    {kind:"prop",propType:"postbox",id:"postbox-1",object:postbox,radius:.65},
    {kind:"person",id:"courier",object:person,radius:.65}
  ];
  const previous=Object.getOwnPropertyDescriptor(globalThis,"meditationCity");
  Object.defineProperty(globalThis,"meditationCity",{configurable:true,value:{xrTargets:()=>targets}});
  const world=createDivineWorld(new Group(),scene);
  let stamp=0;
  function frame(step=100,inspect?:()=>void){
    stamp+=step;world.frame(stamp);inspect?.();world.afterFrame();
  }
  frame();
  return {world,scene,house,postbox,person,frame,dispose(){
    world.dispose();house.geometry.dispose();house.material.dispose();
    if(previous)Object.defineProperty(globalThis,"meditationCity",previous);
    else Reflect.deleteProperty(globalThis,"meditationCity");
  }};
}

test("air-drawn rune charges with 1 or 2 fingers, launches comet onto street, triggers distance-ordered chain reaction and undoes cleanly",()=>{
  const {world,scene,postbox,person,frame,dispose}=streetFixture();
  try{
    const origPostbox=postbox.matrix.clone(),origPerson=person.matrix.clone();
    // Draw a glowing fluid rune in midair using 2 fingers
    assert.equal(world.status.runePhase,"idle");
    for(let i=0;i<6;i++){
      const angle=i*Math.PI/3;
      world.traceRune(new Vector3(Math.cos(angle)*3.5,14+Math.sin(angle)*2.2,Math.sin(angle)*3.5),2);
      frame(30);
    }
    assert.equal(world.status.runePhase,"armed");
    const fxMesh=scene.getObjectByName("divine-palm-rune-fx");
    assert.ok(fxMesh&&fxMesh.count>0,"fluid air-rune drawing emits glowing particles");

    // Aim at open street ground near postbox (not hitting the distant building)
    const aimed=world.aim(new Vector3(0,18,12),new Vector3(0,-18,-12).normalize(),"palm");
    assert.ok(aimed);
    assert.equal(aimed.kind,"street");

    // Launch comet palm strike consuming the armed rune
    assert.ok(world.cast("palm"));
    assert.equal(world.status.runePhase,"idle");

    // During comet descent (~120ms), comet is flying and impact hasn't hit yet
    frame(120);
    const impactGroup=scene.getObjectByName("palm-comet-impact");
    assert.ok(impactGroup);

    // After touchdown (age=0.32s, waveR~1.3), neither postbox (dist 3.6) nor person (dist 6.4) has moved yet
    let postboxAtEarly=false,personAtEarly=false;
    frame(200,()=>{
      postboxAtEarly=!postbox.matrix.equals(origPostbox);
      personAtEarly=!person.matrix.equals(origPerson);
    });
    assert.equal(postboxAtEarly,false,"postbox waits for shockwave arrival");
    assert.equal(personAtEarly,false,"further actor waits for shockwave arrival");

    // At age=0.48s (waveR~4.84), near postbox (3.6) reacts BEFORE further person (6.4)
    let postboxMovedMid=false,personMovedMid=false;
    frame(160,()=>{
      postboxMovedMid=!postbox.matrix.equals(origPostbox);
      personMovedMid=!person.matrix.equals(origPerson);
    });
    assert.ok(postboxMovedMid,"near postbox reacts first as shockwave reaches dist 3.6");
    assert.equal(personMovedMid,false,"further actor at dist 6.4 has not reacted yet");

    // At age=0.90s (waveR~14.1), further actor and downstreet wind chime now react
    let personMovedLate=false;
    frame(420,()=>{
      if(!person.matrix.equals(origPerson))personMovedLate=true;
    });
    assert.ok(personMovedLate,"further street actor reacts as shockwave propagates");

    const envelopes=scene.getObjectByName("palm-chain-envelopes");
    const windChime=scene.getObjectByName("palm-chain-windchime");
    assert.ok(envelopes&&envelopes.visible,"envelopes flip up in near shockwave");
    assert.ok(windChime,"wind chime exists downstreet");
    const chimePivot=windChime.children[2];
    assert.ok(Math.abs(chimePivot.rotation.z)>0.01,"downstreet wind chime sways when wave arrives");

    // Smoke & ember pool active over scorched pit
    assert.ok(fxMesh.count>0,"smoke and embers rise from scorched crater");

    // Complete undo restores everything with zero residuals
    assert.equal(world.undo(),true);
    frame(100);
    assert.equal(world.status.effects,0);
    assert.equal(scene.getObjectByName("palm-comet-impact"),undefined);
    assert.equal(fxMesh.count,0);
    assert.ok(postbox.matrix.equals(origPostbox));
    assert.ok(person.matrix.equals(origPerson));
  }finally{dispose()}
});

test("ten consecutive street comet-palm casts and undos leave zero residual objects or particles",()=>{
  const {world,scene,frame,dispose}=streetFixture();
  try{
    const fxMesh=scene.getObjectByName("divine-palm-rune-fx");
    const actionMesh=scene.getObjectByName("divine-action-particles");
    for(let i=0;i<10;i++){
      const aimed=world.aim(new Vector3(i-5,18,12),new Vector3(0,-18,-12).normalize(),"palm");
      assert.ok(aimed);
      assert.ok(world.cast("palm"));
      frame(400);
      assert.equal(world.undo(),true);
      frame(50);
    }
    assert.equal(world.status.effects,0);
    assert.equal(scene.getObjectByName("palm-comet-impact"),undefined);
    assert.equal(fxMesh.count,0);
    assert.equal(actionMesh.count,0);
  }finally{dispose()}
});

test("divine-input detects 1-finger and 2-finger air rune drawing and open-palm push launch",()=>{
  const point=(x=0,y=0,z=0)=>({x,y,z});
  const joints=new Map<string,{x:number;y:number;z:number}>();
  const hand={targetRayMode:"tracked-pointer",handedness:"right",targetRaySpace:{},gripSpace:{},hand:{get:(k:string)=>k}};
  const pose={position:point(0,1.2,0),orientation:{x:0,y:0,z:0,w:1}};
  const frame={
    session:{inputSources:[hand],visibilityState:"visible"},
    getViewerPose:()=>({transform:pose}),
    getPose:()=>({transform:pose}),
    getJointPose:(k:string)=>joints.has(k)?{transform:{position:joints.get(k)}}:null
  };
  const drawn:number[]=[];
  let stops=0,palms=0;
  const input=createDivineInput({
    aim:()=>{},begin:()=>false,move:()=>{},end:()=>{},
    runeDraw:(_tip:unknown,fingers:number)=>{drawn.push(fingers)},
    runeStop:()=>{stops++},
    palm:()=>{palms++;return true}
  });
  function setPose(opts:{index:boolean;middle:boolean;ring:boolean;pinky:boolean;y?:number;z?:number}){
    const y=opts.y??1.2,z=opts.z??0;
    joints.set("wrist",point(0,y,z));
    joints.set("index-finger-phalanx-proximal",point(-.025,y,z-.035));
    joints.set("pinky-finger-phalanx-proximal",point(.025,y,z-.035));
    joints.set("thumb-tip",point(-.06,y,z-.05));
    const map:Record<string,boolean>={index:opts.index,middle:opts.middle,ring:opts.ring,pinky:opts.pinky};
    for(const [i,f] of ["index","middle","ring","pinky"].entries()){
      const x=-.025+i*.016;
      joints.set(f+"-finger-phalanx-intermediate",point(x,y,z-.075));
      joints.set(f+"-finger-tip",point(x,y,map[f]?z-.14:z-.05));
    }
  }
  // 1-finger draw
  setPose({index:true,middle:false,ring:false,pinky:false});
  input.update(frame,{},0,true);
  assert.deepEqual(drawn,[1]);
  // 2-finger draw
  setPose({index:true,middle:true,ring:false,pinky:false});
  input.update(frame,{},30,true);
  assert.deepEqual(drawn,[1,2]);
  // Open palm stops rune drawing and pushes downward/forward to launch
  setPose({index:true,middle:true,ring:true,pinky:true,y:1.2,z:0});
  input.update(frame,{},60,true);
  assert.equal(stops,1);
  setPose({index:true,middle:true,ring:true,pinky:true,y:1.2,z:0});
  input.update(frame,{},180,true);
  setPose({index:true,middle:true,ring:true,pinky:true,y:1.11,z:-.09});
  input.update(frame,{},240,true);
  assert.equal(palms,1);
});
