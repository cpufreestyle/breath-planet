import {
  BoxGeometry, BufferGeometry, Color, ConeGeometry, CylinderGeometry, Float32BufferAttribute,
  Group, LatheGeometry, Mesh, MeshStandardMaterial, Object3D, Vector2, Vector3
} from "three";
import {mergeGeometries} from "three/examples/jsm/utils/BufferGeometryUtils.js";

export const trialScripts={
  wind:{title:"逆风送信",opening:"漏送的信找上门来了",prompt:"再刮一阵，还是给信差送顺风？",press:"再刮一阵",pardon:"送封顺风信",
    pressEnd:"信差顶着逆风投完了四封信",pardonEnd:"顺风把信送到了，信差提前下班"},
  orbit:{title:"失重听证",opening:"插队的居民被请上天平",prompt:"加一枚砝码，还是准许着陆？",press:"加一枚砝码",pardon:"准许着陆",
    pressEnd:"砝码落定，排队公约通过",pardonEnd:"天平放平，居民轻轻着陆"},
  bell:{title:"钟楼还债",opening:"迟到的钟楼收到催响单",prompt:"补敲三响，还是准它免单？",press:"补敲三响",pardon:"免单一响",
    pressEnd:"钟楼敲足三响，欠条结清",pardonEnd:"只收一声钟响，欠条一笔勾销"}
};

export function acceptsTrialTarget(kind,target){
  if(kind==="bell")return target.kind==="building";
  if(kind==="orbit")return target.kind==="person";
  return kind==="wind"&&(target.kind==="person"||target.kind==="prop");
}

const clamp=x=>Math.min(1,Math.max(0,x));
const ease=x=>{x=clamp(x);return x*x*(3-2*x)};
const paper=0xffe3a4,red=0xc84f38,brass=0xd5a44e,teal=0x327979,ink=0x2d454a;
const box=(w,h,d)=>new BoxGeometry(w,h,d);
const drum=(top,bottom,height,n=12)=>new CylinderGeometry(top,bottom,height,n);

// Merge rigid details once. Small articulated props then cost one draw per
// moving assembly, irrespective of the number of rails, legs or folded sheets.
function assembly(name,parts,material){
  const pose=new Object3D(),geometries=[],c=new Color();
  for(const [g,color,x=0,y=0,z=0,rx=0,ry=0,rz=0] of parts){
    const geometry=g.index?g.toNonIndexed():g;
    if(geometry!==g)g.dispose();
    geometry.deleteAttribute("uv");pose.position.set(x,y,z);pose.rotation.set(rx,ry,rz);pose.updateMatrix();
    geometry.applyMatrix4(pose.matrix);c.setHex(color);
    const count=geometry.attributes.position.count,colors=new Float32Array(count*3);
    for(let i=0;i<count;i++)c.toArray(colors,i*3);
    geometry.setAttribute("color",new Float32BufferAttribute(colors,3));geometries.push(geometry);
  }
  const merged=mergeGeometries(geometries);for(const g of geometries)g.dispose();
  const mesh=new Mesh(merged,material);mesh.name=name;return mesh;
}

