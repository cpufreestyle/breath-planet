import * as T from 'three';
import { GLTFExporter } from 'three/addons/exporters/GLTFExporter.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';
import {yogaGallery} from '../creation/yoga-gallery.js';
import {makeScenery} from '../creation/scenery.js';
import {createWorld,seeds} from '../creation/world.js';
import {buildTerrain} from './ink-ridge.js';
import {landscape} from '../creation/seated.js';
const delay=ms=>new Promise(done=>setTimeout(done,ms));
const loader=new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
window.destination=async key=>{
 const out=new T.Scene(),targets=[];
 const room=key==='room';
 if(room){
  const shell=(await loader.loadAsync('nature/seated-room.glb')).scene;
  shell.scale.multiplyScalar(3.5);out.add(shell);
  const wall=yogaGallery(()=>{},true);
  wall.group.position.set(3.20,1.48,-.35);wall.group.rotation.y=-Math.PI/2;wall.group.scale.setScalar(.55);
  out.add(wall.group);await delay(350);
  out.updateMatrixWorld(true);
  for(const hit of wall.targets){
    const {width,height}=hit.geometry.parameters;
    targets.push({key:hit.userData.pick.replace(/^wall-/,''),p:hit.getWorldPosition(new T.Vector3()).toArray(),w:width*.55,h:height*.55});
    hit.removeFromParent();
  }
 }else if(key.startsWith('ink-')){
   const terrain=buildTerrain(out,Number(key.slice(4)));
   terrain.update(.4);
   out.add(new T.Mesh(new T.SphereGeometry(64,24,16),new T.MeshBasicMaterial({side:T.BackSide,color:out.background})));
 }else if(['lamp','bell','leaf'].includes(key)){
   const workshop=makeScenery(()=>{}),{scene}=createWorld(seeds[0]);
   scene.rooms[key].style=1;
   workshop.show(scene,key,null,seeds[0]);
   workshop.group.children.find(o=>o.userData.artHit).name='craft';
   out.add(workshop.group);
 }else{
   const place=landscape(key,()=>{});
   for(let i=0;!place.ready&&i<150;i++)await delay(50);
   place.update(2,1,true);
   const dome=new T.Mesh(new T.SphereGeometry(60,24,16),new T.MeshBasicMaterial({side:T.DoubleSide,color:({shore:0x98cde7,deep:0x0b526b,spring:0xbcdadc,waves:0x9ebcd4})[key]||0x101932}));
   out.add(place.root,dome);
 }
 const discard=[];
 out.traverse(o=>{
  if(o.isLine||o.isPoints||o.isLight||o.isSprite||o.material?.isShaderMaterial){discard.push(o);return}
  if(!o.isMesh)return;
  for(const m of [].concat(o.material)){
   m.normalMap=m.roughnessMap=m.metalnessMap=m.aoMap=null;
   if(m.map&&!m.map.image)m.map=null;
   m.side=T.DoubleSide;
  }
 });
 discard.forEach(o=>o.removeFromParent());
 const bytes=await new GLTFExporter().parseAsync(out,{binary:true,maxTextureSize:room?1536:512});
 return {targets,data:await new Promise(resolve=>{const r=new FileReader();r.onload=()=>resolve(r.result.split(',')[1]);r.readAsDataURL(new Blob([bytes]))})};
};
