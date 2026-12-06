import {MeshoptDecoder} from "three/examples/jsm/libs/meshopt_decoder.module.js";

// A room owns its worker; the island and other GLTF loaders keep their own schedule.
export function roomDecoder(signal){
 let worker;
 try{worker=new Worker("room-decoder.js")}catch{return {decoder:MeshoptDecoder,close(){}}}
 const jobs=new Map();
 let sequence=0;
 function close(){
   worker?.terminate();worker=null;
   signal.removeEventListener("abort",close);
   for(const job of jobs.values())job.reject(new DOMException("Room closed","AbortError"));
   jobs.clear();
 }
 function fallback(){
   worker?.terminate();worker=null;
   for(const job of jobs.values())job.retry();
   jobs.clear();
 }
 worker.onerror=event=>{event.preventDefault();fallback()};
 worker.onmessageerror=fallback;
 worker.onmessage=({data})=>{
   const job=jobs.get(data.id);
   if(!job)return;
   jobs.delete(data.id);
   if(data.error)job.retry();else job.resolve(data.result);
 };
 signal.addEventListener("abort",close,{once:true});
 const decoder={supported:MeshoptDecoder.supported,ready:MeshoptDecoder.ready,
   decodeGltfBufferAsync(count,stride,source,mode,filter){
     signal.throwIfAborted();
     const local=()=>MeshoptDecoder.decodeGltfBufferAsync(count,stride,source,mode,filter);
     if(!worker)return local();
     return new Promise((resolve,reject)=>{
       const id=++sequence,bytes=source.slice();
       jobs.set(id,{resolve,reject,retry:()=>local().then(resolve,reject)});
       try{worker.postMessage({id,count,stride,bytes,mode,filter},[bytes.buffer])}
       catch{fallback()}
     });
   }
 };
 return {decoder,close};
}
