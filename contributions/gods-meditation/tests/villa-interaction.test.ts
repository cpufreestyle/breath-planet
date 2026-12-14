import assert from "node:assert/strict";
import {readFile} from "node:fs/promises";
import test, {type TestContext} from "node:test";
const threeModule="three",loaderModule="three/examples/jsm/loaders/GLTFLoader.js";
const {Group,Object3D,PerspectiveCamera,Quaternion,Ray,Scene,Texture,TextureLoader,Vector3}=await import(threeModule);
const {GLTFLoader}=await import(loaderModule);
type Object3D=InstanceType<typeof Object3D>;
type Group=InstanceType<typeof Group>;
type Vector3=InstanceType<typeof Vector3>;
type Scene=InstanceType<typeof Scene>;
type PerspectiveCamera=InstanceType<typeof PerspectiveCamera>;

const {createVilla}=await import(new URL("../scripts/xr/villa.js",import.meta.url).href);
const hallAsset=await readFile(new URL("../art/arcade-sanctuary/cat-island-arcade.glb",import.meta.url));
const {scene:hallModel}=await new GLTFLoader().parseAsync(Uint8Array.from(hallAsset).buffer,"");
const forward=new Vector3(0,0,-1);
const right={handedness:"right",targetRayMode:"tracked-pointer"};
const left={handedness:"left",targetRayMode:"tracked-pointer"};
const transient={handedness:"none",targetRayMode:"transient-pointer"};
const hands=[new Vector3(),new Vector3(-.32,-.43,.18),new Vector3(.32,-.43,.18)];
const toward=(position:Vector3,target:Vector3)=>({
  position,orientation:new Quaternion().setFromUnitVectors(forward,target.clone().sub(position).normalize())
});
type Pose=ReturnType<typeof toward>;
const point=(node:Object3D,x=0,y=0,z=0)=>node.localToWorld(new Vector3(x,y,z));

function fixture(t:TestContext){
  const labels=new WeakMap<object,string>();
  t.mock.method(globalThis,"fetch",async (url:string)=>{
    // Stars can use the built-in environment. Shore's required prop fails.
    const image=/\.(png|jpg)$/.test(url);
    return new Response(image?"fixture":null,{status:image?200:503});
  });
  t.mock.method(console,"warn",()=>{});
  t.mock.method(TextureLoader.prototype,"loadAsync",async ()=>new Texture());
  const document=Object.getOwnPropertyDescriptor(globalThis,"document");
  Object.defineProperty(globalThis,"document",{configurable:true,value:{
    createElement(tag:string){
      assert.equal(tag,"canvas");
      const canvas={getContext:()=>context};
      const context=new Proxy({fillText:(text:string)=>labels.set(canvas,text),createLinearGradient:()=>({addColorStop(){}})},{
        get:(ctx,key)=>Reflect.get(ctx,key)??(()=>{})
      });
      return canvas;
    }
  }});
  t.after(()=>{
    if(document)Object.defineProperty(globalThis,"document",document);
    else Reflect.deleteProperty(globalThis,"document");
  });
  const layout=hallModel.clone(true);
  t.mock.method(GLTFLoader.prototype,"load",(url:string,ready:(value:{scene:Group})=>void)=>{
    assert.equal(url,"/xr/creation/cat-island-arcade.glb");
    ready({scene:layout});
  });
  const world=new Scene(),stage=new Group(),model=new Group(),camera=new PerspectiveCamera();
  world.add(stage);
  const state:Record<string,any>={};
  const phases:string[]=[];
  let target:unknown=null;
  const renderer={
    xr:{enabled:true},info:{render:{calls:0}},
    setClearColor(){},
    getRenderTarget:()=>target,
    setRenderTarget(value:unknown){target=value},
    render(scene:Scene){scene.updateMatrixWorld(true);this.info.render.calls=3}
  };
  const villa=createVilla({world,stage,model,camera,renderer,state,cityScene:new Scene(),
    reportPhase:(phase:string)=>phases.push(phase)});
  t.after(()=>villa.dispose());
  const detail=state.villa,room=layout.parent!;
  const node=(name:string)=>{
    const object=layout.getObjectByName(name);
    assert.ok(object,name);
    return object;
  };
  function frame(time:number,eye:Pose,pointer:Pose|null=null){
    villa.frame(time,eye,true,pointer,true,performance.now());
  }
  function sample(){
    const {samples,stride,next,capacity}=detail.telemetry;
    const offset=((next-1+capacity)%capacity)*stride;
    return samples.slice(offset,offset+stride);
  }
  function winner(){return detail.telemetry.keys[sample()[4]]}
  function event(type:string,source:object,pointer:Pose,eye:Pose){villa.input(type,source,pointer,eye)}
  function click(pointer:Pose,eye:Pose,source=right){
    for(const type of ["start","select","end"])event(type,source,pointer,eye);
  }
  const anchor=(key:string)=>new Vector3().fromArray(detail.aim[key]);
  function panel(parent:Object3D,width:number){
    const result=parent.children.find((child:Object3D)=>child.userData.panel?.width===width);
    assert.ok(result,`panel width ${width}`);
    return result;
  }
  function label(sign:Object3D){return labels.get(sign.userData.panel.face.material.map.image)}
  const position=new Vector3(2,1.48,2.4);
  const eye=toward(position,position.clone().add(new Vector3(-.62,0,-1)));
  frame(0,eye);
  click(toward(position,anchor("villa")),eye);
  assert.equal(detail.phase,"hall");
  const arrival=world.getObjectByName("villaCrossing");assert.ok(arrival);
  click(toward(position,anchor("sit")),eye);
  assert.equal(detail.phase,"seated");
  assert.equal(arrival.parent,null);assert.ok(world.getObjectByName("villaCrossing"));
  const idle=toward(position,position.clone().add(new Vector3(0,1,0)));
  const back=panel(room,.56);
  function cabinet(key:string){return node("Arcade_"+key)}
  function screen(key:string){return node("Screen_"+key)}
  function aim(target:Vector3,offset=new Vector3()){
    return toward(position.clone().add(offset.clone().applyQuaternion(room.quaternion)),target);
  }
  return {villa,detail,stage,room,camera,renderer,phases,frame,sample,winner,click,event,eye,idle,aim,back,cabinet,screen,node,anchor,panel,label};
}

