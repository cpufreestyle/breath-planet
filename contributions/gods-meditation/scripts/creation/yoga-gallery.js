import * as T from "three";
import {landscapes} from "./landscapes.js";

export const yogaScenes={room:"窗边卧室",...landscapes};

function timber(parent,size,position,color){
 const mesh=new T.Mesh(new T.BoxGeometry(...size),new T.MeshStandardMaterial({color,roughness:.93}));
 mesh.position.set(...position);parent.add(mesh);return mesh;
}
function plaque(parent,title,width,height){
 const canvas=document.createElement("canvas");canvas.width=512;canvas.height=300;
 const ctx=canvas.getContext("2d"),texture=new T.CanvasTexture(canvas);
 texture.colorSpace=T.SRGBColorSpace;
 const mesh=new T.Mesh(new T.PlaneGeometry(width,height),new T.MeshBasicMaterial({map:texture,toneMapped:false}));
 function paint(image,index=0){
   ctx.fillStyle="#30524e";ctx.fillRect(0,0,512,300);
   if(image)ctx.drawImage(image,index%4*320,Math.floor(index/4)*180,320,180,9,8,494,211);
   ctx.fillStyle="#fff1cd";ctx.font="bold 48px sans-serif";ctx.textAlign="center";
   ctx.fillText(title,256,image?277:170,480);texture.needsUpdate=true;
 }
 paint();parent.add(mesh);return {mesh,paint};
}
function dispose(group){
 group.removeFromParent();
 group.traverse(o=>{o.geometry?.dispose();o.material?.map?.dispose();o.material?.dispose()});
}
export function yogaExterior(){
 const root=new T.Group();root.name="海边瑜伽冥想屋";
 timber(root,[14,.7,9],[0,0,0],0xa57c52);
 for(const x of [-5.7,5.7])for(const z of [-3.3,3.3])timber(root,[.6,6,.6],[x,3,z],0x855a3c);
 timber(root,[12,5.5,.4],[0,3,-3.3],0xe4cc9c);
 const roof=timber(root,[15,.8,10],[0,6.7,0],0x53867c);roof.rotation.x=-.08;
 const {mesh}=plaque(root,"瑜伽冥想屋",12,4.1);mesh.position.set(0,3.65,3.66);
 return {root,face:mesh,dispose:()=>dispose(root)};
}
// Positions are in exhibition-print coordinates, shared by the art and its pick surfaces.
const prints=[
 ["room",82,181,150,188],["spring",90,414,169,99],["camp",282,395,129,134],
 ["forest",274,164,173,186],["shore",493,145,401,228],["waves",476,420,227,113],
 ["deep",737,417,141,137],["stars",945,132,212,155],["aurora",1190,142,191,104],
 ["citynight",940,354,272,160],["fireworks",1242,317,127,184]
];
export const islandGuideAvailable=()=>location.origin==="http://127.0.0.1:18743";
const paperW=1500,paperH=650,wallWidth=6,wallHeight=2.6,wallZ=-.75;
export const trailKeys=["shore","forest","stars"];
export function yogaGallery(invalidate, bedroom=false){
 const group=new T.Group(),targets=[];
 const sheet=document.createElement("canvas");sheet.width=3000;sheet.height=1300;
 const ctx=sheet.getContext("2d");ctx.scale(2,2);
 const map=new T.CanvasTexture(sheet);map.colorSpace=T.SRGBColorSpace;
 const wall=new T.Mesh(new T.PlaneGeometry(wallWidth,wallHeight),new T.MeshBasicMaterial({map,toneMapped:false,transparent:bedroom,alphaTest:bedroom?.1:0}));
 wall.position.set(0,.16,wallZ);group.add(wall);
 if(!bedroom)timber(group,[7,.08,4.5],[0,-1.18,1.3],0x9d785b);
 const photos=new Image(),keys=Object.keys(yogaScenes);
 let disposed=false,stamps=new Set(),focused=null,postcard=false,dirty=false;
 function text(str,x,y,font,color){
   ctx.font=font;ctx.fillStyle=color;ctx.fillText(str,x,y);
 }
 function draw(){
   dirty=false;
   const light=ctx.createLinearGradient(0,0,1470,600);
   light.addColorStop(0,"#ddcbb5");light.addColorStop(.27,"#f3e8d7");light.addColorStop(.68,"#eee0cd");light.addColorStop(1,"#c8b7a5");
   ctx.clearRect(0,0,paperW,paperH);
   if(!bedroom){ctx.fillStyle=light;ctx.fillRect(0,0,paperW,paperH)}
   text("海岸来信",82,105,"500 52px serif","#322f29");
   text("窗边、潮间与夜空的摄影展",295,100,"20px serif","#655a49");
   if(!bedroom&&islandGuideAvailable())text("游览手记  ↗",1040,85,"22px sans-serif","#554b40");
   if(!bedroom)text("←  回猫岛",1245,85,"22px sans-serif","#554b40");
   for(const [key,x,y,w,h] of prints){
     ctx.save();ctx.shadowColor="#46342268";ctx.shadowBlur=13;ctx.shadowOffsetX=4;ctx.shadowOffsetY=8;
     ctx.fillStyle="#594b40";ctx.fillRect(x-2,y-2,w+4,h+4);ctx.restore();
     ctx.fillStyle="#fff9ec";ctx.fillRect(x,y,w,h);
     const margin=w>280?9:6,iw=w-margin*2,ih=h-margin*2;
     if(photos.naturalWidth){
       const i=keys.indexOf(key),sx=(i%4)*320,sy=Math.floor(i/4)*180;
       const sw=Math.min(320,180*iw/ih),sh=Math.min(180,320*ih/iw);
       ctx.drawImage(photos,sx+(320-sw)/2,sy+(180-sh)/2,sw,sh,x+margin,y+margin,iw,ih);
     }
     if(key==="shore"&&postcard){
       ctx.fillStyle="#f5ebd6";ctx.fillRect(x+margin,y+margin,iw,ih);
       text("寄自海边",x+30,y+52,"30px serif","#624f3d");
       text("纸船靠岸了。",x+30,y+103,"24px serif","#3d4f49");
       text("林间的萤火，成了夜里的三颗星。",x+30,y+142,"20px serif","#3d4f49");
       text("轻点翻回照片  ↗",x+30,y+192,"16px serif","#776550");
     }
     text(yogaScenes[key],x,y+h+20,"17px serif","#3f382e");
     if(stamps.has(key))text("✧",x+w-17,y+h+21,"20px serif","#955331");
   }
   const done=trailKeys.filter(k=>stamps.has(k)).length;
   text(done===3?"拆阅海岸来信  ↗":"拾光手记   "+done+" / 3",84,602,"22px serif","#6e4937");
   const next=trailKeys.find(k=>!stamps.has(k));
   text(next?({shore:"去海边放下纸船",forest:"去林间唤来流萤",stars:"去夜空连起三星"})[next]+"   →":"再去听潮   →",344,602,"19px serif","#614e3c");
   map.needsUpdate=true;invalidate();
 }
 const pickMaterial=new T.MeshBasicMaterial({visible:false});
 function hit(key,x,y,w,h){
   const mesh=new T.Mesh(new T.PlaneGeometry(w*wallWidth/paperW,h*wallHeight/paperH),pickMaterial);
   mesh.position.set((x+w/2-paperW/2)*wallWidth/paperW,.16+(paperH/2-y-h/2)*wallHeight/paperH,wallZ+.006);
   mesh.userData.pick=key;group.add(mesh);targets.push(mesh);
 }
 for(const [key,x,y,w,h] of prints)hit("wall-"+key,x-4,y-4,w+8,h+31);
 if(!bedroom&&islandGuideAvailable())hit("guide",1022,38,183,79);
 if(!bedroom)hit("island",1222,38,196,79);hit("letter",73,563,247,75);hit("trail",326,563,301,75);
 const corners=[[-.5,-.5],[.5,-.5],[.5,.5],[-.5,.5]].map(([x,y])=>new T.Vector3(x,y,0));
 const outline=new T.LineLoop(new T.BufferGeometry().setFromPoints(corners),new T.LineBasicMaterial({color:0x946039}));
 outline.visible=false;group.add(outline);
 draw();photos.onload=()=>{if(!disposed)draw()};photos.src="nature/yoga-wall.jpg";
 return {group,targets,focus(key){
   if(focused===key)return;focused=key;
   const mesh=targets.find(t=>t.userData.pick===key);outline.visible=!!mesh;
   if(mesh){outline.position.copy(mesh.position);outline.position.z+=.002;
     outline.scale.set(mesh.geometry.parameters.width,mesh.geometry.parameters.height,1)}
   invalidate();
 },stamp(key){if(!stamps.has(key)){stamps.add(key);dirty=true;if(group.visible)draw()}},
 refresh(){if(dirty)draw()},
 flip(){postcard=!postcard;draw()},get flipped(){return postcard},
 dispose(){disposed=true;photos.onload=null;dispose(group)}};
}
