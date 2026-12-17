import {softenCoast,cloudBanks} from './native-sky.js';
import * as T from 'three';

// Scene-local light, with no opaque sky or full-screen filter over passthrough.
const night=new T.MeshBasicMaterial({vertexColors:true,color:0x657db4,side:T.DoubleSide});
const unlit=opts=>new T.MeshBasicMaterial({...opts,side:T.DoubleSide});
function texture(paint){
 const c=document.createElement('canvas');c.width=c.height=128;paint(c.getContext('2d'));
 const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;return map;
}
const glass=unlit({vertexColors:true,transparent:true,depthWrite:false,map:texture(c=>{
 const glow=c.createRadialGradient(64,64,13,64,64,63);
 glow.addColorStop(0,'rgba(255,230,170,.69)');glow.addColorStop(1,'rgba(255,202,126,0)');
 c.fillStyle=glow;c.fillRect(0,0,128,128);
 c.shadowColor='#ffe7b7';c.shadowBlur=12;
 const g=c.createLinearGradient(0,32,0,98);
 g.addColorStop(0,'#fff');g.addColorStop(.68,'#ffe9bc');g.addColorStop(1,'#ffa85c');
 c.fillStyle=g;c.fillRect(31,36,30,56);c.fillRect(66,36,31,56);
 c.shadowBlur=0;c.fillStyle='#623c34af';c.fillRect(30,48,68,3);c.fillRect(61,36,5,56);
})});
const white=new T.Color(),v=new T.Vector3(),up=new T.Vector3(0,1,0);
function batch(){
 const xyz=[],rgb=[],uv=[];
 return {
  card(p,x,y,col){
   for(const [s,t] of [[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]]){
    v.copy(p).addScaledVector(x,s).addScaledVector(y,t);
    xyz.push(v.x,v.y,v.z);rgb.push(col.r,col.g,col.b);uv.push(.5+.5*s,.5+.5*t);
   }
  },
  mesh(mat){
   if(!xyz.length)return null;
   const geo=new T.BufferGeometry();
   for(const [k,array,size] of [['position',xyz,3],['uv',uv,2],['color',rgb,3]])
    geo.setAttribute(k,new T.Float32BufferAttribute(array,size));
   return new T.Mesh(geo,mat);
  }
 };
}

