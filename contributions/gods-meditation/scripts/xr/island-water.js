import {Matrix4, Vector3, Vector4} from "three";

const waterHeight=-1.02,shallowHeight=-.99,tile=3,rippleLife=1.85,rippleCount=6;
const vessels=[["Harbor launch",1.55],["Passenger ferry",3.05],["Green skiff",.95]];
const clamp=(value,min,max)=>Math.max(min,Math.min(max,value));
const cell=(x,z)=>Math.floor(x/tile)+":"+Math.floor(z/tile);
const isWaterHeight=y=>Math.abs(y-waterHeight)<.004||Math.abs(y-shallowHeight)<.004;

// The authored estuary combines a sea slab, shallow water and solid terrain.
// Index only projected dry triangles and shallows. The broad slab is one box.
export function shoreIndex(scene,estuary,inverse){
 const tiles=new Map(),a=new Vector3(),b=new Vector3(),c=new Vector3(),matrix=new Matrix4();
 let limits=null;
 const solids=[estuary,scene.getObjectByName("quay")];
 for(const name of ["District streets","ExpandedProjects11to20","CatIslandJusticeSystem","LeisureAndAerialDistrict","SkylineSupertalls"]){
   scene.getObjectByName(name)?.traverseVisible(node=>{
     if(node.isMesh&&!node.isInstancedMesh&&
       (name==="District streets"||node.name.endsWith("-body")))solids.push(node);
   });
 }
 for(const node of solids){
   if(!node?.geometry)continue;
   node.updateWorldMatrix(true,false);
   matrix.multiplyMatrices(inverse,node.matrixWorld);
   const p=node.geometry.getAttribute("position"),indices=node.geometry.getIndex();
   for(let i=0;i<(indices?.count??p.count);i+=3){
     a.fromBufferAttribute(p,indices?indices.getX(i):i).applyMatrix4(matrix);
     b.fromBufferAttribute(p,indices?indices.getX(i+1):i+1).applyMatrix4(matrix);
     c.fromBufferAttribute(p,indices?indices.getX(i+2):i+2).applyMatrix4(matrix);
     const left=Math.min(a.x,b.x,c.x),right=Math.max(a.x,b.x,c.x);
     const near=Math.min(a.z,b.z,c.z),far=Math.max(a.z,b.z,c.z);
     const ux=b.x-a.x,uz=b.z-a.z,vx=c.x-a.x,vz=c.z-a.z,det=ux*vz-vx*uz;
     if(Math.abs(det)<.00001)continue;
     const surface=node===estuary&&isWaterHeight(a.y)&&isWaterHeight(b.y)&&isWaterHeight(c.y);
     if(surface&&Math.abs(a.y-waterHeight)<.004){
       if(!limits)limits={left,right,near,far};
       else{
         limits.left=Math.min(limits.left,left);limits.right=Math.max(limits.right,right);
         limits.near=Math.min(limits.near,near);limits.far=Math.max(limits.far,far);
       }
       continue;
     }
     if(!surface&&Math.max(a.y,b.y,c.y)<shallowHeight+.012)continue;
     const triangle={x:a.x,z:a.z,y:a.y,ux,uz,vx,vz,det,uy:b.y-a.y,vy:c.y-a.y,surface};
     for(let x=Math.floor(left/tile);x<=Math.floor(right/tile);x++){
       for(let z=Math.floor(near/tile);z<=Math.floor(far/tile);z++){
         const key=x+":"+z;
         if(!tiles.has(key))tiles.set(key,[]);
         tiles.get(key).push(triangle);
       }
     }
   }
 }
 return (x,z)=>{
   if(!limits||x<limits.left||x>limits.right||z<limits.near||z>limits.far)return null;
   let y=waterHeight,dry=-Infinity;
   for(const t of tiles.get(cell(x,z))??[]){
     const dx=x-t.x,dz=z-t.z,u=(dx*t.vz-dz*t.vx)/t.det,v=(t.ux*dz-t.uz*dx)/t.det;
     if(u<-.0001||v<-.0001||u+v>1.0001)continue;
     const height=t.y+u*t.uy+v*t.vy;
     if(t.surface)y=Math.max(y,height);
     else dry=Math.max(dry,height);
   }
   return dry>y+.012?null:y;
 };
}

