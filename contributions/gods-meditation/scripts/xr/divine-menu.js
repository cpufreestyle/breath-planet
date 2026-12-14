import {CanvasTexture,DoubleSide,Mesh,MeshBasicMaterial,PlaneGeometry,SRGBColorSpace} from "three";

export function divineMenu(stage,label,onToggle,onReset){
 const toggle=label("如来神掌",-.15,()=>onToggle(!opened));
 const reset=label("重置效果",.15,onReset);
 for(const button of [toggle,reset]){
   button.mesh.position.set(button===toggle?-.15:.15,.76,.22);
   button.mesh.rotation.x=.18;
   button.mesh.userData.fingerButton=true;
 }
 const canvas=document.createElement("canvas");canvas.width=1024;canvas.height=160;
 const ctx=canvas.getContext("2d"),map=new CanvasTexture(canvas);map.colorSpace=SRGBColorSpace;
 const hint=new Mesh(new PlaneGeometry(.99,.155),new MeshBasicMaterial({map,side:DoubleSide,transparent:true,depthTest:false,depthWrite:false,toneMapped:false}));
 hint.renderOrder=10000;hint.position.set(0,.61,.22);hint.rotation.x=.18;stage.add(hint);
 let opened=false,previous="";
 function status(detail="",device=""){
   const line=detail||"摊平手掌，静稳 3 秒后向下拍";
   const key=line+"|"+device;
   if(previous===key)return;
   previous=key;
   ctx.clearRect(0,0,1024,160);ctx.textAlign="center";ctx.textBaseline="middle";ctx.lineJoin="round";ctx.lineWidth=7;ctx.strokeStyle="#153134";
   function write(value,y,font,color){ctx.font=font;ctx.strokeText(value,512,y,1000);ctx.fillStyle=color;ctx.fillText(value,512,y,1000)}
   write(line,device?55:80,"600 45px sans-serif","#fff1d5");
   if(device)write(device,113,"34px sans-serif","#e6fff1");
   map.needsUpdate=true;
 }
 function show(value,locked,park,controls){
   if(value!==opened){opened=value;toggle.rename(opened?"返回猫岛":"如来神掌")}
   for(const {mesh} of controls){
     if(mesh===toggle.mesh)mesh.visible=locked&&!park;
     else if(mesh===reset.mesh)mesh.visible=opened&&locked&&!park;
     else mesh.visible=!opened&&!mesh.userData.menuHidden;
   }
   hint.visible=opened&&locked&&!park;
 }
 return {show,status,get opened(){return opened},
   dispose(){hint.removeFromParent();hint.material.dispose();hint.geometry.dispose();map.dispose()}};
}
