import {CanvasTexture, Mesh, MeshBasicMaterial, PlaneGeometry} from "three";

// A quiet stage label. It has no hit surface in the menu input list.
export function floatingLesson(stage){
 const canvas=document.createElement("canvas");canvas.width=1024;canvas.height=112;
 const ctx=canvas.getContext("2d"),texture=new CanvasTexture(canvas);
 const geometry=new PlaneGeometry(.64,.07);
 const material=new MeshBasicMaterial({map:texture,transparent:true,depthWrite:false,depthTest:false,toneMapped:false});
 const mesh=new Mesh(geometry,material);mesh.position.set(0,.73,.18);mesh.renderOrder=10001;stage.add(mesh);
 let last="";
 mesh.visible=false;
 return {mesh,show(text){
       mesh.visible=!!text;
       if(!text||text===last)return;
       last=text;
       ctx.clearRect(0,0,canvas.width,canvas.height);
       ctx.font="600 43px sans-serif";ctx.textAlign="center";ctx.textBaseline="middle";
       ctx.lineJoin="round";ctx.lineWidth=7;ctx.strokeStyle="#153235";ctx.fillStyle="#fff1d5";
       ctx.strokeText(text,512,56,980);ctx.fillText(text,512,56,980);texture.needsUpdate=true;
   },
   dispose(){mesh.removeFromParent();texture.dispose();material.dispose();geometry.dispose()}
 };
}
const prompts={place:"猫岛正在展开",placed:"单手捏住物体 · 双手捏合缩放 · 平掌稳住 3 秒后下拍",
 crossing:"正在准备乐园 · 点「取消渡海」可留在猫岛",retry:"乐园暂未就绪 · 点「重试渡海」再出发",
 park:"点「游乐设施」选项目 · 点「回到猫岛」返航",play:""};
export function islandLesson(stage){
 const label=floatingLesson(stage);
 let phase="",since=0;
 return {mesh:label.mesh,update(time,locked,harbor,playing){
   const next=!locked?"place":harbor==="loading"?"crossing":harbor==="retry"?"retry":harbor==="visiting"?"park":playing?"play":"placed";
   if(next!==phase){phase=next;since=time}
   const expired=(phase==="placed"||phase==="park")&&time-since>=6500;
   label.show(expired?"":prompts[phase]);
 },dispose:label.dispose};
}