function enhanceSurface(node,transform,rings,wakes,wakeStrength,time){
 const original=node.material;
 const material=original.clone();
 material.customProgramCacheKey=()=>original.customProgramCacheKey()+":xr-water-1";
 material.onBeforeCompile=(shader,renderer)=>{
   original.onBeforeCompile.call(original,shader,renderer);
   Object.assign(shader.uniforms,{islandWaterTransform:transform,islandWaterTime:time,islandWaterRings:rings,islandWaterWakes:wakes,islandWakeStrength:wakeStrength});
   shader.vertexShader=shader.vertexShader
    .replace("#include <common>",`#include <common>
      uniform mat4 islandWaterTransform;
      varying vec3 vIslandWater;
      varying float vIslandWaterUp;`)
    // The authored renderer expands the four deep-water corners before
    // projection. Use those final coordinates to align foam with the fingertip.
    .replace("#include <project_vertex>",`vIslandWater=(islandWaterTransform*vec4(transformed,1.0)).xyz;
      vIslandWaterUp=normalize(mat3(islandWaterTransform)*normal).y;
      #include <project_vertex>`)
    .replace("vHarborPosition=(modelMatrix*vec4(transformed,1.0)).xyz;","vHarborPosition=vIslandWater;");
   shader.fragmentShader=shader.fragmentShader
    .replace("#include <common>",`#include <common>
      varying vec3 vIslandWater;
      varying float vIslandWaterUp;
      uniform float islandWaterTime;
      uniform vec4 islandWaterRings[${rippleCount}];
      uniform vec4 islandWaterWakes[3];
      uniform float islandWakeStrength[3];
      float islandWake(vec2 p,vec4 wake,float size){
        vec2 fromStern=p-wake.xy;
        float tail=-dot(fromStern,wake.zw)/size;
        float beam=abs(dot(fromStern,vec2(wake.w,-wake.z)))/size;
        if(tail<0.0||tail>9.0||beam>4.8)return 0.0;
        float edge=abs(beam-(0.22+0.36*tail));
        float vee=1.0-smoothstep(0.035,0.29+tail*0.025,edge);
        float wash=(1.0-smoothstep(0.03,0.24,beam))*(1.0-smoothstep(0.4,3.4,tail));
        float wave=0.5+0.5*cos(tail*4.2-beam*2.8-islandWaterTime*4.1);
        float sternRadius=length(vec2(tail-0.44,beam));
        float sternRings=smoothstep(0.46,0.78,cos(sternRadius*10.0-islandWaterTime*5.6))
          *(1.0-smoothstep(0.25,1.7,sternRadius));
        return (vee*(0.45+0.55*wave)+wash+0.23*sternRings)*(1.0-smoothstep(1.6,9.0,tail));
      }`)
    .replace("#include <opaque_fragment>",`
      if(vIslandWaterUp>0.86 && (abs(vIslandWater.y+1.02)<0.004 || abs(vIslandWater.y+0.99)<0.004)){
        vec2 p=vIslandWater.xz;
        float t=islandWaterTime;
        float wind=sin(dot(p,vec2(0.67,1.85))-t*1.72+0.65*sin(p.x*0.68+p.y*0.23+t*0.46));
        float chop=sin(dot(p,vec2(-1.43,2.4))+t*2.42+sin(p.y*0.16)*1.3);
        float fine=sin(dot(p,vec2(2.6,4.7))-t*2.94);
        float textureVisibility=1.0-smoothstep(0.38,1.7,length(fwidth(p)));
        float spec=smoothstep(0.65,1.28,wind+0.4*chop+fine*0.2*textureVisibility);
        outgoingLight=outgoingLight*(0.93+0.11*wind+0.045*chop)
          +vec3(0.033,0.064,0.070)*spec*textureVisibility;
        float foam=islandWake(p,islandWaterWakes[0],1.0)*islandWakeStrength[0]
          +islandWake(p,islandWaterWakes[1],1.55)*islandWakeStrength[1]
          +islandWake(p,islandWaterWakes[2],0.65)*islandWakeStrength[2];
        for(int i=0;i<${rippleCount};i++){
          vec4 ring=islandWaterRings[i];
          float age=t-ring.z;
          if(age>=0.0&&age<${rippleLife.toFixed(2)}&&ring.w>0.0){
            float radius=length(p-ring.xy);
            float rim=age*(3.7+2.8*ring.w)-radius;
            if(rim>-.38&&rim<2.7){
              float packet=smoothstep(-0.38,0.23,rim)*(1.0-smoothstep(1.38,2.7,rim));
              foam+=ring.w*packet*(0.44+0.56*cos(rim*12.0))
                *(1.0-smoothstep(0.17,${rippleLife.toFixed(2)},age));
            }
          }
        }
        outgoingLight+=vec3(0.19,0.34,0.36)*foam;
      }
      #include <opaque_fragment>`);
 };
 node.material=material;
 return ()=>{if(node.material===material)node.material=original;material.dispose()};
}