function envelope(material){
  // The flap faces the player on the front (+Z) side of the tabletop.
  const flap=new BufferGeometry();
  flap.setAttribute("position",new Float32BufferAttribute([-.57,.29,.047,0,-.11,.08,.57,.29,.047],3));
  flap.computeVertexNormals();
  return assembly("飞信",[[box(1.18,.64,.08),paper],[flap,0xe5a55d],[box(.18,.16,.025),red,0,-.07,.082]],material);
}
function rigWind(root,mat){
  const post=assembly("投递箱",[[box(1.4,1.6,.86),red,0,.85],[box(1.6,.18,1.04),brass,0,1.73],
    [box(.97,.15,.08),ink,0,1.28,.44],[box(.63,.32,.07),paper,0,.63,.44]],mat);
  post.position.x=3;root.add(post);
  const sheet=envelope(mat);const sheets=[sheet,sheet.clone(),sheet.clone(),sheet.clone()];
  root.add(...sheets);
  const slot=new Vector3(3,1.32,.43);
  return (age,decision,t,offset)=>{
    const swing=Math.sin(age*3);
    offset.set(-.50+.50*swing,.18*Math.abs(swing),0);
    for(let i=0;i<sheets.length;i++){
      const p=(age*.26+i*.25)%1,s=sheets[i];
      const x=decision==="pardon"?2.8:-2.2;
      const y=2.0+.78*Math.sin(p*Math.PI)+.30*Math.sin(age*3+i);
      s.position.set(-3.5+4.7*p,y,.66*Math.sin(p*6+i));
      s.rotation.set(.1*Math.cos(age+i),-.32+.33*Math.sin(age+i),.16*Math.sin(age*2+i));
      if(decision){
        // Phase-shift each delivery so sheets enter the slot one at a time.
        const progress=ease((t*1.65-i*.12)/.94);
        if(decision==="press")s.position.x+=Math.sin(t*Math.PI*4+i)*1.3*(1-progress);
        s.position.lerp(slot,progress);
        s.scale.setScalar(1-.98*progress);
        if(i===0)offset.x+=(x*.25-offset.x)*ease(t);
      }
    }
  };
}
function rigOrbit(root,mat){
  const stand=assembly("听证台",[[drum(.55,1.02,.34),teal,0,.18],[drum(.19,.22,2.16),brass,0,1.33],
    [new ConeGeometry(.36,.57,8),paper,0,2.61]],mat);root.add(stand);
  const arm=new Group();arm.position.y=2.43;root.add(arm);
  arm.add(assembly("天平横梁",[[box(4.5,.18,.20),brass]],mat));
  const makePan=()=>{
    const p=assembly("秤盘",[[drum(.94,.74,.22),teal,0,-.92],
      [box(.055,.99,.055),brass,-.52,-.43,0,0,0,-.44],[box(.055,.99,.055),brass,.52,-.43,0,0,0,.44]],mat);arm.add(p);return p;
  };
  const left=makePan(),right=makePan();left.position.x=-2.1;right.position.x=2.1;
  const weight=assembly("证物砝码",[[drum(.32,.53,.66),red,0,.30],[drum(.19,.19,.16),brass,0,.72]],mat);right.add(weight);
  const extra=weight.clone();right.add(extra);
  return (age,decision,t,offset)=>{
    const progress=ease(t);
    const tilt=.22*Math.sin(age*1.7)*(1-progress)+(decision==="press"?-.47*progress:0);
    arm.rotation.z=tilt;left.rotation.z=right.rotation.z=-tilt;
    weight.position.set(-.23,-.77,0);extra.visible=decision==="press";
    extra.position.set(.35,-.77+(1-ease(t*2.3))*2.4,0);
    // Actual resident stands on the left pan. The fulcrum goes right of their feet.
    const land=decision==="pardon"?ease(t):0;
    offset.set((2.1-2.1*Math.cos(tilt))*(1-land),(1.59-2.1*Math.sin(tilt))*(1-land),0);
  };
}
function rigBell(root,mat){
  root.add(assembly("钟架",[[box(.24,3.25,.35),teal,-1.55,1.63],[box(.24,3.25,.35),teal,1.55,1.63],
    [box(3.6,.32,.48),brass,0,3.24],[box(3.65,.24,1.45),teal,0,.13]],mat));
  const profile=[[.05,-.05],[.46,-.18],[.62,-.73],[.79,-1.19],[.95,-1.28],[.95,-1.42],[.75,-1.42],[.52,-.93],[.35,-.35],[.05,-.26]].map(([x,y])=>new Vector2(x,y));
  const bell=assembly("催响铜钟",[[new LatheGeometry(profile,18),brass],[drum(.12,.12,.54),ink,0,-1.38],
    [drum(.22,.17,.21),red,0,-1.69]],mat);bell.position.y=3.06;root.add(bell);
  const coin=assembly("还债铜钱",[[drum(.31,.31,.09),paper,0,0,0,Math.PI/2],[box(.13,.13,.105),teal]],mat);
  const coins=[coin,coin.clone(),coin.clone()];root.add(...coins);
  return (age,decision,t,offset)=>{
    const beats=decision==="press"?3:1;
    const wave=decision?Math.sin(t*Math.PI*2*beats):.14*Math.sin(age*2);
    bell.rotation.z=.64*wave;
    for(let i=0;i<coins.length;i++){
      const drop=clamp(t*beats-i);
      coins[i].visible=!!decision&&i<beats&&drop>0;
      coins[i].rotation.y=drop*4;
      coins[i].position.set((i-1)*.72,.33+2.33*(1-ease(drop)),.8);
    }
    offset.set(0,decision?Math.abs(wave)*.30:0,0);
  };
}

