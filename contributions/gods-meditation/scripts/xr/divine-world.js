import {
  Box3, BoxGeometry, BufferGeometry, Color, DoubleSide, Float32BufferAttribute, Group,
  CatmullRomCurve3, InstancedMesh, Matrix4, Mesh, MeshBasicMaterial, Object3D, Ray, Raycaster,
  RingGeometry, ShaderMaterial, TubeGeometry, Vector3
} from "three";
import {acceptsTrialTarget,makeTrial,trialScripts} from "./divine-trials.js";
import {createActionParticles} from "./action-particles.js";

const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
const ease=x=>x*x*(3-2*x);
const names={person:"居民",cat:"猫咪",dog:"小狗",car:"汽车",prop:"街头物件",building:"大楼"};
const propNames={bench:"长椅",postbox:"邮筒",planter:"花箱",crate:"木箱",bin:"垃圾桶"};
const fingers=[[-.52,-.12,-.9,.32,.17],[-.36,-.42,-.53,-1.02,.123],[-.08,-.47,-.13,-1.19,.13],[.19,-.45,.28,-1.06,.123],[.42,-.38,.62,-.83,.11]];

// Signed distance to the palm, four fingers and the thumb. A single small relief
// mesh supplies parallax, side walls, a dark floor and an upturned soil lip.
function handDistance(x,z){
  let d=(Math.hypot(x/.61,(z+.02)/.67)-1)*.61;
  for(const [ax,az,bx,bz,r] of fingers){
    const dx=bx-ax,dz=bz-az;
    const t=clamp(((x-ax)*dx+(z-az)*dz)/(dx*dx+dz*dz),0,1);
    d=Math.min(d,Math.hypot(x-ax-t*dx,z-az-t*dz)-r);
  }
  return d;
}
function makeRelief(){
  const pos=[],colors=[],indices=[],color=new Color();
  const nx=46,nz=48;
  for(let j=0;j<=nz;j++)for(let i=0;i<=nx;i++){
    const x=-1.2+2.4*i/nx,z=-1.44+2.4*j/nz,d=handDistance(x,z);
    const wall=clamp((d+.15)/.19,0,1);
    const height=-.24*(1-ease(wall))+.074*Math.exp(-((d-.045)**2)/.003);
    const grain=.035*Math.sin(i*71.3+j*47.9);
    color.setHex(d>.012?0x966b46:0x463527).multiplyScalar(.76+.27*wall+grain);
    pos.push(x,height,z);colors.push(color.r,color.g,color.b);
  }
  for(let j=0;j<nz;j++)for(let i=0;i<nx;i++){
    const x=-1.2+2.4*(i+.5)/nx,z=-1.44+2.4*(j+.5)/nz;
    if(handDistance(x,z)>.125)continue;
    const a=j*(nx+1)+i,b=a+nx+1;
    indices.push(a,b,a+1,b,b+1,a+1);
  }
  const g=new BufferGeometry();g.setAttribute("position",new Float32BufferAttribute(pos,3));
  g.setAttribute("color",new Float32BufferAttribute(colors,3));g.setIndex(indices);g.computeVertexNormals();
  // Compare depth at the mouth of the cavity. Original ground still exists
  // below this temporary game layer; foreground pedestrians can occlude it.
  const m=new ShaderMaterial({vertexColors:true,side:DoubleSide,
    vertexShader:`varying vec3 tint;varying vec4 mouth;void main(){
      vec3 light=normalize(vec3(-.46,.84,.27));
      tint=color*(.62+.44*max(0.,dot(normal,light)));
      mouth=projectionMatrix*modelViewMatrix*vec4(position.x,max(position.y,.14),position.z,1.);
      gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
    }`,
    fragmentShader:`varying vec3 tint;varying vec4 mouth;void main(){
      gl_FragDepth=clamp(.5+.5*mouth.z/mouth.w-.000025,0.,1.);
      gl_FragColor=vec4(tint,1.);
      #include <colorspace_fragment>
    }`});
  return {geometry:g,material:m};
}

