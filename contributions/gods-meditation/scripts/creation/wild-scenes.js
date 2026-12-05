import * as T from "three";
import {hearthFlames,seatLog} from "./hearth.js";
import {woodlineTree,grassTuft} from "./woodline.js";
import {groundGrain,stoneGeometry,surfaceGrain} from "./terrain-surface.js";

const palettes={forest:[0x061a23,0x1c3637,0x10231b],spring:[0x7daeb7,0xe2dfbd,0x658b67],camp:[0x080d1d,0x28252d,0x151916],waves:[0x648da5,0xf0c396,0x4d6b78]};
const rng=()=>{let n=6137;return()=>((n=Math.imul(n,1664525)+1013904223>>>0)/4294967296)};
const color=n=>new T.Color(n);

/** Original, self-contained scenery. Metres; fixed horizon and no camera motion. */
export function makeWildScene(theme){
 if(!Object.hasOwn(palettes,theme))throw new Error("Unknown wild scene: "+theme);
 const root=new T.Group();root.name="wild-"+theme;
 const random=rng(),animated=[],ownedGeometry=new Set(),ownedMaterial=new Set();let disposed=false;
 const geometry=g=>(ownedGeometry.add(g),g),material=m=>(ownedMaterial.add(m),m);
 function standard(c,extra={}){
   if(theme!=="forest"&&theme!=="camp")return material(new T.MeshStandardMaterial({color:c,roughness:.94,...extra}));
   // Night materials own their lighting; the host's daytime sun cannot wash
   // out the forest, fireflies or fire. Directional shading still gives volume.
   return material(new T.ShaderMaterial({vertexColors:!!extra.vertexColors,side:extra.side??T.FrontSide,uniforms:{tint:{value:color(c)},camp:{value:theme==="camp"?1:0}},
     vertexShader:`varying vec3 n,p,vc;void main(){vec4 v=vec4(position,1.);n=normal;
     #ifdef USE_INSTANCING
       v=instanceMatrix*v;n=normalize(mat3(instanceMatrix)*n);
     #endif
     vc=vec3(1.);
     #ifdef USE_COLOR
       vc=color;
     #endif
     p=v.xyz;gl_Position=projectionMatrix*modelViewMatrix*v;}`,
     fragmentShader:`varying vec3 n,p,vc;uniform vec3 tint;uniform float camp;void main(){float moon=.19+.26*max(0.,dot(normalize(n),normalize(vec3(-.5,1.,-.3))));vec3 c=tint*vc*moon*vec3(.62,.88,1.);
     vec3 f=vec3(0.,.65,-2.4)-p;float warm=camp*2.1/(1.+dot(f,f)*.85)*(.3+.7*max(0.,dot(normalize(n),normalize(f))));c+=tint*vc*vec3(1.5,.62,.16)*warm;
     gl_FragColor=vec4(c,1.);
     #include <tonemapping_fragment>
     #include <colorspace_fragment>
     }`}));
 }
 function mesh(g,m,x=0,y=0,z=0){const o=new T.Mesh(g,m);o.position.set(x,y,z);root.add(o);return o}
 function batch(g,m,transforms){
   const o=new T.InstancedMesh(g,m,transforms.length),dummy=new T.Object3D();
   transforms.forEach((p,i)=>{dummy.position.set(p[0],p[1],p[2]);dummy.scale.set(p[3],p[4],p[5]);dummy.rotation.set(p[6]||0,p[7]||0,p[8]||0);dummy.updateMatrix();o.setMatrixAt(i,dummy.matrix)});
   o.instanceMatrix.needsUpdate=true;o.computeBoundingSphere();root.add(o);return o;
 }
 const dark=theme==="forest"||theme==="camp";
 const grain=theme==="forest"?null:groundGrain();
 root.add(new T.HemisphereLight(dark?0xa5c1c5:0xfff3d5,dark?0x252e29:0x697658,dark?.9:.95));
 const sun=new T.DirectionalLight(theme==="camp"?0xb4bed9:0xffdfae,dark?.55:1.1);sun.position.set(-8,12,-9);root.add(sun);
 // A closed dome supplies the entire head-turn range, including below horizon.
 const [top,horizon,bottom]=palettes[theme].map(color);
 const skyMat=material(new T.ShaderMaterial({side:T.BackSide,depthWrite:false,uniforms:{top:{value:top},horizon:{value:horizon},bottom:{value:bottom},night:{value:dark?1:0},cloudMap:{value:grain},cloudWeight:{value:theme==="forest"?0:dark?.13:.46}},
   vertexShader:"varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
   fragmentShader:`varying vec3 p;uniform vec3 top,horizon,bottom;uniform float night,cloudWeight;uniform sampler2D cloudMap;
   void main(){vec3 n=normalize(p);float y=n.y;vec3 c=mix(horizon,top,pow(clamp(y,0.,1.),.6));if(y<0.)c=mix(horizon,bottom,min(1.,-y*4.));
   float d=max(0.,dot(n,normalize(vec3(-.42,.19,-1.))));c+=mix(vec3(.45,.20,.055),vec3(.12,.14,.16),night)*pow(d,60.);
   if(cloudWeight>0. && y>0.){
     vec2 uvCloud=n.xz*vec2(.10,.22)/(y+.20);
     float body=texture2D(cloudMap,uvCloud).r*.78+texture2D(cloudMap,uvCloud*2.2+.21).g*.22;
     float veil=smoothstep(.41,.76,body)*smoothstep(0.,.12,y);
     vec3 air=mix(horizon*.81,vec3(.91,.82,.66),clamp(d*d,0.,1.))*(1.-.78*night);
     c=mix(c,air,veil*cloudWeight);
   }
   gl_FragColor=vec4(c,1.);
   #include <tonemapping_fragment>
   #include <colorspace_fragment>
   }`}));
 const sky=mesh(geometry(new T.SphereGeometry(47,32,16)),skyMat);sky.renderOrder=-100;
 const groundGeo=geometry(new T.PlaneGeometry(88,88,36,36));groundGeo.rotateX(-Math.PI/2);
 const positions=groundGeo.attributes.position,colors=[];
 const groundColor=color(theme==="waves"?0xc1a47d:theme==="spring"?0x6c7154:theme==="camp"?0x5e5544:0x455d42);
 for(let i=0;i<positions.count;i++){
   let x=positions.getX(i),z=positions.getZ(i);
   if(theme==="spring"){
     // Concentrate the existing grid at the waterline; the distant mesh stays coarse.
     x=Math.sign(x)*44*(Math.abs(x)/44)**1.7;
     z=Math.sign(z)*44*(Math.abs(z)/44)**1.7-3;
     positions.setX(i,x);positions.setZ(i,z);
   }
   const distance=Math.hypot(x,z);
   let y=distance<4?-.10:-.10+Math.sin(x*.43)*Math.cos(z*.37)*Math.min(.5,(distance-4)*.07);
   if(theme==="waves")y=-.12;
   if(theme==="spring"){
     const a=Math.atan2(z+3,x),r=Math.hypot(x,z+3);
     const edge=3.8+.42*Math.sin(a*3+.4)+.27*Math.cos(a*5-.3);
     const bank=T.MathUtils.smoothstep(r,edge-.96,edge+.50);
     y+=-.48+.79*bank-.21*T.MathUtils.smoothstep(r,edge+.7,edge+3.2);
   }
   positions.setY(i,y);const c=groundColor.clone().multiplyScalar(.89+random()*.20);
   if(theme==="spring"){
     const damp=1-T.MathUtils.smoothstep(y,-.17,.12);
     const shade=.82+.18*Math.sin(.71*x+.39*z)*Math.cos(.82*z);
     c.multiplyScalar(shade*(1-.33*damp));c.r*=1+.12*damp;c.g*=1-.13*damp;
   }
   colors.push(c.r,c.g,c.b);
 }
 groundGeo.setAttribute("color",new T.Float32BufferAttribute(colors,3));groundGeo.computeVertexNormals();
 const grainOn=m=>grain?surfaceGrain(m,grain):m;
 mesh(groundGeo,grainOn(standard(0xffffff,{vertexColors:true})));
 const rockGeo=geometry(stoneGeometry()),rockMat=grainOn(standard(theme==="waves"?0x7f8b86:0x748174,{vertexColors:true}));
 const treePoses=[[],[]],rocks=[],grass=[];
 const count=theme==="waves"?17:theme==="spring"?36:44;
 for(let i=0;i<count;i++){
   const a=i/count*Math.PI*2+random()*.22,r=12+random()*19,x=Math.sin(a)*r,z=Math.cos(a)*r,h=3.5+random()*5;
   // Keep the shore's seaward hemisphere open; land still wraps behind the seat.
   if(theme==="waves"&&z<2)continue;
   const groundY=theme==="waves"?-.12:-.10+Math.sin(x*.43)*Math.cos(z*.37)*Math.min(.5,(r-4)*.07);
   treePoses[i%2].push([x,groundY,z,h*(.83+.26*random()),h,h,0,random()*6.28]);
 }
 const woodlineColours=dark?[0x5a5245,0x274835,0x657859]:[0x716555,0x3d5842,0x828d60];
 const woodlineMat=standard(0xffffff,{vertexColors:true,side:T.DoubleSide});
 treePoses.forEach((poses,i)=>batch(geometry(woodlineTree(theme==="camp",340+i*41,woodlineColours)),woodlineMat,poses));
 for(let i=0;i<100;i++){
   const a=random()*Math.PI*2,r=3.6+random()*22,x=Math.cos(a)*r,z=Math.sin(a)*r;
   if(theme==="waves"&&z<-1.5)continue;
   if(theme==="spring"&&Math.hypot(x,z+3)<4.4)continue;
   if(i%3===0)rocks.push([x,.05,z,.23+random()*.55,.15+random()*.32,.25+random()*.65,0,random()*4]);
   const floorY=theme==="waves"?-.12:-.10+Math.sin(x*.43)*Math.cos(z*.37)*Math.min(.5,Math.max(0,(r-4)*.07));
   grass.push([x,floorY-.015,z,.47,.35+random()*.45,.47,0,random()*6,(random()-.5)*.12]);
 }
 batch(rockGeo,rockMat,rocks);
 batch(geometry(grassTuft()),standard(theme==="waves"?0x92996c:0x6c8655,{side:T.DoubleSide}),grass);
 // Distant uneven ridges hide the finite ground edge without surrounding walls.
 const ridges=[];
 for(let i=0;i<32;i++){
   const a=i*Math.PI/16,x=Math.sin(a)*36,z=Math.cos(a)*36;
   if(theme==="waves"&&z<-9)continue;
   ridges.push([x,0,z,5+random()*4,2+random()*4,4+random()*4]);
 }
 batch(rockGeo,standard(dark?0x334b45:0x7d9589),ridges);

 function water(pool){
   const g=geometry(pool?new T.CircleGeometry(4.8,64):new T.PlaneGeometry(85,85,1,1));g.rotateX(-Math.PI/2);
   const m=material(new T.ShaderMaterial({transparent:pool,uniforms:{t:{value:0},pool:{value:pool?1:0},grain:{value:grain}},
     vertexShader:"varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
     fragmentShader:`varying vec3 p;uniform float t,pool;uniform sampler2D grain;
     void main(){vec2 q=p.xz;
     vec3 grainA=texture2D(grain,q*.13+vec2(t*.006,0.)).rgb;
     vec2 capillary=texture2D(grain,q*mat2(.18,.11,-.11,.18)-vec2(0.,t*.008)).rg;
     float swell=sin(q.y*2.2+.58*sin(q.x*.64)+t*.63);
     float facets=.52*grainA.r+.30*capillary.r+.18*capillary.g;
     vec3 c=mix(vec3(.032,.128,.144),vec3(.105,.27,.26),facets);
     float a=.76;
     if(pool>.5){
       float dist=length(q-vec2(-1.,-.9));
       float ring=sin(dist*15.-t*1.25+.6*grainA.r);
       c=mix(c,vec3(.23,.33,.23),smoothstep(2.4,4.,length(q))*.7);
       c+=vec3(.13,.16,.12)*smoothstep(.85,1.,ring)*exp(-dist*1.1)*(.3+.7*facets);
       c+=vec3(.06,.11,.09)*smoothstep(.48,.82,facets);a=.49+.24*facets;
     }else{
       float line=q.y+2.1+.31*sin(.72*q.x)+.20*sin(t*.48+.36*q.x)+.19*(grainA.r-.5);
       float ridge=fract((-line+.23*swell)*.45+.09*t);
       float nearBreak=smoothstep(.74,.95,ridge)*(1.-smoothstep(.96,1.,ridge))*exp(-max(0.,-line)*.28);
       float broken=.08+.92*smoothstep(.22,.76,grainA.r*.56+capillary.g*.44);
       float fringe=(1.-smoothstep(.02,.31,abs(line)))*broken*(.31+.69*grainA.g);
       c+=vec3(.08,.12,.11)*(swell*.25+facets);
       c+=vec3(.46,.27,.12)*exp(-abs(q.x+.34*abs(q.y))*.40)*smoothstep(.60,.88,facets+.14*swell);
       vec3 sand=mix(vec3(.36,.24,.15),vec3(.66,.51,.33),smoothstep(.12,1.1,line))*(.79+.27*grainA.g+.10*grainA.b);
       c=mix(c,sand,smoothstep(.03,.27,line));c=mix(c,vec3(.74,.79,.71),clamp(fringe+.48*nearBreak*grainA.g,0.,.83));a=1.;
     }
     gl_FragColor=vec4(c,a);
     #include <tonemapping_fragment>
     #include <colorspace_fragment>
     }`}));
   const o=mesh(g,m,0,pool?-.035:-.06,pool?-3:0);animated.push(t=>m.uniforms.t.value=t);return o;
 }
 if(theme==="waves"){
   water(false);
   const near=[];for(let i=0;i<11;i++)near.push([-5.8+i*.34,.05,-1.7+Math.sin(i)*.35,.35+random()*.25,.2+random()*.3,.4]);
   batch(rockGeo,rockMat,near).userData.coarseBank=true;
 }
 if(theme==="spring"){
   water(true);const bank=[],pebbles=[];
   for(let i=0;i<34;i++){
     const a=i/34*Math.PI*2+.09*Math.sin(i*7),r=3.83+.35*Math.sin(3*a)+.12*Math.cos(7*a);
     const k=.47+.53*(.5+.5*Math.sin(5*a+.3));
     bank.push([Math.sin(a)*r,-.045,-3+Math.cos(a)*r,(.38+random()*.25)*k,(.20+random()*.3)*k,.42*k,0,a]);
   }
   for(let i=0;i<40;i++){const a=random()*6.28,r=random()*3.4;pebbles.push([Math.sin(a)*r,-.20,-3+Math.cos(a)*r,.12+random()*.13,.08,.15])}
   batch(rockGeo,rockMat,bank).userData.coarseBank=true;batch(rockGeo,standard(0xa2a98a),pebbles);
   // The spring emerges between damp stones; a restrained ribbon, not a flash.
   const streamMat=material(new T.MeshBasicMaterial({color:0x9fc9bc,transparent:true,opacity:.48}));
   const ribbon=mesh(geometry(new T.CylinderGeometry(.035,.065,.52,8)),streamMat,-1,.22,-3.9);ribbon.rotation.z=-.18;
   batch(rockGeo,rockMat,[[-1.12,.22,-4.05,.43,.40,.40],[-.72,.12,-4.07,.3,.22,.34]]);
   const pads=[],reeds=[],moss=[];
   for(let i=0;i<16;i++){const a=1.3+i*.17,r=2.8+random()*.55;pads.push([Math.sin(a)*r,-.022,-3+Math.cos(a)*r,.20+random()*.14,.012,.18+random()*.1,0,a])}
   batch(geometry(new T.CylinderGeometry(.5,.5,1,12)),standard(0x4b8668),pads);
   for(const [x,z] of [[-3.5,-3.7],[3.6,-4.2],[-2.6,-5.7]])for(let i=0;i<12;i++)reeds.push([x+(random()-.5)*.7,.35,z+(random()-.5)*.6,.018,.5+random()*.45,.018,0,0,(random()-.5)*.24]);
   batch(geometry(new T.CylinderGeometry(.45,.8,1,5)),standard(0x698351),reeds);
   for(let i=0;i<12;i++){const a=i/12*6.28;moss.push([Math.sin(a)*4.05,.17,-3+Math.cos(a)*4.05,.34,.08,.33,0,a])}
   batch(rockGeo,standard(0x63805b),moss);
   animated.push(t=>{streamMat.opacity=.47+.035*Math.sin(t*.65)});
 }
 function particles(fireflies){
   const data=[],phase=[],n=fireflies?180:380;
   for(let i=0;i<n;i++){
     const a=random()*6.28,r=fireflies?3+random()*17:38;
     data.push(Math.sin(a)*r,fireflies?.5+random()*3.4:5+random()*26,Math.cos(a)*r);phase.push(random()*6.28);
   }
   const g=geometry(new T.BufferGeometry());g.setAttribute("position",new T.Float32BufferAttribute(data,3));g.setAttribute("phase",new T.Float32BufferAttribute(phase,1));
   const m=material(new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{t:{value:0},flies:{value:fireflies?1:0}},
     vertexShader:`attribute float phase;uniform float t,flies;varying float alpha;void main(){vec3 p=position;p.y+=flies*.08*sin(t*.24+phase);p.x+=flies*.09*sin(t*.16+phase);vec4 mv=modelViewMatrix*vec4(p,1.);alpha=.65+.12*sin(t*.29+phase);gl_Position=projectionMatrix*mv;gl_PointSize=clamp((flies>.5?58.:16.)/max(1.,-mv.z),flies>.5?2.:1.,8.);}`,
     fragmentShader:`varying float alpha;uniform float flies;void main(){float d=length(gl_PointCoord-.5);float glow=1.-smoothstep(.05,.5,d);vec3 c=mix(vec3(.72,.79,.91),vec3(.86,.98,.29),flies);c=mix(c,vec3(1.,1.,.78),flies*(1.-smoothstep(.02,.16,d)));gl_FragColor=vec4(c,glow*alpha);}`
   }));root.add(new T.Points(g,m));animated.push(t=>m.uniforms.t.value=t);
 }
 if(theme==="forest"){
   particles(true);
   // Fern-like leaves and a fallen log form a quiet foreground rather than props
   // floating near the user's face. The central metre remains free of objects.
   const fronds=[];
   for(const [x,z] of [[-2.6,-1.7],[2.7,-2.9],[-3,2.7],[3.2,2.5]])for(let i=0;i<9;i++){
     const a=i*.7;fronds.push([x+Math.sin(a)*.25,.28,z+Math.cos(a)*.25,.10,.75,.13,Math.sin(a)*.55,a,Math.cos(a)*.55]);
   }
   batch(geometry(new T.SphereGeometry(1,6,7)),standard(0x5e885b),fronds);
   const log=mesh(geometry(new T.CylinderGeometry(.23,.29,2.3,10)),standard(0x665948),-2.9,.20,-4);log.rotation.z=Math.PI/2;log.rotation.y=.4;
 }
 if(theme==="camp"){
   particles(false);const ring=[];
   for(let i=0;i<15;i++){const a=i/15*Math.PI*2;ring.push([Math.sin(a)*.67,.08,-2.4+Math.cos(a)*.67,.16,.12,.21,0,a])}
   batch(rockGeo,standard(0x807e72),ring);
   const logs=[];for(let i=0;i<4;i++){const a=i*Math.PI/4;logs.push([0,.12,-2.4,.10,.94,.10,Math.PI/2,a])}
   batch(geometry(new T.CylinderGeometry(1,1,1,9)),standard(0x574030),logs);
   const blaze=hearthFlames();
   geometry(blaze.geometry);material(blaze.material);blaze.position.set(0,.11,-2.4);root.add(blaze);
   const coals=[];for(let i=0;i<24;i++){const a=random()*6.28,r=random()*.42;coals.push([Math.sin(a)*r,.08,-2.4+Math.cos(a)*r,.045+random()*.055,.025,.06,0,a])}
   batch(rockGeo,material(new T.MeshBasicMaterial({color:0xb74a19})),coals);
   animated.push(t=>blaze.material.uniforms.t.value=t);
   const warm=new T.PointLight(0xffb45c,2.1,7,2);warm.position.set(0,.65,-2.4);root.add(warm);
   const seatGeo=geometry(seatLog()),seatMat=grainOn(standard(0xffffff,{vertexColors:true}));
   for(const [x,z,angle] of [[-2,-1.8,.35],[1.9,-2.2,-.45],[.3,-4.4,1.5]]){
     const seat=mesh(seatGeo,seatMat,x,.19,z);seat.rotation.z=Math.PI/2;seat.rotation.y=angle;
   }
 }
 root.userData={theme,offline:true,originalProceduralMaterials:true};
 return {root,update(t){if(disposed)return;const seconds=Number.isFinite(t)?t:0;for(const fn of animated)fn(seconds)},dispose(){if(disposed)return;disposed=true;root.removeFromParent();root.traverse(o=>{if(o.isInstancedMesh)o.dispose()});ownedGeometry.forEach(g=>g.dispose());ownedMaterial.forEach(m=>m.dispose());grain?.dispose();root.clear();animated.length=0}};
}