const rigs={wind:rigWind,orbit:rigOrbit,bell:rigBell};

function toll(context){
  if(context?.state!=="running"||!globalThis.meditationCity?.sfx?.isEnabled())return;
  const start=context.currentTime;
  for(const [frequency,volume] of [[294,.05],[702,.018]]){
    const oscillator=context.createOscillator(),gain=context.createGain();
    oscillator.frequency.value=frequency;
    gain.gain.setValueAtTime(.0001,start);
    gain.gain.exponentialRampToValueAtTime(volume,start+.012);
    gain.gain.exponentialRampToValueAtTime(.0001,start+.72);
    oscillator.connect(gain);gain.connect(context.destination);
    oscillator.onended=()=>{oscillator.disconnect();gain.disconnect()};
    oscillator.start(start);oscillator.stop(start+.74);
  }
}

export function makeTrial(kind,target,root,now){
  const script=trialScripts[kind],scene=new Group();scene.name="trial-"+kind;
  const material=new MeshStandardMaterial({vertexColors:true,roughness:.74,metalness:.12});
  const animate=rigs[kind](scene,material);root.add(scene);scene.visible=false;
  let elapsed=0,decisionTime=0,last=now,resolution=null,context=null,strikes=0;
  const state={kind,phase:"opening",targetId:target.id,targetName:target.name,prompt:script.opening,
    choices:{press:script.press,pardon:script.pardon},decision:null};
  const duration=3,base=new Vector3(),offset=new Vector3(),size=new Vector3();
  function decide(choice){
    if(state.phase!=="choice"||!["press","pardon"].includes(choice))return false;
    resolution=choice;state.phase="resolving";state.decision=choice;decisionTime=elapsed;state.prompt=script[choice];
    if(kind==="bell"&&globalThis.meditationCity?.sfx?.isEnabled()){
      const Audio=globalThis.AudioContext||globalThis.webkitAudioContext;
      if(Audio)try{context=new Audio();void context.resume().catch(()=>{})}catch{/* Sound is optional on a muted runtime. */}
    }
    return true;
  }
  function update(stamp,box,translateTarget){
    elapsed+=Math.max(0,Math.min(.20,(stamp-last)/1000));last=stamp;
    if(state.phase==="opening"&&elapsed>=.9){state.phase="choice";state.prompt=script.prompt}
    const t=resolution?clamp((elapsed-decisionTime)/duration):0;
    const enter=ease(elapsed/.75),exit=resolution?1-ease((t-.70)/.30):1,blend=enter*exit;
    scene.visible=blend>.001;
    box.getCenter(base);box.getSize(size);
    const scale=kind==="bell"?Math.max(1.7,Math.min(3.0,size.x*.15)):1.55;
    scene.position.copy(base);scene.position.y=kind==="bell"?box.max.y+.08:box.min.y+.10;
    if(kind==="orbit")scene.position.x+=2.1*scale;
    scene.scale.setScalar(Math.max(.001,scale*blend));
    animate(elapsed,resolution,t,offset);
    if(kind==="bell"&&resolution){
      const beats=resolution==="press"?3:1,beat=Math.min(beats,Math.floor(t*beats+.76));
      if(beat>strikes){toll(context);strikes=beat}
    }
    offset.multiplyScalar(scale*blend);translateTarget(target,offset);
    return t===1?script[resolution+"End"]:null;
  }
  function dispose(){
    scene.removeFromParent();
    const geometries=new Set();scene.traverse(child=>{if(child.geometry)geometries.add(child.geometry)});
    for(const g of geometries)g.dispose();
    material.dispose();
    if(context&&context.state!=="closed")void context.close().catch(()=>{});
  }
  return {target,state,scene,decide,update,dispose};
}
