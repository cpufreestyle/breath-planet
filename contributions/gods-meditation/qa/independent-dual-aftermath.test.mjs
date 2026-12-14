import test from "node:test";
import assert from "node:assert/strict";
import {BoxGeometry,Color,Group,InstancedMesh,Matrix4,MeshBasicMaterial,Object3D,Scene,Vector3} from "three";
import {createDivineWorld} from "../scripts/xr/divine-world.js";
test("shared-batch far buildings visibly burn and reset exactly after a dual strike",()=>{
  const scene=new Scene(), geo=new BoxGeometry(4,8,4), mat=new MeshBasicMaterial({color:0xffffff});
  const batch=new InstancedMesh(geo,mat,3),baseColors=[],baseTransforms=[],buildings=[];
  for(const [i,x] of [-36,0,36].entries()){
    const root=new Group(), part=new Object3D();
    root.add(part);root.position.x=x;part.position.y=4;
    part.userData.xrInstance={mesh:batch,index:i};
    const transform=new Matrix4().makeTranslation(x,4,0),color=new Color([0xfb8822,0x22ff44,0x44aaff][i]);
    batch.setMatrixAt(i,transform);batch.setColorAt(i,color);
    baseTransforms.push(transform);baseColors.push(color);
    buildings.push({id:"house-"+i,kind:"building",object:root});
    scene.add(root);
  }
  scene.add(batch);
  globalThis.meditationCity={xrTargets:()=>buildings};
  const impacts=[],w=createDivineWorld(new Group(),scene,{onPalmImpact:e=>impacts.push(e.combined)});
  try{
    w.frame(10);w.afterFrame(); const colorBytes=Array.from(batch.instanceColor.array);
    for(const side of ["left","right"]){
      assert.ok(w.aim(new Vector3(0,16,0),new Vector3(0,-1,0),"palm"));
      assert.ok(w.cast("palm",{source:{handedness:side}}));
    }
    for(let t=110;t<4010;t+=100){w.frame(t);w.afterFrame();}
    w.frame(4110);
    assert.equal(w.status.palmRuins,3);assert.deepEqual(impacts,[false,true]);
    assert.equal(w.status.palmCloud,"combined");
    assert.ok(scene.getObjectByName("palm-island-ash").count>=3);
    assert.ok(scene.getObjectByName("palm-mushroom-and-ruins-smoke").count>0);
    for(let i=0;i<3;i++){
      const m=new Matrix4(), c=new Color();batch.getMatrixAt(i,m);batch.getColorAt(i,c);
      assert.ok(m.elements[5]<.25,"far batch part flattens");
      assert.ok(Math.abs(c.r-baseColors[i].r)+Math.abs(c.g-baseColors[i].g)+Math.abs(c.b-baseColors[i].b)>.1,"ruined batch facade should visibly scorch");
    }
    w.afterFrame();w.reset();w.frame(4200);
    for(let i=0;i<3;i++){const m=new Matrix4();batch.getMatrixAt(i,m);assert.deepEqual(m.elements,baseTransforms[i].elements);}
    assert.deepEqual(Array.from(batch.instanceColor.array),colorBytes);
    assert.equal(w.status.palmRuins,0);assert.equal(scene.getObjectByName("palm-island-ash").count,0);
    assert.equal(scene.getObjectByName("palm-mushroom-and-ruins-smoke").count,0);
    w.afterFrame();
  }finally{w.dispose();delete globalThis.meditationCity;geo.dispose();mat.dispose();batch.dispose();}
});
test("landing synchronization window, handedness and reset bound repeated and staggered strikes",()=>{
  const scene=new Scene();
  globalThis.meditationCity={xrTargets:()=>[]};
  const impacts=[],w=createDivineWorld(new Group(),scene,{onPalmImpact:e=>impacts.push(e.combined)});
  const frame=t=>{w.frame(t);w.afterFrame();};
  const cast=side=>{
    assert.ok(w.aim(new Vector3(0,5,0),new Vector3(0,-1,0),"palm"));
    assert.ok(w.cast("palm",{source:{handedness:side},seed:37}));
  };
  try{
    for(const [base,sides,gap,combined] of [[0,["left","left"],0,false],[3000,["right","left"],351,false],[6000,["left","right"],349,true]]){
      impacts.length=0;frame(base);cast(sides[0]);frame(base+gap);cast(sides[1]);
      for(let t=base+gap+50;t<base+gap+1600;t+=50)frame(t);
      assert.deepEqual(impacts,[false,combined]);
      w.reset();frame(base+2100);assert.equal(w.status.palmCloud,null);assert.equal(w.status.effects,0);
    }
  }finally{w.dispose();delete globalThis.meditationCity;}
});

