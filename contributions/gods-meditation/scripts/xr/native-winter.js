import * as T from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';

// Generate once on the desktop. One mesh per snow layer, never one entity per flake.
export function winterAssets(out,items){
 let seed=239;
 const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 const palette=[0xff424d,0xffc047,0xfff2a1,0x85e9d9];
 const parts=[];
 function add(g,c,x,y,z,light=false){
   const geo=g.index?g.toNonIndexed():g;
   geo.translate(x,y,z);geo.deleteAttribute('uv');
   const tint=new T.Color(c), normal=geo.attributes.normal,colors=[];
   for(let i=0;i<normal.count;i++){
     const s=light?1:.69+.27*normal.getY(i)+.16*normal.getZ(i)-.12*normal.getX(i);
     colors.push(tint.r*s,tint.g*s,tint.b*s);
   }
   geo.setAttribute('color',new T.Float32BufferAttribute(colors,3));parts.push(geo);
 }
 function bake(name){
   const geo=mergeGeometries(parts);parts.length=0;
   const mesh=new T.Mesh(geo,new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide}));
   mesh.name=name;mesh.position.y=-200;out.add(mesh);return mesh;
 }
 const orb=(x,y,z,r,c)=>add(new T.IcosahedronGeometry(r,0),c,x,y,z,true);
 function pine(x,z,s){
   add(new T.CylinderGeometry(.18*s,.29*s,1.8*s,8),0x804637,x,.9*s,z);
   for(let j=0;j<5;j++){
     const r=(2.48-.385*j)*s,y=(.95+1.33*j)*s;
     add(new T.ConeGeometry(r,3.1*s,12),j%2?0x127263:0x095542,x,y+1.55*s,z);
     add(new T.ConeGeometry(r*.91,2.84*s,12),0xe5f5fc,x,y+1.85*s,z);
     for(let i=0;i<18-j*2;i++){
       const a=i*6.283/(18-j*2)+j*.54;
       orb(x+r*.96*Math.cos(a),y+(.1+.13*Math.sin(3*a))*s,z+r*.96*Math.sin(a),.145*s,palette[(i+j)%4]);
     }
   }
   const points=[];
   for(let i=0;i<10;i++){
     const a=i*.6283185,r=(i%2?.33:.78)*s;
     points.push(new T.Vector2(Math.sin(a)*r,Math.cos(a)*r));
   }
   const star=new T.ExtrudeGeometry(new T.Shape(points),{depth:.12*s,bevelEnabled:false});
   add(star,0xffde60,x,9.7*s,z,true);
   for(let j=0;j<7;j++){
     const a=j*2.39,xx=x+Math.sin(a)*1.66*s,zz=z+Math.cos(a)*1.66*s,h=(.56+.14*(j%3))*s;
     add(new T.BoxGeometry(.81*s,h,.75*s),j%2?0xcd2939:0x03756e,xx,h*.5,zz);
     add(new T.BoxGeometry(.15*s,h+.02,.78*s),0xffd46a,xx,h*.5,zz);
     add(new T.BoxGeometry(.83*s,h+.03,.14*s),0xffd46a,xx,h*.5,zz);
   }
 }
 pine(0,0,1);
 const tree=bake('part'+items.length);
 tree.geometry.translate(0,-5.24,0);tree.position.set(-1.48,5.34,29.25);
 items.push({node:tree.name,id:'holiday-fir',kind:'prop',p:tree.position.toArray(),h:[2.48,5.24,2.48]});
 function prop(id){
   const obj=bake('part'+items.length);
   const geo=obj.geometry;geo.computeBoundingBox();
   const h=geo.boundingBox.getSize(new T.Vector3()).multiplyScalar(.5);
   geo.boundingBox.getCenter(obj.position);geo.center();
   items.push({node:obj.name,id,kind:'prop',p:obj.position.toArray(),h:h.toArray()});
 }
 for(const [i,[x,z]] of [[-25.7,1.3],[25.9,24],[-10.3,26],[9.6,34.4],[27.2,34]].entries()){
   pine(x,z,.42);prop('winter-tree-'+i);
 }
 // Warm festoons over the boulevards with hanging star-coloured lamps.
 for(const [x,z] of [[-21,4],[-10,4],[1,4],[12,4],[21,4],[-18,22.6],[-8,22.6],[4,22.6],[14,22.6],[21,22.6]]){
   for(const sign of [-1,1])add(new T.CylinderGeometry(.048,.069,4.9,6),0x264654,x,2.45,z+sign*2.42);
   const path=[];
   for(let j=0;j<=12;j++){
     const d=(j-6)/6,h=4.03+.82*d*d;
     path.push(new T.Vector3(x,h,z+d*2.42));
     orb(x,h-.075,z+d*2.42,j===6?.16:.094,palette[j%4]);
   }
   add(new T.TubeGeometry(new T.CatmullRomCurve3(path),12,.036,4),0x214534,0,0,0);
   prop('festoon-'+x+'-'+z);
 }
 for(let i=0;i<8;i++){
   for(let j=0;j<68;j++){
     const r=.041+.09*random();
     add(new T.OctahedronGeometry(r),j%4?0xfffefe:0xc0eaff,random()*86-43,random()*4.8,random()*75-37,true);
   }
   bake('flurry'+i);
 }
 function branch(points,r){
   for(let j=1;j<points.length;j++){
     const a=new T.Vector3(...points[j-1]),b=new T.Vector3(...points[j]);
     const axis=b.clone().sub(a);
     const q=new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),axis.clone().normalize());
     add(new T.CylinderGeometry(r,r*.8,axis.length()+r,5).applyQuaternion(q),0xd6efff,...a.lerp(b,.5).toArray(),true);
   }
 }
 branch([[0,0,0],[-.62,-1.8,0],[.4,-1.66,.13],[-.4,-3.2,0],[.12,-3.04,0],[-.52,-5,.09]],.071);
 branch([[.12,-2.21,.1],[1.04,-2.7,.2],[.96,-3,.17],[1.72,-3.27,.2]],.038);
 bake('cloudBolt');
}