// Project the window quads onto actual walls. Skip roofs, thin ribs and voids.
function panes(geo,material,half,seed){
 const target=new T.Mesh(geo,material),windows=batch(),ray=new T.Raycaster();
 const rows=Math.min(12,Math.max(1,Math.floor(half.y*1.35)));
 // Bake the glass gradient and projecting sill into the building's own
 // vertex stream, so both lighting variants and the focus mesh share them.
 const positions=[],colors=[];
 function faceQuad(p,x,y,lower,upper){
   for(const [s,t] of [[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]]){
     v.copy(p).addScaledVector(x,s).addScaledVector(y,t);
     const color=t<0?lower:upper;
     positions.push(v.x,v.y,v.z);colors.push(color.r,color.g,color.b);
   }
 }
 let count=0;
 for(let face=0;face<4;face++){
  const theta=face*Math.PI/2;
  const side=new T.Vector3(Math.cos(theta),0,-Math.sin(theta));
  const normal=new T.Vector3(Math.sin(theta),0,Math.cos(theta));
  const width=face%2?half.z:half.x,depth=face%2?half.x:half.z;
  const columns=Math.min(7,Math.max(1,Math.floor(width*1.55)));
  for(let row=0;row<rows;row++)for(let j=0;j<columns;j++){
   const pattern=(seed*131+row*29+face*53+j*17+row*j*7)%23;
   if(pattern<8)continue;
   const y=-half.y+half.y*1.73*(row+.75)/rows;
   const p=side.clone().multiplyScalar(width*1.67*((j+.5)/columns-.5));
   ray.set(p.addScaledVector(up,y).addScaledVector(normal,depth+.4),normal.clone().negate());
   const hit=ray.intersectObject(target,false)[0];
   if(!hit||hit.distance>depth+.52||Math.abs(hit.face.normal.dot(normal))<.88)continue;
   const n=hit.face.normal.clone();
   if(n.dot(normal)<0)n.negate();
   const right=up.clone().cross(n).normalize().multiplyScalar(Math.min(.62,width*.8/columns));
   const height=n.clone().cross(right).normalize().multiplyScalar(Math.min(.71,half.y*.9/rows));
   const col=new T.Color(pattern%6===0?0xb3e3ff:pattern%3===0?0xffc581:0xfff4c8);
   const p0=hit.point.clone().addScaledVector(n,.024);
   const x=right.clone().multiplyScalar(.52),rise=height.clone().multiplyScalar(.48);
   const glint=.45+.34*(n.x*.35+n.z*.51+.34)+.12*Math.sin(seed+row*.8);
   const top=new T.Color(pattern%5===0?0x989e97:0x79a6b5).multiplyScalar(glint);
   const base=new T.Color(pattern%6===0?0x435e6b:0x253f4c).multiplyScalar(glint);
   faceQuad(p0,x,rise,base,top);
   // A narrow sunlit ledge, with actual side parallax.
   const edge=p0.clone().sub(rise).addScaledVector(n,.05);
   const ledge=new T.Color(0xe9ded0).multiplyScalar(glint);
   faceQuad(edge,x.clone().multiplyScalar(1.11),n.clone().multiplyScalar(.068).addScaledVector(up,-.025),ledge,ledge);
   windows.card(hit.point.addScaledVector(n,.051),right,height,col.multiplyScalar(pattern%4===0?.63:1));
   count++;
  }
 }
 if(count){
   for(const [key,src] of [['position',positions],['color',colors]]){
     const a=geo.attributes[key].array,joined=new Float32Array(a.length+src.length);
     joined.set(a);joined.set(src,a.length);geo.setAttribute(key,new T.BufferAttribute(joined,3));
   }
   geo.deleteAttribute('normal');geo.computeVertexNormals();geo.computeBoundingBox();geo.computeBoundingSphere();
 }
 return {mesh:windows.mesh(glass),count};
}

export function architecture(geo,material,half,entry,index){
 const group=new T.Group(),day=new T.Mesh(geo,material),evening=new T.Mesh(geo,night);
 day.name='day'+index;evening.name='night'+index;
 if(entry.kind==='building'){
   const {mesh,count}=panes(geo,material,half,index);
   if(mesh){mesh.name='panes'+index;evening.add(mesh)}
   entry.windows=count;
 }
 if(entry.kind==='ground')softenCoast(geo,new T.Vector3(...entry.p),day,evening);
 group.add(day,evening);entry.lighting=true;
 return group;
}