test("real hall mesh keeps back, door, porch and nearby cabinets distinct from the seated eye and both hands",t=>{
  const f=fixture(t);
  const door=f.node("Door"),porch=f.panel(door,1.04);
  assert.deepEqual(f.back.position.toArray(),[0,.64,-1.12]);
  assert.equal(f.back.rotation.x,-44*Math.PI/180);
  const half=f.back.userData.panel.height/2;
  const top=point(f.back,0,half).sub(f.eye.position),bottom=point(f.back,0,-half).sub(f.eye.position);
  assert.ok(top.angleTo(bottom)>7*Math.PI/180);
  const homes=["shore","stars"].map(key=>f.cabinet(key).position.clone());
  function sweep(){
    for(const hand of hands){
      for(const [target,width,height,key] of [
        [f.back,.56,.162,"back"],[porch,1.04,.24,"back"],
        [f.screen("shore"),.7,.44,"shore"],[f.screen("stars"),.7,.44,"stars"]
      ] as const){
        for(const x of [-.46,0,.46]){
          for(const y of [-.46,0,.46]){
            f.frame(32,f.idle,f.aim(point(target,x*width,y*height),hand));
            assert.equal(f.winner(),key,`${key} at ${x},${y}, origin ${hand.toArray()}`);
          }
        }
      }
      f.frame(32,f.idle,f.aim(point(door,.86,1.3),hand));
      assert.equal(f.winner(),"back","door geometry also returns to the island");
      for(const x of [-.30,.30]){
        f.frame(32,f.idle,f.aim(point(f.back,x),hand));
        assert.notEqual(f.winner(),"back","just outside the foreground sign");
      }
      const leftScreen=point(f.screen("shore")),rightScreen=point(f.screen("stars"));
      const origin=f.aim(leftScreen,hand).position;
      const leftRay=leftScreen.sub(origin).normalize(),rightRay=rightScreen.sub(origin).normalize();
      const between=[.35,.4,.45,.5,.55,.6,.65].map(fraction=>{
        const gap=leftRay.clone().lerp(rightRay,fraction).add(origin);
        f.frame(32,f.idle,f.aim(gap,hand));
        return f.winner();
      });
      assert.ok(between.includes(null),`angular gap between cabinets: ${between}`);
      assert.ok(!between.includes("back"),"the back sign does not intrude at screen height");
    }
  }
  sweep();
  for(const [i,key] of ["shore","stars"].entries()){
    const home=homes[i],azimuth=Math.atan2(home.x,-home.z)*180/Math.PI;
    assert.ok(Math.abs(azimuth-(key==="shore"?-17:17))<1e-4);
    f.click(f.aim(point(f.screen(key))),f.eye);
    assert.equal(f.detail.theme,key);
    assert.deepEqual(f.cabinet(key).position.toArray(),[home.x*.545,home.y,home.z*.545]);
    sweep();
  }
});

