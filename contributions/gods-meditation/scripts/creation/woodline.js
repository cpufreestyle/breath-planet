import * as T from "three";

// The 12–30 metre tree line uses instanced opaque, overlapping sprays. Gaps
// between forks survive stereo viewing, with no card sorting in the distance.
export function woodlineTree(conifer, seed, palette){
 const positions=[],colours=[],branchUV=[],indices=[],tau=Math.PI*2,up=new T.Vector3(0,1,0);
 const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 const bark=new T.Color(palette[0]),shadow=new T.Color(palette[1]),light=new T.Color(palette[2]);
 function vertex(point,colour,u=-1,v=-1){
   const i=positions.length/3;positions.push(point.x,point.y,point.z);colours.push(colour.r,colour.g,colour.b);branchUV.push(u,v);return i;
 }
 function arm(base,end,thickness){
   const d=end.clone().sub(base).normalize(),ref=Math.abs(d.y)>.92?new T.Vector3(1,0,0):up;
   const u=d.clone().cross(ref).normalize(),v=d.clone().cross(u);
   const first=positions.length/3;
   for(const [point,r] of [[base,thickness],[end,thickness*.35]]){
     for(let j=0;j<4;j++){
       const p=point.clone().addScaledVector(u,r*Math.cos(tau*j/4)).addScaledVector(v,r*Math.sin(tau*j/4));
       vertex(p,bark.clone().multiplyScalar(.75+.25*(j%3)/2));
     }
   }
   for(let j=0;j<4;j++){
     const a=first+j,b=first+(j+1)%4;indices.push(a,b,b+4,a,b+4,a+4);
   }
 }
 function spray(start,end,width,roll,shade){
   const d=end.clone().sub(start),side=d.clone().cross(up).normalize();
   side.applyAxisAngle(d.clone().normalize(),roll);
   const first=positions.length/3;
   for(let i=0;i<6;i++){
     const t=i/5,centre=start.clone().addScaledVector(d,t);
     centre.y+=Math.sin(Math.PI*t)*d.length()*(conifer?-.20:.09);
     const w=width*(.02+Math.sin(Math.PI*t)**.57)*(i%2?.70:1.15);
     const c=shadow.clone().lerp(light,Math.min(.95,shade*.52+t*.36));
     vertex(centre.clone().addScaledVector(side,-w),c.clone().multiplyScalar(.81),.08,1.-t);
     centre.y+=w*.25;vertex(centre,c,.50,1.-t);
     centre.y-=w*.25;vertex(centre.addScaledVector(side,w*(.8+.33*random())),c.clone().multiplyScalar(.94),.92,1.-t);
     if(i)for(let k=0;k<2;k++){
       const a=first+(i-1)*3+k;indices.push(a,a+1,a+3,a+1,a+4,a+3);
     }
   }
 }
 const lean=(random()-.5)*.12;
 const stem=t=>new T.Vector3(lean*t*t,t,lean*.43*t*t);
 arm(stem(-.02),stem(.85),.025);arm(stem(.7),stem(1),.009);
 const phase=tau*random();
 const count=conifer?18:10;
 for(let i=0;i<count;i++){
   const t=.22+.71*(i+random()*.6)/count,theta=phase+i*2.40+(random()-.5)*.5;
   const dir=new T.Vector3(Math.cos(theta),0,Math.sin(theta)),cross=dir.clone().cross(up);
   const length=(conifer?.31*(1.09-t):.18+.12*Math.sin(Math.PI*t))*(.77+.40*random());
   const root=stem(t);
   const fork=root.clone().addScaledVector(dir,length*.55);fork.y+=conifer?-.014:.09;
   arm(root,fork,conifer?.008:.014);
   for(const sign of [-1,1]){
     const end=fork.clone().addScaledVector(dir,length*.70).addScaledVector(cross,sign*length*.30);
     end.y+=conifer?(random()-.55)*.12:.11+.13*random();
     spray(fork,end,length*(conifer?.43:.50),(random()-.5)*1.8,random());
   }
 }
 const g=new T.BufferGeometry();
 g.setAttribute("position",new T.Float32BufferAttribute(positions,3));
 g.setAttribute("color",new T.Float32BufferAttribute(colours,3));
 g.setAttribute("branchUV",new T.Float32BufferAttribute(branchUV,2));
 g.setIndex(indices);g.computeVertexNormals();return g;
}

export function grassTuft(){
 const positions=[],indices=[];
 for(let i=0;i<9;i++){
   const a=2.399*i,length=.47+.43*(.5+.5*Math.sin(i*23)),dx=Math.cos(a),dz=Math.sin(a);
   const ox=dx*.13,oz=dz*.13,w=.045+.013*(i%3),k=positions.length/3;
   positions.push(ox-dz*w,0,oz+dx*w,ox+dz*w,0,oz-dx*w,
     ox+dx*.18-dz*w*.76,length*.64,oz+dz*.18+dx*w*.76,
     ox+dx*.18+dz*w*.76,length*.64,oz+dz*.18-dx*w*.76,
     ox+dx*.39,length,oz+dz*.39);
   indices.push(k,k+1,k+2,k+1,k+3,k+2,k+2,k+3,k+4);
 }
 const g=new T.BufferGeometry();g.setAttribute("position",new T.Float32BufferAttribute(positions,3));
 g.setIndex(indices);g.computeVertexNormals();return g;
}
