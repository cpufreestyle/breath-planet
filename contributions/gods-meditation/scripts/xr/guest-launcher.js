import {GUEST_GAMES,guestGameURL} from "./guest-games.js";

const params=new URLSearchParams(location.search);
const game=GUEST_GAMES.find(entry=>entry.id===params.get("game"));
const experience=document.getElementById("experience");
const message=document.getElementById("message");
const back=new URL("/xr/cat-city/index.html",location.origin);
back.searchParams.set("entry","island");
back.searchParams.set("mode","mr");
back.searchParams.set("guest-return","1");
for(const [key,value] of [["from","creation"],["villa","1"]]){
  if(params.get(key)===value)back.searchParams.set(key,value);
}
document.getElementById("return").href=back.href;

if(game && game.id!=="ink"){
  location.replace(guestGameURL(game).href);
}else{
  try{
    const {startInkRidge}=await import("./ink-ridge.js");
    startInkRidge(experience,{onExit:()=>location.replace(back.href),focusVR:true});
    document.getElementById("guest-recovery").hidden=true;
  }catch{
    message.textContent="墨岭四景载入失败。";
    document.getElementById("retry").hidden=false;
  }
}