for(const source of [left,transient,right]){
  test(`${source.handedness} ${source.targetRayMode} selects back immediately after shore hover`,t=>{
    const f=fixture(t);
    f.frame(16,f.eye,f.aim(point(f.screen("shore")),hands[2]));
    assert.equal(f.winner(),"shore");
    const pointer=f.aim(point(f.back),source===transient?hands[0]:source===left?hands[1]:hands[2]);
    f.click(pointer,f.eye,source);
    assert.equal(f.detail.phase,"island");
    assert.equal(f.stage.visible,true);assert.ok(f.stage.parent!.getObjectByName("villaCrossing"));
    assert.equal(f.room.visible,false);
    assert.deepEqual(f.phases.slice(-2),["select-back","island"]);
  });
}

test("a gaze-acquired return press survives controller reacquisition over the stars cabinet",t=>{
  const f=fixture(t),gaze=f.aim(point(f.back)),controller=f.aim(point(f.screen("stars")),hands[2]);
  f.event("start",right,f.idle,gaze);
  f.frame(32,gaze,controller);
  f.event("select",right,controller,gaze);
  assert.deepEqual(f.phases.slice(-2),["select-back","island"]);
});

test("a hold cancels on angular drift, adjacent targets, other input sources or invalidation",t=>{
  const f=fixture(t);
  const a=f.aim(point(f.back,-.24)),b=f.aim(point(f.back,.24));
  assert.ok(forward.clone().applyQuaternion(a.orientation).dot(forward.clone().applyQuaternion(b.orientation))<.978);
  f.frame(16,f.idle,b);
  assert.equal(f.winner(),"back","drift still hits the same sign");
  const shore=f.aim(point(f.screen("shore"))),stars=f.aim(point(f.screen("stars")));
  const previous=f.phases.slice();
  for(const [start,end,release] of [[a,b,right],[shore,stars,right],[shore,shore,left]] as const){
    f.event("start",right,start,f.eye);
    f.event("select",release,end,f.eye);
    f.event("end",right,end,f.eye);
  }
  f.event("start",right,shore,f.eye);
  f.villa.interrupt();
  f.event("select",right,shore,f.eye);
  assert.deepEqual(f.phases,previous);
  assert.equal(f.detail.phase,"seated");
  f.click(shore,f.eye);
  assert.equal(f.detail.theme,"shore","the next stable gesture can commit");
});

async function previewStars(f:ReturnType<typeof fixture>){
  f.click(f.aim(point(f.screen("stars"))),f.eye);
  assert.equal(f.detail.enterVisible,false);
  assert.equal(f.detail.aim.enter,undefined);
  await new Promise(resolve=>setImmediate(resolve));
  for(const time of [16,300,600,1000])f.frame(time,f.idle);
  assert.ok(f.detail.previewFrames>=3);
  assert.equal(f.detail.enterVisible,true);
}

test("ten idle cabinets share one Chinese marquee; cold loading becomes a real frame or retry",async t=>{
  const f=fixture(t);
  const labels={shore:"海边 · 听潮看灯塔",deep:"深海 · 珊瑚与游鱼",stars:"星空 · 观星与流星",
    forest:"森林 · 萤火秘境",spring:"山泉 · 溪涧与落叶",camp:"营地 · 篝火夜话",
    waves:"海浪 · 礁岸逐浪",aurora:"极光 · 冰原天幕",fireworks:"烟花 · 海湾夜空",citynight:"夜城 · 港湾万家灯火"};
  let shared:Object3D|undefined;
  for(const [key,label] of Object.entries(labels)){
    const screen=f.screen(key);
    f.frame(20,f.idle,f.aim(point(screen)));
    const tag=screen.getObjectByName("hoverTag");
    assert.ok(tag?.visible);assert.equal(f.label(tag),label);
    assert.ok(tag.position.y-tag.userData.panel.height/2>.228);
    shared??=tag;assert.strictEqual(tag,shared);
    const map=tag.userData.panel.face.material.map,version=map.version;
    f.frame(21,f.idle,f.aim(point(screen)));assert.equal(map.version,version);
  }
  f.frame(22,f.idle);assert.equal(shared!.visible,false);
  const stars=f.screen("stars");f.click(f.aim(point(stars)),f.eye);
  const loading=stars.getObjectByName("loading");
  assert.ok(loading?.visible);assert.equal(loading.position.z,.040);
  assert.equal(f.label(loading),"正在唤醒 · 星空…");assert.equal(shared!.visible,false);
  await new Promise(resolve=>setImmediate(resolve));f.frame(50,f.idle);
  assert.equal(f.detail.previewFrames,1);assert.equal(loading.visible,false);
  f.click(f.aim(point(f.screen("shore"))),f.eye);assert.equal(loading.visible,true);
  assert.equal(f.label(loading),"正在唤醒 · 海边…");
  await new Promise(resolve=>setImmediate(resolve));f.frame(80,f.idle);
  assert.ok(f.detail.aim.retry);assert.equal(loading.visible,false);
  f.click(f.aim(point(stars)),f.eye);assert.equal(loading.visible,false,"parked scene reuses its first frame");
  const releases:number[]=[];
  for(const panel of [loading,shared!]){
    const face=panel.userData.panel.face;
    for(const asset of [face.geometry,face.material,face.material.map]){
      const slot=releases.push(0)-1;asset.addEventListener("dispose",()=>releases[slot]++);
    }
  }
  f.villa.dispose();f.villa.dispose();assert.deepEqual(releases,[1,1,1,1,1,1]);
});

