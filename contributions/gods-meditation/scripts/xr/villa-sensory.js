import {Vector3} from "three";
import {getSharedAudioContext} from "./shared-audio.js";

const cues={
  hover:{hz:660,gain:.016,time:.09,strength:.11,ms:14},
  confirm:{hz:392,gain:.045,time:.23,strength:.26,ms:26},
  enter:{hz:220,gain:.045,time:.48,strength:.36,ms:42},
  back:{hz:294,gain:.034,time:.34,strength:.26,ms:26}
};
const ignore=()=>{};

export function createVillaSensory(){
  const buffers=new Map(),voices=new Set(),lastCue=new Map();
  const forward=new Vector3(),up=new Vector3(),position=new Vector3();
  let context=null,wanted=null,request=null,playing=null,tail=null,inside=false,dead=false,air=null;

  function unlock(){
    if(dead)return;
    context??=getSharedAudioContext();
    if(context&&context.state!=="running")context.resume().catch(ignore);
  }
  function feedback(kind,inputSource){
    const cue=cues[kind],now=performance.now();
    if(dead||now-(lastCue.get(kind)??-Infinity)<(kind==="hover"?110:65))return;
    lastCue.set(kind,now);
    try{inputSource?.gamepad?.hapticActuators?.[0]?.pulse(cue.strength,cue.ms)?.catch(ignore)}catch{}
    if(!context||context.state!=="running")return;
    const t=context.currentTime;
    if(kind==="enter")whoosh(t);
    for(const harmonic of [1,2.01]){
      const osc=context.createOscillator(),gain=context.createGain();
      const peak=cue.gain/(harmonic*harmonic);
      osc.frequency.setValueAtTime(cue.hz*harmonic,t);
      osc.frequency.exponentialRampToValueAtTime(cue.hz*harmonic*(kind==="enter"?1.85:kind==="back"?.72:.99),t+cue.time);
      gain.gain.setValueAtTime(.0001,t);
      gain.gain.exponentialRampToValueAtTime(peak,t+(kind==="enter"?.12:.012));
      gain.gain.exponentialRampToValueAtTime(.0001,t+cue.time);
      osc.connect(gain);gain.connect(context.destination);
      ownVoice(osc,gain);
      osc.start(t);osc.stop(t+cue.time+.01);
    }
  }
  function whoosh(t){
    if(!air){
      air=context.createBuffer(1,Math.ceil(context.sampleRate*.48),context.sampleRate);
      const samples=air.getChannelData(0);
      for(let i=0;i<samples.length;i++)samples[i]=Math.random()*2-1;
    }
    const source=context.createBufferSource(),band=context.createBiquadFilter(),gain=context.createGain();
    source.buffer=air;band.type="bandpass";band.Q.value=.65;
    band.frequency.setValueAtTime(360,t);band.frequency.exponentialRampToValueAtTime(1250,t+.36);
    gain.gain.setValueAtTime(0,t);gain.gain.linearRampToValueAtTime(.07,t+.16);
    gain.gain.exponentialRampToValueAtTime(.0001,t+.46);
    source.connect(band);band.connect(gain);gain.connect(context.destination);
    ownVoice(source,gain,band);source.start(t);
  }
  function ownVoice(source,gain,filter){
    const voice={source,gain,filter};voices.add(voice);
    source.onended=()=>releaseVoice(voice);
  }
  function releaseVoice(voice){
    voice.source.onended=null;voice.source.disconnect();voice.filter?.disconnect();
    voice.gain.disconnect();voices.delete(voice);
  }
  function release(track){
    track.source.onended=null;
    track.source.stop();track.source.disconnect();track.source.buffer=null;
    track.panner.disconnect();track.spatial.disconnect();track.wide.disconnect();track.volume.disconnect();
  }
  function fadeOut(){
    if(!playing)return;
    if(tail)release(tail);
    const track=tail=playing,t=context.currentTime;
    playing=null;
    track.volume.gain.cancelScheduledValues(t);
    track.volume.gain.setTargetAtTime(0,t,.035);
    track.source.onended=()=>{release(track);tail=null};
    track.source.stop(t+.18);
  }
  function game(value){
    inside=value;
    if(!playing)return;
    const t=context.currentTime;
    playing.spatial.gain.setTargetAtTime(value?0:1,t,.10);
    playing.wide.gain.setTargetAtTime(value?1:0,t,.10);
  }
  function start(buffer){
    const source=context.createBufferSource(),panner=context.createPanner();
    const spatial=context.createGain(),wide=context.createGain(),volume=context.createGain();
    // Keep the original stereo channels on the game branch. Both branches
    // share one looping source, so crossing the screen preserves its playhead.
    panner.panningModel="HRTF";panner.refDistance=1.4;panner.rolloffFactor=.65;
    source.buffer=buffer;source.loop=true;
    source.connect(panner);panner.connect(spatial);source.connect(wide);
    spatial.connect(volume);wide.connect(volume);volume.connect(context.destination);
    spatial.gain.value=inside?0:1;wide.gain.value=inside?1:0;
    volume.gain.value=0;volume.gain.setTargetAtTime(.28,context.currentTime,.07);
    playing={source,panner,spatial,wide,volume};source.start();
  }
  // decodeAudioData cannot be aborted. Keep only one decode in flight even
  // when the player sweeps across a row of machines during a slow decode.
  async function load(){
    const key=wanted;
    if(!key||dead||!context||playing)return;
    const cached=buffers.get(key);
    if(cached){buffers.delete(key);buffers.set(key,cached);start(cached);return}
    if(request)return;
    const controller=request=new AbortController();
    try{
      const response=await fetch(`/xr/creation/sound/${key}.ogg`,{signal:controller.signal});
      if(!response.ok) return;
      const data=await response.arrayBuffer();
      if(controller.signal.aborted)return;
      const buffer=await context.decodeAudioData(data);
      if(controller.signal.aborted||dead||wanted!==key)return;
      if(buffers.size===2)buffers.delete(buffers.keys().next().value);
      buffers.set(key,buffer);start(buffer);
    }catch{/* Audio is optional on silent devices and interrupted sessions. */}
    finally{
      request=null;
      if(controller.signal.aborted&&!dead)void load();
    }
  }
  function select(key){
    if(dead||wanted===key)return;
    wanted=key;request?.abort();fadeOut();inside=false;
    if(key)void load();
  }
  function update(pose,screen){
    if(!playing||!screen)return;
    const listener=context.listener,p=pose.position,panner=playing.panner;
    forward.set(0,0,-1).applyQuaternion(pose.orientation);
    up.set(0,1,0).applyQuaternion(pose.orientation);
    if(listener.positionX){
      listener.positionX.value=p.x;listener.positionY.value=p.y;listener.positionZ.value=p.z;
      listener.forwardX.value=forward.x;listener.forwardY.value=forward.y;listener.forwardZ.value=forward.z;
      listener.upX.value=up.x;listener.upY.value=up.y;listener.upZ.value=up.z;
    }else{listener.setPosition(p.x,p.y,p.z);listener.setOrientation(forward.x,forward.y,forward.z,up.x,up.y,up.z)}
    position.setFromMatrixPosition(screen.matrixWorld);
    if(panner.positionX){
      panner.positionX.value=position.x;panner.positionY.value=position.y;panner.positionZ.value=position.z;
    }else panner.setPosition(position.x,position.y,position.z);
  }
  function dispose(){
    if(dead)return;
    dead=true;wanted=null;request?.abort();
    if(playing)release(playing);
    if(tail)release(tail);
    playing=tail=null;buffers.clear();
    for(const voice of voices){voice.source.stop();releaseVoice(voice)}
    air=context=null;
  }
  return {unlock,feedback,select,game,update,dispose};
}
