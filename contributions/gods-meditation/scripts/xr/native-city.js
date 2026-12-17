import {marquees} from './native-marquee.js';
import {embers} from './native-sky.js';
import {winterAssets} from './native-winter.js';
import * as T from 'three';
import {GLTFExporter} from 'three/addons/exporters/GLTFExporter.js';
import {tagEstuaryGrabRanges} from './estuary-grab-ranges.js';
import {driverAssets,driverRoute} from './native-driver.js';
import {createGuestCabinet,GUEST_GAMES} from './guest-arcade.js';
import {yogaExterior} from '../creation/yoga-gallery.js';

import {blastAssets} from './native-blast.js';
import {architecture,skyAndShadows,shadowHull,streetHeights} from './native-light.js';
import {shoreIndex} from './island-water.js';
import {STORIES} from '../creation/scene-stories.js';
import {createStoryEffect} from '../creation/story-effects.js';
// Build-time only. No browser or JS engine runs on the headset.
window.bake=async()=>{
 const {city,meditationCity:api}=window;
 const out=new T.Scene(), parts=new Map(),objects=new Map(),instances=new Map();
 const register=(id,kind,object,slot)=>{
   const info={id,kind,object,slot};
   if(slot==null)objects.set(object,info);
   else instances.set(object.uuid+':'+slot,info);
   return info;
 };
 tagEstuaryGrabRanges(city);
 for(const {id,kind,object} of api.xrTargets()){
   const info=register(id,kind,object);
   object.traverse(o=>{const a=o.userData.xrInstance;if(a)instances.set(a.mesh.uuid+':'+a.index,info)});
 }
 const pier=new T.Mesh(new T.BoxGeometry(19,.75,5.5),new T.MeshBasicMaterial({color:0x435d62}));
 pier.position.set(18,-.18,37);city.add(pier);register("arcade-pier","prop",pier);
 for(const [i,game] of GUEST_GAMES.entries()){
   const {root}=createGuestCabinet(game);root.position.set((i-1)*6,.38,0);
   root.rotation.y=-.18;root.scale.setScalar(5.25);pier.add(root);register(game.id,'portal',root);
 }
 const house=yogaExterior().root;house.position.set(-13,0,37);house.rotation.y=.16;city.add(house);register('yoga','portal',house);
 const surface={id:'ground',kind:'ground'},matrix=new T.Matrix4(),world=new T.Matrix4();
 function bucket(info){
   if(!parts.has(info.id))parts.set(info.id,{...info,pos:[],color:[],decals:[]});
   return parts.get(info.id);
 }
 city.updateMatrixWorld(true);
 const v=new T.Vector3(),n=v.clone(),c=new T.Color(),tint=c.clone(),norm=new T.Matrix3();
 city.traverseVisible(o=>{
  if(!o.isMesh||o.material.isShaderMaterial||o.material.opacity<.25)return;
  const g=o.geometry,a=g.attributes,m=o.material,ranges=g.userData.islandGrabRanges||[];
  let parent=o;
  while(parent&&!objects.has(parent))parent=parent.parent;
  for(let i=0;i<(o.isInstancedMesh?o.count:1);i++){
   const key=o.uuid+':'+i;
   let info=instances.get(key)||objects.get(parent);
   if(!info&&/^(leisure-(scenic-airship|sky-monorail|cable-gondolas|coaster-train|water-jetskis)|justice-police-cruisers)$/.test(o.name)){
     info=register(o.name+'-'+(i+1),o.name.includes('water')?'boat':o.name.startsWith('justice')?'car':'aircraft',o,o.isInstancedMesh?i:undefined);
   }
   if(!info&&/^(Harbor launch|Passenger ferry|Green skiff|leisure-(ferris|carousel)-rotor)$/.test(o.name))
     info=register(o.name,o.name.startsWith('leisure')?'rotor':'boat',o);
   if(!info&&o.name==='justice-characters'){
     o.getMatrixAt(i,matrix);
     if(matrix.elements[13]<-4||matrix.getMaxScaleOnAxis()<.02)continue;
     info=register('patrol-'+i,'person',o,i);
   }
   if(!info&&o.userData.customBuildingId)info=register(o.userData.customBuildingId,'building',o);
   if(!info&&/^harbor-micro-(film|memory|dispatch)$/.test(o.parent?.name))info=parts.get(o.parent.name.slice(13));
   world.copy(o.matrixWorld);tint.set(0xffffff);
   if(o.isInstancedMesh){o.getMatrixAt(i,matrix);world.multiply(matrix);if(o.instanceColor)o.getColorAt(i,tint)}
   const base=bucket(info||surface);
   if(info?.kind==='portal'&&m.map){
     const decal=o.clone();decal.geometry=o.geometry.clone().applyMatrix4(world);decal.position.set(0,0,0);decal.rotation.set(0,0,0);decal.scale.setScalar(1);
     base.decals.push(decal);continue;
   }
   norm.getNormalMatrix(world);
   let target=base;
   for(let j=0;j<(g.index?.count??a.position.count);j++){
    if(ranges.length&&j%3===0){
      const r=ranges.find(r=>j>=r.start&&j<r.start+r.count);
      target=r?bucket({id:r.id,kind:r.id.startsWith('rail:')?'rail':'building'}):base;
    }
    const k=g.index?g.index.getX(j):j;
    v.fromBufferAttribute(a.position,k).applyMatrix4(world);
    // Trim the far ocean slab only. Radial projection collapsed the far houses
    // into slivers and pulled the water out from under the ferry.
    if(o.name==='estuary'&&target===base){
      v.x=T.MathUtils.clamp(v.x,-55,55);v.z=T.MathUtils.clamp(v.z,-49,61);
    }
    target.pos.push(v.x,v.y,v.z);
    c.copy(m.color??tint).multiply(tint);
    if(a.color&&m.vertexColors)c.multiply(new T.Color().fromBufferAttribute(a.color,k));
    if(a.normal){n.fromBufferAttribute(a.normal,k).applyNormalMatrix(norm);c.multiply(new T.Color(.54,.61,.76).add(new T.Color(.79,.68,.48).multiplyScalar(Math.max(0,.52*n.x+.72*n.y+.45*n.z))))}
    if(m.emissive)c.add(m.emissive.clone().multiplyScalar(m.emissiveIntensity));
    target.color.push(Math.min(1,c.r),Math.min(1,c.g),Math.min(1,c.b));
   }
  }
 });
 const heightAt=shoreIndex(city,city.getObjectByName("estuary"),new T.Matrix4().copy(city.matrixWorld).invert());
 const water=Array.from({length:208},(_,z)=>Array.from({length:208},(_,x)=>{
   const a=x*.5-51.75,b=z*.5-37.75;
   return heightAt(a,b)!=null?"1":"0";
 }).join(""));
 if(!water.some(line=>line.includes("1")))throw Error("missing water");
 // Ripples share four wave fronts, so moving highlights cost four transforms.
 for(let i=0;i<4;i++){
   const xyz=[];
   for(let k=0;k<2000&&xyz.length<1400;k++){
     const x=Math.random()*96-48,z=Math.random()*96-34;
     if(heightAt(x,z)==null||heightAt(x+1,z)==null)continue;
     const l=.14+Math.random()*.76;
     xyz.push(x,-.956,z,x+l,-.956,z+.065,x+.32*l,-.956,z+.081);
   }
   const geo=new T.BufferGeometry();geo.setAttribute("position",new T.Float32BufferAttribute(xyz,3));
   const wind=new T.Mesh(geo,new T.MeshBasicMaterial({color:i%2?0x97dad3:0x62bcba,side:T.DoubleSide}));
   wind.name="wind"+i;wind.position.y=-200;out.add(wind);
 }
 const items=[],motions=[];
 let receivers;
 const round=v=>+v.toFixed(4);
 function pose(part){
   const obj=part.object;
   world.copy(obj.matrixWorld);
   if(part.slot!=null){obj.getMatrixAt(part.slot,matrix);world.multiply(matrix)}
   return world.clone();
 }
 const focus=new T.MeshBasicMaterial({color:0xfffbe9,transparent:true,opacity:.47,depthWrite:false,side:T.DoubleSide});
 const material=new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide});
 const facade=material.clone();facade.name='DuskFacade';
 for(const part of parts.values()){
   const {id,kind,pos,color,decals}=part;
   if(!pos.length)continue;
   if(!pos.every(Number.isFinite)||!color.every(Number.isFinite)||pos.length%9)throw Error('Invalid '+id);
   const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));geo.setAttribute('color',new T.Float32BufferAttribute(color,3));geo.computeVertexNormals();
   geo.computeBoundingBox();
   const center=geo.boundingBox.getCenter(new T.Vector3()),half=geo.boundingBox.getSize(new T.Vector3()).multiplyScalar(.5);
   const entry={id,kind,p:center.toArray().map(round),h:half.toArray().map(round),node:'part'+items.length};
   if(kind==='rail'){
     const cells=new Map();
     // Populate long spans as well as their endpoints. Thin cables often have
     // just two vertices many metres apart in the source mesh.
     const a=new T.Vector3(),b=new T.Vector3();
     for(let i=0;i<pos.length;i+=3){
       a.fromArray(pos,i);b.fromArray(pos,i%9===6?i-6:i+3);
       const steps=Math.max(1,Math.ceil(a.distanceTo(b)/.35));
       for(let j=0;j<steps;j++){
         v.lerpVectors(a,b,j/steps).sub(center);
         cells.set(v.toArray().map(x=>Math.round(x*3)).join(),v.toArray().map(round));
       }
     }
     entry.samples=[...cells.values()].flat();
   }
   if(kind==='ground')receivers=streetHeights(pos);
   geo.translate(-center.x,-center.y,-center.z);
   if(kind==='building'||kind==='portal')entry.hull=shadowHull(geo);
   if(id==='leisure-scenic-airship-1'){
     // Mark the envelope so the airship is recognisable even end-on.
     const p=geo.attributes.position,colors=geo.attributes.color;
     for(let j=0;j<p.count;j++){
       const stripe=Math.abs(p.getY(j)-.22)<.43;
       const shade=.72+.26*p.getY(j)/half.y;
       const tint=new T.Color(stripe?0xb14537:0xfaca82).multiplyScalar(shade);
       if(p.getY(j)>-.79)colors.setXYZ(j,tint.r,tint.g,tint.b);
     }
   }
   const mesh=(kind==='ground'||kind==='building')?architecture(geo,facade,half,entry,items.length):new T.Mesh(geo,material);mesh.name=entry.node;mesh.position.copy(center);out.add(mesh);
   if(kind==='building'||kind==='portal'){
     const light=new T.Mesh(geo,focus);light.name='lit'+items.length;light.scale.setScalar(1.016);mesh.add(light);
   }
   for(const decal of decals){decal.geometry.translate(-center.x,-center.y,-center.z);mesh.add(decal)}
   if(part.object&&!['building','portal','prop','ground'].includes(kind)){
     const inverse=pose(part).invert(),path=[];
     motions.push(()=>{const mat=pose(part).multiply(inverse),q=new T.Quaternion().setFromRotationMatrix(mat);v.copy(center).applyMatrix4(mat);path.push(...v.toArray().map(round),...q.toArray().map(round))});
     entry.path=path;
   }
   items.push(entry);
 }
 window.meditationCapture=()=>true;
 let time=performance.now();
 Object.defineProperty(performance,'now',{value:()=>time});
 for(let i=0;i<3000;i++){
   if(i%3===0)for(const record of motions)record();
   time+=1000/30;window.tickCity(time);city.updateMatrixWorld(true);
 }
 for(const item of items)if(item.path&&!item.path.some((x,i)=>Math.abs(x-item.path[i%7])>.001))delete item.path;
 for(const item of items){
   const t=item.path;
   if(!t)continue;
   let cost=Infinity,loopEnd=0;
   for(let j=95*7;j<t.length;j+=7){
     const err=Math.hypot(t[j]-t[0],t[j+1]-t[1],t[j+2]-t[2])+2*Math.hypot(t[j+3],t[j+4],t[j+5]);
     if(err<cost){cost=err;loopEnd=j}
   }
   if(cost<.64&&loopEnd){
     item.loop=true;
     item.path=t.slice(0,loopEnd).concat(t.slice(0,7));
   }else item.path=t.slice(0,4200);
 }
 // A shared mesh per pedestrian or car, with independent movement, grabbing and physics.
 function crowd(template,id,z,xShift,phase){
   const original=items.find(e=>e.id===template);
   if(!original?.path)throw Error('No route for '+template);
   const obj=out.getObjectByName(original.node).clone(false);
   const route=original.path,n=route.length/7-1, path=[];
   for(let j=0;j<=n;j++){
     const i=((j+phase)%n)*7;
     path.push(round(route[i]+xShift),route[i+1],round(route[i+2]-original.p[2]+z),...route.slice(i+3,i+7));
   }
   obj.name='part'+items.length;
   obj.position.fromArray(path);out.add(obj);
   items.push({...original,id,node:obj.name,p:path.slice(0,3),path,loop:true});
 }
 for(let j=0;j<12;j++){
   crowd('person-'+j,'promenade-'+j,20.87+(j%3)*.19,0,27+j*19);
   crowd('person-'+j,'market-'+j,10.1+(j%3)*.20,-.85,65+j*13);
 }
 for(let j=0;j<8;j++)crowd('car-'+j,'boulevard-'+j,j<4?5.15:6.42,0,37);
 for(let j=0;j<3;j++)crowd('district-car-'+j,'square-'+j,items.find(o=>o.id==='district-car-'+j).p[2],0,60);
 // Running lights stay attached to each carriage. Trace the original elevated
 // loop exactly, including the bank through each bend, in the rail's own axes.
 const line=items.find(x=>x.id==='rail:monorail'), railNode=out.getObjectByName(line.node);
 const railOrigin=railNode.position;
 for(const carriage of items.filter(x=>x.id.startsWith("leisure-sky-monorail-"))){
   const root=out.getObjectByName(carriage.node);
   const stripe=new T.Mesh(new T.BoxGeometry(2.08,.124,1.17),new T.MeshBasicMaterial({color:0xffad42}));
   stripe.position.y=-.12;root.add(stripe);
   const roof=new T.Mesh(new T.BoxGeometry(1.85,.085,.84),new T.MeshBasicMaterial({color:0xf6f9ff}));
   roof.position.y=.5;root.add(roof);
 }
 const route=items.find(x=>x.id==='leisure-sky-monorail-1').path, path=[];
 for(let j=0;j<route.length-7;j+=21){
   const pt=new T.Vector3().fromArray(route,j).sub(railOrigin);pt.y-=.59;
   path.push(pt);
 }
 for(const side of [-1,1]){
   const curve=new T.CatmullRomCurve3(path.map((p,i)=>{
     const tangent=path[(i+1)%path.length].clone().sub(path[(i+path.length-1)%path.length]).normalize();
     return p.clone().add(new T.Vector3(-tangent.z,0,tangent.x).multiplyScalar(.63*side));
   }),true);
   for(const p of curve.getSpacedPoints(520))line.samples.push(...p.toArray().map(round));
   railNode.add(new T.Mesh(new T.TubeGeometry(curve,148,.071,5,true),new T.MeshBasicMaterial({color:0x94f5ec})));
 }
 blastAssets(out);
 skyAndShadows(out,items);
 addEffects(out);
 driverAssets(out);
 marquees(out);
 winterAssets(out,items);
 embers(out);
 const glb=await new GLTFExporter().parseAsync(out,{binary:true});
 const binary=await new Promise(resolve=>{const r=new FileReader();r.onload=()=>resolve(r.result.split(',')[1]);r.readAsDataURL(new Blob([glb]))});
 return {glb:binary,items,water,receivers,route:driverRoute()};
};

