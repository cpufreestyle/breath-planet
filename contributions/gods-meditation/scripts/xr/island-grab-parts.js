import { Box3, BufferAttribute, BufferGeometry, Group, Matrix4, Mesh, Object3D, Triangle, Vector3 } from "three";
import { tagEstuaryGrabRanges } from "./estuary-grab-ranges.js";

const aircraftNames = new Set(["leisure-scenic-airship","leisure-sky-monorail","leisure-cable-gondolas","leisure-coaster-train"]);
const instanceNames = new Set([...aircraftNames,"leisure-water-jetskis","justice-police-cruisers"]);
const vertexAt = (geometry, offset) => geometry.index?.getX(offset) ?? offset;

export function islandNodeVisible(node) {
 for(let item=node;item;item=item.parent)if(!item.visible)return false;
 return true;
}

export function createIslandGrabParts(scene) {
 tagEstuaryGrabRanges(scene);
 const targets=[], groups=new Map(), batches=new Map(), disposables=[];
 scene.traverse(node=>{
   if(node.isInstancedMesh&&instanceNames.has(node.name)){
     if(!node.geometry.boundingBox)node.geometry.computeBoundingBox();
     const transform=new Matrix4();
     for(let index=0;index<node.count;index++){
       const pivot=new Object3D();
       const sync=()=>{
         node.getMatrixAt(index,transform);
         transform.decompose(pivot.position,pivot.quaternion,pivot.scale);
         return Math.min(pivot.scale.x,pivot.scale.y,pivot.scale.z)>.0001;
       };
       targets.push({id:node.name+"-"+(index+1),kind:aircraftNames.has(node.name)?"aircraft":"prop",
         object:pivot,parent:node,bounds:node.geometry.boundingBox.clone(),instance:{mesh:node,index},sync});
     }
     return;
   }
   if(node.isMesh&&aircraftNames.has(node.name)){
     if(!node.geometry.boundingBox)node.geometry.computeBoundingBox();
     targets.push({id:node.name,kind:"aircraft",object:node,bounds:node.geometry.boundingBox.clone(),freeze:true});
   }
   const ranges=node.geometry?.userData.islandGrabRanges;
   if(!ranges?.length)return;
   batches.set(node,{source:node.geometry});
   for(const {id,start,count} of ranges){
     let chunk=groups.get(id);
     if(!chunk){chunk={slices:[],parent:node.parent};groups.set(id,chunk)}
     chunk.slices.push({node,start,count});
   }
 });

 for(const [id,{parent,slices}] of groups){
   const pivot=new Group();
   pivot.name="grab:"+id;
   const bounds=new Box3(),point=new Vector3(),center=new Vector3();
   for(const {node,start,count} of slices){
     node.updateMatrix();
     const data=node.geometry.getAttribute("position");
     for(let index=start;index<start+count;index++)bounds.expandByPoint(point.fromBufferAttribute(data,vertexAt(node.geometry,index)).applyMatrix4(node.matrix));
   }
   bounds.getCenter(center);
   pivot.position.copy(center);
   bounds.min.sub(center);bounds.max.sub(center);
   const rail=id.startsWith("rail:");
   const triangle=new Triangle(),closest=new Vector3(),local=new Vector3(),inverse=new Matrix4();
   const coarse=new Box3();
   const features=rail?slices.map(slice=>{
     // Intersect with actual rail triangles so the hollow center of a loop
     // cannot steal a pinch from anything passing inside it.
     const {node,start,count}=slice;
     const data=node.geometry.getAttribute("position");
     const vertices=new Float32Array(count*3);
     for(let index=0;index<count;index++){
       point.fromBufferAttribute(data,vertexAt(node.geometry,start+index)).applyMatrix4(node.matrix).sub(center).toArray(vertices,index*3);
     }
     return vertices;
   }):null;
   function distance(pointNative, matrix, best){
     inverse.copy(matrix).invert();
     local.copy(pointNative).applyMatrix4(inverse);
     let nearest=best*best;
     for(const vertices of features)for(let i=0;i<vertices.length;i+=9){
       triangle.a.fromArray(vertices,i);triangle.b.fromArray(vertices,i+3);triangle.c.fromArray(vertices,i+6);
       coarse.makeEmpty().expandByPoint(triangle.a).expandByPoint(triangle.b).expandByPoint(triangle.c);
       if(coarse.distanceToPoint(local)**2>=nearest)continue;
       triangle.closestPointToPoint(local,closest);
       nearest=Math.min(nearest,closest.distanceToSquared(local));
     }
     return Math.sqrt(nearest);
   }
   targets.push({id,kind:rail?"rail":"building",object:pivot,parent,bounds,
     visible:()=>slices.some(({node})=>islandNodeVisible(node)),
     distance:rail?distance:null,
     prepare(){
       if(pivot.children.length)return;
       for(const {node,start,count} of slices){
         const batch=batches.get(node);
         const geometry=new BufferGeometry();
         for(const [name,attr] of Object.entries(batch.source.attributes)){
           const itemSize=attr.itemSize;
           const data=attr.isInterleavedBufferAttribute?attr.data.array:attr.array;
           const stride=attr.isInterleavedBufferAttribute?attr.data.stride:itemSize;
           const offset=attr.isInterleavedBufferAttribute?attr.offset:0;
           const values=new data.constructor(count*itemSize);
           for(let vertex=0;vertex<count;vertex++){
             const input=vertexAt(batch.source,start+vertex)*stride+offset;
             for(let component=0;component<itemSize;component++)values[vertex*itemSize+component]=data[input+component];
           }
           geometry.setAttribute(name,new BufferAttribute(values,itemSize,attr.normalized));
         }
         const part=new Mesh(geometry,node.material);
         if(!rail){
           geometry.computeBoundingBox();
           part.userData.islandGrabBuildingId=id;
           part.userData.islandGrabFoundationY=geometry.boundingBox.min.y;
         }
         part.position.copy(node.position).sub(center);
         part.quaternion.copy(node.quaternion);part.scale.copy(node.scale);
         part.castShadow=node.castShadow;part.receiveShadow=node.receiveShadow;part.renderOrder=node.renderOrder;
         pivot.add(part);disposables.push(part);
         if(!batch.remaining){
           const vertices=batch.source.getAttribute("position").count;
           const count=batch.source.index?.count??vertices;
           const IndexArray=vertices>65535?Uint32Array:Uint16Array;
           batch.remaining=batch.source.clone();
           batch.remaining.setIndex(new BufferAttribute(new IndexArray(count),1));
           batch.mask=new Uint8Array(count);
           node.geometry=batch.remaining;
         }
         batch.mask.fill(1,start,start+count);
         const index=batch.remaining.index;
         let visible=0;
         for(let source=0;source<batch.mask.length;source++)if(!batch.mask[source])index.array[visible++]=vertexAt(batch.source,source);
         index.needsUpdate=true;
         batch.remaining.setDrawRange(0,visible);
       }
       parent.add(pivot);
     }
   });
 }
 return {targets,dispose(){
   for(const [node,batch] of batches)if(batch.remaining){node.geometry=batch.source;batch.remaining.dispose()}
   for(const part of disposables){const pivot=part.parent;part.removeFromParent();part.geometry.dispose();if(!pivot.children.length)pivot.removeFromParent()}
   for(const target of targets)if(target.parent)target.object.removeFromParent();
 }};
}
