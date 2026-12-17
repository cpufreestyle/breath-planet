import * as T from 'three';
import {ImprovedNoise} from 'three/addons/math/ImprovedNoise.js';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
const noise=new ImprovedNoise();
const clamp=x=>Math.min(1,Math.max(0,x));
const smooth=v=>clamp(v)**2*(3-2*clamp(v));
function pixels(size,sample){
 const c=document.createElement('canvas');c.width=c.height=size;
 const ctx=c.getContext('2d'),img=ctx.createImageData(size,size);
 for(let j=0;j<size;j++)for(let i=0;i<size;i++)img.data.set(sample((i+.5)/size,(j+.5)/size),(j*size+i)*4);
 ctx.putImageData(img,0,0);
 const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;return map;
}

// Use a world-space alpha mask for the coast. Keep inner roads and geometry
// opaque. Remove all six faces of the old rectangular estuary slab.
export function softenCoast(geo,center,day,night){
 const attrs=geo.attributes,inside=[],fringe=[];
 let removed=0;
 for(let j=0;j<attrs.position.count;j+=3){
   let outer=false,slab=true;
   for(let i=j;i<j+3;i++){
     const x=Math.abs(attrs.position.getX(i)+center.x),y=attrs.position.getY(i)+center.y,z=Math.abs(attrs.position.getZ(i)+center.z-6);
     if(x>46||z>46)outer=true;
     if(x<54.99||z<54.99||y< -1.19||y> -1.01)slab=false;
   }
   if(slab){removed++;continue}
   (outer?fringe:inside).push(j,j+1,j+2);
 }
 if(removed<12)throw Error('Expected ocean slab, got '+removed);
 const mesh=new T.BufferGeometry();
 for(const [name,a] of Object.entries(attrs)){
   const split=ids=>new T.Float32BufferAttribute(ids.flatMap(i=>[a.getX(i),a.getY(i),a.getZ(i)]),3);
   mesh.setAttribute(name,split(fringe));geo.setAttribute(name,split(inside));
 }
 geo.computeBoundingBox();geo.computeBoundingSphere();
 const uv=[],p=mesh.attributes.position;
 for(let j=0;j<p.count;j++)uv.push(.5+(p.getX(j)+center.x)/112,.5-(p.getZ(j)+center.z-6)/112);
 mesh.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
 function opacity(x,z,span,inner){
   const edge=Math.pow(Math.abs(x)**6+Math.abs(z)**6,1/6);
   return smooth((span-edge+noise.noise(.18*x,.21*z,6)*1.4)/(span-inner));
 }
 const coast=pixels(256,(u,v)=>[255,255,255,255*opacity((u-.5)*112,(v-.5)*112,54.85,46)]);
 const ocean=pixels(512,(u,v)=>{
   const x=(u-.5)*124,z=(v-.5)*124,alpha=opacity(x,z,61,46);
   const ripple=noise.noise(x*.12,z*.81,2)+.46*noise.noise(x*.33,z*1.9,8);
   const light=13*ripple+36*smooth((ripple-.32)*2.1);
   return [64+light,165+light,176+light,255*alpha];
 });
 const sheet=new T.PlaneGeometry(124,124).rotateX(-Math.PI/2);
 for(const [mode,parent,tint] of [['day',day,0xffffff],['night',night,0x657db4]]){
   const edge=new T.Mesh(mesh,new T.MeshBasicMaterial({map:coast,color:tint,transparent:true,vertexColors:true,side:T.DoubleSide}));
   edge.name='fringe_'+mode;parent.add(edge);
   const sea=new T.Mesh(sheet,new T.MeshBasicMaterial({map:ocean,color:tint,transparent:true,depthWrite:false,side:T.DoubleSide}));
   sea.position.set(-center.x,-1.02-center.y,6-center.z);sea.name='sea_'+mode;parent.add(sea);
 }
}