test("return rim expires at 2.2 seconds and yields permanently to another cabinet",async t=>{
  const f=fixture(t);
  await previewStars(f);
  function roundTrip(){
    f.click(f.aim(f.anchor("enter")),f.eye);
    f.click(f.aim(f.anchor("return")),f.eye);
  }
  roundTrip();
  const rim=f.screen("stars").getObjectByName("rim");assert.ok(rim?.visible);
  f.frame(3199,f.idle);assert.ok(rim.visible);
  f.frame(3201,f.idle);assert.equal(rim.visible,false);
  await previewStars(f);roundTrip();
  f.frame(1200,f.idle,f.aim(point(f.screen("deep"))));assert.equal(rim.parent,f.screen("deep"));
  f.frame(1300,f.idle);assert.equal(rim.visible,false);
});

test("visible enter sign and active display win over the cabinet shell while another machine stays selectable",async t=>{
  const f=fixture(t);
  await previewStars(f);
  const enter=f.anchor("enter"),display=point(f.screen("stars"),0,.1,.029);
  for(const [target,expected] of [[enter,"enter"],[display,"enter"],[point(f.screen("shore")),"shore"]] as const){
    f.frame(1020,f.idle,f.aim(target,hands[1]));
    assert.equal(f.winner(),expected);
  }
  const shell=f.aim(point(f.screen("stars"),0,-.62),hands[2]);
  f.frame(1040,f.idle,shell);
  assert.equal(f.winner(),"stars");
  f.frame(1060,f.aim(display),shell);
  assert.equal(f.winner(),"enter");
  const probe=f.detail.telemetry;
  assert.equal(probe.keys[f.sample()[3]],"stars");
  assert.equal(probe.reasons[f.sample()[5]],"screen-over-shell");
  f.click(f.aim(point(f.screen("shore"))),f.aim(display));
  assert.equal(f.detail.theme,"shore");
});

test("enter and return preserve the exact seated room transform after turning the head",async t=>{
  const f=fixture(t);
  const position=f.room.position.toArray(),rotation=f.room.quaternion.toArray();
  assert.notEqual(f.room.quaternion.y,0);
  await previewStars(f);
  const entryEye=f.aim(f.anchor("enter"));
  f.click(entryEye,entryEye);
  assert.equal(f.detail.phase,"game");
  assert.equal(f.detail.lastPlayedTheme,"stars");
  const turn=toward(f.eye.position.clone().add(new Vector3(.4,0,.2)),f.eye.position.clone().add(new Vector3(2,0,1)));
  f.frame(1100,turn);
  f.click(toward(turn.position,f.anchor("return")),turn);
  assert.equal(f.detail.phase,"seated");
  assert.equal(f.room.visible,true);
  assert.deepEqual(f.room.position.toArray(),position);
  assert.deepEqual(f.room.quaternion.toArray(),rotation);
  assert.deepEqual(f.phases.slice(-4),["select-enter","game","select-return","seated"]);
});

test("a failed preview exposes retry and preserves the back sign, with live aim snapshots and bounded telemetry",async t=>{
  const f=fixture(t),before=f.detail.aim,backLabel=f.label(f.back);
  assert.ok(backLabel);
  f.click(f.aim(point(f.screen("shore"))),f.eye);
  assert.equal(f.detail.aim.retry,undefined);
  await new Promise(resolve=>setImmediate(resolve));
  f.frame(16,f.idle);
  const after=f.detail.aim;
  assert.equal(f.detail.failedTheme,"shore");
  assert.equal(f.detail.enterVisible,false);
  assert.ok(after.retry);
  assert.equal(after.enter,undefined);
  assert.equal(before.retry,undefined);
  assert.notStrictEqual(after,f.detail.aim);
  assert.deepEqual(after.back,before.back);
  assert.equal(f.label(f.back),backLabel);
  assert.notEqual(f.label(f.panel(f.screen("shore"),.67)),backLabel);
  f.click(f.aim(f.anchor("retry")),f.eye);
  assert.equal(f.phases.at(-1),"select-retry");
  assert.equal(f.detail.aim.retry,undefined);
  const probe=f.detail.telemetry,{samples,capacity,stride,next}=probe;
  const back=f.aim(point(f.back));
  for(let i=0;i<capacity+12;i++)f.frame(32+16*i,f.idle,back);
  assert.strictEqual(probe.samples,samples);
  assert.equal(samples.length,capacity*stride);
  assert.equal(probe.count,capacity);
  assert.equal(probe.next,(next+12)%capacity);
  const row=f.sample();
  assert.equal(probe.phases[row[0]],"preview");
  assert.equal(row[1],16);
  assert.ok(Number.isFinite(row[2])&&row[2]>=0);
  assert.equal(probe.keys[row[3]],"back");
  assert.equal(probe.keys[row[4]],"back");
  assert.equal(probe.reasons[row[5]],"pointer");
  assert.equal(row[6],3);
});

