import {BufferGeometry,Float32BufferAttribute,ShaderMaterial,Mesh,DoubleSide,CustomBlending,ZeroFactor,OneMinusSrcAlphaFactor,SrcAlphaFactor,OneFactor,NoBlending,CanvasTexture,PlaneGeometry,MeshBasicMaterial} from "three";
import {getSharedAudioContext} from "./shared-audio.js";

const transitionMs=1800;
// The rear sector is composited after the landscape, before spatial controls.
// Only the last 15 degrees of each forward edge feather; the usual forward
// view incurs no fullscreen pass. One shared surface serves both XR eyes.
function rearSector(){
 const points=[],coverage=[],indices=[];
 const columns=44,rows=12;
 for(let j=0;j<=rows;j++){
   const elevation=(j/rows-.5)*Math.PI,y=Math.sin(elevation),ring=Math.cos(elevation);
   for(let i=0;i<=columns;i++){
     const degrees=75+210*i/columns,a=degrees*Math.PI/180;
     points.push(18*ring*Math.sin(a),18*y,-18*ring*Math.cos(a));
     const u=Math.min(1,Math.max(0,(Math.min(degrees,360-degrees)-75)/15));
     coverage.push(u*u*(3-2*u));
     const k=j*(columns+1)+i;
     if(i&&j)indices.push(k-columns-2,k-columns-1,k,k-columns-2,k,k-1);
   }
 }
 const g=new BufferGeometry();
 g.setAttribute("position",new Float32BufferAttribute(points,3));
 g.setAttribute("coverage",new Float32BufferAttribute(coverage,1));
 g.setIndex(indices);return g;
}

// A short, local two-note sound follows the same envelope as the transition.
// Reversals reuse the current voice and glide to the new note.
function transitionSound(){
 let context=null,voice=null,amp=null,retire=0;
 function close(){
   clearTimeout(retire);
   if(voice){try{voice.stop();voice.disconnect()}catch{}}
   if(amp){try{amp.disconnect()}catch{}}
   voice=amp=null;context=null;
 }
 function play(open,seconds){
   if(document.hidden)return;
   const shared=getSharedAudioContext();
   if(!shared)return;
   try{
     if(!voice||context!==shared){
       close();
       context=shared;voice=context.createOscillator();amp=context.createGain();
       voice.type="sine";amp.gain.value=0;voice.frequency.value=open?196:247;
       voice.connect(amp);amp.connect(context.destination);voice.start();
     }
     void context.resume().catch(()=>{});
     const now=context.currentTime,length=Math.max(.22,seconds);
     const param=amp.gain;
     if(param.cancelAndHoldAtTime)param.cancelAndHoldAtTime(now);
     else{const gain=param.value;param.cancelScheduledValues(now);param.setValueAtTime(gain,now)}
     voice.frequency.setTargetAtTime(open?247:196,now,.24);
     param.linearRampToValueAtTime(.035,now+Math.min(.22,length*.4));
     param.linearRampToValueAtTime(0,now+length);
     clearTimeout(retire);retire=setTimeout(close,1000*length+200);
   }catch{close()}
 }
 return {play,close};
}

export function surroundControl(mr=true){
 const canvas=document.createElement("canvas");canvas.width=768;canvas.height=144;
 const context=canvas.getContext("2d"),map=new CanvasTexture(canvas);
 const mesh=new Mesh(new PlaneGeometry(.94,.176),new MeshBasicMaterial({map,transparent:true,depthTest:false,depthWrite:false,side:DoubleSide}));
 mesh.userData.pick="@surround";mesh.renderOrder=10001;
 function rename(full){
   context.clearRect(0,0,768,144);
   context.fillStyle="#183839";context.beginPath();context.roundRect(1,1,766,142,70);context.fill();
   context.fillStyle="#ffeac0";context.font="500 48px sans-serif";context.textAlign="center";context.textBaseline="middle";
   context.fillText(full?(mr?"打开房间 · 180°":"返回 180° 景观"):(mr?"关闭房间 · 360°":"展开 360° 全景"),384,74,685);map.needsUpdate=true;
 }
 rename(false);return {mesh,rename,dispose(){mesh.removeFromParent();mesh.geometry.dispose();mesh.material.dispose();map.dispose()}};
}

export function createSurround(scene,passthrough){
 const geometry=rearSector(),fade={value:1};
 const dim=new ShaderMaterial({side:DoubleSide,forceSinglePass:true,transparent:true,depthWrite:false,depthTest:false,toneMapped:false,
  blending:CustomBlending,blendSrc:passthrough?ZeroFactor:SrcAlphaFactor,blendDst:OneMinusSrcAlphaFactor,
  blendSrcAlpha:passthrough?ZeroFactor:OneFactor,blendDstAlpha:OneMinusSrcAlphaFactor,uniforms:{fade},
  vertexShader:"attribute float coverage;varying float rim;void main(){rim=coverage;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
  fragmentShader:"uniform float fade;varying float rim;void main(){gl_FragColor=vec4(.058,.103,.115,rim*fade);}"});
 const mask=new Mesh(geometry,dim);mask.renderOrder=850;mask.frustumCulled=false;scene.add(mask);
 // Alpha-blended XR sessions always clear to transparent black. Fill previously
 // empty rays during the crossfade, also when the room has no sky mesh.
 const skyGeo=new BufferGeometry();skyGeo.setAttribute("position",new Float32BufferAttribute([-1,-1,0,3,-1,0,-1,3,0],3));
 const fill={value:0},skyMaterial=new ShaderMaterial({blending:NoBlending,depthTest:false,depthWrite:false,toneMapped:false,uniforms:{fill},
  vertexShader:"void main(){gl_Position=vec4(position.xy,1.,1.);}",
  fragmentShader:`uniform float fill;void main(){vec3 dusk=mix(vec3(.052,.091,.105),vec3(.095,.145,.153),.5);gl_FragColor=vec4(dusk*fill,fill);}`});
 const sky=new Mesh(skyGeo,skyMaterial);sky.frustumCulled=false;sky.renderOrder=-10000;sky.visible=false;scene.add(sky);
 const sound=transitionSound();
 let full=false,travel=0,mix=0,last=null;
 function toggle(audible=true){
   full=!full;
   if(audible)sound.play(full,transitionMs*Math.abs(Number(full)-travel)/1000);else sound.close();
   return full;
 }
 function tick(time,anchor,center,visible=true){
   const dt=last===null?0:Math.max(0,Math.min(90,time-last));last=time;
   travel=full?Math.min(1,travel+dt/transitionMs):Math.max(0,travel-dt/transitionMs);
   mix=travel*travel*(3-2*travel);
   fade.value=1-mix;fill.value=mix;sky.visible=visible&&passthrough&&mix>0;mask.visible=visible&&(!passthrough||mix>0)&&mix<1;
   if(mask.visible){
     anchor.updateWorldMatrix(true,false);mask.position.copy(center).applyMatrix4(anchor.matrixWorld);
     anchor.getWorldQuaternion(mask.quaternion);
   }
   if(!visible)last=null;
 }
 function dispose(){
   sound.close();mask.removeFromParent();sky.removeFromParent();
   geometry.dispose();dim.dispose();skyGeo.dispose();skyMaterial.dispose();
 }
 return {tick,toggle,dispose,silence:sound.close,get degrees(){return full?360:180},get mix(){return mix}};
}
