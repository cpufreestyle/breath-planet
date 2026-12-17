import * as T from 'three';
import {GUEST_GAMES} from './guest-games.js';

// Bake four chase phases. Only the currently visible panel is drawn in MR.
export function marquees(out){
 const face=new T.PlaneGeometry(1,1);
 for(const {id,title,accent} of GUEST_GAMES)for(let phase=0;phase<4;phase++){
  const canvas=document.createElement('canvas');canvas.width=512;canvas.height=128;
  const c=canvas.getContext('2d');
  function panel(x,y,w,h,r,color){
   c.fillStyle=color;c.beginPath();c.roundRect(x,y,w,h,r);c.fill();
  }
  panel(1,1,510,126,32,'#352522');
  panel(4,4,504,120,29,'#dba368');
  const enamel=c.createLinearGradient(0,8,0,120);
  enamel.addColorStop(0,'#26424b');enamel.addColorStop(1,'#0c1b27');
  panel(7,7,498,114,26,enamel);
  panel(307,35,173,58,21,accent);
  c.textAlign='center';c.textBaseline='middle';
  c.fillStyle='#fff1d2';c.font='bold 51px "Microsoft YaHei",sans-serif';
  c.fillText(title,164,66,260);
  c.fillStyle='#142830';c.font='bold 35px "Microsoft YaHei",sans-serif';
  c.fillText('捏合进入',393,66,154);
  // Clockwise perimeter, with a warm afterglow behind each bright bulb.
  for(let j=0;j<44;j++){
   const side=j%22, row=j<22;
   const x=side<19?40+24*side:490;
   const y=side<19?19:38+26*(side-19);
   const f=(phase-j+44)%4;
   c.beginPath();c.arc(row?x:512-x,row?y:128-y,f===0?6:4,0,Math.PI*2);
   c.shadowBlur=f===0?12:0;c.shadowColor='#ffb340';
   c.fillStyle=['#fffde6','#ffd676','#b07841','#775237'][f];c.fill();
  }
  const map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace;
  const sign=new T.Mesh(face,new T.MeshBasicMaterial({map,alphaTest:.45}));
  sign.name='sign_'+id+'_'+phase;sign.position.y=-200;out.add(sign);
 }
}
