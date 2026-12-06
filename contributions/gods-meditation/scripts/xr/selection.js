// Event frames support getPose, but getViewerPose is reserved for animation
// frames. Sample the viewer space again when a select arrives between frames.
export function bindSpatialSelection(session,{tracked,start,select,end,interrupt,remove}){
 const pressed=new Set(),interrupted=new WeakSet();
 let ready=false;
 function update(available){
   available=available&&session.visibilityState==="visible";
   if(ready&&!available){
     for(const source of pressed)interrupted.add(source);
     interrupt();
   }
   ready=available;
 }
 function valid(event){
   if(event.frame.session!==session||!ready)return false;
   if(session.visibilityState==="visible"&&tracked(event.frame))return true;
   update(false);
   return false;
 }
 function onStart(event){
   const source=event.inputSource;
   pressed.add(source);
   if(valid(event)){interrupted.delete(source);start(event)}
   else interrupted.add(source);
 }
 function onSelect(event){
   if(valid(event)&&!interrupted.has(event.inputSource))select(event);
 }
 function onEnd(event){
   const source=event.inputSource;
   if(valid(event)&&!interrupted.has(source))end(event);
   pressed.delete(source);interrupted.delete(source);
 }
 function onSources(event){
   for(const source of event.removed){
     pressed.delete(source);interrupted.add(source);remove(source);
   }
 }
 function onVisibility(){if(session.visibilityState!=="visible")update(false)}
 const listeners={selectstart:onStart,select:onSelect,selectend:onEnd,visibilitychange:onVisibility,inputsourceschange:onSources};
 for(const [type,listener] of Object.entries(listeners))session.addEventListener(type,listener);
 return {update,dispose(){
   for(const [type,listener] of Object.entries(listeners))session.removeEventListener(type,listener);
   pressed.clear();
 }};
}
