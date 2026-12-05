import * as T from "three";
import {woodlineTree} from "./woodline.js";
import {groundGrain,bankRadius,tidalBank,stoneGeometry,surfaceGrain} from "./terrain-surface.js";
import {headlands} from "./coastal-landscape.js";

/** Original offline night environments; metres, y=0 ground, update in seconds. */
export function makeNightScene(theme){
 if(!["aurora","fireworks","citynight"].includes(theme))throw Error("Unknown night scene: "+theme);
 const root=new T.Group();root.name="night-"+theme;
 const geometries=new Set(),materials=new Set(),ticks=[];let dead=false,seed=923;
 const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 const geo=g=>(geometries.add(g),g),mat=m=>(materials.add(m),m);
 const basic=(c,extra={})=>mat(new T.MeshBasicMaterial({color:c,...extra}));
 function mesh(g,m,x=0,y=0,z=0){const o=new T.Mesh(g,m);o.position.set(x,y,z);root.add(o);return o}
 function batch(g,m,items){
   const o=new T.InstancedMesh(g,m,items.length),d=new T.Object3D();
   items.forEach((p,i)=>{d.position.set(p[0],p[1],p[2]);d.scale.set(p[3],p[4],p[5]);d.rotation.set(0,p[6]||0,0);d.updateMatrix();o.setMatrixAt(i,d.matrix);if(p[7]!==undefined)o.setColorAt(i,new T.Color(p[7]))});
   o.instanceMatrix.needsUpdate=true;o.computeBoundingSphere();root.add(o);return o;
 }
 const domeMat=mat(new T.ShaderMaterial({side:T.BackSide,depthWrite:false,uniforms:{city:{value:theme==="citynight"?1:0}},
   vertexShader:"varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
   fragmentShader:`varying vec3 p;uniform float city;void main(){vec3 n=normalize(p);float h=max(0.,n.y);vec3 c=mix(vec3(.048,.085,.125),vec3(.009,.018,.045),pow(h,.48));
   c+=city*vec3(.05,.035,.022)*exp(-h*8.);float moon=dot(n,normalize(vec3(-.42,.36,-1.)));c+=vec3(.34,.39,.42)*smoothstep(.9993,.99975,moon);c+=vec3(.016,.022,.031)*pow(max(0.,moon),70.);
   gl_FragColor=vec4(c,1.);
   #include <tonemapping_fragment>
   #include <colorspace_fragment>
   }`}));
 const dome=mesh(geo(new T.SphereGeometry(48,32,18)),domeMat);dome.renderOrder=-100;
 root.add(new T.HemisphereLight(0x8ca6c2,0x23272d,.72));
 const moon=new T.DirectionalLight(0xaac7da,.6);moon.position.set(-6,12,-8);root.add(moon);
 const points=[],starColors=[];
 for(let i=0;i<650;i++){
   const a=random()*Math.PI*2,y=.12+random()*.88,r=Math.sqrt(1-y*y)*43;
   points.push(Math.cos(a)*r,y*43,Math.sin(a)*r);const b=.22+random()*.34;starColors.push(b*.82,b*.9,b);
 }
 const starGeo=geo(new T.BufferGeometry());starGeo.setAttribute("position",new T.Float32BufferAttribute(points,3));starGeo.setAttribute("color",new T.Float32BufferAttribute(starColors,3));
 root.add(new T.Points(starGeo,mat(new T.PointsMaterial({vertexColors:true,size:.065,transparent:true,opacity:theme==="citynight"?.45:.75,depthWrite:false}))));
 // A small fixed observation bank anchors the near field in every direction.
 const grain=groundGrain();
 mesh(geo(tidalBank()),surfaceGrain(basic(theme==="aurora"?0x4c5b60:0x424a4c,{vertexColors:true}),grain),0,-.06,1.3);
 const stones=[];
 for(let i=0;i<34;i++){
   const a=i*2.4+.26*random(),r=bankRadius(a)*(.81+.24*random()),k=.10+.26*random()**2;
   stones.push([Math.sin(a)*r,-.055,1.3+Math.cos(a)*r,k*1.5,k*.67,k,random()*6]);
 }
 const rock=geo(stoneGeometry());batch(rock,surfaceGrain(basic(0x57616a,{vertexColors:true}),grain),stones);
 const ridge=headlands("stars");ridge.scale.set(1.4,.81,1.4);ridge.material.color.setRGB(.29,.33,.38);geo(ridge.geometry);mat(ridge.material);root.add(ridge);

 // Transparent water reveals geometric mirrored lights; subtle waves distort
 // those same reflections rather than inventing unrelated stripes.
 const waterMat=mat(new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{t:{value:0},grain:{value:grain},kind:{value:theme==="citynight"?1:0}},
   vertexShader:"varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
   fragmentShader:`varying vec3 p;uniform float t,kind;uniform sampler2D grain;void main(){
   vec2 slope=texture2D(grain,p.xz*vec2(.11,.27)+vec2(.007,-.012)*t).rg;
   float w=.54*sin(p.z*4.6+t*.31+4.*slope.r)+.46*sin(p.x*.7-p.z*7.2-t*.22+3.*slope.g);
   vec3 c=vec3(.014,.034,.047)+vec3(.004,.009,.012)*w;
   float stripe=exp(-abs(p.x+.42*abs(p.z))*.45)*smoothstep(.44,.91,w);c+=vec3(.023,.030,.038)*stripe;
   gl_FragColor=vec4(c,kind>.5?.57+.20*w:.89);
   #include <tonemapping_fragment>
   #include <colorspace_fragment>
   }`}));
 const waterGeo=geo(new T.PlaneGeometry(90,90));waterGeo.rotateX(-Math.PI/2);
 const water=mesh(waterGeo,waterMat,0,-.12,0);water.renderOrder=5;ticks.push(t=>waterMat.uniforms.t.value=t);

 function glowMaterial(reflection=false){
   const m=mat(new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,uniforms:{t:{value:0},reflection:{value:reflection?1:0}},
     vertexShader:`uniform float t,reflection;varying vec3 shade;varying float height;void main(){vec4 p=vec4(position,1.);
     #ifdef USE_INSTANCING
       p=instanceMatrix*p;
     #endif
     shade=vec3(1.);
     #ifdef USE_INSTANCING_COLOR
       shade=instanceColor;
     #endif
     height=p.y;p.x+=reflection*.055*sin(p.y*13.+t*.48+p.z);gl_Position=projectionMatrix*modelViewMatrix*p;}`,
     fragmentShader:`uniform float t,reflection;varying vec3 shade;varying float height;void main(){float a=mix(.82,.34,reflection);a*=1.-reflection*.20*(.5+.5*sin(height*26.+t*.55));gl_FragColor=vec4(shade,a);
     #include <tonemapping_fragment>
     #include <colorspace_fragment>
     }`}));ticks.push(t=>m.uniforms.t.value=t);return m;
 }
 if(theme==="citynight"){
   const shore=geo(new T.RingGeometry(17.2,31,72));shore.rotateX(-Math.PI/2);mesh(shore,basic(0x22323a),0,-.095,0);
   const buildings=[],windows=[],reflectedWindows=[],reflectedBuildings=[],promenade=[];
   const boxGeo=geo(new T.BoxGeometry()),paneGeo=geo(new T.PlaneGeometry());
   for(let i=0;i<52;i++){
     const a=i/52*Math.PI*2,r=19+random()*6,x=Math.sin(a)*r,z=-Math.cos(a)*r,h=2+random()*6,w=.8+random()*.7,depth=1+random();
     const facade=[0x283943,0x34414a,0x263840,0x3b4042,0x2c3c47][i%5];
     buildings.push([x,h/2-.1,z,w,h,depth,-a,facade]);reflectedBuildings.push([x,-h/2-.14,z,w,h,depth,-a,0x152631]);
     buildings.push([x,.27,z,w*1.45,.7,depth*1.2,-a,0x2c414a]);
     if(i%4===0)buildings.push([x,h+.16,z,w*.6,.48,depth*.7,-a,0x314650]);
     if(i%5===1)buildings.push([x,h+.38,z,w*.4,.98,depth*.52,-a,facade],[x,h+1.1,z,.055,.63,.055,-a,0x394349]);
     // Each facade faces the water/observer. A literal mirrored position gives
     // every lit window its own matching hue, width and horizontal location.
     const nx=-Math.sin(a),nz=Math.cos(a),yaw=-a,cols=i%4===2?2:3,rows=Math.floor(h/.42);
     for(let row=0;row<rows;row++)for(let col=0;col<cols;col++){
       if(random()<.41)continue;
       const offset=(col-(cols-1)*.5)*w*.26,px=x+nx*(depth/2+.012)+Math.cos(a)*offset,pz=z+nz*(depth/2+.012)+Math.sin(a)*offset,py=.22+row*.42;
       const tint=[0xd4b78a,0xa7c3c6,0xd5cda7,0x839da9][Math.floor(random()*4)];
       const litWidth=cols===2?.23:.12,height=i%5===1?.115:.19;
       windows.push([px,py,pz,litWidth,height,1,yaw,tint]);reflectedWindows.push([px,-.24-py,pz,litWidth,height,1,yaw,tint]);
     }
     promenade.push([x*.86,.02,z*.86,.045,.06,.045,0,0xbcaa7b]);
   }
   batch(boxGeo,mat(new T.MeshStandardMaterial({color:0xffffff,roughness:.9})),buildings);
   // Only the long broken lamp reflections resolve beyond the far bank.
   // Keep a shallow, faint silhouette at the waterline for each building.
   for(const b of reflectedBuildings){b[4]*=.19;b[1]=-.12-b[4]*.5}
   batch(boxGeo,basic(0x69838e,{transparent:true,opacity:.13,depthWrite:false}),reflectedBuildings);
   batch(paneGeo,glowMaterial(),windows);batch(paneGeo,glowMaterial(true),reflectedWindows);batch(boxGeo,glowMaterial(),promenade);
   root.userData.litWindows=windows.length;root.userData.correspondingReflections=reflectedWindows.length;
 }
 if(theme==="aurora"){
   for(let layer=0;layer<3;layer++){
     const g=geo(new T.PlaneGeometry(1,1,80,10)),p=g.attributes.position;
     for(let i=0;i<p.count;i++){
       const u=p.getX(i)+.5,v=p.getY(i)+.5,a=(u-.5)*Math.PI*1.55+layer*.37,r=18+layer*5;
       p.setXYZ(i,Math.sin(a)*r,6+v*(7+layer)+Math.sin(u*9+layer)*1.8,-Math.cos(a)*r);
     }
     g.computeVertexNormals();
     const m=mat(new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,uniforms:{t:{value:0},layer:{value:layer}},
       vertexShader:`varying vec2 v;uniform float t,layer;void main(){v=uv;vec3 p=position;p.x+=.4*sin(t*.06+v.x*8.+layer);p.y+=.25*sin(t*.09+v.x*12.);gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`,
       fragmentShader:`varying vec2 v;uniform float t,layer;void main(){float edge=smoothstep(0.,.12,v.x)*(1.-smoothstep(.85,1.,v.x));float vertical=pow(sin(v.y*3.14159),1.35);float folds=.62+.22*sin(v.x*72.+sin(v.x*19.+t*.10)*1.6)+.10*sin(v.x*151.-t*.07);
       vec3 c=mix(vec3(.18,.66,.48),vec3(.40,.31,.65),smoothstep(.35,1.,v.y)+layer*.1);gl_FragColor=vec4(c,edge*vertical*folds*.30);
       #include <tonemapping_fragment>
       #include <colorspace_fragment>
       }`}));mesh(g,m);ticks.push(t=>m.uniforms.t.value=t);
   }
   const pines=[],islands=[];for(let i=0;i<33;i++){
     const a=random()*6.28,r=14+random()*16,h=2+random()*4,x=Math.sin(a)*r,z=Math.cos(a)*r;
     pines.push([x,.17,z,h,h,h,random()*6.28]);
     islands.push([x,-.03,z,1.8+random(),.30,1.8+random(),0]);
   }
   batch(rock,basic(0x263b40),islands);
   batch(geo(woodlineTree(true,735,[0x414641,0x1e3638,0x354d4a])),basic(0xffffff,{vertexColors:true,side:T.DoubleSide}),pines);
 }
 if(theme==="fireworks"){
   const directions=[],seeds=[],origins=[],tints=[],tails=[];
   const centres=[[-4,9,-18],[7,12,-23],[-13,11,-21],[12,11,15]];
   const colours=[0xffbd5f,0x6ce4d8,0xe99fde,0xa6d28b];
   function spark(k,dir,tail,brightness){const c=new T.Color(colours[k]);directions.push(...dir);origins.push(...centres[k]);seeds.push(k*4.3,brightness);tints.push(c.r,c.g,c.b);tails.push(tail)}
   for(let k=0;k<4;k++){
     spark(k,[0,0,0],-1,1);
     for(let i=0;i<96;i++){
       const a=random()*6.28,z=random()*2-1,r=Math.sqrt(1-z*z),dir=[Math.cos(a)*r,z,Math.sin(a)*r],brightness=random();
       for(let j=0;j<8;j++)spark(k,dir,j,brightness);
     }
   }
   const g=geo(new T.BufferGeometry());g.setAttribute("position",new T.Float32BufferAttribute(directions,3));g.setAttribute("origin",new T.Float32BufferAttribute(origins,3));g.setAttribute("timing",new T.Float32BufferAttribute(seeds,2));g.setAttribute("tint",new T.Float32BufferAttribute(tints,3));g.setAttribute("tail",new T.Float32BufferAttribute(tails,1));
   const m=mat(new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{t:{value:0}},
     vertexShader:`attribute vec3 origin,tint;attribute vec2 timing;attribute float tail;uniform float t;varying vec3 shade;varying float alpha;
     void main(){float age=mod(t+timing.x,19.);float trailAge=max(0.,age-max(tail,0.)*.12);float u=clamp(trailAge/7.,0.,1.);float r=4.9*(1.-exp(-u*2.5));vec3 p=origin+position*r;p.y-=u*u*2.;
     alpha=smoothstep(.0,1.1,age)*(1.-smoothstep(4.,7.,age))*(.78+.15*timing.y)*(1.-max(tail,0.)*.09);shade=tint;
     if(tail<0.){p=origin;alpha=smoothstep(0.,.8,age)*(1.-smoothstep(1.2,3.,age))*.8;shade=mix(tint,vec3(1.,.94,.76),.6);}
     vec4 mv=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*mv;gl_PointSize=tail<0.?9.:clamp((tail<.5?125.:85.)/max(1.,-mv.z),2.,6.);}`,
     fragmentShader:`varying vec3 shade;varying float alpha;void main(){float glow=1.-smoothstep(.08,.5,length(gl_PointCoord-.5));gl_FragColor=vec4(shade,alpha*glow);}`
   }));const sparks=new T.Points(g,m);sparks.frustumCulled=false;root.add(sparks);ticks.push(t=>m.uniforms.t.value=t);
   // A scatter of low harbour lights follows the natural headland silhouette.
   const harbourLights=[];
   for(const bearing of [-.95,.24,1.6,3.3,4.6])for(let j=0;j<6;j++){
     const a=bearing+random()*.15,r=21+random()*1.4;
     harbourLights.push([Math.sin(a)*r,.08+random()*.18,-Math.cos(a)*r,.055,.04,.055,0,random()>.4?0xa58556:0x69848a])
   }
   batch(geo(new T.BoxGeometry()),basic(0xffffff),harbourLights);
 }
 Object.assign(root.userData,{theme,offline:true,originalProceduralMaterials:true});
 return {root,update(t){if(dead)return;for(const tick of ticks)tick(Number.isFinite(t)?t:0)},dispose(){if(dead)return;dead=true;root.removeFromParent();root.traverse(o=>{if(o.isInstancedMesh)o.dispose()});geometries.forEach(g=>g.dispose());materials.forEach(m=>m.dispose());grain.dispose();root.clear();ticks.length=0}};
}