export function skyAndShadows(out,items){
 // Billboards have a world-space centre and a soft, transparent outer halo.
 for(const sun of [true,false]){
   const image=texture(c=>{
     const g=c.createRadialGradient(64,64,0,64,64,64);
     const hue=sun?'255,172,79':'165,212,255';
     for(const [at,a] of [[0,.82],[.39,.57],[.53,.22],[1,0]])g.addColorStop(at,'rgba('+hue+','+a+')');
     c.fillStyle=g;c.fillRect(0,0,128,128);
     c.beginPath();c.arc(64,64,25,0,Math.PI*2);c.clip();
     const face=c.createLinearGradient(56,40,70,89);
     face.addColorStop(0,sun?'#fffde4':'#fffef2');
     face.addColorStop(1,sun?'#ffbe63':'#acccf4');
     c.fillStyle=face;c.fillRect(38,38,52,52);
     if(!sun)for(const [x,y,r] of [[48,52,6],[57,57,4],[73,71,9],[62,79,3],[82,52,4],[72,47,2]]){
       c.fillStyle='rgba(77,111,169,.18)';c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fill();
     }
   });
   const disk=new T.Mesh(new T.PlaneGeometry(2,2),new T.MeshBasicMaterial({map:image,transparent:true,depthWrite:false}));
   disk.name=sun?'skySun':'skyMoon';disk.position.y=-200;out.add(disk);
 }
 const lightMap=texture(c=>{
   const g=c.createRadialGradient(64,64,0,64,64,64);
   g.addColorStop(0,'rgba(255,235,164,.78)');g.addColorStop(.42,'rgba(255,182,83,.37)');g.addColorStop(1,'rgba(254,165,72,0)');
   c.fillStyle=g;c.fillRect(0,0,128,128);
 });
 const lights=batch(),reflection=batch();
 for(const z of [2,8,21,34])for(let i=0;i<10;i++){
    lights.card(new T.Vector3(i*5-22.5,.27,z),new T.Vector3(2.15,0,0),new T.Vector3(0,0,2.9),white);
 }
 for(let column=0;column<12;column++){
   const x=column*5.1-28;
   for(let j=0;j<16;j++){
     const f=j/16;
     const p=new T.Vector3(x+.47*Math.sin(column*26+j*13),-.944,41.1+f*10.7);
     const col=new T.Color(column%3?0xffdab0:0x8ffbff).multiplyScalar(1-f*.86);
     reflection.card(p,new T.Vector3(.4+.65*f,0,0),new T.Vector3(0,0,.09+.09*f),col);
   }
 }
 const glow=lights.mesh(unlit({map:lightMap,transparent:true,depthWrite:false}));
 const rays=reflection.mesh(unlit({map:lightMap,transparent:true,vertexColors:true,depthWrite:false}));
 glow.name='streetlight';rays.name='reflections';
 glow.position.y=rays.position.y=-200;out.add(glow,rays);
 cloudBanks(out,items);
}

// Support points from the real roof, eaves and base in local coordinates.
export function shadowHull(geo){
 const p=geo.attributes.position,ids=new Set();
 for(const y of [-8,-1,0,1,8])for(let k=0;k<16;k++){
   const x=Math.cos(Math.PI*k/8),z=Math.sin(Math.PI*k/8);
   let best=-Infinity,index=0;
   for(let i=0;i<p.count;i++){
     const d=x*p.getX(i)+y*p.getY(i)+z*p.getZ(i);
     if(d>best){best=d;index=i}
   }
   ids.add(index);
 }
 return [...ids].flatMap(i=>[p.getX(i),p.getY(i),p.getZ(i)].map(n=>+n.toFixed(3)));
}

// Fixed street, quay and beach heights. Elevated structures are separate nodes.
export function streetHeights(pos){
 const size=224,grid=new Uint8Array(size*size);
 const start=x=>Math.max(0,Math.ceil(2*x+111.5));
 const end=x=>Math.min(size-1,Math.floor(2*x+111.5));
 for(let i=0;i<pos.length;i+=9){
   const [a,y,b,c,h,d,e,t,f]=pos.slice(i,i+9);
   if(Math.max(y,h,t)>.56||Math.min(y,h,t)<-1.1)continue;
   const det=(c-a)*(f-b)-(e-a)*(d-b);
   if(Math.abs(det)<1e-6)continue;
   for(let j=start(Math.min(b,d,f)-6);j<=end(Math.max(b,d,f)-6);j++){
     for(let k=start(Math.min(a,c,e));k<=end(Math.max(a,c,e));k++){
       const x=(k-111.5)*.5-a,z=(j-111.5)*.5+6-b;
       const u=(x*(f-b)-z*(e-a))/det,v=(z*(c-a)-x*(d-b))/det;
       if(u<0||v<0||u+v>1)continue;
       const at=j*size+k;
       grid[at]=Math.max(grid[at],Math.round(110+100*(y+u*(h-y)+v*(t-y))));
     }
   }
 }
 return btoa(String.fromCharCode(...grid));
}
