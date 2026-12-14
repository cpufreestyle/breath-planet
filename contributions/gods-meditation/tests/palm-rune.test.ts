import test from "node:test";
import assert from "node:assert/strict";
const threeModule:string="three";
const {BoxGeometry,BufferGeometry,Float32BufferAttribute,Group,Mesh,MeshBasicMaterial,MeshStandardMaterial,Scene,Vector3}=await import(threeModule);
const {createDivineWorld}=await import(new URL("../scripts/xr/divine-world.js",import.meta.url).href);
const {createDivineInput}=await import(new URL("../scripts/xr/divine-input.js",import.meta.url).href);

function streetFixture(onPalmImpact?:(impact:{collapse:boolean;combined:boolean})=>void){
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
  const world=createDivineWorld(new Group(),scene,{onPalmImpact});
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

test("air rune drawing still supports one or two fingers before a locked downward palm",()=>{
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
    joints.set("thumb-phalanx-distal",point(-.044,y,z-.036));
    joints.set("thumb-phalanx-proximal",point(-.026,y,z-.020));
    const map:Record<string,boolean>={index:opts.index,middle:opts.middle,ring:opts.ring,pinky:opts.pinky};
    for(const [i,f] of ["index","middle","ring","pinky"].entries()){
      const x=-.025+i*.016;
      joints.set(f+"-finger-phalanx-proximal",point(x,y,z-.035));
      joints.set(f+"-finger-phalanx-distal",point(x,y,z-.111));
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
  // Open palm stops rune drawing, then dwells before a downward strike.
  setPose({index:true,middle:true,ring:true,pinky:true,y:1.2,z:0});
  input.update(frame,{},60,true);
  assert.equal(stops,1);
  setPose({index:true,middle:true,ring:true,pinky:true,y:1.2,z:0});
  for(let t=160;t<=3060;t+=100)input.update(frame,{},t,true);
  setPose({index:true,middle:true,ring:true,pinky:true,y:1.11,z:-.02});
  input.update(frame,{},3120,true);
  assert.equal(palms,1);
});

test("palm inflow follows the tracked position and building impact sounds once at touchdown",()=>{
  const impact:boolean[]=[];
  const {world,scene,house,frame,dispose}=streetFixture(({collapse})=>impact.push(collapse));
  try{
    world.palmFocus(new Vector3(1,2,3),.8,false);
    const inflow=scene.getObjectByName("divine-palm-inflow");
    assert.ok(inflow?.visible);
    assert.deepEqual(inflow.position.toArray(),[1,2,3]);
    world.palmFocus(null,0,false);
    assert.equal(inflow.visible,false);
    const above=new Vector3(house.position.x,11,house.position.z);
    assert.equal(world.aim(above,new Vector3(0,-1,0),"palm").kind,"building");
    assert.ok(world.cast("palm"));
    frame(120);
    assert.deepEqual(impact,[]);
    frame(180);
    frame();
    assert.deepEqual(impact,[true]);
    assert.ok(world.undo());
    frame();
    assert.deepEqual(impact,[true]);
  }finally{dispose()}
});

test("both hands independently draw their held contour; a cast copies the initiating contour into flight",()=>{
  const {world,scene,frame,dispose}=streetFixture();
  try{
    const sources=[{handedness:"left"},{handedness:"right"}];
    const points=[new Vector3(-3,9,0),new Vector3(3,9,0)];
    const outlines=points.map(point=>[
      point.clone().add(new Vector3(-.3,0,1)),point.clone().add(new Vector3(.6,0,.25)),
      point.clone().add(new Vector3(.2,0,-.4)),point.clone().add(new Vector3(-.6,0,-.4))
    ]);
    for(let i=0;i<2;i++){
      world.palmFocus(points[i],0,false,sources[i]);
      assert.ok(scene.getObjectByName("divine-palm-inflow-"+sources[i].handedness).visible);
      assert.equal(scene.getObjectByName("divine-palm-outline-"+sources[i].handedness).visible,false);
      world.palmFocus(points[i],1,true,sources[i],outlines[i]);
      assert.ok(scene.getObjectByName("divine-palm-outline-"+sources[i].handedness).visible);
    }
    world.aim(points[0],new Vector3(0,-1,0),"palm");
    assert.ok(world.cast("palm",{source:sources[0]}));
    const launched=scene.getObjectByName("divine-palm-falling-outline");
    assert.deepEqual(launched.position.toArray(),points[0].toArray());
    assert.deepEqual(Array.from(launched.geometry.attributes.position.array),
      Array.from(scene.getObjectByName("divine-palm-outline-left").geometry.attributes.position.array));
    world.palmFocus(null,0,false,sources[0]);
    assert.equal(scene.getObjectByName("divine-palm-outline-left").visible,false);
    assert.ok(scene.getObjectByName("divine-palm-outline-right").visible);
    frame(120);
    assert.ok(launched.position.y<points[0].y);
    frame(200);
    assert.equal(launched.visible,false);
    world.reset();
    assert.equal(scene.getObjectByName("divine-palm-outline-right"),undefined);
  }finally{dispose()}
});

for(const {side,gap,combined} of [
  {side:"right",gap:350,combined:true},
  {side:"right",gap:351,combined:false},
  {side:"left",gap:100,combined:false}
]){
  test("impact pairing keeps one shared cloud only for opposite hands within 350 ms "+side+" "+gap,()=>{
    const strikes:boolean[]=[];
    const {world,scene,frame,dispose}=streetFixture((event:{combined?:boolean})=>strikes.push(!!event.combined));
    try{
      const cast=(handedness:string,x:number)=>{
        world.aim(new Vector3(x,18,3),new Vector3(0,-1,0),"palm");
        assert.ok(world.cast("palm",{source:{handedness}}));
      };
      cast("left",-2);
      frame(gap);
      cast(side,3);
      frame(550);
      assert.deepEqual(strikes,[false,combined]);
      assert.equal(world.status.palmCloud,combined?"combined":"single");
      assert.equal(world.status.palmClouds,combined?1:2);
      assert.ok(world.undo());
      frame(100);
      assert.equal(world.status.palmCloud,"single");
      assert.equal(world.status.palmClouds,1);
      assert.ok(world.undo());
      frame(100);
      assert.equal(world.status.palmCloud,null);
      assert.equal(scene.getObjectByName("palm-mushroom-and-ruins-smoke").count,0);
    }finally{dispose()}
  });
}

test("a single palm ruins distant authored buildings and the merged skyline while preserving the road",()=>{
  const {world,scene,house,frame,dispose}=streetFixture();
  const material=new MeshStandardMaterial(), geometry=new BoxGeometry(9,26,8).translate(43,13,0);
  const skyline=new Mesh(geometry,material);
  skyline.name="skyline-supertalls-body";
  const road=new Mesh(new BoxGeometry(120,.25,5),material);
  road.name="Street road";
  scene.add(skyline,road);
  try{
    world.aim(new Vector3(0,18,3),new Vector3(0,-1,0),"palm");
    assert.ok(world.cast("palm"));
    frame(3900,()=>{
      assert.equal(world.status.palmCloud,"single");
      assert.equal(world.status.palmRuins,1);
      assert.ok(world.status.palmSceneryRuins>=1);
      assert.notEqual(skyline.material,material);
      assert.equal(road.material,material);
      assert.ok(house.matrix.elements[5]<.23);
      const shader={
        vertexShader:"#include <common>\n#include <begin_vertex>",
        fragmentShader:"#include <common>\n#include <color_fragment>\n#include <emissivemap_fragment>",uniforms:{}
      };
      skyline.material.onBeforeCompile(shader);
      assert.match(shader.vertexShader,/aboveFoundation\*damage/);
      assert.match(shader.fragmentShader,/ruinBurn/);
    });
    assert.equal(skyline.material,material);
    frame(20000);
    assert.ok(scene.getObjectByName("palm-mushroom-and-ruins-smoke").count>0,"ruins keep smoking after the cloud leaves");
    world.reset();
    frame(10);
    assert.equal(skyline.material,material);
    assert.equal(scene.getObjectByName("palm-island-ash").count,0);
    assert.equal(world.status.palmSceneryRuins,0);
  }finally{
    dispose();
    geometry.dispose();road.geometry.dispose();material.dispose();
  }
});

test("the mixed estuary batch deforms only its house palette and reuses the source water shader",()=>{
  const {world,scene,frame,dispose}=streetFixture();
  const geometry=new BufferGeometry();
  geometry.setAttribute("position",new Float32BufferAttribute([
    2,.6,-42,2,4,-42,4,4,-42,
    2,3,-52,2,6,-53,4,6,-52,
    -10,-1,8,-10,-1,12,-2,-1,8
  ],3));
  geometry.setAttribute("color",new Float32BufferAttribute([
    .188,.328,.305,.658,.694,.546,.509,.610,.521,
    .258,.376,.270,.371,.479,.347,.292,.413,.305,
    .095,.413,.423,.095,.413,.423,.095,.413,.423
  ],3));
  const material=new MeshStandardMaterial({vertexColors:true});
  material.onBeforeCompile=(shader:{fragmentShader:string})=>{shader.fragmentShader+="\n// authored waterfront"};
  const estuary=new Mesh(geometry,material);
  estuary.name="estuary";
  scene.add(estuary);
  try{
    world.aim(new Vector3(0,18,3),new Vector3(0,-1,0),"palm");
    assert.ok(world.cast("palm"));
    frame(3900,()=>{
      const mask=geometry.getAttribute("palmBuildingMask");
      assert.deepEqual(Array.from(mask.array),[255,255,255,0,0,0,0,0,0]);
      const shader={
        vertexShader:"#include <common>\n#include <begin_vertex>",
        fragmentShader:"#include <common>\n#include <color_fragment>\n#include <emissivemap_fragment>",uniforms:{}
      };
      estuary.material.onBeforeCompile(shader);
      assert.match(shader.vertexShader,/damage=smoothstep\(0\.0,0\.68,elapsed\)\*palmBuildingMask/);
      assert.match(shader.fragmentShader,/authored waterfront/);
    });
    assert.equal(estuary.material,material);
  }finally{
    dispose();
    assert.equal(geometry.getAttribute("palmBuildingMask"),undefined);
    geometry.dispose();material.dispose();
  }
});

test("a previously grabbed building collapses at the staged position, with exact grab pose restored afterward",()=>{
  const scene=new Scene(),pivot=new Group();
  const house=new Mesh(new BoxGeometry(4,7,5),new MeshBasicMaterial());
  house.position.y=3.5;
  pivot.add(house);scene.add(pivot);
  const previous=Object.getOwnPropertyDescriptor(globalThis,"meditationCity");
  Object.defineProperty(globalThis,"meditationCity",{configurable:true,value:{xrTargets:()=>[]}});
  const world=createDivineWorld(new Group(),scene,{getPlacedBuildingTargets:()=>[
    {id:"estuary-hillside-1",kind:"building",object:pivot}
  ]});
  try{
    pivot.position.set(35,0,-20);
    world.frame(0);world.afterFrame();
    assert.equal(world.aim(new Vector3(35,15,-20),new Vector3(0,-1,0),"palm").id,"estuary-hillside-1");
    assert.ok(world.cast("palm"));
    const original=pivot.matrix.clone();
    const material=house.material;
    world.frame(4000);
    assert.equal(world.status.palmRuins,1);
    assert.ok(pivot.matrix.elements[5]<.3);
    assert.ok(pivot.matrix.elements[12]>33);
    assert.notEqual(house.material,material);
    world.afterFrame();
    assert.deepEqual(pivot.matrix.elements,original.elements);
    assert.equal(house.material,material);
    world.reset();
    world.frame(4100);
    assert.deepEqual(pivot.matrix.elements,original.elements);
    assert.equal(world.status.palmRuins,0);
    world.afterFrame();
  }finally{
    world.dispose();house.geometry.dispose();house.material.dispose();
    if(previous)Object.defineProperty(globalThis,"meditationCity",previous);
    else Reflect.deleteProperty(globalThis,"meditationCity");
  }
});
