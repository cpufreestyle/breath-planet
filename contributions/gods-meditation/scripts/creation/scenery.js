import * as T from "three";
import {GLTFLoader} from "three/examples/jsm/loaders/GLTFLoader.js";
import {rooms} from "./world.js";
const tones=[0xf2af54,0x83d7c7,0xec9182],facades=[0xcfa878,0xb96749,0x70b49f];
export const addresses={library:[-.64,-.02],workshop:[.05,-.35],greenhouse:[.62,.07]};
export function makeScenery(invalidate){
 const group=new T.Group(),targets=[],materials=new Map(),geometries=new Map();
 let park,pending,person,previewWalk=false,windowMesh;
 function material(color){if(!materials.has(color))materials.set(color,new T.MeshStandardMaterial({color,roughness:.78}));return materials.get(color)}
 function geo(key,make){if(!geometries.has(key))geometries.set(key,make());return geometries.get(key)}
 function mesh(parent,geometry,color,x,y,z,sx,sy,sz){
   const m=new T.Mesh(geometry,material(color));m.position.set(x,y,z);m.scale.set(sx,sy,sz);parent.add(m);return m
 }
 const box=(p,c,x,y,z,a,b,d)=>mesh(p,geo("box",()=>new T.BoxGeometry()),c,x,y,z,a,b,d);
 const cyl=(p,c,x,y,z,a,b,d)=>mesh(p,geo("cyl",()=>new T.CylinderGeometry(.5,.5,1,20)),c,x,y,z,a,b,d);
 const ball=(p,c,x,y,z,a,b,d)=>mesh(p,geo("sphere",()=>new T.SphereGeometry(.5,16,12)),c,x,y,z,a,b,d);
 const cone=(p,c,x,y,z,a,b,d)=>mesh(p,geo("cone",()=>new T.ConeGeometry(.5,1,7)),c,x,y,z,a,b,d);
 function hit(node,key){node.traverse(o=>{if(o.isMesh){o.userData.pick=key;targets.push(o)}})}
 function tree(x,z,s){
   cyl(group,0x87614e,x,.13*s,z,.035*s,.26*s,.035*s);ball(group,0x608d76,x,.32*s,z,.19*s,.32*s,.19*s);
   ball(group,0x85a486,x+.045*s,.37*s,z,.13*s,.2*s,.13*s);
 }
 function house(id,i,scene){
   const [x,z]=addresses[id],h=new T.Group();group.add(h);h.position.set(x,0,z);
   const style=scene.buildings[id];
   if(!style){hit(box(h,0xae967d,0,.016,0,.43,.032,.34),"house:"+id);return}
   const y=.32+style*.065;
   box(h,facades[i],0,y/2,0,.45,y,.34);
   box(h,0x584d4b,0,y+.012,0,.5,.035,.39);
   if(i===1)cyl(h,0x955a49,.14,y+.095,-.055,.072,.19,.072);
   if(i===2){const ridge=cone(h,0xb2d9cd,0,y+.085,0,.53,.18,.43);ridge.rotation.y=.4}
   for(let row=0;row<2;row++)for(let col=0;col<4;col++){
     const idRoom=i===0?(col===3?"film":"lamp"):i===1?"bell":"leaf",r=scene.rooms[idRoom];
     const w=box(h,r.style?tones[r.style-1]:0x536b68,-.158+col*.105,.105+row*.15,.175,.068,.092,.013);
     box(h,0xd6c9a7,w.position.x,w.position.y-.05,.187,.081,.012,.027);
   }
   box(h,0x78604c,0,.095,.182,.078,.19,.018);hit(h,"house:"+id);
 }
 function streetLight(x,z,color,parent=group){
   cyl(parent,0x5e665d,x,.15,z,.014,.3,.014);ball(parent,color,x,.31,z,.067,.075,.067);
 }
 function harbour(scene,growing,seed){
   const warm=seed==="秋日铜声",morning=seed==="海湾晨光";
   cyl(group,morning?0x78a9ad:0x527e83,0,-.126,0,2.74,.10,1.90);
   cyl(group,warm?0xbb9972:0x94aa8a,-.05,-.055,0,2.44,.115,1.56);
   box(group,0xc4b8a1,-.03,.009,.29,1.98,.024,.12);
   for(let i=0;i<11;i++)box(group,0xe9dcc2,-.91+i*.17,.024,.29,.075,.003,.011);
   Object.keys(addresses).forEach((key,i)=>house(key,i,scene));
   for(const [x,z,s] of [[-.98,.06,.85],[-.91,-.29,.94],[-.35,-.48,1],[.37,-.5,.86],[.97,-.12,.86],[.93,.32,.7]])tree(x,z,s);
   for(let i=0;i<8;i++)box(group,0x977756,.8+i*.047,.018,.53,.04,.042,.13);
   if(park){park.position.set(-.57,.008,.55);group.add(park)}
   else if(!pending){pending=new GLTFLoader().loadAsync("park-island.glb").then(({scene:model})=>{
      const bounds=new T.Box3().setFromObject(model),size=bounds.getSize(new T.Vector3()),center=bounds.getCenter(new T.Vector3());
      park=new T.Group();const k=.49/Math.max(size.x,size.z);model.scale.setScalar(k);model.position.set(-center.x*k,-bounds.min.y*k,-center.z*k);park.add(model);
      if(!windowMesh){park.position.set(-.57,.008,.55);group.add(park);invalidate()}
   }).catch(()=>{})}
   if(scene.street||growing==="lamp")streetLight(-.36,.24,tones[(scene.rooms.lamp.style||1)-1]);
   if(scene.garden||growing==="leaf")for(let i=0;i<4;i++)tree(.4+i*.09,.34,.42);
   person=new T.Group();group.add(person);cyl(person,0xb57c5f,0,.04,0,.032,.08,.032);ball(person,0xf1cfab,0,.098,0,.04,.04,.04);
   person.position.set(-.81,0,.27);previewWalk=!!growing||scene.street;
 }
 let artMaterial,fixture,artwork;
 function bedroom(enabled){
   if(!fixture)return;
   if(enabled)fixture.removeFromParent();else group.add(fixture);
   if(artwork){
     artwork.position.set(...(enabled?[-2.5/3.5,.51/3.5,-2.96/3.5]:[-.12,.35,-.18]));
     artwork.scale.setScalar(enabled?.48:1);
   }
   for(const node of targets){
     if(node.userData.bedroomHit)node.layers.set(enabled?0:1);
     else if(!node.userData.artHit)node.layers.set(enabled?1:0);
   }
 }
 function interior(id,room,scene){
   fixture=new T.Group();group.add(fixture);
   const idx=id==="leaf"?2:id==="bell"?1:0,col=facades[idx];
   box(fixture,0x796657,0,-.025,0,1.72,.08,1.16);
   for(let i=0;i<15;i++)box(fixture,i%2?0xcdad87:0xc5a27e,-.80+i*.114,.023,0,.11,.023,1.14);
   box(fixture,col,-.82,.38,0,.06,.72,1.16);
   for(const [x,width] of [[-.63,.33],[.63,.33]])box(fixture,col,x,.38,-.53,width,.72,.06);
   box(fixture,col,0,.14,-.53,.99,.24,.06);box(fixture,col,0,.68,-.53,1,.13,.06);
   for(let i=0;i<5;i++)box(fixture,0x705948,-.46+i*.23,.45,-.53,.016,.38,.065);
   box(fixture,0x705948,0,.42,-.53,.99,.018,.065);box(fixture,0xdfcba8,0,.265,-.50,1.04,.031,.16);
   windowMesh=box(fixture,0x94b2a9,0,.45,-.59,.98,.34,.012);
   if(scene.street)streetLight(.28,-.565,tones[(scene.rooms.lamp.style||1)-1],fixture);
   const table=new T.Group();fixture.add(table);box(table,0xb18762,-.12,.32,-.18,.74,.046,.38);
   for(const x of [-.42,.17])for(const z of [-.32,-.035])box(table,0x86654c,x,.17,z,.032,.32,.032);
   hit(table,"object");
   const chair=new T.Group();fixture.add(chair);cyl(chair,0x9d7351,.36,.16,.22,.25,.11,.25);cyl(chair,0x685443,.36,.075,.22,.12,.15,.12);hit(chair,"sit");
   // The bench and bed remain selectable before the user creates an object.
   for(const [key,x,y,z,w,h,d] of [["object",-2.65,.46,-3.03,1.78,.28,.92],["sit",.12,.38,-2.04,1.94,.52,2.26]]){
     const pick=box(group,0,x/3.5,y/3.5,z/3.5,w/3.5,h/3.5,d/3.5);
     pick.visible=false;pick.userData.bedroomHit=true;pick.layers.set(1);hit(pick,key);
   }
   if(!room.style)return;
   const o=new T.Group();artwork=o;group.add(o);o.position.set(-.12,.35,-.18);o.rotation.y=room.turn*Math.PI/4;
   const hue=room.image.startsWith("builtin:")?Number(room.image.at(-1)):room.style-1,c=tones[hue];
   let art;
   if(id==="lamp"){
     cyl(o,0x79634e,0,.018,0,.20,.036,.20);art=cyl(o,c,0,.142,0,.23,.22,.23);
     for(let i=0;i<8;i++){const a=i*Math.PI/4;box(o,0xc29a69,Math.sin(a)*.113,.14,Math.cos(a)*.113,.008,.215,.008)}
     cyl(o,0x977b56,0,.257,0,.22,.018,.22);
   }else if(id==="leaf"){
     cyl(o,0xb07452,0,.06,0,.22,.12,.22);for(let i=0;i<5;i++){const a=i*1.26;art=ball(o,i%2?0x82b789:0x578e73,Math.sin(a)*.064,.18+i*.02,Math.cos(a)*.064,.1,.22,.08);art.rotation.z=Math.cos(a)*.55}
   }else if(id==="bell"){
     box(o,0x6a5143,0,.20,0,.025,.40,.025);box(o,0xad8b61,0,.40,0,.4,.023,.024);
     for(let i=0;i<3;i++){const x=-.15+i*.15;box(o,0xa58d71,x,.36,0,.006,.08,.006);art=cyl(o,c,x,.24,0,.041,.16+i*.036,.041)}
   }else{box(o,0x79604b,0,.18,0,.42,.35,.034);art=box(o,c,0,.18,.022,.37,.30,.012)}
   artMaterial=material(c).clone();art.material=artMaterial;hit(o,"object");o.traverse(node=>node.userData.artHit=true);
 }
 return {group,targets,bedroom,animated:()=>!!person&&previewWalk,show(scene,roomId,growing,seed){
   group.clear();targets.length=0;person=null;windowMesh=null;fixture=null;artwork=null;
   artMaterial?.dispose();artMaterial=null;
   if(roomId)interior(roomId,scene.rooms[roomId],scene);else harbour(scene,growing,seed)
 },texture(tex){if(artMaterial){artMaterial.map=tex;artMaterial.color.set(0xffffff);artMaterial.needsUpdate=true}},
 tick(t){if(person&&previewWalk)person.position.x=-.81+Math.min(1,(t%10)/5)*.45}};
}
