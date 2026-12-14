import * as T from "three";
import {GLTFLoader} from "three/examples/jsm/loaders/GLTFLoader.js";
import {MeshoptDecoder} from "three/examples/jsm/libs/meshopt_decoder.module.js";
import {mergeGeometries} from "three/examples/jsm/utils/BufferGeometryUtils.js";
import {createPalmTree} from "./vendor/tideline-flora.js";

import {headlands,kelp} from "./coastal-landscape.js";
import {skyCoordinates,waterVertex,waterFragment,seabedFragment} from "./water-shaders.js";

const loader=new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
const sun=new T.Vector3(-.37,.28,-.92).normalize();
const C=(hex)=>new T.Color(hex);
const skies={
 shore:[0x416e9a,0xfbc391,0x567b82], deep:[0x368e99,0x146274,0x122f42], stars:[0x0b102b,0x556084,0x192238]
};
function rng(seed){return ()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}}
function dome(theme,light){
 const [top,horizon,bottom]=skies[theme].map(C);
 const material=new T.ShaderMaterial({side:T.BackSide,depthWrite:false,transparent:true,
 uniforms:{...light,top:{value:top},horizon:{value:horizon},bottom:{value:bottom},sunDir:{value:sun},alpha:{value:0},kind:{value:["shore","deep","stars"].indexOf(theme)}},
 vertexShader:"varying vec3 dir;void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
 fragmentShader:skyCoordinates+`uniform sampler2D skyMap,detailMap;uniform float skyMix,detailMix,t; varying vec3 dir; uniform vec3 top,horizon,bottom,sunDir; uniform float alpha; uniform int kind;
 void main(){vec3 n=normalize(dir);float h=n.y;vec3 c=mix(horizon,top,pow(clamp(h,0.,1.),.48));if(h<0.)c=mix(horizon,bottom,min(1.,-h*3.));
 float d=max(0.,dot(n,sunDir));if(kind==0){
   vec3 clouds=texture2D(skyMap,skyUV(n)).rgb;
   c=mix(c,clouds,skyMix*smoothstep(-.05,.065,h)*.96);
   float rays=.5+.5*cos(14.*atan(n.x-sunDir.x,n.y-sunDir.y)+2.*sin(n.x*11.));
   c+=vec3(.12,.074,.037)*pow(d,9.)*rays*smoothstep(-.02,.10,h);
   c+=vec3(.81,.42,.16)*(.19*pow(d,12.)+.36*pow(d,128.)+.43*smoothstep(.9994,.99985,d));
 }
 if(kind==1){
   vec2 cap=n.xz/max(.2,n.y+.65);
   float folds=texture2D(detailMap,cap*1.03+vec2(.005,-.002)*t).b;
   c+=vec3(.15,.41,.37)*smoothstep(.02,.96,h)*(.34+folds*.32*detailMix);
 }
 if(kind==2){float offset=(n.x*.43+n.y*.60+n.z*.52-.25)*4.5;float band=exp(-offset*offset);float mist=texture2D(detailMap,n.xz*.49+n.y*.43).g;
 c+=vec3(.075,.047,.11)*band*(.23+.77*mist*detailMix);
 float curtain=exp(-abs(h-.29-.13*sin(n.x*4.+n.z*2.))*9.);
 c+=vec3(.016,.10,.076)*curtain*(.25+.75*mist*detailMix);c+=vec3(.48,.49,.44)*smoothstep(.99965,.9999,d);}
 gl_FragColor=vec4(c,alpha);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`});
 const mesh=new T.Mesh(new T.SphereGeometry(46,34,16),material);mesh.renderOrder=-100;return mesh
}
function stars(parent,random){
 // Adapted from aframe-environment-component/createStars, MIT, Diego F. Goberna.
 const pos=[],cols=[],v=new T.Vector3();
 for(let i=0;i<2000;i++){
   v.set(random()-.5,random(),random()-.5).normalize().multiplyScalar(39);pos.push(v.x,v.y,v.z);
   const brightness=.17+.82*random()**2;cols.push(brightness,brightness*(.84+.15*random()),brightness*(.77+.24*random()));
 }
 const g=new T.BufferGeometry();g.setAttribute("position",new T.Float32BufferAttribute(pos,3));g.setAttribute("color",new T.Float32BufferAttribute(cols,3));
 const field=new T.Points(g,new T.PointsMaterial({size:.13,vertexColors:true,sizeAttenuation:true,transparent:true,depthWrite:false}));
 // Draw after the translucent sky dome and before the fading room.
 field.renderOrder=-90;parent.add(field);
}
function water(theme,light){
 const geometry=new T.PlaneGeometry(75,75);geometry.rotateX(-Math.PI/2);
 const material=new T.ShaderMaterial({uniforms:{...light,kind:{value:theme==="stars"?1:0}},vertexShader:waterVertex,fragmentShader:waterFragment});
 const mesh=new T.Mesh(geometry,material);mesh.position.y=-.08;return mesh
}
function instanced(root,geo,color,transforms){
 const mesh=new T.InstancedMesh(geo,new T.MeshStandardMaterial({color,flatShading:true,roughness:.88}),transforms.length);
 const dummy=new T.Object3D();transforms.forEach(([x,y,z,sx,sy,sz,rz=0],i)=>{dummy.position.set(x,y,z);dummy.scale.set(sx,sy,sz);dummy.rotation.z=rz;dummy.updateMatrix();mesh.setMatrixAt(i,dummy.matrix)});
 root.add(mesh);return mesh
}
function palmBatch(root){
 const palm=createPalmTree(4);palm.scale.setScalar(.75);palm.position.set(-3.6,-.12,-3.5);palm.rotation.y=-.65;palm.updateMatrixWorld(true);
 const batches=new Map();
 palm.traverse(m=>{if(!m.isMesh)return;const g=m.geometry.index?m.geometry.toNonIndexed():m.geometry.clone();g.applyMatrix4(m.matrixWorld);g.deleteAttribute("uv");const key=m.material.color.getHex();if(!batches.has(key))batches.set(key,[]);batches.get(key).push(g)});
 for(const [color,gs] of batches){const g=mergeGeometries(gs);if(g){const m=new T.Mesh(g,new T.MeshStandardMaterial({color,side:T.DoubleSide,vertexColors:g.hasAttribute("color")}));root.add(m)}for(const a of gs)a.dispose()}
 disposeTree(palm);
}
function disposeTree(group){
 const geometries=new Set(),materials=new Set(),textures=new Set();
 group.traverse(o=>{if(o.isInstancedMesh)o.dispose();if(o.geometry)geometries.add(o.geometry);for(const m of [].concat(o.material||[])){materials.add(m);for(const v of Object.values(m))if(v?.isTexture)textures.add(v)}});
 textures.forEach(x=>{x.dispose();x.source?.data?.close?.()});materials.forEach(x=>x.dispose());geometries.forEach(x=>x.dispose())
}
export function makeNature(theme,invalidate){
 const light={t:{value:0},skyMap:{value:null},detailMap:{value:null},skyMix:{value:0},detailMix:{value:0}};
 const root=new T.Group(),land=new T.Group(),sky=dome(theme,light);root.add(sky,land);
 const images=[],starts={},request=new AbortController();
 async function resource(file){
   const response=await fetch("/xr/creation/nature/"+file,{signal:request.signal});
   if(!response.ok)throw Error(file+" HTTP "+response.status);
   return response
 }
 async function image(file,slot,fade){
   let url;
   try{
     const blob=await (await resource(file)).blob();if(!live)return;
     url=URL.createObjectURL(blob);
     const texture=await new T.TextureLoader().loadAsync(url);
     if(!live){texture.dispose();return}
     texture.wrapS=T.RepeatWrapping;
     if(slot==="detailMap")texture.wrapT=T.RepeatWrapping;else texture.colorSpace=T.SRGBColorSpace;
     images.push(texture);light[slot].value=texture;starts[fade]=null;invalidate()
   }catch(e){
     if(live)console.warn("Optional environment texture unavailable:",file,e.message)
   }finally{if(url)URL.revokeObjectURL(url)}
 }
 const random=rng(18341);let live=true,surface,school,grass,ready=false,error="";
 image("water-detail.png","detailMap","detailMix");
 if(theme==="shore")image("evening-sky.jpg","skyMap","skyMix");
 land.add(headlands(theme));
 if(theme==="stars"){stars(land,random);surface=water(theme,light);land.add(surface);ready=true}
 if(theme==="shore"){surface=water(theme,light);land.add(surface);palmBatch(land)}
 if(theme==="deep"){
   const floor=new T.PlaneGeometry(75,75,36,36);floor.rotateX(-Math.PI/2);
   const p=floor.getAttribute("position");
   for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i);p.setY(i,-.75+.12*Math.sin(x*1.2+z*.9)+.18*Math.sin(z*.45+x*.3))}
   land.add(new T.Mesh(floor,new T.ShaderMaterial({uniforms:light,vertexShader:waterVertex,fragmentShader:seabedFragment})));
   grass=kelp(random);land.add(grass);
   const reef=[];for(let i=0;i<45;i++){const a=random()*6.283,r=3+random()*14;
     reef.push([Math.cos(a)*r,-.68,Math.sin(a)*r,.45+random()*.8,.25+random()*.35,.68]);}
   instanced(land,new T.IcosahedronGeometry(1,1),0x998b75,reef).userData.coarseBank=true;
   const beams=new T.BufferGeometry(),points=[],uv=[];
   for(let i=0;i<11;i++){
     const x=random()*19-9,z=-3-random()*10,w=.35+random()*.65;
     points.push(x-w,7,z,x-2*w-2,-.55,z+.5,x+w,7,z,x+w,7,z,x-2*w-2,-.55,z+.5,x+2*w-2,-.55,z+.5);
     uv.push(0,1,0,0,1,1,1,1,0,0,1,0)
   }
   beams.setAttribute("position",new T.Float32BufferAttribute(points,3));beams.setAttribute("uv",new T.Float32BufferAttribute(uv,2));
   land.add(new T.Mesh(beams,new T.ShaderMaterial({uniforms:light,transparent:true,depthWrite:false,side:T.DoubleSide,
     vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
     fragmentShader:"varying vec2 v;uniform float t;void main(){float a=sin(v.x*3.14159);gl_FragColor=vec4(.48,.88,.78,.105*a*a*smoothstep(0.,.73,v.y)*(.84+.16*sin(v.y*4.+t*.32)));}"})));

 }
 if(theme!=="stars"){
   const fish=theme==="deep",file=fish?"emperor_angelfish":"coast_land_rocks_03_lod2";
   resource(file+".glb").then(r=>r.arrayBuffer()).then(bytes=>loader.parseAsync(bytes,new URL("/xr/creation/nature/",document.baseURI).href)).then(({scene:model})=>{
     if(!live){disposeTree(model);return}
     const box=new T.Box3().setFromObject(model),size=box.getSize(new T.Vector3()),mid=box.getCenter(new T.Vector3());
     const scale=(fish?.82:3.4)/Math.max(size.x,size.y,size.z);
     model.scale.setScalar(scale);model.position.copy(mid).multiplyScalar(-scale);const prop=new T.Group();prop.add(model);
     if(fish){
       school=new T.Group();prop.updateMatrixWorld(true);
       const pose=new T.Object3D(),matrix=new T.Matrix4();
       prop.traverse(part=>{
         if(!part.isMesh)return;
         const batch=new T.InstancedMesh(part.geometry,part.material,7);
         for(let i=0;i<7;i++){
           pose.position.set((i%4)*.81,(i%3)*.21,-Math.floor(i/3)*.77);
           pose.rotation.y=.18*Math.sin(i*3.);pose.scale.setScalar(.74+.26*Math.cos(i*2.));
           pose.updateMatrix();batch.setMatrixAt(i,matrix.multiplyMatrices(pose.matrix,part.matrixWorld))
         }
         school.add(batch)
       });land.add(school)
     }
     else{model.traverse(m=>{if(m.isMesh)m.material.color.multiplyScalar(.48)});for(const [x,y,z,k] of [[-4,.15,-3.4,1],[7,.1,-8,.62],[-6,.1,2,.67]]){const m=prop.clone(true);m.position.set(x,y,z);m.scale.setScalar(k);land.add(m)}}
     ready=true;invalidate();
   }).catch(e=>{if(live){error=String(e?.message||"模型读取失败");invalidate()}});
 }
 return {root,update(elapsed,background,visible){
   sky.material.uniforms.alpha.value=background;sky.visible=background>.001;land.visible=visible;
   light.t.value=elapsed;
   for(const fade in starts){
     if(starts[fade]===null)starts[fade]=elapsed;
     light[fade].value=Math.min(1,Math.max(0,(elapsed-starts[fade])/.7))
   }
   if(grass)grass.material.uniforms.time.value=elapsed;
   if(school){school.position.set(-2.6+Math.sin(elapsed*.095)*1.65,1.15+.16*Math.sin(elapsed*.35),-3.9);school.rotation.y=.5+.12*Math.sin(elapsed*.14)}
 },get ready(){return ready},get error(){return error},dispose(){live=false;request.abort();root.removeFromParent();disposeTree(root);images.forEach(texture=>texture.dispose())}}
}
