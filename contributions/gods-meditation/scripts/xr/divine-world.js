import {
  Box3, CatmullRomCurve3, DoubleSide, Group,
  Matrix4, Mesh, MeshBasicMaterial, Object3D, Plane, Ray, Raycaster,
  RingGeometry, TubeGeometry, Vector3
} from "three";
import {acceptsTrialTarget,makeTrial,trialScripts} from "./divine-trials.js";
import {createActionParticles} from "./action-particles.js";
import {createPalmRuneSystem} from "./palm-rune.js";
import {createPalmAftermath} from "./palm-aftermath.js";
import {createPalmScenery} from "./palm-scenery.js";
import {measureIslandObject} from "./island-bounds.js";

const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
const ease=x=>x*x*(3-2*x);
const names={person:"居民",cat:"猫咪",dog:"小狗",car:"汽车",prop:"街头物件",building:"大楼"};
const propNames={bench:"长椅",postbox:"邮筒",planter:"花箱",crate:"木箱",bin:"垃圾桶"};

export function createDivineWorld(stage,cityScene,{onPalmImpact=()=>{},getPlacedBuildingTargets}={}){
  const root=new Group();root.name="divine-session-effects";
  const particles=createActionParticles(root);
  const palmRune=createPalmRuneSystem(root);
  const aftermath=createPalmAftermath(root);
  const scenery=createPalmScenery(cityScene);
  const scorchMaterial=new MeshBasicMaterial({color:0x342c27});
  const ringGeometry=new RingGeometry(.84,1,48);ringGeometry.rotateX(-Math.PI/2);
  const ringMaterial=new MeshBasicMaterial({color:0xffcf78,transparent:true,opacity:.94,side:DoubleSide,depthWrite:false});
  const focus=new Mesh(ringGeometry,ringMaterial);root.add(focus);focus.visible=false;
  const gold=new MeshBasicMaterial({color:0xe6ab58});
  let springGeometry=null;
  let targets=[],selection=null,aimHitPoint=null,held=null,trial=null,time=0,nextQuery=0,attached=false;
  let baseTargets=[];
  const placedTargets=new Map();
  const transactions=[],ephemerals=[],byNode=new Map(),originals=[];
  const collapseByTarget=new Map(),ruins=[],landings=[],scorchOriginals=[],scorchParts=[];
  const islandBounds=new Box3(),cloudCenter=new Vector3(),cloudSize=new Vector3(),palmLocal=new Vector3();
  const cloudByEvent=new Map(),paired=new Set(),clouds=[];
  const status={targetId:null,targetKind:null,targetName:null,heldId:null,trial:null,runePhase:"idle",palmCloud:null,palmClouds:0,palmRuins:0,palmSceneryRuins:0,lastAction:null,message:"",actions:0,undos:0,available:0,effects:0,active:false};
  const inverseCity=new Matrix4(),transform=new Matrix4(),parentTransform=new Matrix4(),delta=new Matrix4(),partMatrix=new Matrix4(),composeMatrix=new Matrix4();
  const occlusionRay=new Raycaster(),occlusionHits=[];
  const ray=new Ray(),groundPlane=new Plane(new Vector3(0,1,0),0),hit=new Vector3(),center=new Vector3(),size=new Vector3(),temp=new Vector3(),goal=new Vector3();
  const bbox=new Box3(),dummy=new Object3D(),shift=new Matrix4();
  const maxActions=8;
  function coordinates(v){return new Vector3().copy(v).applyMatrix4(inverseCity)}
  function palmFocus(point,progress,locked,source,outline){
    const local=point?palmLocal.copy(point).applyMatrix4(inverseCity):null;
    const cityUnitsPerMeter=Math.hypot(inverseCity.elements[0],inverseCity.elements[1],inverseCity.elements[2]);
    palmRune.focusPalm(local,progress,locked,time,cityUnitsPerMeter,source,outline,inverseCity);
  }
  function targetRecord(t){
    const parts=[];t.object.traverse(child=>{if(child.userData.xrInstance)parts.push(child.userData.xrInstance)});
    const title=t.kind==="building"?globalThis.catIslandCatalogue?.buildings?.[t.id]:
      t.kind==="prop"?propNames[t.propType]:null;
    const o=t.object;
    const localBounds=t.kind==="building"?measureIslandObject(o,new Box3(),o):null;
    const surfaces=[];
    if(localBounds)o.traverseVisible(child=>{if(child.isMesh&&!child.isInstancedMesh)surfaces.push(child)});
    return {...t,parts,localBounds,name:title??names[t.kind],baseBox:new Box3(),shownBox:new Box3(),
      surfaces,move:new Matrix4(),original:new Matrix4(),partOriginals:parts.map(()=>new Matrix4())};
  }
  function refresh(){
    let changed=false;
    if(!baseTargets.length&&time>=nextQuery){
      nextQuery=time+300;
      const list=globalThis.meditationCity?.xrTargets?.()??[];
      baseTargets=list.filter(t=>t.object&&names[t.kind]).map(targetRecord);
      changed=baseTargets.length>0;
    }
    if(getPlacedBuildingTargets){
      const list=getPlacedBuildingTargets();
      for(const t of list){
        if(!t.object||placedTargets.has(t.object))continue;
        placedTargets.set(t.object,targetRecord(t));
        changed=true;
      }
      if(placedTargets.size!==list.length){
        for(const object of placedTargets.keys()){
          if(list.some(t=>t.object===object))continue;
          placedTargets.delete(object);
          changed=true;
        }
      }
    }
    if(changed)targets=baseTargets.concat([...placedTargets.values()]);
    status.available=targets.length;
  }
  function active(object){for(let n=object;n;n=n.parent){if(!n.visible)return false;if(n===cityScene)return true}return false}
  function sampleBounds(t){
    const o=t.object,box=t.baseBox;
    transform.multiplyMatrices(inverseCity,o.matrixWorld);
    if(t.localBounds&&!t.localBounds.isEmpty())box.copy(t.localBounds).applyMatrix4(transform);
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
    status.runePhase=palmRune.runeState.phase;
    status.effects=transactions.length+ephemerals.length+(trial?1:0);status.active=!!(selection||held||status.effects||status.runePhase!=="idle");
  }
  function say(action,message){status.lastAction=action;status.message=message;status.actions++}
  function aim(origin,direction,mode="grab"){
    if(held)return held.target;
    const previous=selection;selection=null;aimHitPoint=null;focus.visible=false;
    if(!origin||!direction){updateFlags();return null}
    refresh();ray.origin.copy(origin).applyMatrix4(inverseCity);
    ray.direction.copy(direction).transformDirection(inverseCity);
    const buildings=mode==="palm"||mode==="spring"||mode==="bell";
    let nearest=Infinity,bestScore=Infinity;
    const bestHit=new Vector3();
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
      if(score<bestScore){nearest=dist;bestScore=score;selection=t;bestHit.copy(hit)}
    }
    if(mode==="palm"&&!selection){
      if(ray.intersectPlane(groundPlane,hit)&&Math.abs(hit.x)<=95&&Math.abs(hit.z)<=75){
        hit.y=streetHeight(hit,3.2);
        selection={kind:"street",id:"street",name:"街面空地",object:cityScene,point:hit.clone()};
        bestHit.copy(hit);
      }
    }
    if(!buildings&&selection){
      // Imported building bounds can include open courtyards and entire streets.
      // Only an actual facade triangle in front of the selected prop hides it.
      occlusionRay.set(origin,direction);
      const units=temp.setFromMatrixScale(cityScene.matrixWorld).x;
      occlusionRay.far=Math.max(0,(nearest-.6)*units);
      for(const t of targets){
        if(t.kind!=="building"||!active(t.object)||!ray.intersectsBox(t.shownBox))continue;
        occlusionHits.length=0;occlusionRay.intersectObject(t.object,true,occlusionHits);
        if(occlusionHits.length){selection=null;break}
      }
    }
    if(selection){
      aimHitPoint=bestHit.clone();
      if(selection.kind==="street"){
        focus.position.set(bestHit.x,bestHit.y+.12,bestHit.z);
        focus.scale.set(2.4,1,2.4);
        focus.visible=true;
      }else{
        bounds(selection,bbox);bbox.getCenter(center);bbox.getSize(size);
        focus.position.set(center.x,bbox.min.y+.1,center.z);
        focus.scale.set(Math.max(.7,size.x*.57),1,Math.max(.7,size.z*.57));
        focus.visible=true;
      }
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
    if(e.impact)palmRune.removeImpact(e.impact);
    e.visual?.removeFromParent();
  }
  function storeTransaction(e){
    transactions.push(e);if(transactions.length>maxActions)removeEvent(transactions.shift());
    updateFlags();
  }
  function storeEphemeral(e){
    ephemerals.push(e);if(ephemerals.length>maxActions)removeEvent(ephemerals.shift());
    updateFlags();
  }
  function release(){
    if(!held)return false;
    const {target,desired}=held;
    bounds(target,bbox);
    const floor=Math.max(.05,held.base.y-(target.radius??.65)*.85);
    storeTransaction({mode:"drop",target,origin:desired.clone(),floor:Math.min(floor,3),start:time});
    held=null;say("drop",target.name+"落地，重新抓取或撤回");updateFlags();return true;
  }
  function cancelGrab(){held=null;updateFlags()}
  function traceRune(worldPoint,fingerCount=1){
    if(!worldPoint||held||trial)return null;
    const state=palmRune.traceRune(coordinates(worldPoint),fingerCount,time);
    updateFlags();
    return state;
  }
  function finishRune(){
    const ready=palmRune.finishRune(time);
    updateFlags();
    return ready;
  }
  function cancelRune(){
    palmRune.cancelRune();
    updateFlags();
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
  function cast(mode,options){
    if(!selection||held||trial)return false;
    const target=selection;
    if(mode==="parade"&&target.kind!=="building"){
      bounds(target,bbox);bbox.getCenter(center);
      const pivot=center.clone();
      const actors=targets.filter(t=>t!==target&&t.kind!=="building"&&active(t.object))
        .map(t=>({t,d:bounds(t,bbox).getCenter(center).distanceToSquared(pivot)}))
        .sort((a,b)=>a.d-b.d).slice(0,3).map(item=>item.t);
      const event={mode,target,actors:[target,...actors],pivot,start:time};
      storeEphemeral(event);particles.play(event,mode,pivot,3.6,time,ray.direction);
      say(mode,"失重巡游开场，队伍绕一圈就回家");return true;
    }
    if(mode==="spring"){
      if(target.kind!=="building")return false;
      bbox.copy(target.baseBox);bbox.getSize(size);bbox.getCenter(center);
      const base=new Vector3(center.x,bbox.min.y,center.z);
      if(!springGeometry){
        const turns=[];
        for(let i=0;i<=48;i++){const a=i*Math.PI/6;turns.push(new Vector3(.45*Math.cos(a),i/48,.45*Math.sin(a)))}
        springGeometry=new TubeGeometry(new CatmullRomCurve3(turns),48,.035,5,false);
      }
      const visual=new Mesh(springGeometry,gold);visual.position.copy(base);visual.scale.set(size.x*.64,.001,size.z*.64);
      const event={mode,target,base,height:size.y,start:time,visual};
      root.add(visual);storeEphemeral(event);
      particles.play(event,mode,base,clamp(Math.max(size.x,size.z)*.56,2.8,7),time,ray.direction);
      say(mode,"弹簧楼开始鞠躬，稍后归位");return true;
    }
    if(mode!=="palm")return false;
    if(target.kind!=="building"&&target.kind!=="street")return false;
    scenery.refresh();
    const hand=palmRune.handSnapshot(options?.source);
    const consumed=hand?null:palmRune.consumeRune();
    const runeOpts={
      time,
      cometOrigin:options?.cometOrigin??consumed?.origin??null,
      angle:options?.angle??consumed?.angle??Math.PI,
      fingers:options?.fingers??consumed?.fingers??1,
      seed:options?.seed??consumed?.seed,
      hand
    };
    let base,height=0,radius=3.4,site;
    if(target.kind==="building"){
      bbox.copy(target.baseBox);bbox.getSize(size);bbox.getCenter(center);
      base=new Vector3(center.x,bbox.min.y,center.z);height=size.y;
      radius=clamp(Math.max(size.x,size.z)*.48,2.5,6);
      site=hand?new Vector3(hand.origin.x,Math.max(.02,base.y),hand.origin.z):
        new Vector3(base.x,Math.max(.02,base.y),bbox.max.z+radius*1.05);
      site.y=streetHeight(site,radius)+.06;
    }else{
      site=(aimHitPoint??target.point).clone();
      site.y=streetHeight(site,radius)+.06;
      base=site.clone();
    }
    if(target.kind==="building")runeOpts.collapse={base,height};
    const impact=palmRune.createImpact(site,radius,runeOpts);
    // Gather nearby street objects & neighboring buildings for distance-ordered shockwave chain reaction
    const chainTargets=[],buildings=[];
    islandBounds.copy(scenery.bounds);
    for(const t of targets){
      if(!active(t.object))continue;
      bounds(t,bbox);bbox.getCenter(center);bbox.getSize(size);
      const dx=center.x-site.x,dz=center.z-site.z;
      const dist=Math.hypot(dx,dz);
      const len=dist||1;
      if(t.kind==="building"){
        islandBounds.union(t.baseBox);
        buildings.push(buildingDamage(t,site,t===target));
        continue;
      }
      if(dist>impact.waveMax)continue;
      chainTargets.push({
        target:t,dist,dirX:dx/len,dirZ:dz/len,
        base:new Vector3(center.x,bbox.min.y,center.z),
        height:size.y
      });
    }
    chainTargets.sort((a,b)=>a.dist-b.dist);
    islandBounds.getCenter(cloudCenter);islandBounds.getSize(cloudSize);
    cloudCenter.y=site.y;
    const event={
      mode:"palm",
      target:target.kind==="building"?target:null,
      base,height,start:time,impact,chainTargets,buildings,
      trackedPlaced:new Set(placedTargets.keys()),
      side:options?.side??options?.source?.handedness, landedAt:time+impact.flightDuration*1000,notified:false,
      islandSite:cloudCenter.clone(),islandSpan:Math.max(42,cloudSize.x,cloudSize.z)*1.28,
      energy:impact.energy
    };
    storeTransaction(event);
    particles.play(event,"palm",site,radius,time,ray.direction);
    say("palm","掌印坠地，烟尘与震动穿过全岛，可撤回");
    return true;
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
    const e=ephemerals.pop()??transactions.pop();if(!e)return false;
    removeEvent(e);status.undos++;say("undo","刚才的变化已撤回");updateFlags();return true;
  }
  function reset(){
    particles.clear();
    palmRune.cancelRune();
    palmRune.clearHands();
    if(trial){trial.dispose();trial=null}
    held=null;selection=null;aimHitPoint=null;focus.visible=false;
    for(const e of ephemerals)removeEvent(e);ephemerals.length=0;
    for(const e of transactions)removeEvent(e);transactions.length=0;
    status.palmCloud=null;status.palmClouds=0;status.palmRuins=0;status.palmSceneryRuins=0;
    aftermath.update(time,[],[]);
    updateFlags();status.message="街区已复原";status.lastAction="reset";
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
  function applyNodeMatrix(target,mat){
    if(byNode.has(target))target.move.premultiply(mat);
    else byNode.set(target,target.move.copy(mat));
  }
  function buildingDamage(target,site,immediate=false){
    const box=target.baseBox;
    box.getCenter(center);box.getSize(size);
    const dx=center.x-site.x,dz=center.z-site.z;
    const dist=Math.hypot(dx,dz),len=dist||1;
    return {target,base:new Vector3(center.x,box.min.y,center.z),width:size.x,depth:size.z,
      dirX:dx/len,dirZ:dz/len,delay:immediate?0:Math.min(2.2,dist/47),amount:0};
  }
  function buildingPose(e,age){
    if(e.mode==="spring"){
      const a=Math.sin(age*6.6)*Math.exp(-age*.94);
      const sy=1+.24*a;
      dummy.position.copy(e.base);dummy.position.y+=Math.abs(a)*e.height*.26;
      dummy.rotation.set(0,0,.075*a);
      const spread=1/Math.sqrt(sy);
      dummy.scale.set(spread,sy,spread);dummy.updateMatrix();
      composeMatrix.copy(dummy.matrix).multiply(shift.makeTranslation(-e.base.x,-e.base.y,-e.base.z));
      applyNodeMatrix(e.target,composeMatrix);
      e.visual.scale.y=Math.max(.002,Math.abs(a)*e.height*.26);
      return;
    }
    const waveR=palmRune.updateImpact(e.impact,time,age);
    const after=Math.max(0,age-e.impact.flightDuration);
    if(e.impact.impacted){
      landings.push(e);
      for(const [object,record] of placedTargets){
        if(e.trackedPlaced.has(object)||!active(object))continue;
        e.trackedPlaced.add(object);
        e.buildings.push(buildingDamage(record,e.impact.site));
      }
      for(const item of e.buildings){
        const local=after-item.delay;
        if(local<=0||!active(item.target.object))continue;
        if(e.trackedPlaced.has(item.target.object)){
          item.target.baseBox.getCenter(item.base);
          item.base.y=item.target.baseBox.min.y;
        }
        item.amount=ease(clamp(local/.68,0,1));
        if(item.amount>(collapseByTarget.get(item.target)?.amount??0))collapseByTarget.set(item.target,item);
      }
    }
    // Distance-ordered shockwave chain reactions on surrounding props, actors & buildings
    if(waveR>0&&e.chainTargets?.length){
      let affected=0;
      for(const item of e.chainTargets){
        if(!active(item.target.object)||waveR<item.dist)continue;
        affected++;
        const localT=after-item.dist/e.impact.waveSpeed;
        const falloff=clamp(1-item.dist/e.impact.waveMax,.18,1)*e.energy;
        const hop=Math.sin(clamp(localT/.75,0,1)*Math.PI)*1.35*falloff;
        const push=ease(clamp(localT/.55,0,1))*1.45*falloff;
        const tilt=Math.sin(localT*9.5)*Math.exp(-localT*1.8)*.32*falloff;
        dummy.position.set(item.base.x+item.dirX*push,item.base.y+hop,item.base.z+item.dirZ*push);
        dummy.rotation.set(item.dirZ*tilt,0,-item.dirX*tilt);
        dummy.scale.set(1,1,1);
        dummy.updateMatrix();
        composeMatrix.copy(dummy.matrix).multiply(shift.makeTranslation(-item.base.x,-item.base.y,-item.base.z));
        applyNodeMatrix(item.target,composeMatrix);
      }
      e.impact.chainTriggered.affectedActors=affected;
    }
  }
  function updateAftermath(){
    if(!landings.length&&status.palmCloud===null)return;
    cloudByEvent.clear();paired.clear();clouds.length=0;
    status.palmCloud=null;
    for(let i=0;i<landings.length;i++){
      const e=landings[i];
      let combined=false;
      if(e.side==="left"||e.side==="right"){
        for(let j=i-1;j>=0;j--){
          const other=landings[j];
          if(e.landedAt-other.landedAt>350)break;
          if(paired.has(other)||(other.side!=="left"&&other.side!=="right")||other.side===e.side)continue;
          paired.add(other);paired.add(e);
          cloudByEvent.delete(other);
          combined=true;break;
        }
      }
      if(!e.notified){
        e.notified=true;
        onPalmImpact({collapse:e.buildings.length>0||!scenery.bounds.isEmpty(),combined,point:e.target?e.base:e.impact.site});
      }
      cloudByEvent.set(e,{at:e.landedAt,site:combined?e.islandSite:e.impact.site,span:combined?e.islandSpan:Math.max(14,e.impact.radius*5)});
      status.palmCloud=combined?"combined":"single";
    }
    for(const item of collapseByTarget.values()){
      const {base,amount}=item;
      dummy.position.copy(base);
      dummy.rotation.set(item.dirZ*.14*amount,0,-item.dirX*.14*amount);
      dummy.scale.set(1+amount*.12,1-amount*.87,1+amount*.12);
      dummy.updateMatrix();
      composeMatrix.copy(dummy.matrix).multiply(shift.makeTranslation(-base.x,-base.y,-base.z));
      byNode.set(item.target,item.target.move.copy(composeMatrix));
      if(amount>=.5){
        ruins.push(item);
        for(const mesh of item.target.surfaces){
          scorchOriginals.push(mesh,mesh.material);
          mesh.material=scorchMaterial;
        }
        for(const {mesh,index} of item.target.parts){
          const color=mesh.instanceColor;
          if(!color)continue;
          const offset=index*3;
          const {array}=color;
          scorchParts.push(color,offset,array[offset],array[offset+1],array[offset+2]);
          array[offset]*=.22;array[offset+1]*=.19;array[offset+2]*=.16;
          color.addUpdateRange(offset,3);color.needsUpdate=true;
        }
      }
    }
    status.palmRuins=ruins.length;
    const first=landings[0];
    status.palmSceneryRuins=first?scenery.update((time-first.landedAt)*.001,first.impact.site,ruins):0;
    for(const cloud of cloudByEvent.values())clouds.push(cloud);
    status.palmClouds=aftermath.update(time,clouds,ruins);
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
  function preparePalm(now){
    time=now;
    if(!attached){cityScene.add(root);attached=true}
    root.visible=true;
    cityScene.updateWorldMatrix(true,false);
    inverseCity.copy(cityScene.matrixWorld).invert();
  }
  function samplePalmTargets(){
    cityScene.updateWorldMatrix(false,true);
    refresh();
    for(const t of targets)sampleBounds(t);
  }
  function frame(now){
    // The city is temporarily reparented for each XR render.
    preparePalm(now);
    samplePalmTargets();
    byNode.clear();
    collapseByTarget.clear();ruins.length=0;landings.length=0;
    for(let i=0;i<transactions.length;i++){
      const e=transactions[i],age=Math.max(0,(time-e.start)*.001);
      if(e.mode==="drop"&&e.target&&!active(e.target.object)){if(!e.particlesCleared){particles.clear(e);e.particlesCleared=true}continue}
      e.particlesCleared=false;
      if(e.mode==="drop"){
        goal.copy(e.origin);goal.y+=(e.floor-e.origin.y)*ease(clamp(age/.55,0,1));moveTo(e.target,goal);
      }else buildingPose(e,age);
    }
    updateAftermath();
    for(let i=ephemerals.length-1;i>=0;i--){
      const e=ephemerals[i],age=Math.max(0,(time-e.start)*.001);
      if(!active(e.target.object)||(e.mode==="parade"&&age>5.6)||(e.mode==="spring"&&age>3.4)){
        removeEvent(e);ephemerals.splice(i,1);continue;
      }
      if(e.mode==="parade"){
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
    particles.update(time);palmRune.updateFx(time);renderMoves();updateFlags();
  }
  function afterFrame(){
    for(const t of originals){
      const o=t.object;o.matrix.copy(t.original);o.matrixAutoUpdate=t.originalAuto;o.updateMatrixWorld(true);
      for(let i=0;i<t.parts.length;i++){
        const {mesh,index}=t.parts[i];mesh.setMatrixAt(index,t.partOriginals[i]);mesh.instanceMatrix.needsUpdate=true;
      }
    }
    originals.length=0;root.visible=false;
    for(let i=scorchOriginals.length-2;i>=0;i-=2)scorchOriginals[i].material=scorchOriginals[i+1];
    scorchOriginals.length=0;
    for(let i=scorchParts.length-5;i>=0;i-=5){
      const color=scorchParts[i],offset=scorchParts[i+1];
      color.array[offset]=scorchParts[i+2];color.array[offset+1]=scorchParts[i+3];color.array[offset+2]=scorchParts[i+4];
      color.addUpdateRange(offset,3);color.needsUpdate=true;
    }
    scorchParts.length=0;
    scenery.restore();
  }
  function dispose(){
    afterFrame();reset();root.removeFromParent();
    particles.dispose();palmRune.dispose();
    aftermath.dispose();scorchMaterial.dispose();
    scenery.dispose();
    ringGeometry.dispose();ringMaterial.dispose();springGeometry?.dispose();gold.dispose();
  }
  return {aim,frame,preparePalm,samplePalmTargets,afterFrame,grab:startGrab,drag,release,cancelGrab,palmFocus,traceRune,finishRune,cancelRune,cast,undo,reset,dispose,startTrial,decideTrial,cancelTrial,status,read:()=>({...status})};
}
