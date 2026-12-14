import * as T from "three";
import {mergeGeometries} from "three/examples/jsm/utils/BufferGeometryUtils.js";

const tau = 2 * Math.PI;
const solid = () => new T.MeshBasicMaterial({vertexColors:true, side:T.DoubleSide});
const vector = (x,y,z) => new T.Vector3(x,y,z);

// Bake static components into one draw. Per-face colours preserve folds and end grain.
function assembly(parts) {
  const painted = parts.map(([source, tint]) => {
    const g = source.index ? source.toNonIndexed() : source;
    if (g !== source) source.dispose();
    const position = g.getAttribute("position"), normal = g.getAttribute("normal");
    const rgb = [], color = new T.Color(tint);
    for (let i=0; i<position.count; i++) {
      const light = normal ? .78 + .20*normal.getY(i) + .10*normal.getZ(i) : 1;
      rgb.push(color.r*light,color.g*light,color.b*light);
    }
    for (const attr of Object.keys(g.attributes)) if (attr !== "position") g.deleteAttribute(attr);
    g.setAttribute("color",new T.Float32BufferAttribute(rgb,3));
    return g;
  });
  const merged = mergeGeometries(painted);
  painted.forEach(g=>g.dispose());
  return new T.Mesh(merged,solid());
}
function polygon(vertices,indices) {
  const g = new T.BufferGeometry();
  g.setAttribute("position",new T.Float32BufferAttribute(vertices.flat(),3));
  g.setIndex(indices); g.computeVertexNormals(); return g;
}
function twig(a,b,radius,sides=7) {
  const start=vector(...a), delta=vector(...b).sub(start);
  const g=new T.CylinderGeometry(radius*.83,radius,delta.length(),sides);
  g.applyQuaternion(new T.Quaternion().setFromUnitVectors(vector(0,1,0),delta.clone().normalize()));
  return g.translate(...start.addScaledVector(delta,.5).toArray());
}
function bed(group,model,x,y,z) {
  group.position.set(x,y,z); group.add(model);
  return model;
}
function boat(group) {
  const bow=[-.64,.28,0],stern=[.64,.28,0],keel=[0,0,0],parts=[];
  for (const side of [-1,1]) {
    const l=[-.26,.10,side*.22],r=[.26,.10,side*.22];
    parts.push([polygon([bow,l,keel,r,stern],[0,1,2,1,3,2,2,3,4]),side>0?0xd4ac77:0xb39c83],
      [polygon([bow,l,[0,.48,0],r,stern],[0,1,2,2,3,4]),side>0?0xffe8bb:0xdbccae],
      [polygon([l,r,[0,.48,0]],[0,1,2]),side>0?0xc89965:0xfaf0d7]);
  }
  const model=bed(group,assembly(parts),1.58,.02,-4.55);
  return (t,a)=>{model.position.set(.28*Math.sin(t*.20),.48*(1-a)+.025*Math.sin(t*.9),.9*(1-a));model.rotation.set(.045*Math.sin(t),.28+.14*Math.sin(t*.30),.045*Math.cos(t*.78))};
}
function swarm(group,fireflies) {
  const count=fireflies?26:13, dummy=new T.Object3D();
  const geo=fireflies?new T.OctahedronGeometry(1):new T.SphereGeometry(1,12,8);
  const mat = fireflies ? new T.MeshBasicMaterial({color:0xffdf76}) : new T.ShaderMaterial({
    transparent:true,depthWrite:false,vertexShader:`
    varying vec3 n,v; void main(){vec4 p=modelViewMatrix*instanceMatrix*vec4(position,1.);
    n=normalize(normalMatrix*mat3(instanceMatrix)*normal);v=-p.xyz;gl_Position=projectionMatrix*p;}`,
    fragmentShader:`varying vec3 n,v;void main(){float edge=pow(1.-abs(dot(normalize(n),normalize(v))),1.5);
    float glint=pow(max(0.,dot(normalize(n),normalize(vec3(-.45,.58,.67)))),32.);
    gl_FragColor=vec4(mix(vec3(.48,.83,.89),vec3(1.),glint),.08+.64*edge+.62*glint);}`});
  const batch=new T.InstancedMesh(geo,mat,count);batch.frustumCulled=false;group.add(batch);
  group.position.set(fireflies?-.58:.21,fireflies?1.36:.27,fireflies?-2.8:-3.5);
  return (t,a)=>{
    for (let i=0;i<count;i++){
      const phase=i*2.39996, rise=(t*.17+i/count)%1;
      if(fireflies){
        const spread=1+1.4*(1-a);
        dummy.position.set(Math.sin(phase+t*.36)*(.24+i/count*.68)*spread,.32*Math.cos(phase*2+t*.56),Math.cos(phase+t*.31)*.42);
        dummy.scale.setScalar(.012+.013*(.5+.5*Math.sin(phase+t*1.1)));
      }else{
        dummy.position.set(.22*Math.sin(phase+rise*6)+.22*rise,2.2*rise,.18*Math.cos(phase));
        dummy.scale.setScalar((.055+.063*(i%4)/3)*Math.min(1,rise*14,(1-rise)*14));
      }
      dummy.updateMatrix();batch.setMatrixAt(i,dummy.matrix);
    }
    batch.instanceMatrix.needsUpdate=true;
  };
}
function constellation(group){
  const coords=[[-1.8,.13,-.1],[-.45,.92,.1],[1.6,-.15,-.4]],parts=[];
  coords.forEach(([x,y,z])=>parts.push([new T.OctahedronGeometry(.095).translate(x,y,z),0xffe0a0]));
  for(let i=1;i<coords.length;i++)parts.push([twig(coords[i-1],coords[i],.019),0xf2c992]);
  const shape=bed(group,assembly(parts),-.42,3.0,-8.5);
  return (t,a)=>{shape.scale.x=.02+.98*a};
}
function curtain(group) {
  const v=[],idx=[],colors=[];
  for(let i=0;i<=54;i++){
    const u=i/54,x=(u-.5)*8,y=.5*Math.sin(u*6)+.22*Math.sin(u*13),z=.64*Math.cos(u*8);
    const h=1.4+.60*Math.sin(u*9), column=.66+.34*Math.sin(u*68+.8*Math.sin(u*14));
    for(const [row,alpha] of [[0,0],[.12,.96],[.42,.63],[1,0]]){
      v.push(x,y+h*row,z-.53*row);
      colors.push(.22+.12*row,.91-.36*row,.56+.34*row,alpha*column*Math.min(1,u*10,(1-u)*10));
    }
    if(i)for(let j=0;j<3;j++){const k=4*i+j;idx.push(k-4,k-3,k,k,k-3,k+1)}
  }
  const g=polygon(v,idx);g.setAttribute("color",new T.Float32BufferAttribute(colors,4));
  const mat=new T.MeshBasicMaterial({vertexColors:true,transparent:true,opacity:.8,side:T.DoubleSide,depthWrite:false});
  const mesh=bed(group,new T.Mesh(g,mat),-.4,2.9,-10);
  return (t,a)=>{mesh.scale.set(.04+.96*a,.90+.1*Math.sin(t*.43),1);mesh.rotation.y=.06*Math.sin(t*.27);mat.opacity=.80+.05*Math.sin(t*.52)};
}
function bloom(group){
  const parts=[];
  // A gold weeping willow above the right-hand pier stays open until recalled.
  // It has a continuous arcing silhouette, unlike the ambient cool point bursts.
  for(let layer=0;layer<2;layer++){
    const count=layer?13:22;
    for(let i=0;i<count;i++){
      const angle=i*tau/count+layer*.20, radius=(layer?.82:1.38)*(.89+.11*Math.sin(i*2.4));
      const crest=.86+Math.cos(angle)*.64+layer*.26, depth=Math.sin(angle)*radius*.7;
      const arc=[],indices=[];
      let tip;
      for(let j=0;j<=6;j++){
        const u=j/6, w=.006+.014*(1-u), x=Math.cos(angle)*radius*u;
        const y=crest*(1-Math.pow(1-u,2))-(layer?.88:1.62)*u*u;
        tip=[x,y,depth*u];arc.push([x-w,y,depth*u],[x+w,y,depth*u]);
        if(j){const k=2*j;indices.push(k-2,k-1,k,k,k-1,k+1)}
      }
      parts.push([polygon(arc,indices),layer?0xffe59c:0xffb646],
        [new T.OctahedronGeometry(.035).translate(...tip),0xffdf87]);
    }
  }
  const model=bed(group,assembly(parts),2.0,3.87,-6.6);
  return(t,a)=>{model.scale.setScalar((.18+.82*a)*(1+.025*Math.sin(t*1.16)));model.position.y=-1.15*(1-a);model.rotation.y=.045*Math.sin(t*.38)};

}
function windows(group){
  const box=(w,h,d,x,y,z)=>new T.BoxGeometry(w,h,d).translate(x,y,z);
  const parts=[[box(2.2,2.7,1.3,0,1.36,-.66),0x304553],[box(2.38,.15,1.58,0,2.76,-.65),0x556371]];
  for(let row=0;row<3;row++)for(let col=0;col<4;col++){
    const x=(col-1.5)*.45,y=.57+row*.75;
    parts.push([box(.31,.42,.03,x,y,.013),(row+col)%3===0?0xffce83:0xffdf9c],
      [box(.025,.42,.035,x,y,.031),0x50473c]);
  }
  for(let row=0;row<3;row++)for(let col=0;col<4;col++) {
    const x=(col-1.5)*.45,y=-.69-row*.75;
    parts.push([box(.26,.33,.02,x,y,.02),0xb78e54]);
  }
  const model=bed(group,assembly(parts),1.75,-.03,-12.3);
  return(t,a)=>{model.scale.y=.95+.05*a};
}
function buoy(group){
  const parts=[
    [new T.CylinderGeometry(.16,.23,.28,14).translate(0,.11,0),0xc05038],
    [new T.CylinderGeometry(.15,.16,.16,14).translate(0,.33,0),0xffe5bb],
    [new T.CylinderGeometry(.025,.035,.58,8).translate(0,.66,0),0x765742],
    [new T.SphereGeometry(.070,8,6).translate(0,.97,0),0xfac276]];
  const model=bed(group,assembly(parts),1.45,-.04,-4.45);
  return(t,a)=>{model.position.y=(1-a)*.42+.041*Math.sin(t*1.23);model.rotation.z=.12*Math.sin(t*.81)};
}
export const leafContact=.65, leafArrival=4.2;
const springStart=vector(-.38,-.027,-2.18), springOutlet=vector(.23,.055,-3.38);
function leafModel(){
  const center=[0,.055,.015], tip=[0,0,-.37], base=[0,0,.30];
  const left=[tip,[-.14,.006,-.20],[-.20,.013,.020],[-.13,.006,.18],base];
  const right=[tip,[.15,.006,-.19],[.216,.008,-.08],[.074,.031,-.027],[.215,.008,.076],[.13,.006,.18],base];
  const face=edge=>polygon([center,...edge],edge.slice(1).flatMap((_,i)=>[0,i+1,i+2]));
  return assembly([
    [face(left),0xc27529],[face(right),0xeaa943],
    [twig([0,.010,-.30],center,.009),0xffd47b],
    [twig(center,[0,.015,.29],.011),0xffd47b],
    [twig(center,[-.16,.027,-.095],.006),0xf9c755],
    [twig(center,[.15,.028,.119],.006),0xffd47b],
    [twig([0,.015,.29],[.04,.021,.42],.011),0xa26534],
  ]);
}
function leaf(group){
  const model=leafModel(), rings=[];
  group.add(model);
  const contact=vector(.04,.021,.42).applyAxisAngle(vector(0,1,0),.12).add(springStart);
  contact.y=-.028;
  const geometry=new T.RingGeometry(.93,1,48);
  geometry.rotateX(-Math.PI/2);
  for(let i=0;i<2;i++){
    const material=new T.MeshBasicMaterial({color:0xb8e4d1,transparent:true,depthWrite:false,side:T.DoubleSide});
    const ring=new T.Mesh(i?geometry.clone():geometry,material);
    ring.position.copy(contact);
    group.add(ring);rings.push(ring);
  }
  const animate=(seconds,amount)=>{
    const floatTime=Math.max(0,seconds-leafContact);
    const glide=T.MathUtils.smoothstep(seconds,leafContact,leafArrival);
    const hover=Math.max(0,seconds-leafArrival);
    const drop=1-T.MathUtils.smoothstep(seconds,0,leafContact);
    const lift=1-amount;
    model.position.copy(springStart).lerp(springOutlet,glide);
    model.position.x+=.16*Math.sin(Math.PI*glide)+.07*Math.sin(hover*.9);
    model.position.y+=(drop+lift)*.48+.008*Math.sin(floatTime*2.1);
    model.rotation.set((drop+lift)*.28+.32*glide,.12+.56*glide+.17*Math.sin(hover*.64),.40*(drop+lift));
    for(let i=0;i<rings.length;i++){
      const ring=rings[i];
      const age=seconds-leafContact-i*.23;
      ring.visible=age>=0&&age<1.25&&amount===1;
      if(ring.visible){
        ring.scale.setScalar(.035+.64*age);
        ring.material.opacity=.62*(1-age/1.25);
      }
    }
  };
  const target=vector(.12,1.25,.82), releasePoint=vector(0,0,0);
  let fromHand=false;
  animate.grip=point=>{
    fromHand=false;
    model.position.copy(point??target);
    model.rotation.set(.52,.12,0);
    model.scale.setScalar(.28);
    for(const ring of rings)ring.visible=false;
  };
  animate.release=()=>{releasePoint.copy(model.position);fromHand=true};
  animate.position=model.position;
  return Object.assign((seconds,amount)=>{
    animate(seconds,amount);
    const approach=fromHand?T.MathUtils.smoothstep(seconds,0,leafContact):1;
    if(approach<1){
      model.position.copy(releasePoint).lerp(springStart,approach);
      model.rotation.set(.52*(1-approach),.12,0);
    }
    model.scale.setScalar(.28+.72*approach);
  },{grip:animate.grip,release:animate.release,position:model.position});
}
function downstreamLeaf(group){
  // The baked shore scene supplies the fixed dinghy beside the dock.
  const model=leafModel();group.add(model);
  return seconds=>{
    const approach=T.MathUtils.smoothstep(seconds,0,1.6);
    model.position.set(.70+.25*(1-approach),.054+.015*Math.sin(seconds*1.6),-4.73+.42*(1-approach));
    model.rotation.set(.32+.04*Math.sin(seconds),.68,.055*Math.sin(seconds*1.6));
  };
}
function log(group){
  const parts=[[twig([-.47,0,.28],[.47,.16,-.25],.13,10),0x9e6550],
    [twig([-.475,0,.285],[-.448,.005,.264],.121,10),0xe0a76c],
    [twig([.10,.10,-.04],[.22,.29,.035],.052),0xa97b55]];
  for(let i=0;i<4;i++)parts.push([twig([-.37+i*.1,.089,.22-i*.045],[.15+i*.06,.19,-.08-i*.09],.015),i%2?0xffac4f:0xd65d2b]);
  const model=bed(group,assembly(parts),.25,.17,-2.02);
  return(t,a)=>{model.position.set(.63*(1-a),.60*(1-a),.38*(1-a));model.rotation.z=.48*(1-a)};
}

