import {BoxGeometry, CanvasTexture, Group, Mesh, MeshBasicMaterial, PlaneGeometry, SRGBColorSpace} from "three";
import {GUEST_GAMES,guestGameURL} from "./guest-games.js";
export {GUEST_GAMES};

function cabinetArt(game) {
  const c=document.createElement("canvas"); c.width=512; c.height=620;
  const g=c.getContext("2d");
  g.fillStyle="#18363c";g.fillRect(0,0,512,620);
  g.fillStyle=game.accent;g.fillRect(12,12,488,6);
  g.textAlign="center";g.textBaseline="middle";g.fillStyle="#fff8e7";
  g.font="bold 90px sans-serif";g.fillText(game.title,256,90,472);
  const grad=g.createLinearGradient(0,155,0,435);
  grad.addColorStop(0,"#10212f");grad.addColorStop(1,"#294d53");g.fillStyle=grad;
  g.beginPath();g.roundRect(27,164,458,269,24);g.fill();
  g.save();g.beginPath();g.roundRect(27,164,458,269,24);g.clip();
  if(game.id==="ink"){
    for(const [y,col,f] of [[263,"#466568",.5],[313,"#749b91",1],[362,"#b1d1ad",1.6]]){
      g.fillStyle=col;g.beginPath();g.moveTo(20,440);
      for(let x=20;x<=500;x+=4)g.lineTo(x,y+Math.sin(x*.017+f)*28+Math.cos(x*.037+f)*13);
      g.lineTo(500,440);g.fill();
    }
    g.fillStyle="#f3dba2";g.beginPath();g.arc(377,226,21,0,Math.PI*2);g.fill();
  }else if(game.id==="star"){
    g.fillStyle=game.accent;g.beginPath();g.arc(252,291,52,0,2*Math.PI);g.fill();
    g.strokeStyle="#fff0c1";g.lineWidth=5;g.beginPath();g.ellipse(252,291,136,30,-.34,0,2*Math.PI);g.stroke();
    for(let i=0;i<24;i++)g.fillRect(42+i*97%421,181+i*61%227,3+i%3,3+i%3);
  }else{
    const colors=["#e6a7b9","#f8cd7d","#9bd7c0"];
    for(let y=0;y<3;y++)for(let x=0;x<5;x++){
      g.fillStyle=colors[(y===1?0:x+y)%3];g.beginPath();g.roundRect(82+72*x,196+66*y,53,51,16);g.fill();
      g.fillStyle="#ffebce";g.fillRect(92+72*x,204+66*y,17,5);
    }
  }
  g.restore();
  g.fillStyle=game.accent;g.font="bold 40px sans-serif";g.fillText(game.subtitle,256,485);
  g.fillStyle="#d4dfcf";g.fillRect(40,535,432,3);
  g.beginPath();g.arc(118,581,14,0,2*Math.PI);g.fill();
  for(let i=0;i<3;i++){g.fillStyle=i===2?game.accent:"#718b89";g.beginPath();g.arc(310+i*42,581,10,0,2*Math.PI);g.fill();}
  const texture=new CanvasTexture(c);texture.colorSpace=SRGBColorSpace;
  return texture;
}

export function createGuestCabinet(game){
  const root=new Group();root.name="arcade-"+game.id;
  const body=new Mesh(new BoxGeometry(1,1.3,.62),new MeshBasicMaterial({color:0x203d44}));
  body.position.y=.65;root.add(body);
  const face=new Mesh(new PlaneGeometry(.97,1.24),new MeshBasicMaterial({map:cabinetArt(game),toneMapped:false}));
  face.name="guest-"+game.id;face.position.set(0,.65,.314);root.add(face);
  return {root,face,dispose(){
    root.removeFromParent();body.geometry.dispose();body.material.dispose();face.geometry.dispose();face.material.map.dispose();face.material.dispose();
  }};
}

let leaving=false;
export async function openGuestGame(id,session){
  const game=GUEST_GAMES.find(game=>game.id===id);
  if(leaving||!game)return;
  leaving=true;
  try{
    if(session)await session.end().catch(()=>{});
    location.assign(guestGameURL(game).href);
  }finally{leaving=false}
}
