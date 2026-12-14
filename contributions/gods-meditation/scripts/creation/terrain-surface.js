import * as T from "three";

// Periodic grains sampled at two scales. A single small mipmapped texture is
// shared by the bank, stones and water for the lifetime of one destination.
export function groundGrain(){
 const steps=prepareGroundGrain();let step;
 do{step=steps.next()}while(!step.done);
 return step.value;
}
export function* prepareGroundGrain(){
 const size=128,bytes=new Uint8Array(size*size*4);
 let seed=50739;
 const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 const field=n=>{
   const lattice=Float32Array.from({length:n*n},random);
   return (x,y)=>{
     const u=x*n/size,v=y*n/size,i=Math.floor(u),j=Math.floor(v);
     const f=u-i,g=v-j,a=f*f*(3-2*f),b=g*g*(3-2*g);
     const row=j*n,nextRow=((j+1)%n)*n,next=(i+1)%n;
     return (1-b)*((1-a)*lattice[row+i]+a*lattice[row+next])+
       b*((1-a)*lattice[nextRow+i]+a*lattice[nextRow+next]);
   };
 };
 const patches=field(8),chips=field(32);
 for(let y=0;y<size;y++){
  if(y%8===0)yield;
  for(let x=0;x<size;x++){
   const i=(y*size+x)*4;
   bytes[i]=255*patches(x,y);bytes[i+1]=255*chips(x,y);bytes[i+2]=255*random();bytes[i+3]=255;
  }
 }
 const tex=new T.DataTexture(bytes,size,size);
 tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.minFilter=T.LinearMipmapLinearFilter;tex.magFilter=T.LinearFilter;
 tex.generateMipmaps=true;tex.needsUpdate=true;return tex;
}

export function stoneGeometry(){
 const g=new T.IcosahedronGeometry(1,1),p=g.attributes.position,colors=[];
 for(let i=0;i<p.count;i++){
   const x=p.getX(i),y=p.getY(i),z=p.getZ(i);
   const fault=Math.sin(3*x+4*z)*.10+.07*Math.cos(5*y-3*z);
   p.setXYZ(i,x*(1+fault)+.18*y,Math.max(-.76,Math.min(.74,y*(1+fault)))+.09*x,z*(.92-fault));
   const tint=.71+.19*y+.10*Math.sin(9*x+6*z+2*y);
   colors.push(tint*.96,tint,tint*.95);
 }
 g.setAttribute("color",new T.Float32BufferAttribute(colors,3));g.computeVertexNormals();return g;
}

export function surfaceGrain(mat,texture){
 const prior=mat.onBeforeCompile,cacheKey=mat.customProgramCacheKey();
 mat.onBeforeCompile=function(shader,renderer){
   prior.call(this,shader,renderer);
   shader.uniforms.groundGrain={value:texture};
   shader.vertexShader="varying vec3 terrainPoint;\n"+shader.vertexShader.replace(/void main\s*\(\s*\)\s*\{/,s=>s+`
     #ifdef USE_INSTANCING
       terrainPoint=(instanceMatrix*vec4(position,1.)).xyz;
     #else
       terrainPoint=position;
     #endif
   `);
   const detail=`
     vec2 uvStone=vec2(terrainPoint.x+.29*terrainPoint.y,terrainPoint.z+.72*terrainPoint.y);
     vec3 groundSample=texture2D(groundGrain,uvStone*.30).rgb;
     float grit=texture2D(groundGrain,uvStone*2.7).g;
     vec3 stoneTint=mix(vec3(.60,.62,.65),vec3(1.13,1.08,.98),groundSample.r);
     stoneTint*=.75+.24*groundSample.g+.19*grit+.06*groundSample.b;
   `;
   shader.fragmentShader="uniform sampler2D groundGrain;varying vec3 terrainPoint;\n"+shader.fragmentShader;
   if(shader.fragmentShader.includes("#include <color_fragment>")){
     shader.fragmentShader=shader.fragmentShader.replace("#include <color_fragment>","#include <color_fragment>\n"+detail+"diffuseColor.rgb*=stoneTint;");
   }else{
     shader.fragmentShader=shader.fragmentShader.replace("#include <tonemapping_fragment>",detail+"gl_FragColor.rgb*=stoneTint;\n#include <tonemapping_fragment>");
   }
 };
 mat.customProgramCacheKey=()=>cacheKey+"|terrain-grain-v1";return mat;
}

export function bankRadius(angle){
 return 3.75+.43*Math.sin(3*angle+.8)+.35*Math.cos(5*angle-.6)+.13*Math.sin(11*angle);
}
export function tidalBank(){
 const positions=[],colors=[],indices=[],steps=80;
 const profile=[[.01,.055],[.58,.052],[.85,.024],[1,-.035],[1.11,-.32]];
 for(const [r,base] of profile)for(let i=0;i<steps;i++){
   const a=i*2*Math.PI/steps,rr=r*bankRadius(a);
   const x=Math.sin(a)*rr,z=Math.cos(a)*rr;
   positions.push(x,base+.06*r*Math.sin(7*a+.6)+.021*Math.cos(2*x-z),z);
   const c=.68+.21*Math.cos(2*x+1.4*z)+.09*Math.sin(3*x-z)-.16*r;
   colors.push(c*.96,c,c*1.05);
 }
 for(let ring=1;ring<profile.length;ring++)for(let i=0;i<steps;i++){
   const a=(ring-1)*steps+i,b=(ring-1)*steps+(i+1)%steps,c=a+steps,d=b+steps;
   indices.push(a,c,b,b,c,d);
 }
 positions.push(0,.055,0);colors.push(.71,.73,.75);
 const center=positions.length/3-1;
 for(let i=0;i<steps;i++)indices.push(center,i,(i+1)%steps);
 const g=new T.BufferGeometry();g.setAttribute("position",new T.Float32BufferAttribute(positions,3));g.setAttribute("color",new T.Float32BufferAttribute(colors,3));g.setIndex(indices);g.computeVertexNormals();return g;
}
