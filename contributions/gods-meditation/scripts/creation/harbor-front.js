import * as T from "three";

// Sixteen independent, mipmapped elevations share one atlas. Window groups,
// lintels and balconies keep a readable rhythm on the opposite shore.
function facadeAtlas(random){
 const size=512,tile=128;
 const canvas=document.createElement("canvas");canvas.width=canvas.height=size;
 const ctx=canvas.getContext("2d",{alpha:false}),occupied=[];
 const lights=["#beb392","#b7bdb2","#d1b18a","#91a7a9","#cfbd98","#879ba5"];
 function rect(x,y,w,h,color){ctx.fillStyle=color;ctx.fillRect(x,y,w,h)}
 for(let n=0;n<16;n++){
  ctx.save();ctx.translate((n%4)*tile,Math.floor(n/4)*tile);
  const style=Math.floor(n/4),variant=n%4;
  const base=[["#4c4548","#4a4442","#50474a","#434347"],["#43505a","#555553","#4b5054","#51545c"],
              ["#294251","#293f52","#344954","#314855"],["#42505c","#444b55","#46535c","#3b4854"]][style][variant];
  rect(0,0,tile,tile,base);
  let count=0;
  const cols=[[4,5,3,6],[3,6,4,5],[8,9,7,10],[5,4,6,5]][style][variant];
  const rows=[[2,3,2,3],[4,6,3,7],[15,16,14,18],[11,10,12,14]][style][variant];
  const apron=style===0?19:8,bay=120/cols,floor=(119-apron)/rows;
  if(style===0){
   // A low, weathered brick warehouse has a deep entry and continuous cornice.
   for(let i=0;i<270;i++)rect(random()*128,random()*128,2+random()*4,1,random()<.5?"#534b48":"#474141");
   rect(0,5,128,3,"#646266");rect(0,9,128,3,"#333b40");
  }
  for(let row=0;row<rows;row++){
   const y=7+row*floor;
   if(style===1||style===2)rect(1,y+floor-1,126,style===1?2:1,"#28363e");
   const shared=random();
   for(let col=0;col<cols;col++){
    const x=4+col*bay,ww=bay*(style===0?.56:style===1?.71:style===2?.83:.54),hh=floor*(style===0?.58:style===2?.75:.65);
    const wx=x+(bay-ww)*.5,wy=y+floor*.1;
    const lit=random()<(style===0?.31:style===1?.36:style===2?.19:.27)+(shared>.72?.20:0);
    rect(wx-1,wy-1,ww+2,hh+2,style===0?"#70615b":"#23303a");
    let tone=lit?lights[Math.floor(random()*lights.length)]:style===2?["#405969","#3e5363","#344a59"][Math.floor(random()*3)]:"#28353f";
    rect(wx,wy,ww,hh,tone);
    if(lit){count++;if(random()<.46)rect(wx,wy,ww,hh*(.16+random()*.33),"#837b70")}
    if(style!==2){rect(wx+ww*.51,wy,1,hh,"#454847");rect(wx-1,wy+hh,ww+2,1,"#64676a")}
    if(style===1 && (col+variant)%3!==0 && (variant!==2 || row%2===0)){
     rect(wx-2,wy+hh-2,ww+4,2,"#606669");rect(wx-2,wy+hh+1,ww+4,2,"#29363b");
    }
   }
  }
  if(style===2){
   for(let col=1;col<cols;col++)rect(4+col*bay,4,1.4,118,"#72828b");
  }else if(style===3){
   for(const x of [6,9,116,119])rect(x,2,1.5,121,"#70787d");
   rect(0,7,128,2,"#798183");
  }
  rect(0,121-apron*.68,128,apron*.70,"#313b41");
  for(let i=0;i<(style===0?4:6);i++){
   const xx=6+i*(style===0?29:20);
   rect(xx,123-apron*.65,style===0?20:12,apron*.56,i%3===variant%3?"#9e8e71":"#46515a");
   rect(xx+6,123-apron*.65,1,apron*.56,"#39454b");
  }
  occupied[n]=count;ctx.restore();
 }
 const texture=new T.CanvasTexture(canvas);texture.colorSpace=T.SRGBColorSpace;
 texture.anisotropy=2;
 return {texture,occupied};
}

