import {
  AdditiveBlending, BoxGeometry, BufferGeometry, CanvasTexture, CircleGeometry, Color, ConeGeometry,
  CylinderGeometry, DoubleSide, Float32BufferAttribute, Group, Line, LineBasicMaterial, Matrix4, Mesh,
  MeshBasicMaterial, PerspectiveCamera, PlaneGeometry, Points, PointsMaterial, Raycaster, RingGeometry,
  Scene, Vector3, WebGLRenderer
} from "three";

const original="https://github.com/cpufreestyle/InkRidge";
const scenes=[
  {name:"竹林溪径",tag:"均衡呼吸",times:[4,4,4],sky:0xb2c5b4,paper:"#b2c5b4",ink:0x244239,water:0x779f99,description:"沿溪看竹影轻晃。"},
  {name:"岩壁瀑布",tag:"放松呼吸",times:[4,7,8],sky:0xb6c4cc,paper:"#b6c4cc",ink:0x344454,water:0x7d92a2,description:"把注意力交给落水。"},
  {name:"云雾古亭",tag:"箱式呼吸",times:[4,4,4,4],sky:0xe0cab2,paper:"#e0cab2",ink:0x675453,water:0xa08b81,description:"坐在亭外，看云穿过山腰。"},
  {name:"山顶星空",tag:"自由呼吸",times:[],sky:0x161e36,paper:"#161e36",ink:0x53647f,water:0x3a5069,description:"按自己的节奏呼吸。"}
];
const phases=["吸气","停留","呼气","停留"];

export function inkRidgeBreath(sceneIndex,elapsed){
  const {times}=scenes[sceneIndex]??scenes[0];
  if(times.length===0)return {phase:"自由呼吸",remaining:null,expansion:.5,cycle:0,index:null};
  const total=times.reduce((sum,n)=>sum+n,0);
  const time=Number.isFinite(elapsed)?Math.max(0,elapsed):0;
  let offset=time%total;
  let index=0;
  while(offset>=times[index]&&index<times.length-1)offset-=times[index++];
  const ratio=offset/times[index],ease=.5-.5*Math.cos(ratio*Math.PI);
  return {
    phase:phases[index],remaining:Math.ceil(times[index]-offset),cycle:Math.floor(time/total),index,
    expansion:index===0?ease:index===1?1:index===2?1-ease:0
  };
}

