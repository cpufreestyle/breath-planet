import * as T from 'three';
import {ImprovedNoise} from 'three/addons/math/ImprovedNoise.js';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';

const tau=Math.PI*2,noise=new ImprovedNoise();
const field=(x,y,z)=>noise.noise(x,y,z)+.49*noise.noise(x*2.3,y*2.3,z*2.3)+.24*noise.noise(x*5.6,y*5.6,z*5.6);
const mat=new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide});
const warm=new T.Color(0xff6b19), coal=new T.Color(0x281f29);
const sun=new T.Vector3(.48,.8,.34).normalize();

// Bake turbulent surfaces with directional illumination and light from the
// rising core. The crown and rolling rim are separate meshes with parallax.
function mass(kind,seed){
 const small=kind==='puff', fire=kind==='core', rim=kind==='rim'||kind==='surge';
 const geo=rim?new T.TorusGeometry(.73,.255,24,104).rotateX(-Math.PI/2):
   new T.SphereGeometry(1,small?18:72,small?12:38);
 const points=geo.attributes.position, shades=[], fields=[],p=new T.Vector3();
 for(let i=0;i<points.count;i++){
   p.fromBufferAttribute(points,i);
   const w=field(p.x*4+seed,p.y*5,p.z*4);
   const angle=Math.atan2(p.z,p.x), r=.95+.105*w+.026*Math.sin(angle*11+3*p.y)*Math.hypot(p.x,p.z);
   fields.push(w);
   if(kind==='stem'){
     const h=p.y*.5+.5;
     const radius=(.83+.48*Math.cos(h*tau)+.17*Math.cos(4*Math.PI*h))*r;
     p.set(p.x*radius+.18*Math.sin(6*h),h+.028*w,p.z*radius+.1*Math.sin(10*h));
   }else if(rim){
     const lobe=.07*Math.sin(angle*13)+.036*Math.cos(angle*23);
     p.multiplyScalar(r+lobe);p.y+=.074*w+.047*Math.sin(angle*9);
   }else p.multiplyScalar(r);
   points.setXYZ(i,p.x,p.y,p.z);
 }
 geo.computeVertexNormals();
 const normal=new T.Vector3();
 for(let i=0;i<points.count;i++){
   p.fromBufferAttribute(points,i);normal.fromBufferAttribute(geo.attributes.normal,i);
   const cloud=fields[i],light=Math.max(0,normal.dot(sun));
   const v=Math.min(1,Math.max(0,.21+.51*light+.23*cloud+.17*p.y));
   const c=coal.clone().lerp(new T.Color(kind==='surge'?0xc89364:0xaea49e),v*v);
   const hot=Math.min(1,Math.max(0,.35-.92*p.y+.36*cloud));
   if(fire)c.set(0xd83306).lerp(new T.Color(0xffdc67),Math.max(0,Math.min(1,.63+.68*cloud-.34*p.y))).lerp(new T.Color(0xfffac8),Math.max(0,-p.y+.3*cloud));
   else if(!small&&kind!=='surge')c.lerp(warm,hot*hot*(kind==='stem'?.45:.65));
   shades.push(c.r,c.g,c.b);
 }
 geo.setAttribute('color',new T.Float32BufferAttribute(shades,3));
 return geo;
}
function groundMark(shock){
 const canvas=document.createElement('canvas');canvas.width=canvas.height=384;
 const ctx=canvas.getContext('2d');ctx.translate(192,192);
 const fill=ctx.createRadialGradient(0,0,0,0,0,192);
 for(const [u,c] of shock?
   [[0,'#ffd76300'],[.52,'#ffc78300'],[.75,'#ffe5a399'],[.78,'#fff4cb00'],[.87,'#ffb46a44'],[.95,'#fff7c8ee'],[1,'#fff0dc00']]:
   [[0,'#100f11ed'],[.53,'#2d2023f9'],[.68,'#693425dd'],[.79,'#30201bd9'],[1,'#21151900']])fill.addColorStop(u,c);
 ctx.fillStyle=fill;ctx.fillRect(-192,-192,384,384);
 if(!shock)for(let i=0;i<82;i++){
   ctx.rotate(2.39996);ctx.strokeStyle=i%6?'#1c1718c0':'#ef6e27ad';ctx.lineWidth=1+i%4;
   ctx.beginPath();ctx.moveTo(0,36+i%50);ctx.lineTo(-8,108);ctx.lineTo(6,117);ctx.lineTo(i%13,130+i%49);ctx.stroke();
 }
 const map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace;
 return new T.Mesh(new T.PlaneGeometry(2,2).rotateX(-Math.PI/2),
   new T.MeshBasicMaterial({map,transparent:true,depthWrite:false,side:T.DoubleSide}));
}
function wreck(seed){
 const parts=[];
 for(let j=0;j<32;j++){
   const a=j*2.4+seed,r=.18+.68*((j*13)%31)/31;
   const wall=j%8===0,rod=j%7===0&&!wall;
   const geo=new T.BoxGeometry(rod?.024:.27+.32*Math.sin(j+seed)**2,wall?.85:rod?.99:.1+.24*r,.13+(rod?-.106:.18*Math.sin(j)**2));
   geo.rotateX(.54*Math.sin(j*13)).rotateZ(.56*Math.cos(j*12)).rotateY(a*.86);
   geo.translate(r*Math.cos(a),.26*(1-r)+(wall?.22:.04),r*Math.sin(a));
   const c=new T.Color([0x9d7658,0x5d5148,0x473b39,0x695452,0xa08c7a,0x30282a][j%6]),colors=[];
   for(let k=0;k<geo.attributes.position.count;k++){
     const shade=.4+.5*Math.max(0,new T.Vector3().fromBufferAttribute(geo.attributes.normal,k).dot(sun));
     colors.push(c.r*shade,c.g*shade,c.b*shade);
   }
   geo.setAttribute('color',new T.Float32BufferAttribute(colors,3));parts.push(geo);
 }
 return mergeGeometries(parts);
}
// Render a small volume at export time. The headset only draws the resulting
// soft edges over a solid, moving 3-D stem and cap; no per-eye volume marching.
function vapor(seed,heat,flat=false){
 const N=176,D=86,den=new Float32Array(N*N*D),lit=new Float32Array(den.length);
 const clamp=x=>Math.min(1,Math.max(0,x));
 const canvas=document.createElement('canvas');canvas.width=canvas.height=N;
 const ctx=canvas.getContext('2d'),image=ctx.createImageData(N,N);
 for(let k=0;k<D;k++)for(let j=0;j<N;j++)for(let i=0;i<N;i++){
   const x=i*2/N-1,y=j*2/N-1,z=k*2/D-1,r=x*x+y*y+z*z;
   if(r>.99)continue;
   const w=field(x*3.6+seed,y*3.6,z*3.6);
   const curl=field(x*8+w,y*8+seed,z*8);
   const detail=noise.noise(x*33+seed,y*33,z*33);
   const d=.48-r+.37*w+.14*curl+.07*detail;
   den[(k*N+j)*N+i]=clamp(d*4)*clamp((1-r)*4)*(.13+.07*w);
 }
 // Directional sunlight attenuated through the plume.
 for(let j=0;j<N;j++)for(let k=0;k<D;k++)for(let i=0;i<N;i++){
   const q=(k*N+j)*N+i;
   const prev=j&&k&&i?(lit[q-N-1]*.57+lit[q-N-N*N]*.43):1;
   lit[q]=prev*Math.exp(-den[q]*.84);
 }
 for(let j=0;j<N;j++)for(let i=0;i<N;i++){
   let trans=1,R=0,G=0,B=0;
   for(let k=0;k<D;k++){
     const idx=(k*N+j)*N+i,d=den[idx];
     if(!d)continue;
     const alpha=trans*d,brightness=lit[idx],y=j/N;
     const glow=heat*clamp(.12+y*1.12-.25*brightness)*(.6+3.6*d);
     R+=alpha*(39+166*brightness+232*glow);
     G+=alpha*(36+157*brightness+105*glow*glow);
     B+=alpha*(38+148*brightness+34*glow*glow);
     trans*=1-d;
     if(trans<.005)break;
   }
   const idx=(j*N+i)*4,a=Math.max(.001,1-trans);
   image.data.set([R/a,G/a,B/a,255*(1-trans)],idx);
 }
 ctx.putImageData(image,0,0);
 const map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace;
 return new T.MeshBasicMaterial({map,transparent:true,depthWrite:false,opacity:flat?.76:.96,side:T.DoubleSide});
}
export function blastAssets(out){
 function place(node,name){node.name=name;node.position.y=-200;out.add(node)}
 for(const [i,kind] of ['stem','crown','rim','core'].entries())place(new T.Mesh(mass(kind,i*4.37),mat),'blast_'+kind);
 const variants=[vapor(4,.08),vapor(13,.12),vapor(20,.1)];
 const heated=[vapor(5,.76),vapor(27,.94)];
 const dust=vapor(2,.26,true);
 const quad=new T.PlaneGeometry(2,2);
 for(let i=0;i<18;i++)place(new T.Mesh(quad,heated[i%2]),'heat'+i);
 for(let i=0;i<14;i++)place(new T.Mesh(quad,dust),'front'+i);
 const heaps=[0,1,2].map(wreck);
 for(let i=0;i<16;i++)place(new T.Mesh(quad,variants[i%3]),'cloud'+i);
 for(let i=0;i<72;i++)place(new T.Mesh(heaps[i%3],mat),'ash'+i);
 place(groundMark(false),'scorch');place(groundMark(true),'pressure');
 const hot=new T.MeshBasicMaterial({color:0xffce66});
 const spark=new T.ConeGeometry(1,1,4);
 for(let i=0;i<24;i++)place(new T.Mesh(spark,hot),'ember'+i);
}
