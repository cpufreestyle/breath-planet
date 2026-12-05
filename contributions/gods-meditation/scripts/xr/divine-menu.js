import {CanvasTexture, DoubleSide, Mesh, MeshBasicMaterial, PlaneGeometry} from "three";

const modes=[
 ["grab","拎起来","看向居民或物件，捏住并移动，松手放下"],
 ["palm","如来神掌","看向一栋楼，张开手掌再向下轻拍"],
 ["spring","弹簧大楼","瞄准大楼后捏一下，看它弹起来"],
 ["parade","失重巡游","选中居民或物件，捏一下发起巡游"]
];

// This strip belongs to the island anchor. It has no hit area or opaque backplate.
export function divineMenu(stage,label,onToggle,onMode,onUndo,onChallenge){
 let opened=false,mode="grab",previous="",opacity=1;
 const canvas=document.createElement("canvas");canvas.width=1024;canvas.height=160;
 const ctx=canvas.getContext("2d"),map=new CanvasTexture(canvas);
 const hint=new Mesh(new PlaneGeometry(.99,.155),new MeshBasicMaterial({map,side:DoubleSide,transparent:true,depthTest:false,depthWrite:false}));
 hint.renderOrder=10000;hint.position.set(0,.18,.28);stage.add(hint);
 const put=(button,x,y)=>{button.mesh.position.set(x,y,.28);return button};
 const toggle=put(label("神掌游乐",0,()=>onToggle(!opened)),0,.62);
 const choices=modes.map(([id,title],index)=>put(label(title,0,()=>onMode(id)),(index-1.5)*.24,.46));
 const undo=put(label("撤销上一步",0,onUndo),.36,.32);
 const challenge=put(label("片场挑战",0,onChallenge),-.36,.32);
 const always=new Set([toggle.mesh]),actions=new Set([...choices.map(x=>x.mesh),undo.mesh,challenge.mesh]);
 function select(id){
   mode=id;
   choices.forEach((b,i)=>b.rename((modes[i][0]===mode?"✓ ":"")+modes[i][1]));
 }
 function status(detail="",device=""){
   if(!opened)return;
   const line=detail||modes.find(m=>m[0]===mode)[2];
   const key=device+"|"+line;if(previous===key)return;previous=key;
   ctx.clearRect(0,0,canvas.width,canvas.height);ctx.textAlign="center";ctx.textBaseline="middle";
   ctx.lineJoin="round";ctx.lineWidth=7;ctx.strokeStyle="#153134";
   function write(value,y,font,color){ctx.font=font;ctx.strokeText(value,512,y,1000);ctx.fillStyle=color;ctx.fillText(value,512,y,1000)}
   write(line,54,"600 47px sans-serif","#fff0cc");
   if(device)write(device,113,"400 32px sans-serif","#e6fff1");
   map.needsUpdate=true;
 }
 function show(value,locked,park,controls){
   if(value!==opened){opened=value;toggle.rename(opened?"回到猫岛菜单":"神掌游乐");previous="";revealAction(false,true)}
   toggle.mesh.visible=locked&&!park;
   for(const {mesh} of controls){
     if(always.has(mesh))continue;
     mesh.visible=actions.has(mesh)?opened:!opened;
   }
   hint.visible=opened;
 }
 function revealAction(active,focused){
   // Make room to watch the landing. Pointing back at a tool restores it at once.
   const target=active&&!focused ? .16 : 1;
   opacity=focused?1:opacity+(target-opacity)*.32;
   if(Math.abs(opacity-target)<.01)opacity=target;
   for(const mesh of actions)mesh.material.opacity=opacity;
   toggle.mesh.material.opacity=opacity;
   hint.material.opacity=opacity;
 }
 return {show,select,status,revealAction,challenge:title=>challenge.rename(title),get opened(){return opened},dispose(){hint.removeFromParent();hint.material.dispose();hint.geometry.dispose();map.dispose()}};
}