const css=`
.ink-ridge {position:relative;isolation:isolate;display:flex;flex-direction:column;width:100%;height:100%;min-height:min(36rem,100dvh);max-height:100dvh;overflow:auto;box-sizing:border-box;background:var(--paper,#b2c5b4);color:#f6f2e7;font-family:system-ui,"Microsoft YaHei",sans-serif}
.ink-ridge *{box-sizing:border-box}
.ink-ridge__canvas{position:absolute;inset:0;z-index:-2;width:100%;height:100%;overflow:hidden;background:linear-gradient(158deg,var(--paper,#b2c5b4) 18%,#76877b 51%,#203133 100%)}
.ink-ridge__canvas canvas{display:block;width:100%;height:100%}
.ink-ridge::after{content:"";position:absolute;inset:52% 0 0;background:linear-gradient(transparent,#101a21dd 65%,#101a21);z-index:-1;pointer-events:none}
.ink-ridge button{appearance:none;min-height:44px;padding:.54rem .85rem;border:1px solid #f5f2e871;border-radius:3px;background:#152022bd;color:#f6f2e7;font:inherit;cursor:pointer;touch-action:manipulation}
.ink-ridge button:focus-visible,.ink-ridge a:focus-visible{outline:2px solid #ffe498;outline-offset:3px}
.ink-ridge button[disabled]{opacity:.6;cursor:default}
.ink-ridge--guest{height:100dvh}
.ink-ridge--guest .ink-ridge__enter{background:#f7e6bd;color:#233333;border-color:#fff0c9}
.ink-ridge__top,.ink-ridge__foot{padding:.9rem clamp(.8rem,3vw,2rem);padding-left:max(clamp(.8rem,3vw,2rem),env(safe-area-inset-left));padding-right:max(clamp(.8rem,3vw,2rem),env(safe-area-inset-right))}
.ink-ridge__top{padding-top:max(.9rem,env(safe-area-inset-top));display:flex;justify-content:space-between;align-items:start;gap:.7rem}
.ink-ridge__brand{padding:.38rem .65rem;background:#152022bd;border-radius:3px;font-size:.83rem;letter-spacing:.12em}
.ink-ridge__actions{display:flex;gap:.35rem;flex-wrap:wrap;justify-content:end;font-size:.83rem}
.ink-ridge__center{margin:auto 0;text-align:center;pointer-events:none;padding:1.3rem 1rem;min-height:6rem}
.ink-ridge__breath{display:inline-flex;align-items:baseline;gap:.65rem;padding:.4rem .85rem;background:#172125d9;border-radius:3px;font:1.14rem system-ui,"Microsoft YaHei",sans-serif}
.ink-ridge__breath strong{font-size:.85rem;min-width:3ch;color:#fff0b9;font-variant-numeric:tabular-nums}
.ink-ridge__foot{padding-bottom:max(1rem,env(safe-area-inset-bottom));margin-top:auto;text-shadow:0 1px 2px #111}
.ink-ridge h2{font-family:"Songti SC",SimSun,serif;font-size:clamp(1.8rem,6vw,3.1rem);margin:0;letter-spacing:.10em;line-height:1.12}
.ink-ridge__caption,.ink-ridge__source,.ink-ridge__note{margin:.45rem 0;font-size:.82rem;line-height:1.4;color:#f3eee0}
.ink-ridge__note:empty{display:none}
.ink-ridge__source a{color:#ffe6a7}
.ink-ridge__scenes{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:.35rem;margin:.7rem 0 .35rem;max-width:34rem}
.ink-ridge__scenes button{padding:.3rem .25rem;font-size:.84rem;line-height:1.25}
.ink-ridge__scenes button[aria-pressed=true]{background:#f7e6bd;color:#233333;border-color:#fff0c9}
@media(max-width:390px){.ink-ridge__scenes{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media(max-height:510px) and (orientation:landscape){.ink-ridge__top,.ink-ridge__foot{padding-top:.38rem;padding-bottom:.38rem}.ink-ridge__center{padding:0;min-height:3rem}.ink-ridge h2{font-size:1.65rem}.ink-ridge__caption,.ink-ridge__source,.ink-ridge__note{margin:.2rem 0}.ink-ridge__scenes{margin:.28rem 0}}
`;

function addMesh(root,geometry,tint,{opacity=1,side=DoubleSide}={}){
 const material=new MeshBasicMaterial({color:tint,transparent:opacity<1,opacity,side,depthWrite:opacity===1});
 const node=new Mesh(geometry,material);
 root.add(node);
 return node;
}

function strip(root,color,samples,opacity=1){
 const vertices=[];
 for(let i=1;i<samples.length;i++){
   const [a,b]=samples[i-1],[c,d]=samples[i];
   vertices.push(...a,...b,...c,...b,...d,...c);
 }
 const geometry=new BufferGeometry().setAttribute("position",new Float32BufferAttribute(vertices,3));
 return addMesh(root,geometry,color,{opacity});
}

