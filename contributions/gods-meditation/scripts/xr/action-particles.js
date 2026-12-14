import {
  Color, DynamicDrawUsage, InstancedBufferAttribute, InstancedMesh, Object3D, PlaneGeometry,
  ShaderMaterial, Vector3
} from "three";

const CAPACITY=240;
const MAX_BURSTS=4;
const profiles={
  palm:{colors:[0xe58d39,0xffb951,0xdc6732],gather:24,burst:100,linger:28,delay:.16},
  spring:{colors:[0x59cfc3,0xf1bc67,0x32998b],gather:18,burst:56,linger:17,delay:.10},
  parade:{colors:[0xcaa0f2,0x9756d4,0xf8cb91],gather:20,burst:64,linger:24,delay:.14},
  press:{colors:[0xf18e54,0xdb482d,0xffc86c],gather:20,burst:78,linger:24,delay:.18},
  pardon:{colors:[0x55cdb8,0x88e4b4,0xf5d88d],gather:20,burst:70,linger:24,delay:.18}
};

const fragmentShader=`
varying vec2 chip;
varying vec3 tint;
varying float coverage;
void main() {
  vec2 p=abs(chip);
  float edge=p.x + p.y*.72;
  float shape=1.-smoothstep(.77,1.,edge);
  float rim=smoothstep(.59,.79,edge);
  float core=(1.-smoothstep(.14,.27,abs(chip.x+.13)+abs(chip.y-.28)*1.8))*.43;
  vec3 body=mix(tint,tint*.27,rim);
  gl_FragColor=vec4(mix(body,vec3(1.,.94,.79),core),shape*coverage);
  #include <colorspace_fragment>
}`;

const vertexShader=`
attribute float opacity;
attribute float spin;
varying vec2 chip;
varying vec3 tint;
varying float coverage;
void main() {
  chip=position.xy*2.;
  coverage=opacity;
  tint=instanceColor;
  mat4 billboard=modelViewMatrix*instanceMatrix;
  vec4 center=billboard[3];
  vec2 extent=vec2(length(billboard[0].xyz),length(billboard[1].xyz));
  float c=cos(spin),s=sin(spin);
  center.xy+=mat2(c,s,-s,c)*(position.xy*extent);
  gl_Position=projectionMatrix*center;
}`;