test("miniature shares four exterior branches and releases the GLB exactly once",t=>{
  const f=fixture(t),roof=f.node("Roof") as any,miniRoof=f.stage.getObjectByName("Roof") as any;
  const mini=miniRoof.parent;
  assert.equal(miniRoof.geometry,roof.geometry);
  assert.equal(miniRoof.material,roof.material);
  assert.equal(mini.children.length,4);
  let faces=0,disposed=0;
  mini.traverse((n:any)=>{if(n.isMesh)faces+=n.geometry.index.count/3});
  assert.equal(faces,13372);
  roof.geometry.addEventListener("dispose",()=>disposed++);
  f.villa.backToIsland();
  const triangles=t.mock.method(Ray.prototype,"intersectTriangle");
  const boxes=t.mock.method(Ray.prototype,"intersectBox");
  f.frame(20,f.eye,f.aim(f.anchor("villa")));
  assert.equal(f.winner(),"villa");assert.equal(boxes.mock.callCount(),4);assert.equal(triangles.mock.callCount(),0);
  f.frame(140,f.eye,f.aim(f.anchor("villa")));
  const rise=miniRoof.position.y*mini.scale.y;
  assert.ok(rise>0&&rise<=.008);
  f.villa.dispose();f.villa.dispose();
  assert.equal(disposed,1);
});

test("cabinet, live display and picking travel together, and unsampled preview frames keep the scene clock still",async t=>{
  const f=fixture(t),screen=f.screen("stars"),before=point(screen);
  let preview:Scene|undefined,eye:PerspectiveCamera|undefined;
  const render=f.renderer.render.bind(f.renderer);
  t.mock.method(f.renderer,"render",(scene:Scene,camera:PerspectiveCamera)=>{
    if(f.renderer.getRenderTarget()){preview=scene;eye=camera}
    render(scene);
  });
  f.click(f.aim(before),f.eye);
  assert.ok(point(screen).distanceTo(before)<1e-8);
  await new Promise(resolve=>setImmediate(resolve));
  f.frame(20,f.idle);const travel=point(screen).distanceTo(before);
  assert.ok(travel>0);
  f.frame(100,f.idle,f.aim(point(screen)));assert.ok(point(screen).distanceTo(before)>travel);
  assert.equal(f.winner(),"stars");
  let clock:{value:number}|undefined;
  preview!.traverse((n:any)=>{if(n.material?.uniforms?.t)clock=n.material.uniforms.t});
  assert.ok(clock);const ticks=f.detail.previewFrames,time=clock.value,x=eye!.position.x;
  f.frame(110,f.idle);assert.equal(f.detail.previewFrames,ticks);assert.equal(clock.value,time);
  const shifted={...f.idle,position:f.eye.position.clone().add(new Vector3(.28,0,0))};
  f.detail.telemetry.jsMs=9;
  f.frame(145,shifted);assert.equal(f.detail.previewFrames,ticks);
  f.detail.telemetry.jsMs=2;
  f.frame(150,shifted);assert.equal(f.detail.previewFrames,ticks+1);assert.notEqual(eye!.position.x,x);
});