const make={shore:boat,deep:g=>swarm(g,false),stars:constellation,forest:g=>swarm(g,true),aurora:curtain,fireworks:bloom,citynight:windows,waves:buoy,spring:leaf,camp:log,downstream:downstreamLeaf};
export function createStoryEffect(theme){
  if(!Object.hasOwn(make,theme))throw new RangeError("Unknown story theme: "+theme);
  const group=new T.Group();group.name="story-"+theme;group.visible=false;
  const animate=make[theme](group);
  let disposed=false;
  return {group,position:animate.position,grip(point){
    if(disposed||!animate.grip)return;
    group.visible=true;animate.grip(point);
  },release:animate.release,update(seconds,amount){
    if(disposed)return;
    const a=Number.isFinite(amount)?T.MathUtils.clamp(amount,0,1):0;
    group.visible=a>0;
    if(!group.visible)return;
    if(theme!=="spring")group.scale.setScalar(Math.min(1,a*4));
    animate(Number.isFinite(seconds)?Math.max(0,seconds):0,a);
  },dispose(){
    if(disposed)return;disposed=true;group.visible=false;group.removeFromParent();
    group.traverse(obj=>{if(obj.isInstancedMesh)obj.dispose();obj.geometry?.dispose();obj.material?.dispose()});
    group.clear();
  }};
}