export function createActionParticles(root){
  const geometry=new PlaneGeometry(1,1);
  const opacity=new InstancedBufferAttribute(new Float32Array(CAPACITY),1).setUsage(DynamicDrawUsage);
  const spin=new InstancedBufferAttribute(new Float32Array(CAPACITY),1).setUsage(DynamicDrawUsage);
  geometry.setAttribute("opacity",opacity);
  geometry.setAttribute("spin",spin);
  const material=new ShaderMaterial({vertexShader,fragmentShader,transparent:true,depthWrite:false});
  const mesh=new InstancedMesh(geometry,material,CAPACITY);
  mesh.name="divine-action-particles";
  mesh.count=0;
  mesh.frustumCulled=false;
  mesh.instanceMatrix.setUsage(DynamicDrawUsage);
  const color=new Color();
  mesh.setColorAt(0,color);
  mesh.instanceColor.setUsage(DynamicDrawUsage);
  root.add(mesh);

  const particles=Array.from({length:CAPACITY},()=>({burst:null}));
  const bursts=[];
  const dummy=new Object3D(),forward=new Vector3(),side=new Vector3();
  let serial=0;

  function remove(burst){
    const index=bursts.indexOf(burst);
    if(index!==-1)bursts.splice(index,1);
    for(const p of particles)if(p.burst===burst)p.burst=null;
  }
  function clear(owner){
    for(let i=bursts.length-1;i>=0;i--)if(owner==null||bursts[i].owner===owner)remove(bursts[i]);
    if(!bursts.length)mesh.count=0;
  }
  function play(owner,kind,origin,radius,time,direction){
    clear(owner);
    const profile=profiles[kind],needed=profile.gather+profile.burst+profile.linger;
    let free=0;
    for(const p of particles)if(!p.burst)free++;
    while(bursts.length&&(bursts.length===MAX_BURSTS||free<needed)){
      const oldest=bursts[0];
      for(const p of particles)if(p.burst===oldest)free++;
      remove(oldest);
    }
    const burst={owner,origin:origin.clone(),radius,time,last:time+1220};
    bursts.push(burst);
    let seed=++serial;
    const random=()=>{
      seed=(Math.imul(seed,1664525)+1013904223)>>>0;
      return seed/4294967296;
    };
    forward.set(direction?.x??0,0,direction?.z??-1);
    if(forward.lengthSq()<.0001)forward.set(0,0,-1);
    forward.normalize();
    side.set(forward.z,0,-forward.x);
    let index=0;
    function emit(count,start,phase){
      for(let i=0;i<count;i++){
        while(index<particles.length&&particles[index].burst)index++;
        if(index===particles.length)return;
        const p=particles[index++];
        const angle=random()*Math.PI*2;
        const wide=Math.sin(angle);
        const ahead=Math.cos(angle);
        const ring=.36+random()*.68;
        // Keep readable air above the target. The two sprays travel mostly downstreet.
        const push=kind==="pardon"?.24:.60;
        const distance=(.43+random()*.92)*(phase==="linger"?.58:1);
        p.burst=burst;
        p.phase=phase;
        p.born=start+random()*.043;
        p.life=phase==="gather"?profile.delay-p.born+.063:phase==="linger"?.42+random()*.43:.32+random()*.34;
        p.x=(forward.x*ahead+side.x*wide)*ring;
        p.z=(forward.z*ahead+side.z*wide)*ring;
        p.y=.05+random()*.21;
        p.dx=(forward.x*(ahead+push)+side.x*wide)*distance;
        p.dz=(forward.z*(ahead+push)+side.z*wide)*distance;
        p.dy=.17+random()*.62+(kind==="spring"?.28:0);
        p.width=.034+random()*.065;
        p.streak=phase==="impact"&&i%9===0;
        p.spin=random()*Math.PI*2;
        p.color=profile.colors[i%profile.colors.length];
      }
    }
    emit(profile.gather,0,"gather");
    const first=Math.ceil(profile.burst*.65);
    emit(first,profile.delay,"impact");
    emit(profile.burst-first,profile.delay+.08,"impact");
    emit(profile.linger,profile.delay+.126,"linger");
  }
  function update(time){
    for(let i=bursts.length-1;i>=0;i--)if(time>=bursts[i].last)remove(bursts[i]);
    let count=0;
    for(const p of particles){
      if(!p.burst)continue;
      const {time:start,origin,radius}=p.burst;
      const age=(time-start)*.001-p.born;
      if(age<0)continue;
      const t=age/p.life;
      if(t>=1){p.burst=null;continue}
      const gather=p.phase==="gather",linger=p.phase==="linger";
      const distance=gather?1-t:.30;
      const out=gather?0:1-(1-t)**2;
      dummy.position.set(
        origin.x+(p.x*distance+p.dx*out)*radius,
        origin.y+Math.max(.017,p.y*distance+(gather?(1-t)*.54:p.dy*out-(linger?.20:.52)*t*t))*radius,
        origin.z+(p.z*distance+p.dz*out)*radius
      );
      const fade=Math.min(1,age/.025,(1-t)/.22);
      const width=radius*p.width*(linger?.65:1);
      dummy.scale.set(width,width*(p.streak?2.45:1.15),1);
      dummy.updateMatrix();
      mesh.setMatrixAt(count,dummy.matrix);
      mesh.setColorAt(count,color.setHex(p.color));
      opacity.setX(count,fade*(linger?.64:gather?.79:.96));
      spin.setX(count,p.spin+(p.streak?.5:1.8)*t);
      count++;
    }
    mesh.count=count;
    if(count){
      opacity.clearUpdateRanges();opacity.addUpdateRange(0,count);opacity.needsUpdate=true;
      spin.clearUpdateRanges();spin.addUpdateRange(0,count);spin.needsUpdate=true;
      mesh.instanceMatrix.clearUpdateRanges();mesh.instanceMatrix.addUpdateRange(0,count*16);mesh.instanceMatrix.needsUpdate=true;
      mesh.instanceColor.clearUpdateRanges();mesh.instanceColor.addUpdateRange(0,count*3);mesh.instanceColor.needsUpdate=true;
    }
  }
  function dispose(){
    clear();mesh.removeFromParent();mesh.dispose();geometry.dispose();material.dispose();
  }
  return {play,update,clear,dispose};
}