function mountain(root,z,ink,sky,layer,seed){
 const mix=new Color(ink).lerp(new Color(sky),layer),vertices=[],colors=[];
 const edge=new Color(mix),base=new Color(mix).lerp(new Color(sky),.45);
 let previous;
 for(let i=0;i<=115;i++){
   const x=(i-57.5)*.75;
   const silhouette=(1+Math.sin(x*.106+seed))*.65+(1+Math.sin(x*.28+seed*1.4))*.44;
   const y=.01+silhouette*(2.5+layer*3)+.22*Math.sin(x*.91+seed);
   if(previous){
     vertices.push(previous[0],-1,z,x,-1,z,x,y,z,previous[0],-1,z,x,y,z,...previous);
     for(const c of [base,base,edge,base,edge,edge])colors.push(c.r,c.g,c.b);
   }
   previous=[x,y,z];
 }
 const g=new BufferGeometry().setAttribute("position",new Float32BufferAttribute(vertices,3));
 g.setAttribute("color",new Float32BufferAttribute(colors,3));
 const mesh=addMesh(root,g,0xffffff);mesh.material.vertexColors=true;
}

function foliage(root,variant){
 const count=variant===0?24:12,vertices=[];
 for(let i=0;i<count;i++){
   const side=i%2?1:-1,x=side*(2.15+(i*1.618%5)*.83),z=-1.8-(i*1.791%8);
   const h=1.65+(i*1.41%2.7),lean=Math.sin(i*7.12)*.35;
   const w=variant===0?.037:.021;
   vertices.push(x-w,0,z,x+w,0,z,x+lean+w*.55,h,z,x-w,0,z,x+lean+w*.55,h,z,x+lean-w*.55,h,z);
   for(let j=1;j<5;j++){
     const f=.25+j*.145,bx=x+lean*f,by=h*f,sign=((i+j)%2)*2-1;
     vertices.push(bx,by,z,bx+sign*.29,by+.29,z-.02,bx+sign*.46,by+.31,z,
       bx,by,z,bx+sign*.46,by+.31,z,bx+sign*.26,by+.11,z+.02);
   }
 }
 addMesh(root,new BufferGeometry().setAttribute("position",new Float32BufferAttribute(vertices,3)),variant===0?0x254940:0x413e46);
}

