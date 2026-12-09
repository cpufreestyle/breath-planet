import assert from "node:assert/strict";
import test from "node:test";
const threeModule="three";
const {Object3D,Quaternion,Texture,Vector3}=await import(threeModule);

const {createVillaSensory}=await import(new URL("../scripts/xr/villa-sensory.js",import.meta.url).href);
const {getSharedAudioContext}=await import(new URL("../scripts/xr/shared-audio.js",import.meta.url).href);
const {makeWildScene}=await import(new URL("../scripts/creation/wild-scenes.js",import.meta.url).href);
const {makeNightScene}=await import(new URL("../scripts/creation/night-scenes.js",import.meta.url).href);

test("both kinds of landscape borrow external grain and release internally generated grain once",()=>{
  for(const [build,key] of [[makeWildScene,"spring"],[makeNightScene,"aurora"]]){
    const grain=new Texture();let drops=0;grain.addEventListener("dispose",()=>drops++);
    const first=build(key,grain),second=build(key,grain);
    first.dispose();second.dispose();assert.equal(drops,0);
    grain.dispose();assert.equal(drops,1);
    const own=build(key);let owned:InstanceType<typeof Texture>|undefined;
    own.root.traverse((n:any)=>{owned??=n.material?.uniforms?.grain?.value});
    assert.ok(owned);owned.addEventListener("dispose",()=>drops++);
    own.dispose();own.dispose();assert.equal(drops,2);
  }
});

const tick=()=>new Promise<void>(resolve=>setImmediate(resolve));
test("music unlocks on gesture, follows the cabinet, crosses the screen on the same source, and evicts the least recently used track",async t=>{
  const urls:string[]=[],nodes:AudioNodeStub[]=[],sources:AudioNodeStub[]=[],pulses:number[][]=[];
  let constructed=0,releaseDecode:(()=>void)|undefined,stall=false;
  const param=()=>({value:0,setTargetAtTime(){},setValueAtTime(){},exponentialRampToValueAtTime(){},cancelScheduledValues(){}});
  class AudioNodeStub{
    gain=param();positionX=param();positionY=param();positionZ=param();frequency=param();
    starts=0;disconnected=false;buffer:unknown;onended:(()=>void)|null=null;
    constructor(){nodes.push(this)}
    connect(){} disconnect(){this.disconnected=true} start(){this.starts++} stop(){}
  }
  class Context{
    currentTime=0;state="running";destination={};
    listener={positionX:param(),positionY:param(),positionZ:param(),forwardX:param(),forwardY:param(),forwardZ:param(),upX:param(),upY:param(),upZ:param()};
    constructor(){constructed++}
    createGain(){return new AudioNodeStub()}
    createPanner(){return new AudioNodeStub()}
    createOscillator(){return new AudioNodeStub()}
    createBufferSource(){const s=new AudioNodeStub();sources.push(s);return s}
    async decodeAudioData(){
      if(stall)await new Promise<void>(r=>{releaseDecode=r});
      return {};
    }
  }
  const previous=Object.getOwnPropertyDescriptor(globalThis,"AudioContext");
  Object.defineProperty(globalThis,"AudioContext",{configurable:true,value:Context});
  t.after(()=>{if(previous)Object.defineProperty(globalThis,"AudioContext",previous);else Reflect.deleteProperty(globalThis,"AudioContext")});
  t.mock.method(globalThis,"fetch",async (url:string)=>{urls.push(url);return new Response("ogg")});
  const audio=createVillaSensory(),hand={gamepad:{hapticActuators:[{pulse:(a:number,b:number)=>{pulses.push([a,b]);return Promise.resolve()}}]}};
  t.after(()=>audio.dispose());
  audio.feedback("hover",{});assert.equal(constructed,0);assert.equal(urls.length,0);
  audio.unlock();audio.feedback("confirm",hand);audio.feedback("confirm",hand);assert.deepEqual(pulses,[[.26,26]]);
  async function listen(key:string){audio.select(key);await tick()}
  await listen("shore");
  assert.equal(constructed,1);assert.deepEqual(urls,["/xr/creation/sound/shore.ogg"]);
  const first=sources[0],screen=new Object3D();screen.position.set(3,1,-4);screen.updateMatrixWorld(true);
  t.mock.method(screen,"updateWorldMatrix",()=>{throw Error("audio walked the parent chain")});
  audio.update({position:new Vector3(1,2,3),orientation:new Quaternion()},screen);
  const context=getSharedAudioContext();
  assert.equal(context.listener.positionY.value,2);assert.equal(context.listener.forwardZ.value,-1);
  assert.ok(nodes.some(n=>n.positionX.value===3&&n.positionZ.value===-4));
  audio.game(true);assert.equal(sources.length,1);assert.equal(first.starts,1);assert.equal(first.disconnected,false);
  for(const key of ["stars","shore","waves","stars"])await listen(key);
  assert.deepEqual(urls.map(u=>u.split("/").at(-1)),["shore.ogg","stars.ogg","waves.ogg","stars.ogg"]);
  const count=sources.length;
  stall=true;await listen("deep");await listen("camp");await listen("aurora");
  stall=false;releaseDecode!();await tick();await tick();
  assert.equal(sources.length,count+1);assert.equal(urls.at(-1),"/xr/creation/sound/aurora.ogg");
  assert.ok(!urls.includes("/xr/creation/sound/camp.ogg"));
  audio.select(null);audio.dispose();audio.dispose();
  assert.ok(nodes.every(n=>n.disconnected));assert.equal(context.state,"running");
});