test("one parked landscape resumes by identity, eviction and island exit release it, story toggles independently",async t=>{
  const f=fixture(t);
  let active:Scene|undefined,time=10;
  const render=f.renderer.render.bind(f.renderer);
  t.mock.method(f.renderer,"render",(scene:Scene)=>{
    if(f.renderer.getRenderTarget())active=scene;
    render(scene);
  });
  async function choose(key:string){
    f.click(f.aim(point(f.screen(key))),f.eye);
    for(let i=0;i<40&&!f.detail.enterVisible;i++){
      await new Promise(resolve=>setImmediate(resolve));f.frame(time+=100,f.idle);
    }
    assert.equal(f.detail.theme,key);assert.ok(f.detail.enterVisible);
    return active!.children.find((n:Object3D)=>n instanceof Group)!;
  }
  function watch(root:Object3D){
    let count=0,mesh:any;
    root.traverse((n:any)=>{if(!mesh&&n.geometry)mesh=n});
    mesh.geometry.addEventListener("dispose",()=>count++);return ()=>count;
  }
  const stars=await choose("stars"),starDrops=watch(stars);
  const forest=await choose("forest"),forestDrops=watch(forest);
  assert.equal(stars.parent,null);assert.equal(starDrops(),0);
  assert.equal(await choose("stars"),stars);
  assert.equal(forest.parent,null);assert.equal(forestDrops(),0);
  const waves=await choose("waves"),waveDrops=watch(waves);
  assert.equal(forestDrops(),1);
  f.click(f.aim(f.anchor("enter")),f.eye);
  assert.equal(f.detail.phase,"game");
  const toggle=()=>f.click(f.aim(f.anchor("story")),f.eye);
  toggle();
  const story=active!.getObjectByName("story-waves")!;
  const storyDrops=watch(story);
  toggle();assert.equal(storyDrops(),1);assert.equal(story.parent,null);
  toggle();const lastStory=watch(active!.getObjectByName("story-waves")!);
  f.click(f.aim(f.anchor("return")),f.eye);assert.equal(lastStory(),1);
  assert.equal(starDrops(),1);assert.equal(waveDrops(),0);
  f.villa.backToIsland();assert.equal(waveDrops(),1);
});

test("switch cancels queued work, uploads at most once per frame, and holds one grain through cache eviction",async t=>{
  const f=fixture(t),requests:string[]=[],fetchResource=globalThis.fetch;
  t.mock.method(globalThis,"fetch",(url:string,options:RequestInit)=>{
    requests.push(url);return fetchResource(url,options);
  });
  let time=0,uploads=0,grainDrops=0,grainUploads=0;
  Object.assign(f.renderer,{initTexture(texture:any){
    uploads++;
    if(texture.isDataTexture&&texture.image.width===128){
      grainUploads++;texture.addEventListener("dispose",()=>grainDrops++);
    }
  }});
  function pick(key:string){f.click(f.aim(point(f.screen(key))),f.eye)}
  async function paint(){
    await new Promise(resolve=>setImmediate(resolve));uploads=0;f.frame(time+=50,f.idle);
    assert.ok(uploads<=1);
  }
  pick("stars");pick("waves");
  for(const key of ["waves","aurora","waves","forest"]){
    if(key!==f.detail.theme)pick(key);
    for(let i=0;i<60&&!f.detail.previewFrames;i++)await paint();
    assert.equal(f.detail.theme,key);assert.ok(f.detail.previewFrames);
  }
  assert.ok(!requests.includes("/xr/creation/nature/stars-atelier.glb"));
  assert.equal(requests.filter(url=>url.endsWith("/waves-atelier.glb")).length,1);
  assert.equal(grainUploads,1);assert.equal(grainDrops,0);
  f.villa.backToIsland();assert.equal(grainDrops,0);
  f.villa.dispose();assert.equal(grainDrops,1);
});

