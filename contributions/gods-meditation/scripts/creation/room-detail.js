import * as T from "three";
import {mergeGeometries} from "three/examples/jsm/utils/BufferGeometryUtils.js";

// Prepared once, in short slices after a room is entered. All coordinates share the miniature room's
// scale; the seated owner expands the room to human scale without editing it.
export function* prepareRoomDetail(){
 const group=new T.Group(),batches=new Map(),matrix=new T.Matrix4(),rotation=new T.Quaternion();
 let seed=407;const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 function* texture(kind){
   const canvas=document.createElement("canvas");canvas.width=canvas.height=128;const c=canvas.getContext("2d");
   c.fillStyle="#e7e1d5";c.fillRect(0,0,128,128);
   for(let i=0;i<750;i++){
     c.globalAlpha=.025+random()*.075;c.strokeStyle=i%2?"#534b42":"#ffffff";c.lineWidth=.4+random()*.6;
     const x=random()*128,y=random()*128;c.beginPath();c.moveTo(x,y);
     if(kind==="wood")c.bezierCurveTo(x+20,y+random()*3,x+54,y-2,x+90,y);
     else if(kind==="cloth"){c.moveTo(i%128,0);c.lineTo(i%128,128);if(i%2){c.moveTo(0,i%128);c.lineTo(128,i%128)}}
     else c.lineTo(x+random()*3,y+random()*2);
     c.stroke();if(i%24===23)yield;
   }
   c.globalAlpha=1;const map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace;map.wrapS=map.wrapT=T.RepeatWrapping;yield map;return map;
 }
 const mats={
   wood:new T.MeshStandardMaterial({map:yield* texture("wood"),vertexColors:true,roughness:.86}),
   plaster:new T.MeshStandardMaterial({map:yield* texture("plaster"),vertexColors:true,roughness:1}),
   cloth:new T.MeshStandardMaterial({map:yield* texture("cloth"),vertexColors:true,roughness:1}),
   solid:new T.MeshStandardMaterial({vertexColors:true,roughness:.76}),
   linen:new T.MeshStandardMaterial({map:yield* texture("cloth"),vertexColors:true,roughness:1,transparent:true,opacity:.82,side:T.DoubleSide})
 };
 const cube=new T.BoxGeometry(),cylinder=new T.CylinderGeometry(.5,.5,1,12),sphere=new T.SphereGeometry(.5,10,7);
 function shape(base,kind,color,x,y,z,w,h,d,rz=0,ry=0){
   const g=base.clone().toNonIndexed();rotation.setFromEuler(new T.Euler(0,ry,rz));matrix.compose(new T.Vector3(x,y,z),rotation,new T.Vector3(w,h,d));g.applyMatrix4(matrix);
   const count=g.attributes.position.count,c=new T.Color(color),colors=new Float32Array(count*3);
   for(let i=0;i<count;i++)colors.set([c.r,c.g,c.b],i*3);g.setAttribute("color",new T.BufferAttribute(colors,3));
   if(!batches.has(kind))batches.set(kind,[]);batches.get(kind).push(g);
 }
 const box=(kind,c,x,y,z,w,h,d,rz=0,ry=0)=>shape(cube,kind,c,x,y,z,w,h,d,rz,ry);
 const pot=(c,x,y,z,w,h)=>shape(cylinder,"solid",c,x,y,z,w,h,w);
 // Warm plaster enclosure, dark timber junctions and quiet wainscot rhythm.
 box("plaster",0xd6c5a7,.84,.385,0,.055,.77,1.18);
 box("plaster",0xcbb99c,0,.385,.57,1.72,.77,.055);
 box("plaster",0xe6d8bf,0,.754,0,1.74,.045,1.18);
 for(const z of [-.44,-.20,.04,.28,.52])box("wood",0x786452,0,.722,z,1.70,.032,.024);
 for(const x of [-.795,.808]){
   box("wood",0x7d6956,x,.067,0,.018,.068,1.13);
   box("wood",0xb59e7c,x,.244,0,.018,.014,1.13);
   for(const z of [-.43,.02,.47])box("wood",0xc3ac87,x,.15,z,.018,.14,.015);
 }
 box("wood",0x89735c,0,.068,.535,1.65,.07,.018);
 yield;
 // Flat woven rug beside the chair, bounded stripes rather than a noisy print.
 box("cloth",0x8eaaa0,.09,.038,.25,.91,.005,.44);
 for(const z of [.052,.075,.425,.447])box("cloth",0xd8caa5,.09,.041,z,.88,.0015,.008);
 for(const x of [-.365,.545])for(let i=0;i<21;i++)box("cloth",0xb7b5a0,x,.039,.06+i*.019,.026,.002,.003);
 yield;
 // Window curtains stay at the edges so the user's own lamp remains central.
 box("wood",0x75614c,0,.672,-.468,1.32,.014,.018);
 for(const side of [-1,1])for(let i=0;i<7;i++){
   const x=side*(.51+i*.019);
   shape(cylinder,"linen",i%2?0xe1d7be:0xe8ddc5,x,.452,-.462+(i%2)*.004,.028,.405,.021);
 }
 // A small original neighbourhood sits behind the existing mullions and street
 // lamp. The old window board stays intact; all these pieces belong to seating.
 const skyCanvas=document.createElement("canvas");skyCanvas.width=256;skyCanvas.height=128;
 const sc=skyCanvas.getContext("2d"),skyWash=sc.createLinearGradient(0,0,0,128);
 skyWash.addColorStop(0,"#8aafb8");skyWash.addColorStop(.64,"#d6d8ba");skyWash.addColorStop(1,"#e9c49b");sc.fillStyle=skyWash;sc.fillRect(0,0,256,128);
 sc.fillStyle="rgba(255,242,213,.46)";
 for(const [x,y,w,h] of [[37,22,45,7],[125,31,64,9],[214,17,29,5]]){sc.beginPath();sc.ellipse(x,y,w,h,0,0,Math.PI*2);sc.fill()}
 const skyTexture=new T.CanvasTexture(skyCanvas);skyTexture.colorSpace=T.SRGBColorSpace;
 const windowSky=new T.Mesh(new T.PlaneGeometry(.98,.34),new T.MeshBasicMaterial({map:skyTexture}));
 windowSky.position.set(0,.45,-.579);group.add(windowSky);
 for(let i=0;i<7;i++){
   const x=-.422+i*.135,h=[.095,.147,.115,.172,.128,.10,.148][i],y=.282+h/2;
   box("solid",[0xa7aaa0,0xb7ad98,0xb1b6a3,0xa2a99b,0xc1ac94,0xa9b6a9,0xb6ad98][i],x,y,-.573,.118,h,.007);
   box("solid",0x7f8d87,x,.282+h+.004,-.571,.126,.012,.008);
   for(let row=0;row<2;row++)for(let col=0;col<3;col++){
     box("solid",(row+col+i)%4?0x738c87:0xd5bf8f,x-.035+col*.035,.306+row*.038,-.567,.018,.025,.004);
   }
 }
 for(const [x,y,w] of [[-.44,.398,.13],[-.30,.366,.15],[-.18,.354,.10],[.43,.396,.12]]){
   box("solid",0x7d8972,x,y-.043,-.562,.008,.09,.005);
   for(let i=0;i<3;i++)shape(sphere,"solid",i%2?0x92a184:0x748f7c,x+(i-1)*w*.24,y+(i%2)*.02,-.558,w*.62,.08,.009);
 }
 yield;
 // A shallow left-wall shelf: paper, a ceramic vessel, one small framed print.
 for(const y of [.31,.54]){
   box("wood",0x997b59,-.714,y,-.06,.17,.018,.56);
   for(const z of [-.25,.12])box("wood",0x6c5a47,-.762,y-.035,z,.054,.065,.017);
 }
 for(let i=0;i<5;i++)box("cloth",[0x697e76,0xc1ad85,0x8e7466,0xb6b49a,0x496b6c][i],-.71,.371,-.22+i*.029,.085,.105-i*.006,.024,0,0);
 pot(0xb39a7c,-.71,.588,.08,.075,.078);pot(0x6e8173,-.705,.576,-.17,.06,.053);
 yield;
 // Right wall art: a timber-framed ink landscape, and a low reading cabinet.
 box("wood",0x6d5947,.803,.472,-.10,.017,.265,.34);
 box("cloth",0xe0d5bc,.792,.472,-.10,.006,.239,.313);
 for(let i=0;i<13;i++){
   const z=-.238+i*.022,h=.03+.025*Math.sin(i*.8)+random()*.018;
   box("solid",0x7d9588,.787,.435+h/2,z,.003,h,.024);
 }
 box("solid",0xc6a478,.784,.537,-.02,.003,.035,.035);
 box("wood",0x927654,.675,.146,.27,.23,.22,.43);
 box("wood",0xad8d66,.675,.266,.27,.25,.022,.45);
 for(const z of [.17,.37]){box("wood",0x7d654c,.554,.148,z,.008,.177,.18);pot(0x544f41,.545,.151,z,.016,.016)}
 yield;
 // Tea tray on the existing table: restrained scale, keeps edited object clear.
 box("wood",0x6a5542,.12,.348,-.16,.19,.014,.13,0,.1);
 for(const z of [-.195,-.12]){pot(0xd5cfb8,.13,.365,z,.039,.026);pot(0x6c6352,.13,.379,z,.027,.002)}
 box("cloth",0xc4b395,-.32,.351,-.15,.11,.009,.14,0,-.14);
 yield;
 // A floor plant adds layered silhouettes beside the window, away from the seat.
 pot(0xa78665,.58,.097,-.33,.13,.125);pot(0x514e3c,.58,.164,-.33,.115,.01);
 for(let i=0;i<11;i++){
   yield;
   const a=i*2.4,h=.13+random()*.11,x=.58+Math.sin(a)*.065,z=-.33+Math.cos(a)*.055;
   box("solid",0x63755a,(x+.58)/2,.16+h*.36,(z-.33)/2,.005,h*.8,.005,-Math.sin(a)*.22);
   shape(sphere,"solid",i%2?0x7c9877:0x4e735d,x,.16+h*.72,z,.055,h,.025,Math.sin(a)*.45,a);
 }
 yield;
 // Folded throw and cushion behind the viewer remain visible when looking back.
 box("wood",0x8b7356,-.34,.11,.444,.47,.15,.17);
 box("cloth",0xb6ac8b,-.34,.197,.444,.46,.035,.175);
 shape(sphere,"cloth",0x748d81,-.4,.239,.438,.18,.068,.14,.08);
 for(let i=0;i<4;i++)box("cloth",i%2?0xc8bfa3:0xa89d80,-.15+i*.017,.212,.45,.022,.034,.17);
 yield;
 // All small solids are merged by material: five batches, not one draw per book.
 for(const [key,parts] of batches){yield;const geometry=mergeGeometries(parts);parts.forEach(g=>g.dispose());group.add(new T.Mesh(geometry,mats[key]))}
 cube.dispose();cylinder.dispose();sphere.dispose();
 yield;
 // Window light and contact shadows share one tiny atlas and one merged draw.
 // This provides depth without shadow maps, lights, or external image files.
 const light=document.createElement("canvas");light.width=512;light.height=256;const ctx=light.getContext("2d");
 const wash=ctx.createRadialGradient(126,100,15,126,100,145);wash.addColorStop(0,"rgba(255,222,154,.32)");wash.addColorStop(1,"rgba(255,222,154,0)");ctx.fillStyle=wash;ctx.fillRect(0,0,256,256);
 ctx.fillStyle="rgba(255,230,176,.28)";
 for(let row=0;row<2;row++)for(let col=0;col<4;col++){
   const x=39+col*43,y=32+row*77;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+36,y);ctx.lineTo(x+64,y+64);ctx.lineTo(x+23,y+64);ctx.closePath();ctx.fill();
 }
 const shadow=ctx.createRadialGradient(384,128,5,384,128,116);shadow.addColorStop(0,"rgba(44,36,27,.34)");shadow.addColorStop(.45,"rgba(44,36,27,.18)");shadow.addColorStop(1,"rgba(44,36,27,0)");ctx.fillStyle=shadow;ctx.fillRect(256,0,256,256);
 const glow=new T.CanvasTexture(light);glow.colorSpace=T.SRGBColorSpace;yield glow;
 const decals=[];
 function decal(x,y,z,w,d,isShadow=true,down=false){
   const g=new T.PlaneGeometry(w,d),uv=g.attributes.uv;
   for(let i=0;i<uv.count;i++)uv.setX(i,(uv.getX(i)*.496)+.002+(isShadow?.5:0));
   g.rotateX(down?Math.PI/2:-Math.PI/2);g.translate(x,y,z);decals.push(g);
 }
 decal(-.18,.043,.04,.95,.82,false);
 decal(-.12,.344,-.18,.33,.22);decal(.12,.344,-.16,.25,.17);decal(-.32,.344,-.15,.16,.19);
 decal(.58,.0357,-.33,.22,.19);decal(.36,.044,.22,.37,.30);
 for(const z of [-.44,-.20,.04,.28,.52])decal(0,.7311,z,1.68,.095,true,true);
 for(const y of [.3005,.5305])decal(-.714,y,-.06,.17,.55,true,true);
 const lightGeometry=mergeGeometries(decals);decals.forEach(g=>g.dispose());
 group.add(new T.Mesh(lightGeometry,new T.MeshBasicMaterial({map:glow,transparent:true,opacity:.68,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1})));
 group.name="seated-room-detail";group.userData={materialBatches:batches.size,generatedTextures:6,drawCalls:7};return group;
}
