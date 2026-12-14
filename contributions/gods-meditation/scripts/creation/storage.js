const token=location.hash.slice(1);
const hosted=location.port==="18743"||/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(token);
const auth={"X-World-Session":token};
const key="meditation.creation.v1";
let localTail=Promise.resolve();
function withLocalLock(fn){
  if(typeof navigator!=="undefined"&&navigator.locks?.request)return navigator.locks.request(key,fn);
  const run=localTail.then(fn,fn);
  localTail=run.catch(()=>{});
  return run;
}
function checked(record){
  if(!Number.isSafeInteger(record?.version)||record.version<0||record.version>=Number.MAX_SAFE_INTEGER||!record.catalog||Array.isArray(record.catalog)||typeof record.catalog!=="object")throw Error("存档格式异常，已保留原文件");
  return record;
}
export async function loadCatalog(){
  if(!hosted)return checked(JSON.parse(localStorage.getItem(key)||'{"version":0,"legacy":0,"catalog":{}}'));
  const result=await fetch("state",{headers:auth,cache:"no-store"});
  if(!result.ok)throw Error("请从应用的创世冥想入口重新进入");
  return checked(await result.json());
}
export async function saveCatalog(previous,catalog){
  if(!hosted)return withLocalLock(async()=>{
    const current=await loadCatalog();
    if(current.version!==previous.version)throw Error("另一窗口已修改世界，请重新载入");
    const next={...previous,version:previous.version+1,catalog};
    localStorage.setItem(key,JSON.stringify(next));return next;
  });
  // The loopback reader counts bytes. Escaping Unicode keeps the payload ASCII.
  const body=JSON.stringify({version:previous.version,catalog}).replace(/[^\x00-\x7F]/g,c=>"\\u"+c.charCodeAt(0).toString(16).padStart(4,"0"));
  const result=await fetch("state",{method:"POST",headers:{...auth,"Content-Type":"application/json"},body});
  if(!result.ok)throw Error(result.status===409?"另一窗口已修改世界，请重新载入":"保存失败，原存档仍然可用");
  const receipt=await result.json();
  if(receipt.version!==previous.version+1)throw Error("保存回执异常，请重新载入");
  return {...previous,version:receipt.version,catalog};
}
let dbPromise=null;
function openDb(){
  if(dbPromise)return dbPromise;
  dbPromise=new Promise((resolve,reject)=>{
    const open=indexedDB.open("creation-media",1);
    open.onupgradeneeded=()=>open.result.createObjectStore("assets");
    open.onsuccess=()=>resolve(open.result);
    open.onerror=()=>{dbPromise=null;reject(open.error)};
    open.onblocked=()=>{dbPromise=null;reject(Error("媒体存储被占用，请重试"))};
  });
  return dbPromise;
}
export async function storeMedia(blob){
  const bytes=await blob.arrayBuffer();
  const hash=Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256",bytes)),n=>n.toString(16).padStart(2,"0")).join("");
  const connection=await openDb();
  await new Promise((ok,fail)=>{const tx=connection.transaction("assets","readwrite");tx.objectStore("assets").put(blob,hash);tx.oncomplete=ok;tx.onerror=()=>fail(tx.error);tx.onabort=()=>fail(tx.error)});
  return "asset:"+hash;
}
export async function readMedia(id){
  const connection=await openDb();
  return new Promise((ok,fail)=>{const q=connection.transaction("assets").objectStore("assets").get(id.slice(6));q.onsuccess=()=>ok(q.result);q.onerror=()=>fail(q.error)});
}
export async function generateMedia(endpoint,secret,request,signal){
  const url=new URL(endpoint);
  if(url.protocol!=="https:"&&!["localhost","127.0.0.1"].includes(url.hostname))throw Error("生成服务需要 HTTPS 地址");
  const headers={"Content-Type":"application/json"};
  if(secret)headers.Authorization="Bearer "+secret;
  const res=await fetch(url,{method:"POST",headers,body:JSON.stringify(request),signal,redirect:"error",credentials:"omit",referrerPolicy:"no-referrer"});
  if(!res.ok)throw Error("生成服务返回 "+res.status);
  const limit=16*1024*1024;
  const reader=res.body.getReader(),chunks=[];let size=0;
  try{while(true){
    const {value,done}=await reader.read();if(done)break;size+=value.length;
    if(size>limit){await reader.cancel();throw Error("素材超过 16 MB")}
    chunks.push(value);
  }}finally{reader.releaseLock()}
  const blob=new Blob(chunks,{type:res.headers.get("Content-Type")?.split(";")[0]||""});
  if(blob.size===0||blob.size>16*1024*1024)throw Error("素材大小不适合头显");
  if(request.kind==="image"){
    if(!["image/png","image/jpeg","image/webp"].includes(blob.type))throw Error("请返回 PNG、JPEG 或 WebP");
    const bitmap=await createImageBitmap(blob);const valid=bitmap.width<=4096&&bitmap.height<=4096;bitmap.close();
    if(!valid)throw Error("纹理超过 4096 像素");
  }else{
    if(!blob.type.startsWith("audio/"))throw Error("请返回音频文件");
    const audio=new AudioContext();
    try {const decoded=await audio.decodeAudioData(await blob.arrayBuffer());if(decoded.duration>120)throw Error("循环音轨最长两分钟")}finally{await audio.close()}
  }
  return storeMedia(blob);
}