// Emulate the state changes made by Three's per-material setup, including
// distinct front/back stencil values inherited from the previous GL user.
function stencilFixture(t:TestContext){
  const f=fixture(t),renderer=f.renderer;
  const front=[0x74,519,3,0x7f,7680,7680,7680],back=[0x38,517,2,0x3f,7680,7680,7680];
  const frontBefore=front.slice(),backBefore=back.slice();
  let errorChecks=0,bits=8,clear=4,enabled=true,locked=false,failAt="",failGL=false,content:Scene|undefined,targets=0;
  const fields=["WRITEMASK","FUNC","REF","VALUE_MASK","FAIL","PASS_DEPTH_FAIL","PASS_DEPTH_PASS"];
  const gl:Record<string,any>={
    STENCIL_BITS:1,STENCIL_CLEAR_VALUE:2,EQUAL:514,KEEP:7680,NO_ERROR:0,BACK:1029,
    getParameter(key:number){
      if(key===1)return bits;
      if(key===2)return clear;
      return key<20?front[key-10]:back[key-20];
    },
    isEnabled:()=>enabled,getError:()=>{errorChecks++;return failGL?1286:0},
    stencilMaskSeparate(_:number,v:number){back[0]=v},
    stencilFuncSeparate(_:number,...v:number[]){back.splice(1,3,...v)},
    stencilOpSeparate(_:number,...v:number[]){back.splice(4,3,...v)}
  };
  fields.forEach((key,i)=>{gl["STENCIL_"+key]=10+i;gl["STENCIL_BACK_"+key]=20+i});
  const stencil={
    setLocked(v:boolean){locked=v},reset(){locked=false},
    setTest(v:boolean){if(!locked)enabled=v},
    setClear(v:number){clear=v},
    setMask(v:number){if(!locked)front[0]=back[0]=v},
    setFunc(...v:number[]){if(!locked){front.splice(1,3,...v);back.splice(1,3,...v)}},
    setOp(...v:number[]){if(!locked){front.splice(4,3,...v);back.splice(4,3,...v)}}
  };
  const r=Object.assign(renderer,{state:{buffers:{stencil}},getContext:()=>gl,autoClear:true,autoClearStencil:false});
  const xrTarget={isXRRenderTarget:true,samples:4,storeMultisampledDepthBuffer:false};
  r.setRenderTarget(xrTarget);
  const order:string[]=[],ownedTargets=new Map<any,number>();
  const render=r.render.bind(r);
  t.mock.method(r,"render",(scene:Scene)=>{
    const inFbo=r.getRenderTarget()!==xrTarget;
    const pass=inFbo?"parallax":scene===f.room.parent?"hall":
      scene.getObjectByName("portalMask")?"aperture":scene.getObjectByName("portalForeground")?"overlay":"content";
    order.push(pass);
    assert.equal(r.xr.enabled,!inFbo);
    if(inFbo){
      targets++;
      const target=r.getRenderTarget() as any;
      assert.equal(target.width,448);assert.equal(target.height,280);
      if(!ownedTargets.has(target)){
        ownedTargets.set(target,0);
        target.addEventListener("dispose",()=>ownedTargets.set(target,ownedTargets.get(target)!+1));
      }
    }
    if(pass==="aperture"){
      assert.equal(r.autoClear,false);assert.equal(xrTarget.samples,0);
      const mask=scene.children[0].material,far=scene.children[1].material;
      assert.deepEqual([mask.colorWrite,mask.depthTest,mask.depthWrite,mask.stencilRef,mask.stencilZPass],[false,true,false,1,7681]);
      assert.deepEqual([far.colorWrite,far.depthTest,far.depthWrite,far.depthFunc,far.stencilFunc],[false,true,true,1,514]);
      assert.match(far.vertexShader,/gl_Position.z=gl_Position.w/);
    }
    if(pass==="content"){
      content=scene;
      stencil.setTest(false); // A regular landscape material would disable testing.
      assert.equal(locked,true);assert.equal(enabled,true);
      assert.deepEqual(front,[0,514,1,255,7680,7680,7680]);
      assert.equal(r.autoClear,false);assert.notDeepEqual(scene.position.toArray(),[0,0,0]);
    }
    if(pass==="overlay"){assert.equal(locked,false);assert.equal(xrTarget.samples,4)}
    if(pass===failAt){failAt="";throw Error("injected draw failure")}
    render(scene);
  });
  function restored(){
    assert.deepEqual(front,frontBefore);assert.deepEqual(back,backBefore);
    assert.equal(clear,4);assert.equal(enabled,true);assert.equal(locked,false);
    assert.equal(r.autoClear,true);assert.equal(r.autoClearStencil,false);assert.equal(r.xr.enabled,true);
    assert.deepEqual(content?.position.toArray(),[0,0,0]);assert.deepEqual(content?.scale.toArray(),[1,1,1]);
    assert.deepEqual(content?.quaternion.toArray(),[0,0,0,1]);assert.equal(f.screen("stars").layers.mask,1);
    assert.deepEqual(content?.children.find((n:any)=>n.isHemisphereLight).position.toArray(),[0,1,0]);
    assert.equal(content?.children.find((n:any)=>n.isDirectionalLight).target.parent,null);
    assert.equal(r.getRenderTarget(),xrTarget);assert.equal(xrTarget.storeMultisampledDepthBuffer,false);
  }
  return {f,order,restored,ownedTargets,get errorChecks(){return errorChecks},get targets(){return targets},bits:(v:number)=>{bits=v},
    fail:(pass:string)=>{failAt=pass},glError:(on:boolean)=>{failGL=on}};
}

test("native portal draws both-eye passes every frame and observes both enter thresholds",async t=>{
  const s=stencilFixture(t),f=s.f;
  assert.equal(f.detail.portalMode,"auto");
  f.click(f.aim(point(f.screen("stars"))),f.eye);
  await new Promise(resolve=>setImmediate(resolve));
  for(const [index,time] of [20,780,791,802].entries()){
    s.order.length=0;f.frame(time,f.idle);
    assert.deepEqual(s.order,["hall","aperture","content","overlay"]);
    assert.equal(f.detail.previewFrames,index+1);assert.equal(f.detail.enterVisible,index>=2);
    assert.equal(f.detail.activePortalMode,"stencil");s.restored();
  }
  assert.equal(s.targets,0);
  assert.equal(s.errorChecks,2);
  f.click(f.aim(point(f.screen("stars"),0,.1,.029)),f.eye);assert.equal(f.detail.phase,"game");
  f.click(f.aim(f.anchor("return")),f.eye);
  f.click(f.aim(point(f.screen("stars"))),f.eye);
  for(const [index,time] of [820,835,850].entries()){
    f.frame(time,f.idle);
    assert.equal(s.errorChecks,2+Math.min(2,index+1),"revalidate after reset");
  }
});