export function buildTerrain(scene,index){
 const config=scenes[index],land=new Group();
 scene.add(land);
 scene.background=new Color(config.sky);
 for(let i=0;i<5;i++)mountain(land,-39+i*4.8,config.ink,config.sky,.82-i*.145,index*1.9+i*.97);
 const floor=addMesh(land,new PlaneGeometry(175,95),new Color(config.ink).lerp(new Color(config.sky),.26));
 floor.rotation.x=-Math.PI/2;floor.position.set(0,-.025,-24);
 const sun=addMesh(land,new CircleGeometry(index===3?1.05:1.5,36),index===3?0xf6eac5:index===2?0xdb8d67:0xf3ecd5,{opacity:.85});
 sun.position.set(index===1?4:-5.7,index===3?8.2:7.5,-24);
 const animated=[];
 if(index===0){
   const creek=[];
   for(let i=0;i<=28;i++){
     const z=4-i*.74,x=.9*Math.sin(z*.35)+.22,w=.37+.018*(z+20);
     creek.push([[x-w,.006,z],[x+w,.006,z]]);
   }
   strip(land,config.water,creek);
   foliage(land,0);
   for(let i=0;i<16;i++){
     const z=-2-i*.82,x=.9*Math.sin(z*.35)+.22;
     const sparkle=addMesh(land,new PlaneGeometry(.24+i%3*.065,.035),0xd5ddd0,{opacity:.5});
     sparkle.rotation.x=-Math.PI/2;sparkle.position.set(x,.014,z);
     animated.push((t)=>{sparkle.position.x=x+.13*Math.sin(t*.6+i);sparkle.material.opacity=.26+.16*Math.sin(t+i)});
   }
 }else if(index===1){
   const pool=addMesh(land,new CircleGeometry(6,48),config.water);
   pool.rotation.x=-Math.PI/2;pool.position.set(0,.006,-9);pool.scale.y=.55;
   const cliff=addMesh(land,new BoxGeometry(15,4.3,1.8),config.ink);
   cliff.position.set(.35,2.13,-13.1);cliff.rotation.y=-.1;
   for(let i=0;i<8;i++){
     const drops=addMesh(land,new PlaneGeometry(.18+(i%3)*.06,4.8),i%2?0xcbd8dc:0xe8ebe4,{opacity:.72});
     const x=-.75+i*.193;drops.position.set(x,2.48,-11.91);
     animated.push(t=>{drops.position.x=x+.035*Math.sin(t*.9+i);drops.material.opacity=.57+.18*Math.sin(t*1.8+i*.84)});
   }
   for(let i=0;i<3;i++){
     const ring=addMesh(land,new RingGeometry(.94,1,48),0xc7e1df,{opacity:.4});
     ring.rotation.x=-Math.PI/2;ring.position.set(0,.015+i*.004,-11.25);
     animated.push(t=>{const p=(t*.44+i/3)%1;ring.scale.setScalar(.35+p*3.1);ring.material.opacity=.5*(1-p)});
   }
 }else if(index===2){
   const rock=addMesh(land,new CircleGeometry(4.2,9),0x796867);
   rock.rotation.x=-Math.PI/2;rock.position.set(.75,.018,-7.7);
   const house=new Group();land.add(house);house.position.set(.5,0,-7.3);
   for(const x of [-1.15,1.15])for(const z of [-.95,.95]){
     const column=addMesh(house,new CylinderGeometry(.078,.095,1.9,6),0x513738);
     column.position.set(x,1,z);
   }
   const base=addMesh(house,new BoxGeometry(2.92,.22,2.56),0x44373b);base.position.y=.12;
   const roof=addMesh(house,new ConeGeometry(2.15,.97,4),0x453c49);roof.position.y=2.34;roof.rotation.y=Math.PI/4;
   const cap=addMesh(house,new ConeGeometry(.53,.36,4),0x8b5242);cap.position.y=2.94;cap.rotation.y=Math.PI/4;
   foliage(land,2);
 }else{
   const xyz=[];
   for(let i=0;i<320;i++){
     const a=i*2.399963,cos=(i+.5)/320,r=Math.sqrt(1-cos*cos)*33;
     xyz.push(Math.sin(a)*r,cos*30+2,Math.cos(a)*r);
   }
   const stars=new Points(new BufferGeometry().setAttribute("position",new Float32BufferAttribute(xyz,3)),new PointsMaterial({size:.069,color:0xf4e8cc,transparent:true,opacity:.82}));
   land.add(stars);
   for(let i=0;i<5;i++){
     const stones=addMesh(land,new ConeGeometry(.37+i*.046,.28+i*.07,6),0x5d6573);
     stones.position.set(-1.45+i*.12,.12+i*.29,-3.5);
   }
 }
 return {root:land,update:t=>{for(const tick of animated)tick(t)}};
}

function placard(root,width,height){
 const canvas=document.createElement("canvas");canvas.width=640;canvas.height=Math.round(640*height/width);
 const context=canvas.getContext("2d");
 const texture=new CanvasTexture(canvas);
 const mesh=new Mesh(new PlaneGeometry(width,height),new MeshBasicMaterial({map:texture,transparent:true,depthWrite:false}));
 mesh.renderOrder=8;root.add(mesh);
 function write(top,bottom=""){
   if(!context)return;
   const h=canvas.height;
   context.clearRect(0,0,640,h);
   context.fillStyle="#182225ef";context.fillRect(0,0,640,h);
   context.strokeStyle="#b5a88d";context.lineWidth=4;context.strokeRect(2,2,636,h-4);
   context.fillStyle="#fff0c9";context.textAlign="center";context.textBaseline="middle";
   context.font=(bottom?"45":"56")+'px system-ui,"Microsoft YaHei",sans-serif';
   context.fillText(top,320,bottom?h*.34:h/2,595);
   if(bottom){context.font='32px system-ui,"Microsoft YaHei",sans-serif';context.fillText(bottom,320,h*.74,595)}
   texture.needsUpdate=true;
 }
 return {mesh,write};
}

