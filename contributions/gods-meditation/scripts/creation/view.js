import {createSceneCurtain} from "../xr/scene-curtain.js";
import {createHandVisuals} from "../xr/hand-visuals.js";
import {yogaGallery} from "./yoga-gallery.js";
import * as T from "three";
import {makeScenery} from "./scenery.js";
import {createSurround,surroundControl} from "../xr/surround.js";
import {seatedEnvironment} from "./seated.js";
import {further,landscapes} from "./landscapes.js";
import {floatingLesson} from "../xr/island-lesson.js";
import {createLeafGrip} from "./leaf-grip.js";
export function createView(canvas,onPick,onEnd,mix,onStoryChange){
 const render=new T.WebGLRenderer({canvas,alpha:true,antialias:true});
 // Reading three driver info logs on first use can synchronously wait for
 // linking on PICO. Keep full diagnostics available for shader development.
 render.debug.checkShaderErrors=new URLSearchParams(location.search).has("debugShaders");
 render.setPixelRatio(Math.min(devicePixelRatio,1.6));
 render.xr.enabled=true;render.xr.setReferenceSpaceType("local-floor");
 const scene=new T.Scene(),sky=new T.Color(0x223939),camera=new T.PerspectiveCamera(40,1,.02,60);
 scene.background=sky;const fill=new T.HemisphereLight(0xfff0d5,0x93b3ac,2.15);scene.add(fill);
 const sun=new T.DirectionalLight(0xffe8bb,2.4);sun.position.set(-3,6,3);scene.add(sun);
 const outsideLight=[fill.color.clone(),fill.groundColor.clone(),sun.color.clone()];
 const bedroomLight=[0xf4f5f8,0xfff1df,0xfff5e8].map(hex=>new T.Color(hex));
 let lastLightMix=0;
 function updateRoomLight(amount){
   if(amount===lastLightMix)return;
   lastLightMix=amount;
   fill.color.lerpColors(outsideLight[0],bedroomLight[0],amount);
   fill.groundColor.lerpColors(outsideLight[1],bedroomLight[1],amount);
   sun.color.lerpColors(outsideLight[2],bedroomLight[2],amount);
   sun.intensity=2.4-1.15*amount;
 }
 const stage=new T.Group();scene.add(stage);
 let gallery=null,inGallery=false,yogaHands=null,galleryX=0,galleryHalfWidth=0;
 const pickedPinches=new WeakSet(),nativeHandPicks=new WeakMap();
 function yogaHandTarget(side){
   const hand=yogaHands?.status;
   if(!hand?.[side+"RayActive"])return;
   ray.ray.set(hand[side+"RayOrigin"],hand[side+"RayDir"]);return target();
 }
 let pendingFrame=0;
 function invalidate(){if(!session&&!document.hidden&&!pendingFrame)pendingFrame=requestAnimationFrame(t=>{pendingFrame=0;frameLoop(t);if(curtain.active||!inGallery&&(art.animated()||seat.animated))invalidate()})}
 const visit=new URLSearchParams(location.search).get("visit");
 const tourVisit=visit==="tour",roomVisit=tourVisit||["bedroom","yoga"].includes(visit);
 let roomWall=false, menuPage=0, bothHeld=true, gazeKey=null;
 const curtain=createSceneCurtain(scene,invalidate);
 const art=makeScenery(invalidate);stage.add(art.group);
 const seat=seatedEnvironment(scene,art,invalidate,mix,texture=>render.initTexture(texture),onStoryChange,render,camera,tourVisit);
 const leafGrip=createLeafGrip(seat);
 const fingertipGeometry=new T.SphereGeometry(.009,10,6);
 const fingertipMaterial=new T.MeshBasicMaterial({color:0xf2dabc,depthTest:false,depthWrite:false});
 const nearFingertipMaterial=new T.MeshBasicMaterial({color:0xa4d9ba,depthTest:false,depthWrite:false});
 const fingertips={};
 for(const hand of ["left","right"]){
   fingertips[hand]=["thumb","index"].map(()=>{
     const tip=new T.Mesh(fingertipGeometry,fingertipMaterial);tip.visible=false;tip.renderOrder=4;scene.add(tip);return tip;
   });
 }
 function showFingertips(tips,hand,near){
   if(immersiveMode!=="immersive-vr"||!["offered","held"].includes(seat.leafPhase)||!fingertips[hand])return;
   fingertips[hand].forEach((tip,i)=>{
     tip.position.copy(i?tips.index:tips.thumb);tip.material=near?nearFingertipMaterial:fingertipMaterial;tip.visible=true;
   });
 }
 function hideFingertips(){
   for(const tips of Object.values(fingertips))for(const tip of tips)tip.visible=false;
 }
 const menu=new T.Group();stage.add(menu);
 let panorama=null,surroundButton=null,leafHolding=false;
 let audible=false;
 let roomLesson=null;
 function removeSurround(){
   roomLesson?.dispose();roomLesson=null;
   panorama?.dispose();surroundButton?.dispose();panorama=surroundButton=null;
 }
 function syncSurround(){
   if(!session||!meditating){removeSurround();return}
   if(!panorama){
     const mr=immersiveMode==="immersive-ar";
     panorama=createSurround(scene,mr);surroundButton=surroundControl(mr);
     const mesh=surroundButton.mesh;seat.root.add(mesh);mesh.scale.setScalar(.68);
     mesh.position.copy(seat.eye);mesh.position.y+=-.26+.34*.68;mesh.position.z+=-1.75+.78*.68;
     roomLesson=floatingLesson(seat.root);
     roomLesson.mesh.position.copy(seat.eye);roomLesson.mesh.position.y+=.18;roomLesson.mesh.position.z-=1.45;
   }
   surroundButton.mesh.visible=locked&&!leafHolding;
 }
 function syncLeafHold(){
   const holding=seat.leafPhase==="held";
   if(holding===leafHolding)return;
   leafHolding=holding;menu.visible=!holding;
   if(surroundButton)surroundButton.mesh.visible=locked&&!holding;
   for(const line of rays)line.visible=!holding;
   indexTargets();
 }
 const ray=new T.Raycaster(),screen=new T.Vector2(),rays=[],controllers=[],labels=[];
 const anchorMatrix=new T.Matrix4(), anchorBasis=new T.Matrix4(), anchored=new T.Matrix4(), uniform=new T.Vector3(1,1,1), unusedScale=new T.Vector3();
 let calibrated=false,tracked=false,anchorLostAt=null;
 let session=null,opening=false,space,anchor,locked=false,immersiveMode=null,screenRoom=false,meditating=false;
 let lookYaw=0,lookPitch=0;
 let angle=.52,distance=2.9,buttons=[],enabled=true,lockEpoch=0,hovered=new Set(),aims=new Map();
 const ground=new T.Vector3(),direction=new T.Vector3(),tmpQuat=new T.Quaternion();
 function cameraHome(){
   if(inGallery&&!session){
     const height=(camera.aspect>=1.45?Math.max(2.62,5.75/camera.aspect):2.86);
     galleryHalfWidth=height*camera.aspect/2;
     const limit=Math.max(0,3.02-galleryHalfWidth);
     galleryX=T.MathUtils.clamp(galleryX,-limit,limit);
     camera.position.set(galleryX,.12,-.75+height/(2*Math.tan(T.MathUtils.degToRad(camera.fov/2))));
     camera.lookAt(galleryX,.12,-.75);invalidate();return;
   }
   if(screenRoom&&!session){
     camera.position.copy(seat.eye);camera.rotation.order="YXZ";camera.rotation.set(lookPitch,lookYaw,0,"YXZ");invalidate();return;
   }
   camera.position.set(Math.sin(angle)*distance,screenRoom?.93:1.67,Math.cos(angle)*distance);
   camera.lookAt(0,screenRoom?.29:.03,0);invalidate();
 }
 const resize=()=>{if(session)return;const b=canvas.getBoundingClientRect();if(!b.width||!b.height)return;
   const ratio=b.width/b.height;camera.aspect=ratio;camera.fov=Math.max(screenRoom?72:37,2*T.MathUtils.radToDeg(Math.atan((screenRoom?.70:.416)/ratio)));camera.updateProjectionMatrix();render.setSize(b.width,b.height,false);cameraHome()};
 const resizeObserver=new ResizeObserver(resize);resizeObserver.observe(canvas);resize();
 let caption="",captionTimer=0,menuFolded=false,captionMesh=null;
 const labelPool=new Map();
 let landscapeAtlas=null;
 function paintLabel(ctx,text){
   if(text==="摄影展墙"||text==="托起猫岛"){
     // Warm brass inlays on walnut echo the headboard and nearby shelving.
     const wood=ctx.createLinearGradient(0,0,0,112);wood.addColorStop(0,"#503629");wood.addColorStop(1,"#30251f");
     ctx.fillStyle=wood;ctx.beginPath();ctx.roundRect(6,7,500,98,12);ctx.fill();
     ctx.strokeStyle="#b39466";ctx.lineWidth=3;ctx.strokeRect(16,18,480,76);
     ctx.fillStyle="#f2e4c7";ctx.font="40px serif";ctx.textAlign="center";ctx.fillText(text,256,72);return;
   }
   ctx.fillStyle="#182b28";ctx.beginPath();ctx.roundRect(3,4,506,103,16);ctx.fill();
   ctx.strokeStyle="#aa936d";ctx.lineWidth=2;ctx.stroke();
   ctx.fillStyle="#fff0d5";ctx.font="43px sans-serif";ctx.textAlign="center";ctx.fillText(text,256,72,466);
 }
 function landscapeLabels(){
   if(landscapeAtlas)return landscapeAtlas;
   const c=document.createElement("canvas");c.width=1024;c.height=448;
   const ctx=c.getContext("2d");ctx.fillStyle="#163c3a";ctx.fillRect(0,0,c.width,c.height);
   further.forEach((key,i)=>{ctx.save();ctx.translate(i%2*512,Math.floor(i/2)*112);paintLabel(ctx,landscapes[key]);ctx.restore()});
   landscapeAtlas=new T.CanvasTexture(c);return landscapeAtlas;
 }
 function disposeLabel(m){if(m.material.map!==landscapeAtlas)m.material.map.dispose();m.material.dispose();m.geometry.dispose()}
 function clearMenu(){
   if(captionMesh)disposeLabel(captionMesh);
   labels.length=0;captionMesh=null;menu.clear();
   if(!session){for(const m of labelPool.values())disposeLabel(m);labelPool.clear();landscapeAtlas?.dispose();landscapeAtlas=null}
 }
 function dismissCaption(){
   caption="";if(!captionMesh)return;
   menu.remove(captionMesh);disposeLabel(captionMesh);captionMesh=null;invalidate()
 }
 function storyCaption(){
   const lines=caption.match(/.{1,20}/gu);
   if(!lines)return;
   const c=document.createElement("canvas");c.width=1024;c.height=lines.length*58+16;
   const ctx=c.getContext("2d");ctx.fillStyle="#163c3a";ctx.fillRect(0,0,c.width,c.height);
   ctx.fillStyle="#ffebc6";ctx.font="46px sans-serif";ctx.textAlign="center";
   lines.forEach((line,i)=>ctx.fillText(line,512,53+i*58));
   const width=1.42,height=width*c.height/c.width;
   const plaque=new T.Mesh(new T.PlaneGeometry(width,height),new T.MeshBasicMaterial({map:new T.CanvasTexture(c),side:T.DoubleSide,depthTest:false,depthWrite:false}));
   plaque.position.set(0,.04+height/2,.78);plaque.renderOrder=1000;menu.add(plaque);captionMesh=plaque
 }
 function menuMesh(text,key,x,y){
   const id=JSON.stringify([key,text]);
   let m=labelPool.get(id);
   if(!m){
     const tile=further.indexOf(key),geometry=new T.PlaneGeometry(.46,.103);
     let map;
     if(tile>=0&&landscapes[key]===text){
       map=landscapeLabels();
       const uv=geometry.attributes.uv;
       for(let i=0;i<uv.count;i++)uv.setXY(i,(tile%2+uv.getX(i))/2,(3-Math.floor(tile/2)+uv.getY(i))/4);
     }else{
       const c=document.createElement("canvas");c.width=512;c.height=112;paintLabel(c.getContext("2d"),text);map=new T.CanvasTexture(c);
     }
     m=new T.Mesh(geometry,new T.MeshBasicMaterial({map,side:T.DoubleSide,transparent:true,depthTest:false,depthWrite:false}));
     // Retain only the displayed labels and a bounded set of recent buttons.
     if(labelPool.size>=48)for(const [old,mesh] of labelPool){
       if(!mesh.parent){disposeLabel(mesh);labelPool.delete(old);break}
     }
     labelPool.set(id,m);
   }
   m.position.set(x,y,.78);m.renderOrder=1000;m.userData.pick=key;menu.add(m);labels.push(m);
 }
 function setMenu(){
   clearMenu();indexTargets();
   if(tourVisit&&session&&locked){
     stage.add(menu);menu.scale.setScalar(.85);menu.position.set(0,1.29,-1.17);
     const pageSize=6;
     const pages=Math.max(1,Math.ceil(buttons.length/pageSize));
     menuPage%=pages;
     buttons.slice(menuPage*pageSize,(menuPage+1)*pageSize).forEach(({title,key},i)=>
       menuMesh(title,key,((i%3)-1)*.48,-Math.floor(i/3)*.115));
     if(pages>1)menuMesh("下一组 · "+(menuPage+1)+"/"+pages,"@next",0,-.24);
     if(caption)storyCaption();
     indexTargets();return;
   }
   if(roomVisit&&!tourVisit&&screenRoom&&!meditating){
     // A pair of travel cards beside the bed, reachable with the same ray in both modes.
     seat.root.add(menu);menu.scale.setScalar(.74);menu.position.copy(seat.eye);menu.position.y-=.22;menu.position.z-=1.9;
     menuMesh("摄影展墙","back",-.31,-.10);menuMesh("托起猫岛","island",.20,-.10);
     indexTargets();return;
   }
   if(!session)return;
   if(meditating){seat.root.add(menu);menu.scale.setScalar(.68);menu.position.copy(seat.eye);menu.position.y-=.26;menu.position.z-=1.75}
   else{stage.add(menu);menu.scale.setScalar(1);menu.position.set(0,0,0)}
   if(!locked){if(!tourVisit)menuMesh("确认放置","@lock",0,.12);indexTargets();return}
   if(inGallery){indexTargets();return}
   if(meditating&&menuFolded){menuMesh("展开菜单","@unfold",-.48,-.371);indexTargets();return}
   if(meditating&&caption)storyCaption();
   const options=[...buttons.filter(b=>!inGallery||!b.key.startsWith("wall-")),...(!meditating?[{key:"@move",title:"重新放置"}]:[]),{key:"@exit",title:"退出空间"},...(meditating?[{key:"@fold",title:"收起菜单"}]:[])];
   options.forEach(({title,key},i)=>menuMesh(title,key,((i%3)-1)*.48,-.035-Math.floor(i/3)*.112));indexTargets();
 }
 function select(k){if(!enabled)return;
   if(k==="@next"){menuPage++;setMenu();invalidate();return}
   if(k==="@surround"&&panorama){surroundButton.rename(panorama.toggle(audible));invalidate();return}
   if(k==="@fold"||k==="@unfold"){menuFolded=k==="@fold";setMenu();invalidate();return}
   if(k==="@exit"){session?.end();return}if(k==="@move"){unlock();return}if(k&&k!=="@lock")onPick(k)}
 const pickList=[],intersections=[];
 function target(){intersections.length=0;ray.intersectObjects(pickList,false,intersections);return intersections[0]?.object}
 function indexTargets(){
   pickList.length=0;
   if(leafHolding)return;
   pickList.push(...labels);if(inGallery){if(!session||locked)pickList.push(...gallery.targets)}else if(!meditating)pickList.push(...art.targets);
   if(roomWall&&gallery&&(!session||locked))pickList.push(...gallery.targets);
   if(surroundButton?.mesh.visible&&locked&&session)pickList.push(surroundButton.mesh);
 }
 function pointer(e){
   const r=canvas.getBoundingClientRect();screen.set(2*(e.clientX-r.left)/r.width-1,1-2*(e.clientY-r.top)/r.height);
   ray.setFromCamera(screen,camera);return target();
 }
 let drag;
 canvas.addEventListener("pointerdown",e=>{drag={x:e.clientX,y:e.clientY,start:angle,wallX:galleryX,yaw:lookYaw,pitch:lookPitch,moved:false};canvas.setPointerCapture(e.pointerId)});
 canvas.addEventListener("pointermove",e=>{if(drag&&Math.hypot(e.clientX-drag.x,e.clientY-drag.y)>6){drag.moved=true;if(inGallery){
     galleryX=drag.wallX-(e.clientX-drag.x)*2*galleryHalfWidth/canvas.clientWidth;
   }else if(screenRoom){lookYaw=drag.yaw-(e.clientX-drag.x)*.006;lookPitch=T.MathUtils.clamp(drag.pitch-(e.clientY-drag.y)*.006,-1.3,1.3)}else angle=drag.start-(e.clientX-drag.x)*.008;cameraHome()}else {const hit=pointer(e);if(roomVisit&&screenRoom&&!meditating){for(const l of labels)l.material.color.setHex(hit===l?0xffe6aa:0xffffff);invalidate()}canvas.style.cursor=hit?"pointer":"grab";if(inGallery||roomWall)gallery.focus(hit?.userData.pick)}});
 canvas.addEventListener("pointerup",e=>{if(drag&&!drag.moved)select(pointer(e)?.userData.pick);drag=null});
 canvas.addEventListener("pointercancel",()=>drag=null);
 canvas.addEventListener("pointerleave",()=>{if(inGallery||roomWall)gallery.focus(null)});

 function unlock(){leafGrip.cancel();hideFingertips();anchor?.delete();anchor=null;anchorLostAt=null;calibrated=false;tracked=false;locked=false;lockEpoch++;syncLeafHold();setMenu()}
 function follow(view){
   const t=view.transform;direction.set(0,0,-1).applyQuaternion(tmpQuat.copy(t.orientation));direction.y=0;direction.normalize();
   if(!direction.lengthSq())direction.set(0,0,-1);
   ground.copy(t.position).addScaledVector(direction,1.22);ground.y-=.30;
   stage.position.copy(ground);stage.rotation.set(0,Math.atan2(-direction.x,-direction.z),0);
 }
 async function lock(frame,v){
   follow(v);locked=true;setMenu();onPick("@placed");
   const epoch=++lockEpoch;
   try{const p=stage.position,q=stage.quaternion;
     const a=await frame.createAnchor(new XRRigidTransform({x:p.x,y:p.y,z:p.z},{x:q.x,y:q.y,z:q.z,w:q.w}),space);
     if(epoch===lockEpoch&&locked)anchor=a;else a.delete()
   }catch{/* local-floor remains fixed when anchors are unavailable */}

 }
 for(let i=0;i<2;i++){
   const c=render.xr.getController(i);scene.add(c);controllers.push(c);
   const line=new T.Line(new T.BufferGeometry().setFromPoints([new T.Vector3(),new T.Vector3(0,0,-1.15)]),new T.LineBasicMaterial({color:0xe6d8a7,transparent:true,opacity:.5}));c.add(line);rays.push(line);
 }
 function point(frame,input){
   const pose=frame.getPose(input.targetRaySpace,space);if(!pose)return;
   ray.ray.origin.copy(pose.transform.position);ray.ray.direction.set(0,0,-1).applyQuaternion(tmpQuat.copy(pose.transform.orientation));
   return target();
 }
 function resetSpace(){if(!anchor)unlock()}
 async function start(mode,initialTheme=null){
   if(session||opening)return;
   opening=true;
   let s;
   try{
     if(!navigator.xr||(!tourVisit&&!await navigator.xr.isSessionSupported(mode)))throw Error("当前浏览器未提供该空间模式");
     s=await navigator.xr.requestSession(mode,{requiredFeatures:["local-floor"],optionalFeatures:["anchors","hand-tracking"]});session=s;
   }finally{opening=false}
   s.addEventListener("visibilitychange",()=>{
     const hidden=document.hidden||s.visibilityState!=="visible";
     if(hidden){leafGrip.cancel();hideFingertips()}
     seat.pause(hidden);
   });
   s.addEventListener("end",()=>{
     yogaHands?.dispose();yogaHands=null;bothHeld=true;gazeKey=null;
     removeSurround();
     seat.pause(document.hidden);
     render.setAnimationLoop(null);space?.removeEventListener("reset",resetSpace);unlock();session=null;space=null;immersiveMode=null;stage.add(menu);if(screenRoom){seat.stop(stage);seat.start(null,!meditating);if(meditating)seat.choose(initialTheme??"room")}clearMenu();indexTargets();hovered.clear();aims.clear();
     scene.background=sky;render.setClearColor(sky,1);stage.visible=true;stage.position.set(0,0,0);stage.rotation.set(0,0,0);stage.scale.setScalar(1);cameraHome();onEnd();requestAnimationFrame(resize);
   },{once:true});
   try{
     if(mode==="immersive-ar"&&s.environmentBlendMode==="opaque")throw Error("当前设备未提供透视合成");
     immersiveMode=mode;cancelAnimationFrame(pendingFrame);pendingFrame=0;render.setAnimationLoop(frameLoop);await render.xr.setSession(s);space=render.xr.getReferenceSpace();space.addEventListener("reset",resetSpace);
     stage.scale.setScalar(roomVisit&&mode==="immersive-vr"?1:.65);if(screenRoom){seat.stop(stage);seat.start(mode,!meditating);if(meditating&&initialTheme)seat.choose(initialTheme)}scene.background=mode==="immersive-ar"?null:sky;render.setClearColor(sky,mode==="immersive-ar"?0:1);setMenu();
     if(roomVisit||gallery){
       yogaHands=createHandVisuals(scene);
       s.addEventListener("selectstart",e=>yogaHands?.setPointerPinch(e.inputSource,true));
       s.addEventListener("selectend",e=>yogaHands?.setPointerPinch(e.inputSource,false));
     }
     const viewer=await s.requestReferenceSpace("viewer");
     s.addEventListener("select",e=>{
       if(s!==session||s.visibilityState!=="visible")return;
       const head=e.frame.getPose(viewer,space);
       if(!head||(anchor&&(!tracked||!e.frame.getPose(anchor.anchorSpace,space))))return;
       if(!locked){if(!tourVisit)void lock(e.frame,head);return}
       if(tourVisit&&(e.inputSource.hand||e.inputSource.targetRayMode==="transient-pointer"||e.inputSource.profiles?.some(profile=>profile.includes("hand"))))return;
       if(meditating&&leafGrip.claimsSelect(e.frame,space,e.inputSource))return;
       if(yogaHands&&e.inputSource.hand){
         if(pickedPinches.delete(e.inputSource))return;
         nativeHandPicks.set(e.inputSource,performance.now());
       }
       select(point(e.frame,e.inputSource)?.userData.pick??(tourVisit?gazeKey:null));
     });
   }catch(e){await s.end();throw e}
 }
 document.addEventListener("visibilitychange",()=>{seat.pause(document.hidden||!!session&&session.visibilityState!=="visible");if(document.hidden){leafGrip.cancel();hideFingertips();cancelAnimationFrame(pendingFrame);pendingFrame=0}else invalidate()});
 function frameLoop(t,frame){
   if(session&&meditating&&immersiveMode){
     const wasVisible=surroundButton?.mesh.visible;syncSurround();if(wasVisible!==surroundButton.mesh.visible)indexTargets();
   }else if(panorama){removeSurround();indexTargets()}
   let valid=true;
   if(frame&&space){
     const v=frame.getViewerPose(space);stage.visible=!!v;
     if(v&&!locked){
       if(roomVisit&&immersiveMode==="immersive-vr"){follow(v);locked=true;setMenu()}
       else follow(v);
     }
     if(v&&anchor){
       const pose=frame.getPose(anchor.anchorSpace,space);
       tracked=!!pose;
       if(pose){
         anchorLostAt=null;
         anchorMatrix.fromArray(pose.transform.matrix);
         if(!calibrated){
           // Preserve the placement the player saw. PICO may localize the new
           // anchor at its own origin before delivering subsequent pose updates.
           anchored.compose(stage.position,stage.quaternion,uniform);
           anchorBasis.copy(anchorMatrix).invert().multiply(anchored);
           calibrated=true;
         }
         anchored.multiplyMatrices(anchorMatrix,anchorBasis).decompose(stage.position,stage.quaternion,unusedScale);
       }else{
         anchorLostAt??=t;
         stage.visible=false;
         if(t-anchorLostAt>=1200){unlock();follow(v);stage.visible=true}
       }
     }
     valid=!!v&&stage.visible;
     if(valid&&screenRoom)seat.updatePlace(v,stage,locked);
     stage.updateMatrixWorld(true);hovered.clear();
     if(yogaHands){
       yogaHands.root.visible=valid&&session.visibilityState==="visible";
       yogaHands.update(session,frame,space,t,{showRays:valid,onHandPinch(input,side){
         if(tourVisit||(!inGallery&&!roomVisit)||!input.hand||!valid||!locked||session.visibilityState!=="visible"||performance.now()-(nativeHandPicks.get(input)??-Infinity)<180)return;
         const hit=yogaHandTarget(side);
         if(hit){pickedPinches.add(input);select(hit.userData.pick)}
       }});
       if(valid&&locked)for(const side of ["left","right"]){
         const hit=yogaHandTarget(side);if(hit)hovered.add(hit.userData.pick);
       }
       rays.forEach((line,i)=>{line.visible=!session.inputSources[i]?.hand});
     }
     if(v&&locked)for(const input of session.inputSources){const m=point(frame,input);if(m)hovered.add(m.userData.pick)}
     if(tourVisit){
       gazeKey=null;
       if(valid&&locked&&session.visibilityState==="visible"){
         ray.ray.origin.copy(v.transform.position);
         ray.ray.direction.set(0,0,-1).applyQuaternion(tmpQuat.copy(v.transform.orientation));
         gazeKey=target()?.userData.pick??null;
         if(gazeKey)hovered.add(gazeKey);
         const left=yogaHands?.status.leftPinch,right=yogaHands?.status.rightPinch;
         if(!left&&!right)bothHeld=false;
         else if(left&&right&&!bothHeld){
           bothHeld=true;
           const key=gazeKey??yogaHandTarget("right")?.userData.pick??yogaHandTarget("left")?.userData.pick;
           select(key);
         }
       }else bothHeld=true;
     }
     if(inGallery||roomWall)gallery.focus(hovered.values().next().value);
     for(const l of labels)l.material.color.setHex(hovered.has(l.userData.pick)?0x84ffb0:0xffffff);
   }
   if(screenRoom)seat.advance(t,valid);
   if(frame&&space){
     hideFingertips();
     if(valid&&locked&&meditating&&seat.springReady&&!document.hidden&&session.visibilityState==="visible")
       leafGrip.step(frame,space,session.inputSources,showFingertips);
     else leafGrip.cancel();
     syncLeafHold();
   }
   roomLesson?.show(valid&&locked&&!menuFolded?seat.loadingHint:"");
   if(panorama){
     panorama.tick(t,seat.root,seat.eye,valid&&seat.root.visible);
     surroundButton.mesh.material.color.setHex(hovered.has("@surround")?0x84ffb0:0xffffff);
     if(document.hidden||session.visibilityState==="hidden")panorama.silence();
   }
   updateRoomLight(seat.bedroomLight);if(!inGallery)art.tick(t/1000);curtain.update();render.render(scene,camera)
 }
 return {start,cross:curtain.cross,stamp:key=>gallery?.stamp(key),flipLetter:()=>gallery?.flip(),get letterFlipped(){return gallery?.flipped},environment:()=>({...seat.read(),drawCalls:render.info.render.calls,triangles:render.info.render.triangles,leafHand:seat.readLeaf(),landscapeDegrees:panorama?.degrees??180,surroundMix:panorama?.mix??0,menuFolded:!!session&&meditating&&menuFolded}),chooseTheme:k=>seat.choose(k),toggleStory:seat.toggleStory,travelLeaf:seat.travelLeaf,
   storyMenu(options,text){
     buttons=options;
     clearTimeout(captionTimer);caption=text;setMenu();invalidate();
     if(session&&text)captionTimer=setTimeout(dismissCaption,12000);
   },
   sound:v=>{audible=v;if(!v)panorama?.silence();seat.audio(v)},reposition:()=>{if(session)unlock()},end:()=>session?.end(),get mode(){return immersiveMode},get locked(){return locked},show(world,room,grow,options,quiet,showGallery=false){
   const galleryChanged=inGallery!==showGallery;
   inGallery=showGallery;
   roomWall=tourVisit&&!!room&&!quiet;
   if((inGallery||roomWall)&&!gallery){
     gallery=yogaGallery(invalidate,tourVisit);
     if(tourVisit){
       seat.root.add(gallery.group);gallery.group.position.set(3.20,1.48,-.35);
       gallery.group.rotation.y=-Math.PI/2;gallery.group.scale.setScalar(.55);
     }else stage.add(gallery.group);
   }
   if(gallery){gallery.group.visible=inGallery||roomWall;if(gallery.group.visible)gallery.refresh()}
   if(!session)sky.setHex(inGallery?0xc9b9a4:0x223939);
   const entering=!meditating&&quiet,leaving=meditating&&!quiet;
   if(entering||leaving||!session)menuFolded=false;
   const roomChanged=screenRoom!==!!room,enteringRoom=roomChanged&&!!room;
   if(leaving||screenRoom&&!room){stage.add(menu);seat.stop(stage,!room);rays.forEach(line=>line.visible=true)}
   else if(screenRoom)seat.beforeArt();
   if(entering||enteringRoom){lookYaw=0;lookPitch=0}
   if(screenRoom!==!!room||meditating!==quiet){angle=room?.23:.52;distance=quiet?1.65:room?2.25:2.9;screenRoom=!!room;meditating=quiet;cameraHome()}
   art.show(world.scene,room,grow,world.seed);
   if(room){
     if(entering||leaving||enteringRoom)seat.start(immersiveMode,!quiet);
     else seat.refreshArt();
   }
   art.group.visible=!inGallery;
   if(roomChanged||entering||leaving||galleryChanged){menuPage=0;resize()}buttons=options;setMenu();invalidate()
 },texture:tex=>{art.texture(tex);invalidate()},busy:b=>enabled=!b,dispose(){
   cancelAnimationFrame(pendingFrame);pendingFrame=0;clearTimeout(captionTimer);
   curtain.dispose();resizeObserver.disconnect();gallery?.dispose();removeSurround();clearMenu();art.dispose?.();
   fingertipGeometry.dispose();fingertipMaterial.dispose();nearFingertipMaterial.dispose();
   for(const line of rays){line.geometry.dispose();line.material.dispose()}
   render.dispose();
 }};
}
