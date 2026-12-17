import * as T from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import {RallyTrack} from './rally-track.js';

// Distance samples share the same closed route as the original city rally.
export function driverRoute(){
 const track=new RallyTrack(1), n= Math.round(track.totalLength*4);
 return Array.from({length:n},(_,i)=>{
   const {pos}=track.sampleAtS((i/n)*track.totalLength+7);
   return [+pos[0].toFixed(5),+pos[2].toFixed(5)];
 }).flat();
}

export function driverAssets(out){
 const parts=[];
 function part(g,c,x=0,y=0,z=0){
   const geo=g.index?g.toNonIndexed():g;
   geo.translate(x,y,z);geo.deleteAttribute('uv');
   const colors=[],tint=new T.Color(c);
   for(let i=0;i<geo.attributes.position.count;i++){
     const n=geo.attributes.normal;
     const s=.69+.22*n.getY(i)+.10*n.getZ(i)-.07*n.getX(i);
     colors.push(tint.r*s,tint.g*s,tint.b*s);
   }
   geo.setAttribute('color',new T.Float32BufferAttribute(colors,3));
   parts.push(geo);
 }
 const ink=0x14212b, trim=0x375064, mint=0x7ff9d3, amber=0xffab46;
 function box(w,h,d,x,y,z,c,rx=0,rz=0){
   part(new T.BoxGeometry(w,h,d).rotateX(rx).rotateZ(rz),c,x,y,z);
 }
 function pipe(points,r,c){
   part(new T.TubeGeometry(new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p))),24,r,6),c);
 }
 function bake(name){
   const mesh=new T.Mesh(mergeGeometries(parts),new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide}));
   mesh.name=name;mesh.position.y=-200;out.add(mesh);parts.length=0;
 }
 // In metres relative to the seated driver's eyes, with the upper view clear.
 box(1.52,.32,.53,0,-.519,-.94,ink,.09);
 box(1.47,.105,.86,0,-.438,-1.53,0x087e88,-.065);
 for(const side of [-1,1]){
   const x=.67*side;
   pipe([[x,-.33,-1.17],[x*.91,-.326,-1.55],[x*.84,-.357,-1.94]],.019,0x37c4bf);
   pipe([[x,-.35,-1.17],[x*.82,-.339,-.88],[x*.63,-.332,-.679],[x*.3,-.308,-.658],[0,-.29,-.651]],.012,mint);
   for(let i=0;i<6;i++)box(.13,.008,.013,.47*side,-.354-i*.002,-.79-i*.022,0x0b1924,.09);
   box(.126,.021,.039,.57*side,-.349,-.714,amber);
 }
 box(.53,.164,.087,0,-.364,-.699,trim,-.30);
 box(.50,.14,.025,0,-.354,-.649,ink,-.30);
 for(const sign of [-1,1]){
   const x=.127*sign;
   part(new T.TorusGeometry(.066,.0045,6,36,4.48).rotateZ(-.67).rotateX(-.32),sign<0?mint:amber,x,-.36,-.627);
   for(let i=0;i<=12;i++){
     const a=-.67+i*.371;
     box(.009,.004,.005,x+.052*Math.cos(a),-.36+.048*Math.sin(a),-.619-.015*Math.sin(a),0xb1cddb,-.3,a);
   }
   box(.067,.006,.004,x,-.356,-.611,0xff8b47,0,sign*.53);
 }
 bake('dash');
 part(new T.TorusGeometry(.184,.022,10,56),ink);
 part(new T.TorusGeometry(.184,.023,9,9,.26).rotateZ(Math.PI/2-.13),amber);
 for(const sign of [-1,1]){
   box(.153,.045,.025,.102*sign,-.018,0,trim,0,.17*sign);
   box(.038,.008,.005,.105*sign,-.01,.016,mint);
 }
 box(.043,.15,.028,0,-.11,0,trim);
 part(new T.CylinderGeometry(.067,.07,.045,16).rotateX(Math.PI/2),ink);
 part(new T.TorusGeometry(.046,.003,6,32),amber,0,0,.024);
 for(const side of [-1,1])box(.027,.01,.005,.01*side,0,.026,mint,0,side*.78);
 bake('wheel');
 // Two open rails per bone. The cap finishes at the tracked fingertip.
 const rails=mergeGeometries([-1,1].map(x=>new T.CylinderGeometry(.18,.18,1,6)
   .rotateX(Math.PI/2).translate(x,0,-.5)));
 const u=new T.CatmullRomCurve3([[-1,0,0],[-1,0,-.5],[-.81,0,-.83],[0,0,-1],[.81,0,-.83],[1,0,-.5],[1,0,0]].map(p=>new T.Vector3(...p)));
 const finger=new T.TubeGeometry(u,26,.205,6);
 // Keep the luminous stroke thin along the length of each digit.
 const p=finger.attributes.position;
 for(let i=0;i<p.count;i++){
   const center=u.getPointAt(Math.floor(i/7)/26);
   p.setXYZ(i,p.getX(i),p.getY(i),center.z+(p.getZ(i)-center.z)*.16);
 }
 const edge=new T.CatmullRomCurve3([[-1,0,-.91],[-1.08,0,-.15],[-.76,0,.96],[0,0,1.03],[.79,0,.9],[1.14,0,-.04],[1,0,-.91]].map(p=>new T.Vector3(...p)));
 const palm=new T.TubeGeometry(edge,29,.071,6);
 const lit=new T.MeshBasicMaterial({color:0xffec9a,side:T.DoubleSide});
 for(let i=0;i<2;i++){
   for(let j=0;j<=5;j++){
     if(j<5)for(const key of j===0?['shaft']:['shaft','joint']){
       const bone=new T.Mesh(rails,lit);
       bone.name=key+i+'_'+j;bone.position.y=-200;out.add(bone);
     }
     const line=new T.Mesh(j<5?finger:palm,lit);
     line.name=j<5?'digit'+i+'_'+j:'heel'+i;line.position.y=-200;out.add(line);
   }
 }
}
