import {CanvasTexture,DoubleSide,Mesh,MeshBasicMaterial,PlaneGeometry} from "three";
import {makeClerk} from "./court-clerk.js";

const toys=[["grab","拎起来","看向居民或物件，捏住移动，松手放下"],["palm","如来神掌","看向一栋楼，张开手掌再向下轻拍"],["spring","弹簧大楼","瞄准大楼后捏一下，看它弹起来"],["parade","失重巡游","选中居民或物件，捏一下发起巡游"]];
export const cases=[["wind","逆风送信","看向居民或物件，捏一下开案"],["orbit","失重听证","看向居民，捏一下请他上秤"],["bell","钟楼还债","看向一栋楼，捏一下传钟"]];

// Reuse the same physical buttons across pages to keep the island uncluttered.
export function divineMenu(stage,label,onToggle,onMode,onUndo,onChallenge,court){
 const clerk=makeClerk(stage);
 let opened=false,page="play",mode="grab",previous="",opacity=1,choices=null,challengeName="片场挑战",reply="",part=0;
 const canvas=document.createElement("canvas");canvas.width=1024;canvas.height=160;
 const ctx=canvas.getContext("2d"),map=new CanvasTexture(canvas);
 const hint=new Mesh(new PlaneGeometry(.99,.155),new MeshBasicMaterial({map,side:DoubleSide,transparent:true,depthTest:false,depthWrite:false}));
 hint.renderOrder=10000;hint.position.set(0,.18,.28);stage.add(hint);
 const buttons=[],actions=[],owned=new Set(),captions=[];
 // Slots are allocated once; changing a page never creates another pick target.
 for(let i=0;i<9;i++){
   const button=label("",0,()=>actions[i]?.());
   button.mesh.userData.fingerButton=true;owned.add(button.mesh);buttons.push(button);
 }
 function put(i,title,x,y,act){
   const b=buttons[i];b.mesh.position.set(x,y,.28);actions[i]=act;
   if(captions[i]!==title){captions[i]=title;b.rename(title)}
 }
 function layout(){
   actions.fill(null);
   if(!opened){put(0,"神掌游乐",0,.62,()=>onToggle(true));return}
   if(page==="play"){
     put(0,"回到猫岛菜单",0,.62,()=>onToggle(false));
     toys.forEach(([id,title],i)=>put(i+1,(mode===id?"✓ ":"")+title,(i-1.5)*.24,.46,()=>onMode(id)));
     put(5,challengeName,-.36,.32,onChallenge);put(6,"天庭值班",0,.32,()=>court.page("court"));put(7,"撤销上一步",.36,.32,onUndo);
   }else if(page==="court"){
     put(0,"返回游乐",-.32,.62,()=>court.page("play"));put(8,"召见仆人",.32,.62,()=>court.page("steward"));
     cases.forEach(([id,title],i)=>put(i+1,(mode===id?"✓ ":"")+title,(i-1)*.30,.46,()=>onMode(id)));
     if(choices){put(5,choices.press,-.30,.32,()=>court.decide("press"));put(6,choices.pardon,0,.32,()=>court.decide("pardon"))}
     put(7,"撤销",.30,.32,onUndo);
   }else{
     put(0,"回到值班",-.32,.62,()=>court.page("court"));put(8,"退场写口谕",.32,.62,court.setup);
     put(1,"代我开案",-.30,.46,()=>court.ask("替我开一场新案"));
     put(2,"问案情",0,.46,()=>court.ask("现在案情怎样？"));
     put(3,"替我宽赦",.30,.46,()=>court.ask("替我宽赦"));
     put(5,"说句口谕",-.30,.32,court.speak);put(6,"交给仆人",0,.32,court.sendDraft);
     put(7,"翻阅回话",.30,.32,()=>{part=(part+1)%Math.max(1,Math.ceil(Array.from(reply).length/40));previous=""});
   }
 }
 function setPage(next){page=next;previous="";revealAction(false,true);layout()}
 function select(id){mode=id;layout()}
 function status(detail="",device=""){
   if(!opened)return;
   const suggestion=[...toys,...cases].find(m=>m[0]===mode);
   let line=detail||suggestion?.[2]||"",secondary=device,third="";
   if(page==="steward"){
     const letters=Array.from(reply||"仆人候命。可以问案情，也可以让我代你开案。");
     const pages=Math.ceil(letters.length/40);part=Math.min(part,pages-1);
     line=letters.slice(part*40,part*40+20).join("");secondary=letters.slice(part*40+20,part*40+40).join("");
     third=device+(pages>1?` · ${part+1}/${pages}`:"");
   }
   const key=[line,secondary,third].join("|");if(previous===key)return;previous=key;
   ctx.clearRect(0,0,1024,160);ctx.textAlign="center";ctx.textBaseline="middle";ctx.lineJoin="round";ctx.lineWidth=7;ctx.strokeStyle="#153134";
   function write(value,y,font,color){ctx.font=font;ctx.strokeText(value,512,y,1000);ctx.fillStyle=color;ctx.fillText(value,512,y,1000)}
   write(line,third?36:54,"600 45px sans-serif","#fff0cc");
   if(secondary)write(secondary,third?88:113,third?"42px sans-serif":"34px sans-serif","#e6fff1");
   if(third)write(third,135,"28px sans-serif","#d3e9e2");
   map.needsUpdate=true;
 }
 function show(value,locked,park,controls){
   if(value!==opened){opened=value;if(!value)page="play";previous="";revealAction(false,true);layout()}
   for(const {mesh} of controls)if(!owned.has(mesh))mesh.visible=!opened;
   buttons.forEach((b,i)=>{b.mesh.visible=locked&&!park&&!!actions[i]});
   hint.visible=opened;
   if(!opened||page==="play")clerk.tick(false,0,false);
 }
 function revealAction(active,focused){
   const target=active&&!focused ? .16 : 1;
   opacity=focused?1:opacity+(target-opacity)*.32;
   if(Math.abs(opacity-target)<.01)opacity=target;
   for(const b of buttons)b.mesh.material.opacity=opacity;
   hint.material.opacity=opacity;
 }
 layout();
 return {show,select,status,revealAction,setPage,clerk:clerk.tick,get page(){return page},get opened(){return opened},
   choices(value){if(choices?.press===value?.press&&choices?.pardon===value?.pardon)return;choices=value;layout()},
   reply(text){reply=text;part=0;previous=""},
   challenge(title){challengeName=title;layout()},
   dispose(){clerk.dispose();hint.removeFromParent();hint.material.dispose();hint.geometry.dispose();map.dispose()}};
}