function addEffects(out){
 function add(name,geo,color,count=1){
   const mat=new T.MeshBasicMaterial({color,side:T.DoubleSide});
   for(let i=0;i<count;i++){const m=new T.Mesh(geo,mat);m.name=name+(count>1?i:'');m.position.y=-200;out.add(m)}
 }
 const ring=new T.TorusGeometry(1,.039,5,32).rotateX(Math.PI/2);
 add('halo',ring,0x69f3df,4);add('foam',ring,0xb5efff,10);
 add('gold',ring,0xffcc6d,4);add('wave',ring,0xffebaf,2);
 add('spark',new T.OctahedronGeometry(1),0xffe28a,32);
 add('chip',new T.DodecahedronGeometry(1),0xb89e80,16);
 add('stream',new T.OctahedronGeometry(1),0xafefff,12);
 add('pointer',new T.IcosahedronGeometry(1),0x93ffdf,2);
 add('beam',new T.BoxGeometry(1,1,1),0x62fdec);
 add('glint',new T.BoxGeometry(1,1,1),0xfff7cc);

 add('tile',new T.BoxGeometry(1,1,1),0xffd989);
 add('dust',new T.OctahedronGeometry(1),0xe7f8ff,22);
 // Two narrow, curved crests on either side of the moving stern.
 for(let i=0;i<5;i++){
   const group=new T.Group();group.name='wake'+i;group.position.y=-200;
   for(const side of [-1,1]){
     const arc=new T.CatmullRomCurve3([new T.Vector3(.2*side,0,0),new T.Vector3(.64*side,0,.55),new T.Vector3(side,0,1)]);
     group.add(new T.Mesh(new T.TubeGeometry(arc,10,.032,4,false),new T.MeshBasicMaterial({color:0xdafbf8})));
   }
   out.add(group);
 }
 add('sight',new T.TorusGeometry(1,.085,6,36),0xffe7ad);
 const contour=[[-.47,.45],[-.55,-.24],[-.5,-.31],[-.44,-.29],[-.34,-.04],[-.35,-.64],[-.27,-.70],[-.21,-.66],[-.15,-.10],[-.12,-.84],[-.04,-.88],[.02,-.82],[.05,-.1],[.11,-.72],[.19,-.76],[.25,-.68],[.21,-.05],[.43,-.31],[.55,-.28],[.58,-.2],[.31,.38],[.19,.5],[.18,.65],[-.31,.65],[-.32,.52]];
 const path=new T.CatmullRomCurve3(contour.map(([x,z])=>new T.Vector3(x,0,z)),true);
 add('palm',new T.TubeGeometry(path,125,.027,6,true),0xffe6a3,2);
 const labels={carolOn:'圣诞音乐 · 开',carolOff:'圣诞音乐 · 关',access:'注视两秒  ·  授权追踪',rally:'猫岛飞车',palmMode:'如来神掌',more:'功能菜单  ▾',close:'收起菜单  ▴',reset:'复原猫岛',home:'重新回正',size:'场景大小',event:'城市事件',mute:'关闭声音',unmute:'开启声音',park:'幻想乐园',room:'瑜伽房',weather:'天候变换',exit:'退出空间',back:'返回猫岛',leave:'返回卧室',night:'切到夜晚',day:'切到白天',upgrade:'翻新',demolish:'拆除',rebuild:'重建',inside:'走进建筑',police:'城市警务',hint:'摊掌停留三秒，再向下拍',ready:'已聚气  ·  下压释放',drive:'双手掌控方向  ·  捏合加速',victory:'完成一圈',resetGame:'重新开始',ink:'墨岭',star:'星核升维',candy:'糖果消消乐',lamp:'借光室',leaf:'育苗间',panorama:'全景环幕',clear:'晴天',rain:'雨天',snow:'雪天',breath:'随光环缓缓呼吸',interior:'返回街道',starHint:'选择相邻的同级星核合成',candyHint:'交换相邻糖果，三颗成行消除'};
 Object.assign(labels,{inhale:'吸气',retain:'停留',exhale:'呼气',free:'自由呼吸',letter:'海岸来信  ·  纸船靠岸了，流萤化成了星星',trail:'拾光手记  ·  海边、林间、星空',grow:'雨后生长',light:'点亮街灯',turn:'转动',undo:'撤销',bell:'铜作间',gallery:'照片墙',follow:'去下游看看',upstream:'回到泉边',nextInk:'下一处山水',arcade:'游戏广场',flight:'巡游猫岛'});
 for(const [key,story] of Object.entries(STORIES)){
   labels['do_'+key]=story.action;labels['undo_'+key]=story.undo;
   if(key==='deep'||key==='forest')continue;
   const {group,update}=createStoryEffect(key);update(1.9,1);
   const model=group.children[0];model.name='story_'+key;model.position.set(0,-200,0);
   model.scale.setScalar(1);model.rotation.set(0,0,0);out.add(model);
 }
 for(let i=0;i<13;i++){
   const bubble=new T.Mesh(new T.SphereGeometry(1,12,9),new T.MeshBasicMaterial({color:0x94ecff,transparent:true,opacity:.34}));
   bubble.position.y=-200;bubble.name='bubble'+i;out.add(bubble);
 }
 for(const [id,title] of Object.entries(labels)){
  const c=document.createElement('canvas');c.width=title.length>7?768:384;c.height=112;
  const ctx=c.getContext('2d'),w=c.width;
  const grad=ctx.createLinearGradient(0,0,0,112);grad.addColorStop(0,'#22545a');grad.addColorStop(1,'#102d36');ctx.fillStyle=grad;
  ctx.beginPath();ctx.roundRect(3,3,w-6,106,29);ctx.fill();ctx.strokeStyle='#76bcb1';ctx.lineWidth=3;ctx.stroke();
  ctx.fillStyle='#eac988';ctx.beginPath();ctx.arc(30,56,5,0,Math.PI*2);ctx.fill();
  ctx.fillStyle='#fff3df';ctx.font='600 52px "Microsoft YaHei",sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(title,w/2+6,58,w-88);
  const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;
  const button=new T.Mesh(new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({map,alphaTest:.45,side:T.DoubleSide}));
  button.name='ui_'+id;button.position.y=-200;out.add(button);
 }
}