function emptyScene(root){
 const geometries=new Set(),materials=new Set();
 root.traverse(object=>{
   if(object.geometry)geometries.add(object.geometry);
   if(object.material)materials.add(object.material);
 });
 for(const geometry of geometries)geometry.dispose();
 for(const material of materials){material.map?.dispose();material.dispose()}
 root.removeFromParent();
}

export function startInkRidge(container,{onExit=()=>{},focusVR=false}={}){
 const shell=document.createElement("section");shell.className="ink-ridge";
 if(focusVR)shell.classList.add("ink-ridge--guest");
 shell.setAttribute("aria-label","墨岭呼吸选段");
 shell.innerHTML=`<style>${css}</style><div class="ink-ridge__canvas" aria-hidden="true"></div>
  <header class="ink-ridge__top"><span class="ink-ridge__brand">猫岛 · 墨岭呼吸选段</span><div class="ink-ridge__actions"></div></header>
  <div class="ink-ridge__center"><span class="ink-ridge__breath"><span></span><strong></strong></span></div>
  <footer class="ink-ridge__foot"><h2></h2><p class="ink-ridge__caption"></p><nav class="ink-ridge__scenes" aria-label="选择场景"></nav>
  <p class="ink-ridge__note" role="status"></p><p class="ink-ridge__source">基于 <a href="${original}" target="_blank" rel="noopener">cpufreestyle《墨岭》</a> 的呼吸选段改编</p></footer>`;
 container.append(shell);
 const canvasHost=shell.querySelector(".ink-ridge__canvas"),actions=shell.querySelector(".ink-ridge__actions");
 const caption=shell.querySelector(".ink-ridge__caption"),title=shell.querySelector("h2"),note=shell.querySelector(".ink-ridge__note");
 const phase=shell.querySelector(".ink-ridge__breath span"),count=shell.querySelector(".ink-ridge__breath strong");
 const nav=shell.querySelector("nav"),scene=new Scene();
 const camera=new PerspectiveCamera(53,1,.07,120);camera.position.set(0,1.61,1.18);camera.lookAt(0,1.68,-8);
 const reduced=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
 let index=0,elapsed=0,lastAt=null,lastLabel="",renderer=null,terrain=null,observer=null,session=null,requesting=false,disposed=false,paused=false,frameId=null,vrHeight=0,leaving=false;
 const xr=globalThis.navigator?.xr;
 function button(parent,label,action){
   const node=document.createElement("button");node.type="button";node.textContent=label;
   node.addEventListener("click",action);parent.append(node);return node;
 }
 const vr=button(actions,"进入 VR",()=>void toggleVR());vr.hidden=true;vr.className="ink-ridge__enter";
 const back=button(actions,"返回猫岛",exit);
 const pause=button(actions,"暂停",togglePause);
 const sceneButtons=scenes.map((config,i)=>button(nav,config.name,()=>selectScene(i)));
 const vrPanel=new Group();vrPanel.visible=false;scene.add(vrPanel);
 const breathRing=addMesh(scene,new RingGeometry(.93,1,56),0xffefbc,{opacity:.88});
 breathRing.position.set(0,1.48,-2.42);breathRing.material.blending=AdditiveBlending;
 const phasePanel=placard(vrPanel,.98,.30);phasePanel.mesh.position.set(0,1.65,-2.32);
 const dismiss=placard(vrPanel,.52,.16);dismiss.mesh.position.set(.64,1.23,-2.3);dismiss.write("返回猫岛");
 const next=placard(vrPanel,.52,.16);next.mesh.position.set(-.64,1.23,-2.3);next.write("下一景");
 const rest=placard(vrPanel,.52,.16);rest.mesh.position.set(0,1.23,-2.3);rest.write("暂停");
 const cursor=addMesh(vrPanel,new RingGeometry(.78,1,28),0xffe9ab,{opacity:.84});
 cursor.scale.setScalar(.012);cursor.position.set(0,1.59,-.75);
 const controllers=[],xrRay=new Raycaster(),rotation=new Matrix4(),viewDirection=new Vector3(),viewPoint=new Vector3();
 function bindVRControllers(){
   for(let i=0;i<2;i++){
     const controller=renderer.xr.getController(i),geometry=new BufferGeometry().setFromPoints([new Vector3(),new Vector3(0,0,-3)]);
     const pointer=new Line(geometry,new LineBasicMaterial({color:0xf2dfaa,transparent:true,opacity:.48}));
     controller.add(pointer);scene.add(controller);
     const select=event=>chooseXR(event.data,controller);
     controller.addEventListener("select",select);controllers.push({controller,select});
   }
 }
 function chooseXR(source,controller){
   if(!session||!vrPanel.visible||leaving||session.visibilityState!=="visible")return;
   const aim=source?.targetRayMode;
   if(aim==="tracked-pointer"){
     rotation.extractRotation(controller.matrixWorld);
     xrRay.ray.origin.setFromMatrixPosition(controller.matrixWorld);
     xrRay.ray.direction.set(0,0,-1).applyMatrix4(rotation);
   }else{
     const eye=renderer.xr.getCamera();
     eye.getWorldPosition(xrRay.ray.origin);eye.getWorldDirection(xrRay.ray.direction);
   }
   const hit=xrRay.intersectObjects([dismiss.mesh,next.mesh,rest.mesh],false)[0];
   if(hit?.object===dismiss.mesh)exit();
   else if(hit?.object===next.mesh)selectScene((index+1)%scenes.length);
   else if(hit?.object===rest.mesh)togglePause();
 }
 function togglePause(){
   paused=!paused;
   pause.textContent=paused?"继续":"暂停";
   rest.write(pause.textContent);
   lastAt=null;
 }
 function render(now){
   if(disposed)return;
   if(lastAt!==null&&!paused&&(!session?!document.hidden:session.visibilityState==="visible"))elapsed+=Math.min(.15,Math.max(0,(now-lastAt)*.001));
   lastAt=now;
   const breath=inkRidgeBreath(index,elapsed);
   const remaining=breath.remaining===null?"":breath.remaining+" 秒";
   const key=index+":"+breath.phase+":"+remaining;
   if(key!==lastLabel){
     lastLabel=key;
     phase.textContent=breath.phase;count.textContent=remaining;
     phasePanel.write(scenes[index].name,remaining?breath.phase+"  "+remaining:breath.phase);
   }
   const expansion=reduced?.5:breath.expansion;
   breathRing.scale.setScalar(.245+.095*expansion);
   breathRing.position.y=session?1.84+vrHeight:1.55;
   if(!reduced)terrain?.update(elapsed);
   if(session&&renderer){
     const eye=renderer.xr.getCamera();
     eye.getWorldPosition(viewPoint);eye.getWorldDirection(viewDirection);
     cursor.position.copy(viewPoint).addScaledVector(viewDirection,.75);
     cursor.position.y-=vrHeight;
     cursor.quaternion.copy(eye.quaternion);
   }
   renderer?.render(scene,camera);
   if(!renderer)frameId=requestAnimationFrame(render);
 }
 function selectScene(i){
   if(disposed||!Number.isInteger(i)||!scenes[i])return false;
   index=i;elapsed=0;lastAt=null;lastLabel="";
   const config=scenes[i];
   shell.style.setProperty("--paper",config.paper);
   title.textContent=config.name;
   caption.textContent=config.tag+(config.times.length?" · "+config.times.join("–"):"")+" · "+config.description;
   sceneButtons.forEach((node,j)=>node.setAttribute("aria-pressed",String(i===j)));
   if(renderer){
     if(terrain)emptyScene(terrain.root);
     terrain=buildTerrain(scene,i);
     terrain.root.position.y=vrHeight;
   }
   return true;
 }
 function resize(){
   if(!renderer||session)return;
   const {width,height}=canvasHost.getBoundingClientRect();
   if(width<1||height<1)return;
   renderer.setSize(width,height,false);camera.aspect=width/height;camera.updateProjectionMatrix();
 }
 function ended(){
   session=null;lastAt=null;vrPanel.visible=false;vrHeight=0;
   if(terrain)terrain.root.position.y=0;
   camera.position.set(0,1.61,1.18);camera.lookAt(0,1.68,-8);
   if(!disposed){vr.textContent="进入 VR";resize()}
 }
 async function toggleVR(){
   if(disposed||requesting||!xr||!renderer)return;
   if(session){await session.end().catch(()=>{});return}
   requesting=true;vr.disabled=true;
   let requested;
   try{
     requested=await xr.requestSession("immersive-vr",{optionalFeatures:["local-floor","hand-tracking"]});
     if(disposed){await requested.end();return}
     session=requested;session.addEventListener("end",ended,{once:true});
     renderer.xr.setReferenceSpaceType("local");
     await renderer.xr.setSession(session);
     if(disposed)return;
     const floor=await session.requestReferenceSpace("local-floor").catch(()=>null);
     if(disposed||session!==requested)return;
     if(floor)renderer.xr.setReferenceSpace(floor);
     vrHeight=floor?0:-1.6;
     vrPanel.position.y=vrHeight;
     if(terrain)terrain.root.position.y=vrHeight;
     vrPanel.visible=true;vr.textContent="退出 VR";note.textContent="";
   }catch{
     if(requested)await requested.end().catch(()=>{});
     if(!disposed)note.textContent="暂时无法进入 VR。请切回浏览器并允许 VR，再点一次。";
   }finally{requesting=false;vr.disabled=false}
 }
 try{
   renderer=new WebGLRenderer({antialias:true,powerPreference:"low-power"});
   renderer.setPixelRatio(Math.min(devicePixelRatio||1,1.5));
   renderer.xr.enabled=true;
   canvasHost.append(renderer.domElement);
   bindVRControllers();
   observer=new ResizeObserver(resize);observer.observe(canvasHost);resize();
   renderer.setAnimationLoop(render);
   if(xr?.isSessionSupported)void xr.isSessionSupported("immersive-vr").then(supported=>{
     if(disposed)return;
     vr.hidden=!supported;
     if(focusVR&&supported)vr.focus({preventScroll:true});
     if(focusVR&&!supported)note.textContent="此设备可在平面预览四景。";
   }).catch(()=>{});
 }catch{
   renderer?.dispose();renderer=null;
   note.textContent="此浏览器无法渲染 3D，呼吸计时仍可继续。";
   frameId=requestAnimationFrame(render);
 }
 selectScene(0);
 back.focus({preventScroll:true});
 function dispose(){
   if(disposed)return;
   disposed=true;
   observer?.disconnect();
   if(frameId!==null)cancelAnimationFrame(frameId);
   renderer?.setAnimationLoop(null);
   if(session)void session.end().catch(()=>{});
   for(const {controller,select} of controllers){
     controller.removeEventListener("select",select);emptyScene(controller);
   }
   if(terrain)emptyScene(terrain.root);
   emptyScene(vrPanel);emptyScene(breathRing);
   renderer?.dispose();renderer?.forceContextLoss();
   shell.remove();
 }
 async function exit(){
   if(disposed||leaving)return;
   leaving=true;
   dismiss.write("正在返回");
   back.disabled=true;
   try{if(session)await session.end()}
   catch{dismiss.write("返回猫岛");back.disabled=false;leaving=false;return}
   if(!disposed){dispose();onExit()}
 }
 return {dispose,selectScene,read:()=>({scene:index,paused,session:!!session,rendered:!!renderer,breath:inkRidgeBreath(index,elapsed)})};
}