// One continuous surface per bank. Shared geometry keeps dusk, night and
// storm silhouettes identical, including when the bank is held edge-on.
export function cloudBanks(out,items){
 for(let k=0;k<4;k++){
   const cluster=new T.Group(),index=items.length;
   const shape=new T.SphereGeometry(1,72,36);
   const p=shape.attributes.position,colors=[],seed=k*9.73+3;
   for(let i=0;i<p.count;i++){
     const x=p.getX(i),y=p.getY(i),z=p.getZ(i);
     const broad=noise.noise(seed+3.1*x,1.2*y,1.7*z);
     const small=noise.noise(seed+7.4*x,3.6*y,4*z);
     const grain=noise.noise(17*x+seed,7*y,8*z);
     const r=1+.18*broad+.085*small+.041*grain;
     const crest=.67+.28*Math.cos(8*x+seed)+.33*broad;
     const h=y>0?y*(3.1+2.5*crest):y*1.85;
     p.setXYZ(i,11.8*x*r,h*r+.74*broad+.32*small,4.25*z*r);
     const l=smooth(.57+y*.43+.16*z+.22*broad+.10*small+.06*grain);
     colors.push(.32+.68*l,.43+.56*l,.60+.39*l);
   }
   shape.setAttribute('color',new T.Float32BufferAttribute(colors,3));
   shape.computeVertexNormals();shape.computeBoundingBox();
   const h=shape.boundingBox.getSize(new T.Vector3()).multiplyScalar(.5);
   shape.center();
   for(const [mode,color] of [['day',0xffffff],['night',0x8197c7],['storm',0x3b4664]]){
     const m=new T.Mesh(shape,new T.MeshBasicMaterial({vertexColors:true,color}));
     m.name=mode+index;cluster.add(m);
   }
   cluster.name='part'+index;cluster.position.set(-35+k*23,19+(k%3)*4,-11-k*6);
   out.add(cluster);
   items.push({id:'drifting-cloud-'+k,node:cluster.name,kind:'cloud',lighting:true,p:cluster.position.toArray(),h:h.toArray()});
 }
}

export function embers(out){
 const palettes=[[0xff9f51,0xffef91],[0xfb5a92,0xffd6e3],[0x48e1d8,0xb8eaff],[0xc798ff,0xffd884]];
 const glow=pixels(32,(u,v)=>{
   const r=Math.hypot(2*u-1,2*v-1);
   return [255,255,255,255*(.66*Math.exp(-4*r*r)+.34*Math.exp(-24*r*r))*smooth((1-r)*4)];
 });
 function place(name,geo,mat){
    const o=new T.Mesh(geo,mat);o.name=name;o.position.y=-200;out.add(o);
 }
 for(let i=0;i<8;i++){
   const [a,b]=palettes[i%4];
   for(let layer=0;layer<2;layer++){
     const parts=[];
     const count=layer?64:100;
     for(let j=0;j<count;j++){
       const z=1-2*(j+.5)/count,theta=j*2.39996+i;
       const d=new T.Vector3(Math.sqrt(1-z*z)*Math.cos(theta),z,Math.sqrt(1-z*z)*Math.sin(theta)).normalize();
       const r=.86+.14*Math.cos(7.93*j+i);
       const c=new T.Color(j%3===0?b:a);
       for(let k=0;k<(layer?1:2);k++){
         const geo=new T.OctahedronGeometry(layer?.025:.034-k*.011);
         geo.translate(...d.clone().multiplyScalar(r-k*.085).toArray());
         const arr=[];
         for(let q=0;q<geo.attributes.position.count;q++)arr.push(c.r/(k+1),c.g/(k+1),c.b/(k+1));
         geo.setAttribute('color',new T.Float32BufferAttribute(arr,3));parts.push(geo);
       }
     }
     place((layer?'twinkle':'bloom')+i,mergeGeometries(parts),new T.MeshBasicMaterial({vertexColors:true,transparent:true,depthWrite:false}));
   }
   const tail=new T.ConeGeometry(.103,1,6).rotateZ(Math.PI).translate(0,-.5,0);
   place('rocket'+i,tail,new T.MeshBasicMaterial({color:b}));
   place('firelight'+i,new T.PlaneGeometry(2,2),new T.MeshBasicMaterial({map:glow,color:b,transparent:true,depthWrite:false,side:T.DoubleSide}));
   place('reflection'+i,new T.PlaneGeometry(2,2).rotateX(-Math.PI/2),new T.MeshBasicMaterial({map:glow,color:a,transparent:true,opacity:.64,depthWrite:false,side:T.DoubleSide}));
 }
}
