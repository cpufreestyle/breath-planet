import * as T from "three";

export function hearthFlames(){
 const positions=[],profiles=[],indices=[];
 const lobes=[[-.17,.01,.33,.11,.4],[.12,-.08,.46,.13,1.8],[-.07,-.10,.59,.11,2.6],
   [.04,.12,.37,.10,3.2],[.21,.06,.29,.085,4.1],[-.21,-.11,.22,.085,5.2],[.02,-.01,.72,.10,6.4]];
 for(const [x,z,height,width,phase] of lobes){
   const base=positions.length/3;
   for(let row=0;row<=9;row++){
     const f=row/9;
     const radius=width*(.51+.68*Math.sin(Math.PI*f**.7))*(1-f*.98);
     for(let side=0;side<7;side++){
       const a=side*Math.PI*2/7+phase+.76*f;
       positions.push(x+radius*Math.cos(a)+.10*f*f*Math.sin(phase+3*f),
         height*f,z+radius*Math.sin(a)+.055*f*Math.cos(phase+f));
       profiles.push(f,phase,a);
       if(row){const b=base+row*7+side,c=base+row*7+(side+1)%7;indices.push(b-7,b,c-7,c-7,b,c)}
     }
   }
 }
 const geometry=new T.BufferGeometry();geometry.setAttribute("position",new T.Float32BufferAttribute(positions,3));
 geometry.setAttribute("profile",new T.Float32BufferAttribute(profiles,3));geometry.setIndex(indices);
 const material=new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,side:T.DoubleSide,
   uniforms:{t:{value:0}},
   vertexShader:`attribute vec3 profile;varying vec3 shape;uniform float t;
   void main(){shape=profile;vec3 v=position;float h=shape.x,phase=shape.y;
     v.x+=h*h*(.07*sin(t*1.8+phase+h*4.)+.044*sin(t*2.95-phase));
     v.z+=h*h*.038*cos(t*1.45+phase);v.y*=.95+.11*h*sin(t*2.2+phase);
     gl_Position=projectionMatrix*modelViewMatrix*vec4(v,1.);}`,
   fragmentShader:`varying vec3 shape;uniform float t;void main(){
     float h=shape.x,vein=.5+.5*sin(shape.z*2.+3.8*h+shape.y+t*1.4);
     float flame=(.42+.58*vein)*(1.-smoothstep(.48,.997,h));
     vec3 c=mix(vec3(1.,.65,.19),vec3(.98,.12,.018),clamp(h*1.4+.12*vein,0.,1.));
     gl_FragColor=vec4(c,flame*(.44+.25*vein));
     #include <colorspace_fragment>
   }`});
 return new T.Mesh(geometry,material);
}

export function seatLog(){
 const g=new T.CylinderGeometry(.229,.276,1.8,16,6),p=g.attributes.position,colors=[];
 for(let i=0;i<p.count;i++){
   const x=p.getX(i),y=p.getY(i),z=p.getZ(i),a=Math.atan2(z,x),cap=Math.abs(g.attributes.normal.getY(i))>.9;
   const bend=.024*(y*y-.5),furrow=.055*Math.sin(9*a+.91*y)+.044*Math.sin(5*a-1.4*y);
   p.setXYZ(i,x*(1+furrow)+bend,y,z*(1+furrow)-.03*y*y);
   const c=cap?new T.Color(0xaa8155):new T.Color(0x76614c);
   c.multiplyScalar(cap?.88:.66+.26*Math.cos(a*7+.72*y)+.16*Math.sin(a*5-y));
   colors.push(c.r,c.g,c.b);
 }
 g.setAttribute("color",new T.Float32BufferAttribute(colors,3));g.computeVertexNormals();return g;
}
