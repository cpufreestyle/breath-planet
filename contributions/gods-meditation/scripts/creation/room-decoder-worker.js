import {MeshoptDecoder} from "three/examples/jsm/libs/meshopt_decoder.module.js";

self.onmessage=async({data})=>{
 const {id,count,stride,bytes,mode,filter}=data;
 try{
   const result=await MeshoptDecoder.decodeGltfBufferAsync(count,stride,bytes,mode,filter);
   self.postMessage({id,result},[result.buffer]);
 }catch(error){self.postMessage({id,error:String(error)})}
};