export function harborDistrict(random){
 const {texture,occupied}=facadeAtlas(random);
 const vertices=[],uvs=[],values=[],indices=[];
 let litWindows=0;

 function face(points,uv,tile,shade,solid){
  const first=vertices.length/3;
  const offsetX=(tile%4)/4,offsetY=(3-Math.floor(tile/4))/4;
  for(let i=0;i<points.length;i++){
   vertices.push(...points[i]);
   uvs.push(offsetX+(.012+.976*uv[i][0])*.25,offsetY+(.012+.976*uv[i][1])*.25);
   values.push(shade,solid??0);
  }
  for(let i=2;i<points.length;i++)indices.push(first,first+i-1,first+i);
 }
 const quad=[[0,0],[1,0],[1,1],[0,1]];
 function building(a,r){
  const sx=Math.sin(a),cx=Math.cos(a),ox=sx*r,oz=-cx*r;
  const point=(x,y,z)=>[ox+cx*x-sx*z,y,oz+sx*x+cx*z];
  const rectangle=(w,d)=>[[-w/2,-d/2],[-w/2,d/2],[w/2,d/2],[w/2,-d/2]];
  function shell(outline,bottom,top,tile,{taper=1,x=0,z=0,solid=0,crop=1,cropV=1}={}){
   const low=outline.map(([u,v])=>point(x+u,bottom,z+v));
   const high=outline.map(([u,v])=>point(x+u*taper,top,z+v*taper));
   for(let j=0;j<low.length;j++){
    const k=(j+1)%low.length;
    const edgeX=outline[k][0]-outline[j][0],edgeZ=outline[k][1]-outline[j][1];
    const light=.72+.27*Math.max(0,(edgeX*.76+edgeZ*.64)/Math.hypot(edgeX,edgeZ));
    const facade=(tile%4+(j%3)+4)%4+4*Math.floor(tile/4);
    face([low[j],low[k],high[k],high[j]],[[0,0],[crop,0],[crop,cropV],[0,cropV]],facade,light,solid);
    if(!solid)litWindows+=Math.round(occupied[facade]*crop*cropV);
   }
   face(high,high.map(()=>[.5,.5]),tile,.84,1);
  }
  function box(w,d,b,h,t,options){shell(rectangle(w,d),b,b+h,t,options)}
  function gable(w,d,h,rise,tile){
   box(w,d,-.12,h+.12,tile);
   const p=(u,z,extra=0)=>point(u,h+extra,z);
   for(const sign of [-1,1]){
    face([p(-w/2,sign*d/2),p(w/2,sign*d/2),p(0,sign*d/2,rise)],[[0,.72],[1,.72],[.5,1]],tile,.83);
   }
   for(const sign of [-1,1]){
    face([p(sign*w*.53,-d*.54),p(sign*w*.53,d*.54),p(0,d*.54,rise+.04),p(0,-d*.54,rise+.04)],quad,tile,sign<0?.70:.90,1);
   }
  }
  return {box,gable,shell,rectangle};
 }
 // Low masonry waterfront is continuous in places. Taller business and
 // residential districts sit several metres back, leaving the bridge readable.
 for(let i=0;i<38;i++){
  const a=(i+.19*Math.sin(i*2.77))*Math.PI*2/38;
  const r=19.2+.94*Math.sin(3*a+.3)+random()*.85;
  const b=building(a,r),kind=[0,3,1,5,2,6,4,1,3,0,6][i%11],w=1.81+random()*1.70,d=1.48+random()*.70;
  if(kind<3){
   const h=1.21+random()*.75;
   b.gable(w,d,h,.37+random()*.45,i%4);
   if(kind===1)b.box(w*.70,.42,h*.48,.077,0,{x:w*.08,z:d*.51,solid:1});
  }else{
   const h=2.02+random()*2.24;
   const cornice=kind===5?h*.61:h;
   b.box(w,d,-.12,cornice,4+i%4);
   b.box(w*1.035,d*1.035,cornice-.12,.085,4,{solid:1});
   if(kind===5){
    b.box(w*.67,d*.75,cornice-.035,h-cornice,4+(i+1)%4,{x:-w*.13,z:-d*.08,cropV:.50});
   }else if(kind===6){
    b.shell(b.rectangle(w*1.02,d),h-.035,h+.43,0,{taper:.73,solid:1});
    b.box(w*.35,d*.44,h+.39,.19,4,{x:w*.08,solid:1});
   }
  }
 }
 for(let i=0;i<35;i++){
  const a=(i+.19*Math.sin(i*1.83))*Math.PI*2/35;
  const cluster=(1+Math.cos(a*4+2.32))*.5;
  const r=24.3+random()*2.9,b=building(a,r),w=1.55+random()*1.1,d=1.45+random()*.9;
  const h=3.82+cluster*(3.45+random()*2.30)+random()*1.94;
  const kind=(i*13+4)%7,tile=(kind%2?12:8)+i%4;
  if(kind===0||kind===3){
   const footprint=Array.from({length:8},(_,j)=>{const t=-j*Math.PI/4;return [Math.cos(t)*w*.57,Math.sin(t)*d*.57]});
   b.shell(footprint,-.1,h,tile,{crop:.47});
   b.shell(footprint.map(([x,z])=>[x*.89,z*.89]),h,h+.50,tile,{taper:.66,solid:1});
  }else if(kind===1||kind===4){
   b.box(w*1.25,d,-.10,h*.57,tile);
   b.box(w*.93,d*.90,h*.57-.10,h*.31,tile,{x:-w*.12});
   b.box(w*.63,d*.70,h*.88-.10,h*.15,tile,{x:-w*.23});
   b.box(w*.46,d*.55,h*1.03-.10,.18,tile,{x:-w*.23,solid:1});
  }else{
   b.box(w,d,-.10,h,tile);
   b.box(w*.60,d*.70,h-.10,.30+random()*.42,tile,{x:w*.12,solid:1});
   if(kind===2)b.box(.046,.046,h+.20,.82,tile,{x:w*.12,solid:1});
  }
 }
 // A small run of quay coping joins the warehouse fronts to the water.
 for(let i=0;i<48;i++){
  const a=i*Math.PI/24;building(a,18.1+.50*Math.sin(3*a+.3)).box(2.47,.32,-.24,.42,0,{solid:1});
 }
 const g=new T.BufferGeometry();
 g.setAttribute("position",new T.Float32BufferAttribute(vertices,3));
 g.setAttribute("uv",new T.Float32BufferAttribute(uvs,2));
 g.setAttribute("faceData",new T.Float32BufferAttribute(values,2));
 g.setIndex(indices);g.computeBoundingSphere();
 const vertex=`
 attribute vec2 faceData;varying vec2 panel,data;varying vec3 worldPoint;
 void main(){panel=uv;data=faceData;worldPoint=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`;
 const common=`
 uniform sampler2D elevation;varying vec2 panel,data;varying vec3 worldPoint;
 vec3 facade(vec2 uv){vec3 albedo=texture2D(elevation,uv).rgb;
 return mix(albedo*data.x,vec3(.047,.063,.069)*data.x,data.y);}`;
 const land=new T.ShaderMaterial({side:T.DoubleSide,uniforms:{elevation:{value:texture}},vertexShader:vertex,
  fragmentShader:common+`void main(){
   vec3 c=facade(panel);float mist=smoothstep(18.,29.,length(worldPoint.xz));
   gl_FragColor=vec4(mix(c,vec3(.062,.086,.111),mist*.13),1.);
   #include <tonemapping_fragment>
   #include <colorspace_fragment>
  }`});
 const reflection=new T.ShaderMaterial({side:T.DoubleSide,transparent:true,depthWrite:false,
  uniforms:{elevation:{value:texture},time:{value:0}},vertexShader:vertex,
  fragmentShader:common+`uniform float time;void main(){
   float h=max(worldPoint.y,0.);float a=atan(worldPoint.x,worldPoint.z);
   float wave=sin(h*15.+a*45.+time*.90+sin(a*39.-time*.45));
   vec2 uv=panel+vec2(.0019*wave,.0012*sin(h*13.+time*.72));
   vec3 c=facade(uv);float brightness=dot(c,vec3(.21,.70,.09));
   float glint=smoothstep(.018,.30,brightness)*(.44+.56*smoothstep(-.68,.65,wave));
   gl_FragColor=vec4(c*vec3(.83,.95,1.)+.012,glint*.79*exp(-h*.06));
   #include <tonemapping_fragment>
   #include <colorspace_fragment>
  }`});
 return {geometry:g,land,reflection,texture,litWindows};
}
