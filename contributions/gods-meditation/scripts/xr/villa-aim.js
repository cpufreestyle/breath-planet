import {Box3, Matrix4, Ray, Vector3} from "three";

// The GLB is rigid. Test its real triangles in mesh space with shared scratch
// storage so a hover does not create Three.js intersection/UV/face objects.
export function villaTargets(){
 const phases={placing:[],island:[],hall:[],seated:[],preview:[],game:[]};
 const ray=new Ray(),local=new Ray(),inverse=new Matrix4();
 const a=new Vector3(),b=new Vector3(),c=new Vector3(),point=new Vector3();
 function register(key,root,inPhases,{anchor=root,feedback=root,enabled=null,boxOnly=false}={}){
   const meshes=[];
   // Merge the primitives of each rigid branch once, in branch-local space.
   // A lifted roof keeps its own moving hit volume.
   const boxes=boxOnly?(root.isMesh?[root]:root.children).map(branch=>{
     const bounds=new Box3(),relative=new Matrix4(),part=new Box3();
     branch.updateWorldMatrix(true,true);
     inverse.copy(branch.matrixWorld).invert();
     branch.traverse(mesh=>{
       if(!mesh.isMesh)return;
       if(!mesh.geometry.boundingBox)mesh.geometry.computeBoundingBox();
       relative.multiplyMatrices(inverse,mesh.matrixWorld);
       bounds.union(part.copy(mesh.geometry.boundingBox).applyMatrix4(relative));
     });
     return {branch,bounds};
   }):null;
   if(!boxes&&!root.userData.panel){
     root.traverse(mesh=>{
       if(!mesh.isMesh)return;
       if(!mesh.geometry.boundingBox)mesh.geometry.computeBoundingBox();
       meshes.push(mesh);
     });
   }
   const target={key,root,anchor,feedback,enabled,meshes,boxes};
   for(const phase of inPhases)phases[phase].push(target);
   return target;
 }
 function record(result,target){
   const distance=ray.origin.distanceToSquared(point);
   if(distance>=result.distance)return;
   result.distance=distance;result.target=target;result.point.copy(point);
 }
 function intersect(target,result){
   const root=target.root,panel=root.userData.panel;
   if(target.boxes){
     for(const {branch,bounds} of target.boxes){
       if(!branch.visible)continue;
       local.copy(ray).applyMatrix4(inverse.copy(branch.matrixWorld).invert());
       if(local.intersectBox(bounds,point)){
         point.applyMatrix4(branch.matrixWorld);record(result,target);
       }
     }
     return;
   }
   if(panel){
     // The fixed touch area stays stable while the visible glass springs.
     local.copy(ray).applyMatrix4(inverse.copy(root.matrixWorld).invert());
     if(Math.abs(local.direction.z)<1e-6)return;
     const t=-local.origin.z/local.direction.z;
     if(t<0)return;
     local.at(t,point);
     if(Math.abs(point.x)>panel.width/2||Math.abs(point.y)>panel.height/2)return;
     point.applyMatrix4(root.matrixWorld);record(result,target);return;
   }
   for(const mesh of target.meshes){
     let node=mesh;
     while(node!==root&&node.visible)node=node.parent;
     if(node!==root)continue;
     local.copy(ray).applyMatrix4(inverse.copy(mesh.matrixWorld).invert());
     const g=mesh.geometry;
     if(!local.intersectsBox(g.boundingBox))continue;
     const pos=g.attributes.position,indices=g.index,count=indices?indices.count:pos.count;
     for(let i=0;i<count;i+=3){
       a.fromBufferAttribute(pos,indices?indices.getX(i):i);
       b.fromBufferAttribute(pos,indices?indices.getX(i+1):i+1);
       c.fromBufferAttribute(pos,indices?indices.getX(i+2):i+2);
       if(local.intersectTriangle(a,b,c,false,point)){
         point.applyMatrix4(mesh.matrixWorld);record(result,target);
       }
     }
   }
 }
 const hit=()=>({target:null,point:new Vector3(),distance:Infinity});
 const pointer=hit(),center=hit(),action=hit();
 function cast(transform,phase,result,activeCabinet){
   result.target=null;result.distance=Infinity;
   action.target=null;action.distance=Infinity;
   if(!transform)return;
   ray.origin.copy(transform.position);ray.direction.set(0,0,-1).applyQuaternion(transform.orientation);
   for(const target of phases[phase]){
     if(!target.root.visible||(target.enabled&&!target.enabled()))continue;
     intersect(target,target.key==="enter"||target.key==="retry"?action:result);
   }
   if(action.target&&(action.distance<=result.distance||result.target?.key===activeCabinet)){
     result.target=action.target;result.point.copy(action.point);result.distance=action.distance;
   }
 }
 const reasons=["miss","pointer","viewer","screen-over-shell"];
 let reason=0,candidate=null;
 function resolveAim(pointerTransform,viewerTransform,phase,activeCabinet){
   cast(pointerTransform,phase,pointer,activeCabinet);
   candidate=pointer.target?.key??null;
   if(pointer.target&&pointer.target.key!==activeCabinet){reason=1;return pointer}
   cast(viewerTransform,phase,center,activeCabinet);
   if(pointer.target&&center.target?.key!=="enter"&&center.target?.key!=="retry"){reason=1;return pointer}
   if(center.target){reason=pointer.target?3:2;candidate??=center.target.key;return center}
   reason=0;return null;
 }
 function snapshot(phase){
   const result={};
   for(const target of phases[phase]){
     if(target.root.visible&&(!target.enabled||target.enabled())&&!result[target.key])
       result[target.key]=target.anchor.getWorldPosition(point).toArray();
   }
   return result;
 }
 return {register,resolveAim,snapshot,reasons,get reason(){return reason},get candidate(){return candidate}};
}