test("mode changes, missing stencil bits and failed native draws fall back in the same frame",async t=>{
  const s=stencilFixture(t),f=s.f;
  await previewStars(f);
  let time=1000;
  function frame(mode:string,active:string,passes:string[]){
    const frames=f.detail.previewFrames;
    f.detail.portalMode=mode;s.order.length=0;f.frame(time+=80,f.idle);
    assert.deepEqual(s.order,passes);assert.equal(f.detail.activePortalMode,active);
    assert.equal(f.detail.previewFrames,frames+1);assert.equal(f.detail.enterVisible,true);s.restored();
  }
  const native=["hall","aperture","content","overlay"],flat=["parallax","hall"];
  frame("parallax","parallax",flat);
  frame("stencil","stencil",native);
  assert.equal(s.errorChecks,3,"first native frame after switching back");
  s.bits(0);frame("stencil","parallax",flat);frame("auto","parallax",flat);
  s.bits(8);frame("auto","stencil",native);
  s.fail("content");frame("auto","parallax",["hall","aperture","content",...flat]);
  frame("auto","parallax",flat); // No exception storm on a broken driver.
  s.glError(true);frame("stencil","parallax",[...native,...flat]);
  s.glError(false);frame("auto","stencil",native);
  assert.deepEqual([...s.ownedTargets.values()],[1,1,1]);
  frame("parallax","parallax",flat);f.villa.dispose();f.villa.dispose();
  assert.deepEqual([...s.ownedTargets.values()],[1,1,1,1]);
});

test("stencil submits once per XR tick at simulated 72 and 90 Hz, including before enter becomes available",async t=>{
  const s=stencilFixture(t),f=s.f;
  f.click(f.aim(point(f.screen("stars"))),f.eye);
  await new Promise(resolve=>setImmediate(resolve));
  const first=100;
  let ticks=0,time=first;
  for(const hz of [72,90]){
    for(let i=0;i<hz;i++){
      f.detail.telemetry.jsMs=9; // The fallback's load-sensitive throttle must not affect stereo.
      f.frame(time,f.idle);ticks++;
      assert.equal(f.detail.previewFrames,ticks);assert.equal(s.errorChecks,Math.min(ticks,2));
      if(time-first<749)assert.equal(f.detail.enterVisible,false);
      if(time-first>751)assert.equal(f.detail.enterVisible,true);
      time+=1000/hz;
    }
  }
  assert.equal(s.targets,0);
});

test("crossing can reverse, interrupt, expire or exit without moving the camera or retaining resources",async t=>{
  const f=fixture(t);
  let scene:Scene|undefined;
  const render=f.renderer.render.bind(f.renderer);
  t.mock.method(f.renderer,"render",(s:Scene)=>{scene=s;render(s)});
  await previewStars(f);
  const roomPosition=f.room.position.clone(),roomRotation=f.room.quaternion.clone();
  const cameraPosition=f.camera.position.clone(),cameraRotation=f.camera.quaternion.clone();
  const enter=()=>f.click(f.aim(f.anchor("enter")),f.eye);
  const leave=()=>f.click(f.aim(f.anchor("return")),f.eye);
  function watch(parent:Scene){
    const mesh=parent.getObjectByName("villaCrossing");
    assert.ok(mesh);let materials=0,geometries=0;
    mesh.geometry.addEventListener("dispose",()=>geometries++);
    mesh.material.addEventListener("dispose",()=>materials++);
    return ()=>{assert.equal(mesh.parent,null);assert.equal(materials,1);assert.equal(geometries,1)};
  }
  enter();assert.equal(f.detail.phase,"game");f.frame(1010,f.idle);
  const game=watch(scene!);leave();game();assert.equal(f.detail.phase,"seated");
  assert.ok(f.room.position.equals(roomPosition)&&f.room.quaternion.equals(roomRotation));
  assert.ok(f.camera.position.equals(cameraPosition)&&f.camera.quaternion.equals(cameraRotation));
  const back=watch(f.room.parent!);f.villa.interrupt();back();
  await previewStars(f);enter();f.frame(1200,f.idle);
  const expired=watch(scene!);f.frame(1579,f.idle);assert.ok(scene!.getObjectByName("villaCrossing"));
  f.frame(1581,f.idle);expired();
  leave();const exit=watch(f.room.parent!);f.villa.dispose();f.villa.dispose();exit();
});