export function createIslandWater(cityScene,{onSplash=()=>{}}={}){
 const surface=cityScene.getObjectByName("estuary");
 const status={ready:false,surfaceHeight:null,contacts:0,contactCount:0,disturbances:0,activeRipples:0,activeWakes:0,rockingBoats:0,boats:0,lastSpeed:0};
 if(!surface?.isMesh||!surface.geometry.getAttribute("position")||!surface.material?.isMaterial){
   return {status,update(){},dispose(){},heightAt:()=>null};
 }
 const inverse=new Matrix4(),surfaceTransform={value:new Matrix4()};
 cityScene.updateWorldMatrix(true,false);
 surface.updateWorldMatrix(true,false);
 inverse.copy(cityScene.matrixWorld).invert();
 surfaceTransform.value.multiplyMatrices(inverse,surface.matrixWorld);
 const heightAt=shoreIndex(cityScene,surface,inverse);
 const boats=vessels.map(([name,stern])=>({node:cityScene.getObjectByName(name),stern,previous:new Vector3(),time:null}));
 const rings={value:Array.from({length:rippleCount},()=>new Vector4(0,0,0,0))};
 const wakes={value:boats.map(()=>new Vector4(0,0,0,1))},wakeStrength={value:[0,0,0]};
 const clock={value:0},handState=new Map(),handPoint=new Vector3(),worldPoint=new Vector3(),boatPoint=new Vector3();
 const origin=new Vector3(),direction=new Vector3(),boatMatrix=new Matrix4();
 let slot=0;
 const restore=enhanceSurface(surface,surfaceTransform,rings,wakes,wakeStrength,clock);
 status.ready=true;
 status.surfaceHeight=waterHeight;
 status.boats=boats.filter(boat=>boat.node).length;
 function update(frame,reference,time,{handsEnabled=true}={}){
   clock.value=time*.001;
   inverse.copy(cityScene.matrixWorld).invert();
   const matrix=cityScene.matrixWorld.elements;
   const metersPerUnit=Math.hypot(matrix[4],matrix[5],matrix[6]);
   status.contacts=status.activeWakes=0;
   boats.forEach((boat,i)=>{
     const node=boat.node;
     if(!node?.visible){wakeStrength.value[i]=0;boat.time=null;return}
     node.updateWorldMatrix(true,false);
     boatMatrix.multiplyMatrices(inverse,node.matrixWorld);
     boatPoint.setFromMatrixPosition(boatMatrix);
     const elapsed=(time-boat.time)*.001;
     const distance=Math.hypot(boatPoint.x-boat.previous.x,boatPoint.z-boat.previous.z);
     const speed=boat.time!==null&&elapsed>0&&elapsed<.35?distance/elapsed:0;
     boat.previous.copy(boatPoint);boat.time=time;
     direction.set(0,0,1).transformDirection(boatMatrix);
     origin.copy(boatPoint).addScaledVector(direction,-boat.stern);
     const strength=heightAt(origin.x,origin.z)===null?0:clamp(speed/1.4,0,1);
     wakes.value[i].set(origin.x,origin.z,direction.x,direction.z);
     wakeStrength.value[i]=strength;
     if(strength>.035)status.activeWakes++;
   });
   const enabled=handsEnabled&&metersPerUnit>0&&frame?.session.visibilityState!=="hidden"&&frame?.session.visibilityState!=="visible-blurred";
   if(!enabled)handState.clear();
   else for(const source of frame?.session.inputSources??[]){
     const joint=source.hand?.get("index-finger-tip");
     const pose=joint&&frame.getJointPose?.(joint,reference);
     if(!pose){handState.delete(source);continue}
     worldPoint.copy(pose.transform.position);
     handPoint.copy(worldPoint).applyMatrix4(inverse);
     const localHeight=heightAt(handPoint.x,handPoint.z);
     let hand=handState.get(source);
     if(!hand){hand={time,point:worldPoint.clone(),wet:false,lastSplash:-Infinity};handState.set(source,hand)}
     const elapsed=(time-hand.time)*.001;
     const speed=elapsed>0&&elapsed<.15?hand.point.distanceTo(worldPoint)/elapsed:0;
     const separation=localHeight===null?Infinity:(handPoint.y-localHeight)*metersPerUnit;
     const wet=separation<=(hand.wet ? .035 : .022)&&separation>=-.16;
     if(wet){
       status.contacts++;
       if(!hand.wet)status.contactCount++;
       if(!hand.wet||(speed>.11&&time-hand.lastSplash>155)){
         const strength=clamp(.28+.66*speed,.28,1);
         rings.value[slot].set(handPoint.x,handPoint.z,clock.value,strength);
         slot=(slot+1)%rippleCount;
         hand.lastSplash=time;status.disturbances++;status.lastSpeed=speed;
         onSplash({position:new Vector3(handPoint.x,localHeight,handPoint.z),speed,strength,source});
       }
     }
     hand.wet=wet;hand.point.copy(worldPoint);hand.time=time;
   }
   for(const [source,hand] of handState)if(hand.time!==time)handState.delete(source);
   status.activeRipples=0;
   for(const ring of rings.value)if(ring.w>0&&clock.value-ring.z<rippleLife)status.activeRipples++;
 }
 // Sample the same travelling packet on both sides of the hull. Apply heave
 // and roll for the eye render only, leaving authored navigation untouched.
 function elevation(x,z){
   let height=0;
   for(const ring of rings.value){
     const age=clock.value-ring.z;
     if(!ring.w||age<0||age>=rippleLife)continue;
     const behind=age*(3.7+2.8*ring.w)-Math.hypot(x-ring.x,z-ring.y);
     if(behind<-.38||behind>2.7)continue;
     const envelope=Math.sin(Math.PI*(behind+.38)/3.08)*(1-age/rippleLife);
     height+=.32*ring.w*envelope*Math.cos(behind*5.5);
   }
   return height;
 }
 function beforeRender(){
   status.rockingBoats=0;
   if(!status.activeRipples)return;
   for(const boat of boats){
     const {node,previous}=boat;
     if(!node?.visible||boat.time===null)continue;
     const angle=node.rotation.y,dx=.55*Math.cos(angle),dz=-.55*Math.sin(angle);
     const port=elevation(previous.x-dx,previous.z-dz),starboard=elevation(previous.x+dx,previous.z+dz);
     if(Math.abs(port)+Math.abs(starboard)<.001)continue;
     boat.baseY=node.position.y;boat.baseRoll=node.rotation.z;
     node.position.y+=(port+starboard)*.5;
     node.rotation.z+=clamp(Math.atan2(starboard-port,1.1),-.13,.13);
     status.rockingBoats++;
   }
 }
 function afterRender(){
   for(const boat of boats)if(boat.baseY!==undefined){
     boat.node.position.y=boat.baseY;boat.node.rotation.z=boat.baseRoll;boat.baseY=undefined;
   }
 }
 return {update,status,heightAt,beforeRender,afterRender,dispose(){afterRender();handState.clear();restore()}};
}