export function createDivineWorld(stage,cityScene){
  const root=new Group();root.name="divine-session-effects";
  const particles=createActionParticles(root);
  const ringGeometry=new RingGeometry(.84,1,48);ringGeometry.rotateX(-Math.PI/2);
  const ringMaterial=new MeshBasicMaterial({color:0xffcf78,transparent:true,opacity:.94,side:DoubleSide,depthWrite:false});
  const focus=new Mesh(ringGeometry,ringMaterial);root.add(focus);focus.visible=false;
  const stoneGeo=new BoxGeometry(),stoneMat=new MeshBasicMaterial({color:0xb59877});
  const gold=new MeshBasicMaterial({color:0xe6ab58});
  const stampMaterial=new MeshBasicMaterial({color:0xffcc72,transparent:true,opacity:.36,side:DoubleSide,depthWrite:false});
  let springGeometry=null;
  let relief=null,targets=[],selection=null,held=null,trial=null,time=0,nextQuery=0,attached=false;
  const events=[],byNode=new Map(),originals=[];
  const status={targetId:null,targetKind:null,targetName:null,heldId:null,trial:null,lastAction:null,message:"",actions:0,undos:0,available:0,effects:0,active:false};
  const inverseCity=new Matrix4(),transform=new Matrix4(),parentTransform=new Matrix4(),delta=new Matrix4(),partMatrix=new Matrix4();
  const occlusionRay=new Raycaster(),occlusionHits=[];
  const ray=new Ray(),hit=new Vector3(),center=new Vector3(),size=new Vector3(),temp=new Vector3(),goal=new Vector3();
  const bbox=new Box3(),dummy=new Object3D(),shift=new Matrix4();
  const maxActions=8;
  function coordinates(v){return new Vector3().copy(v).applyMatrix4(inverseCity)}
  function refresh(){
    if(targets.length||time<nextQuery)return;
    nextQuery=time+300;
    const list=globalThis.meditationCity?.xrTargets?.()??[];
    targets=list.filter(t=>t.object&&names[t.kind]).map(t=>{
      const parts=[];t.object.traverse(child=>{if(child.userData.xrInstance)parts.push(child.userData.xrInstance)});
      const title=t.kind==="building"?globalThis.catIslandCatalogue?.buildings?.[t.id]:
        t.kind==="prop"?propNames[t.propType]:null;
      const o=t.object;
      let localBounds=null;
      if(t.kind==="building"){
        localBounds=new Box3().makeEmpty();
        const inv=new Matrix4().copy(o.matrixWorld).invert(),relative=new Matrix4();
        o.traverse(child=>{
          if(!child.geometry)return;
          if(child.isInstancedMesh&&!child.boundingBox)child.computeBoundingBox();
          if(!child.geometry.boundingBox)child.geometry.computeBoundingBox();
          const b=child.isInstancedMesh?child.boundingBox:child.geometry.boundingBox;
          if(b)localBounds.union(b.clone().applyMatrix4(relative.multiplyMatrices(inv,child.matrixWorld)));
        });
        if(localBounds.isEmpty())localBounds=null;
      }
      return {...t,parts,localBounds,name:title??names[t.kind],baseBox:new Box3(),shownBox:new Box3(),
        move:new Matrix4(),original:new Matrix4(),partOriginals:parts.map(()=>new Matrix4())};
    });
    status.available=targets.length;
  }
  function active(object){for(let n=object;n;n=n.parent){if(!n.visible)return false;if(n===cityScene)return true}return false}
  function sampleBounds(t){
    const o=t.object,box=t.baseBox;
    transform.multiplyMatrices(inverseCity,o.matrixWorld);
    if(t.localBounds)box.copy(t.localBounds).applyMatrix4(transform);
    else {
      const r=t.radius??.65;
      center.setFromMatrixPosition(transform);
      box.set(temp.set(center.x-r,center.y,center.z-r),size.set(center.x+r,center.y+r*(t.kind==="person"?3:1.7),center.z+r));
    }
    t.shownBox.copy(box);
  }
  function bounds(t,box){return box.copy(t.shownBox)}
  function updateFlags(){
    status.targetId=selection?.id??null;status.targetKind=selection?.kind??null;
    status.targetName=selection?.name??null;status.heldId=held?.target.id??null;
    status.trial=trial?.state??null;
    status.effects=events.reduce((n,e)=>n+Number(!e.finished),trial?1:0);status.active=!!(selection||held||status.effects);
  }
  function say(action,message){status.lastAction=action;status.message=message;status.actions++}
  function aim(origin,direction,mode="grab"){
    if(held)return held.target;
    const previous=selection;selection=null;focus.visible=false;
    if(!origin||!direction){updateFlags();return null}
    refresh();ray.origin.copy(origin).applyMatrix4(inverseCity);
    ray.direction.copy(direction).transformDirection(inverseCity);
    const buildings=mode==="palm"||mode==="spring"||mode==="bell";
    let nearest=Infinity,bestScore=Infinity;
    for(const t of targets){
      if(!active(t.object))continue;
      bounds(t,bbox);
      if((t.kind==="building")!==buildings)continue;
      if(Object.hasOwn(trialScripts,mode)&&!acceptsTrialTarget(mode,t))continue;
      bbox.getCenter(center);
      // Enlarge the acceptance cone for tiny miniature residents. Direct hits
      // always outrank assisted hits; a small hysteresis avoids target chatter.
      const direct=!!ray.intersectBox(bbox,hit);
      if(!direct){
        const assist=buildings?.22:clamp(ray.origin.distanceTo(center)*.012,.38,2.4);
        bbox.expandByScalar(assist*(t===previous?1.2:1));
        if(!ray.intersectBox(bbox,hit))continue;
      }
      const dist=hit.distanceTo(ray.origin);
      const score=(direct?0:1e4)+(direct?dist:ray.distanceToPoint(center)+dist*.012)-(t===previous?.2:0);
      if(score<bestScore){nearest=dist;bestScore=score;selection=t}
    }
    if(!buildings&&selection){
      // Imported building bounds can include open courtyards and entire streets.
      // Only an actual facade triangle in front of the selected prop hides it.
      occlusionRay.set(origin,direction);
      const units=temp.setFromMatrixScale(cityScene.matrixWorld).x;
      occlusionRay.far=Math.max(0,(nearest-.6)*units);
      for(const t of targets){
        if(t.kind!=="building"||!active(t.object)||!ray.intersectsBox(t.shownBox))continue;
        occlusionHits.length=0;occlusionRay.intersectObject(t.object,false,occlusionHits);
        if(occlusionHits.length){selection=null;break}
      }
    }
    if(selection){
      bounds(selection,bbox);bbox.getCenter(center);bbox.getSize(size);
      focus.position.set(center.x,bbox.min.y+.1,center.z);
      focus.scale.set(Math.max(.7,size.x*.57),1,Math.max(.7,size.z*.57));
      focus.visible=true;
    }
    updateFlags();
    if(!selection)return null;
    return {kind:selection.kind,id:selection.id,name:selection.name,point:focus.position.clone().applyMatrix4(cityScene.matrixWorld)};
  }
  function startGrab(worldPoint){
    if(!worldPoint||!selection||selection.kind==="building"||held||trial)return false;
    bounds(selection,bbox);bbox.getCenter(center);
    held={target:selection,hand:coordinates(worldPoint),base:center.clone(),desired:center.clone()};
    say("grab","拎起"+selection.name+"，松手放下");updateFlags();return true;
  }
  function drag(worldPoint){
    if(!held||!worldPoint)return false;
    held.desired.copy(worldPoint).applyMatrix4(inverseCity).sub(held.hand).add(held.base);
    held.desired.x=clamp(held.desired.x,-105,105);held.desired.z=clamp(held.desired.z,-84,84);
    held.desired.y=clamp(held.desired.y,.45,42);return true;
  }
  function removeEvent(e){
    particles.clear(e);
    e.visual?.removeFromParent();e.rubble?.dispose();
  }
  function store(e){
    events.push(e);if(events.length>maxActions)removeEvent(events.shift());
    updateFlags();
  }
  function release(){
    if(!held)return false;
    const {target,desired}=held;
    bounds(target,bbox);
    const floor=Math.max(.05,held.base.y-(target.radius??.65)*.85);
    store({mode:"drop",target,origin:desired.clone(),floor:Math.min(floor,3),start:time});
    held=null;say("drop",target.name+"落地，重新抓取或撤回");updateFlags();return true;
  }
  function cancelGrab(){held=null;updateFlags()}
  function craterAt(base,radius){
    relief??=makeRelief();
    const visual=new Group(),hole=new Mesh(relief.geometry,relief.material);
    hole.renderOrder=3;
    const stamp=new Mesh(relief.geometry,stampMaterial);stamp.scale.y=.10;stamp.renderOrder=4;
    visual.add(hole,stamp);
    visual.position.copy(base);visual.rotation.y=Math.PI;visual.scale.setScalar(radius);root.add(visual);
    const rubble=new InstancedMesh(stoneGeo,stoneMat,18);rubble.frustumCulled=false;
    visual.add(rubble);
    for(let i=0;i<18;i++){
      const angle=i*2.4,r=.46+(i%5)*.14;
      dummy.position.set(Math.cos(angle)*r,.05+(i%3)*.025,Math.sin(angle)*r);
      dummy.rotation.set(i*.6,angle,i*.8);dummy.scale.set(.082+i%3*.03,.052,.079);
      dummy.updateMatrix();rubble.setMatrixAt(i,dummy.matrix);
    }
    rubble.instanceMatrix.needsUpdate=true;return {visual,rubble,hole,stamp};
  }
  function streetHeight(site,radius){
    const ground=cityScene.getObjectByName("estuary");if(!ground)return site.y;
    let top=site.y;
    const down=new Vector3(0,-1,0).transformDirection(cityScene.matrixWorld);
    const caster=new Raycaster(),hits=[];
    for(const [x,z] of [[0,0],[-.45,0],[.45,0],[0,.75],[0,-.45]]){
      temp.set(site.x+radius*x,site.y+3,site.z+radius*z).applyMatrix4(cityScene.matrixWorld);
      caster.set(temp,down);hits.length=0;caster.intersectObject(ground,false,hits);
      if(hits[0]){
        const y=temp.copy(hits[0].point).applyMatrix4(inverseCity).y;
        if(y<site.y+1.8)top=Math.max(top,y);
      }
    }
    return top;
  }
  function cast(mode){
    if(!selection||held||trial)return false;
    const target=selection;
    if(mode==="parade"&&target.kind!=="building"){
      bounds(target,bbox);bbox.getCenter(center);
      const pivot=center.clone();
      const actors=targets.filter(t=>t!==target&&t.kind!=="building"&&active(t.object))
        .map(t=>({t,d:bounds(t,bbox).getCenter(center).distanceToSquared(pivot)}))
        .sort((a,b)=>a.d-b.d).slice(0,3).map(item=>item.t);
      const event={mode,target,actors:[target,...actors],pivot,start:time};
      store(event);particles.play(event,mode,pivot,3.6,time,ray.direction);
      say(mode,"失重巡游开场，队伍绕一圈就回家");return true;
    }
    if(target.kind!=="building"||!["palm","spring"].includes(mode))return false;
    bbox.copy(target.baseBox);bbox.getSize(size);bbox.getCenter(center);
    const base=new Vector3(center.x,bbox.min.y,center.z);
    if(mode==="spring"){
      if(!springGeometry){
        const turns=[];
        for(let i=0;i<=48;i++){const a=i*Math.PI/6;turns.push(new Vector3(.45*Math.cos(a),i/48,.45*Math.sin(a)))}
        springGeometry=new TubeGeometry(new CatmullRomCurve3(turns),48,.035,5,false);
      }
      const visual=new Mesh(springGeometry,gold);visual.position.copy(base);visual.scale.set(size.x*.64,.001,size.z*.64);
      const event={mode,target,base,height:size.y,start:time,visual};
      root.add(visual);store(event);
      particles.play(event,mode,base,clamp(Math.max(size.x,size.z)*.56,2.8,7),time,ray.direction);
      say(mode,"弹簧楼开始鞠躬，稍后归位");return true;
    }
    const radius=clamp(Math.max(size.x,size.z)*.48,2.5,6);
    // Point the fingers into the street, beyond the collapsed facade.
    const site=new Vector3(base.x,Math.max(.02,base.y),bbox.max.z+radius*1.10);
    site.y=streetHeight(site,radius)+.12;
    const event={mode,target,base,height:size.y,start:time,...craterAt(site,radius)};
    store(event);particles.play(event,mode,site,radius,time,ray.direction);
    say(mode,"掌印落地，大楼塌成矮墩；可撤回");return true;
  }
  function startTrial(kind,targetId){
    if(!Object.hasOwn(trialScripts,kind)||held||trial)return false;
    refresh();
    const eligible=t=>active(t.object)&&acceptsTrialTarget(kind,t);
    const target=targetId!=null?targets.find(t=>t.id===targetId&&eligible(t)):
      selection&&eligible(selection)?selection:targets.find(eligible);
    if(!target)return false;
    trial=makeTrial(kind,target,root,time);
    say("trial-start",trial.state.prompt);updateFlags();return true;
  }
  function decideTrial(choice){
    if(!trial?.decide(choice))return false;
    const {position,scale}=trial.scene;
    temp.copy(position);
    if(trial.state.kind==="orbit")temp.x-=1.1*scale.x;
    if(trial.state.kind==="bell")temp.y+=1.9*scale.x;
    else temp.y+=.28*scale.x;
    particles.play(trial,choice,temp,Math.max(2.8,scale.x*1.75),time,new Vector3(choice==="press"?1:-1,0,0));
    say("trial-"+choice,trial.state.prompt);updateFlags();return true;
  }
  function cancelTrial(){
    if(!trial)return false;
    particles.clear(trial);
    trial.dispose();trial=null;say("trial-cancel","已收回裁决，街区恢复原状");updateFlags();return true;
  }
  function undo(){
    if(trial){status.undos++;return cancelTrial()}
    if(held){cancelGrab();return true}
    const e=events.pop();if(!e)return false;
    removeEvent(e);status.undos++;say("undo","刚才的变化已撤回");updateFlags();return true;
  }
  function reset(){
    particles.clear();
    if(trial){trial.dispose();trial=null}
    held=null;selection=null;focus.visible=false;
    for(const e of events)removeEvent(e);events.length=0;updateFlags();status.message="街区已复原";status.lastAction="reset";
  }
  function moveTo(t,p){
    t.baseBox.getCenter(center);
    byNode.set(t,t.move.makeTranslation(p.x-center.x,p.y-center.y,p.z-center.z));
  }
  function shiftTrialTarget(target,offset){
    shift.makeTranslation(offset.x,offset.y,offset.z);
    if(byNode.has(target))target.move.premultiply(shift);
    else byNode.set(target,target.move.copy(shift));
  }
  function buildingPose(e,age){
    const a=e.mode==="palm"?ease(clamp((age-.16)/.29,0,1)):Math.sin(age*6.6)*Math.exp(-age*.94);
    const sy=e.mode==="palm"?1-.77*a:1+.24*a;
    dummy.position.copy(e.base);dummy.position.y+=e.mode==="spring"?Math.abs(a)*e.height*.26:0;
    dummy.rotation.set(e.mode==="palm"?.11*a:0,0,e.mode==="palm"?-.19*a:.075*a);
    const spread=e.mode==="palm"?1+.10*a:1/Math.sqrt(sy);
    dummy.scale.set(spread,sy,spread);dummy.updateMatrix();
    byNode.set(e.target,e.target.move.copy(dummy.matrix).multiply(shift.makeTranslation(-e.base.x,-e.base.y,-e.base.z)));
    if(e.mode==="spring"){
      e.visual.scale.y=Math.max(.002,Math.abs(a)*e.height*.26);
    }else{
      const down=clamp(age/.22,0,1);
      e.stamp.visible=down<1;
      e.stamp.position.y=(1-down*down)*(1.5+e.height/e.visual.scale.x);
      e.hole.visible=age>=.16;
      e.hole.scale.y=Math.max(.02,a);
      e.rubble.visible=age>=.16;
      const scatter=clamp((age-.16)/.48,0,1);
      e.rubble.scale.setScalar(.4+.6*ease(scatter));e.rubble.position.y=.37*Math.sin(scatter*Math.PI);
    }
  }
  function renderMoves(){
    for(const [t,change] of byNode){
      const o=t.object,p=o.parent;if(!p)continue;
      const keep=o.matrixAutoUpdate;
      if(keep)o.updateMatrix();
      t.original.copy(o.matrix);t.originalAuto=keep;originals.push(t);
      t.shownBox.copy(t.baseBox).applyMatrix4(change);
      parentTransform.multiplyMatrices(inverseCity,p.matrixWorld);
      delta.copy(parentTransform).invert().multiply(change).multiply(parentTransform);
      o.matrix.premultiply(delta);o.matrixAutoUpdate=false;o.updateMatrixWorld(true);
      for(let i=0;i<t.parts.length;i++){
        const {mesh,index}=t.parts[i];
        mesh.getMatrixAt(index,partMatrix);t.partOriginals[i].copy(partMatrix);
        parentTransform.multiplyMatrices(inverseCity,mesh.matrixWorld);
        delta.copy(parentTransform).invert().multiply(change).multiply(parentTransform);
        mesh.setMatrixAt(index,partMatrix.premultiply(delta));mesh.instanceMatrix.needsUpdate=true;
      }
    }
  }
  function frame(now){
    time=now;
    if(!attached){cityScene.add(root);attached=true}
    // The city is temporarily reparented for each XR render. Its matrices from
    // the simulation are in street units until this single attachment refresh.
    root.visible=true;cityScene.updateWorldMatrix(false,true);
    inverseCity.copy(cityScene.matrixWorld).invert();
    refresh();byNode.clear();
    for(const t of targets)sampleBounds(t);
    for(let i=0;i<events.length;i++){
      const e=events[i],age=Math.max(0,(time-e.start)*.001);
      if(e.finished)continue;
      if(!active(e.target.object)){particles.clear(e);continue}
      if((e.mode==="parade"&&age>5.6)||(e.mode==="spring"&&age>3.4)){e.finished=true;if(e.visual)e.visual.visible=false;continue}
      if(e.mode==="drop"){
        goal.copy(e.origin);goal.y+=(e.floor-e.origin.y)*ease(clamp(age/.55,0,1));moveTo(e.target,goal);
      }else if(e.mode==="parade"){
        const fly=Math.min(ease(clamp(age/.55,0,1)),ease(clamp((5.6-age)/.75,0,1)));
        e.actors.forEach((t,j)=>{
          const a=age*1.3+j*1.1;
          bounds(t,bbox).getCenter(center);
          goal.set(e.pivot.x+Math.cos(a)*4.8,e.pivot.y+3.1+Math.sin(a*2)*.8,e.pivot.z+Math.sin(a)*3.3);
          moveTo(t,goal.lerp(center,1-fly));
        });
      }else buildingPose(e,age);
    }
    if(trial){
      if(!active(trial.target.object))cancelTrial();
      else{
        const target=trial.target;
        bbox.copy(target.baseBox);
        if(byNode.has(target))bbox.applyMatrix4(target.move);
        const ending=trial.update(now,bbox,shiftTrialTarget);
        if(ending){particles.clear(trial);trial.dispose();trial=null;say("trial-complete",ending)}
      }
    }
    if(held){moveTo(held.target,held.desired);focus.position.copy(held.desired);focus.visible=true}
    particles.update(time);renderMoves();updateFlags();
  }
  function afterFrame(){
    for(const t of originals){
      const o=t.object;o.matrix.copy(t.original);o.matrixAutoUpdate=t.originalAuto;o.updateMatrixWorld(true);
      for(let i=0;i<t.parts.length;i++){
        const {mesh,index}=t.parts[i];mesh.setMatrixAt(index,t.partOriginals[i]);mesh.instanceMatrix.needsUpdate=true;
      }
    }
    originals.length=0;root.visible=false;
  }
  function dispose(){
    afterFrame();reset();root.removeFromParent();
    particles.dispose();
    ringGeometry.dispose();ringMaterial.dispose();stoneGeo.dispose();stoneMat.dispose();springGeometry?.dispose();gold.dispose();stampMaterial.dispose();
    relief?.geometry.dispose();relief?.material.dispose();
  }
  return {aim,frame,afterFrame,grab:startGrab,drag,release,cancelGrab,cast,undo,reset,dispose,startTrial,decideTrial,cancelTrial,status,read:()=>({...status})};
}
