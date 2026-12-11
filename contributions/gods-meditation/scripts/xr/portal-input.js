// Doorways replace the current immersive document. The gesture which opens the
// browser's XR session may still be held during its first rendered frames.
export function createPortalInput(){
 let firstImage=null;
 let neutral=new WeakSet(),starts=new WeakMap();
 function available(now){return firstImage!==null&&now-firstImage>=400}
 return {
   rendered(now){firstImage??=now},
   sample(input,pressed){if(!pressed)neutral.add(input)},
   start(input,target,now){
     starts.delete(input);
     // Event-only system pointers have no continuously observable release.
     // They still need a fresh native selectstart after the first-frame guard.
     const eventOnly=input.targetRayMode==="transient-pointer"||(!input.hand&&!input.gamepad?.buttons?.length);
     if(target&&available(now)&&(neutral.has(input)||eventOnly))
       starts.set(input,target);
   },
   select(input,target){const accepted=starts.get(input)===target;starts.delete(input);return accepted},
   pinch(input,now){return available(now)&&neutral.has(input)},
   remove(input){neutral.delete(input);starts.delete(input)},
   reset(){firstImage=null;neutral=new WeakSet();starts=new WeakMap()}
 };
}
