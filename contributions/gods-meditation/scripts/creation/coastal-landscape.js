import * as T from "three";

// Distant headlands share one strip mesh. Three height profiles give the
// silhouette a low coastal shelf, wooded shoulders and a blue-grey far ridge.
export function headlands(theme){
 const positions=[],colors=[],indices=[];
 const night=theme==="stars",deep=theme==="deep";
 const palette=(night?[0x1e2836,0x394454,0x556070]:deep?[0x296673,0x327582,0x42808b]:[0x766d59,0x748477,0xa3abb0]).map(c=>new T.Color(c));
 for(let ring=0;ring<3;ring++){
   const base=positions.length/3,steps=192;
   for(let i=0;i<=steps;i++){
     const a=i/steps*Math.PI*2;
     const envelope=Math.max(0,Math.cos(a*3+ring*1.7)*.38+Math.sin(a*5.0+.65)*.27+.42);
     const detail=Math.sin(a*13+.9*ring)*.23+Math.sin(a*29+ring)*.10+Math.cos(a*47)*.06;
     const r=19+ring*5+1.9*Math.sin(a*5.0+ring);
     const h=deep?1.4+1.2*envelope+detail:Math.max(-.15,(ring===0?2.3:3.8)*envelope+detail-.57);
     const trees=Math.max(0,h)*.042*(Math.sin(a*73+ring)+.7*Math.sin(a*86-ring));
     const x=Math.sin(a),z=-Math.cos(a);
     for(let j=0;j<3;j++){
       const f=j*.5,rr=r+f*(ring===0?3.2:2.3);
       positions.push(x*rr,j===0?-.25:(h+trees)*(j===1?.53:1),z*rr);
       const col=palette[ring].clone().multiplyScalar(.65+.35*f+.12*Math.sin(a*12+.8*f)+.085*Math.sin(a*38+1.7*f));
       colors.push(col.r,col.g,col.b);
     }
     if(i){for(let k=0;k<2;k++){const q=base+i*3+k;indices.push(q-3,q,q-2,q,q+1,q-2)}}
   }
 }
 const g=new T.BufferGeometry();g.setAttribute("position",new T.Float32BufferAttribute(positions,3));g.setAttribute("color",new T.Float32BufferAttribute(colors,3));g.setIndex(indices);
 return new T.Mesh(g,new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide}));
}

export function kelp(random){
 const pos=[],colors=[],indices=[],wind=[];
 const tones=[0x3c8264,0x468673,0x688d64,0x537f69].map(c=>new T.Color(c));
 for(let i=0;i<60;i++){
   const a=random()*Math.PI*2,r=3+random()*11,x=Math.cos(a)*r,z=Math.sin(a)*r;
   for(let j=0;j<4;j++){
     const h=.38+random()*1.55,bend=(random()-.5)*.85,w=.035+random()*.08,turn=random()*6.28;
     const sx=Math.cos(turn),sz=Math.sin(turn),tone=tones[(i+j)%tones.length],base=pos.length/3;
     for(let k=0;k<7;k++){
       const f=k/6,sw=Math.sin(f*6+turn)*.13*f+f*f*bend;
       const ww=w*(.15+.85*Math.sin(Math.PI*f)**.68)*(1-.6*f);
       for(const sign of [-1,1]){
         pos.push(x+sx*(ww*sign+sw)-sz*f*.16,-.80+h*f,z+sz*(ww*sign+sw)+sx*f*.16);
         wind.push(f*f);const c=tone.clone().multiplyScalar(.46+.52*f+.08*sign);colors.push(c.r,c.g,c.b)
       }
       if(k){const n=base+k*2;indices.push(n-2,n,n-1,n,n+1,n-1)}
     }
   }
 }
 const g=new T.BufferGeometry();
 g.setAttribute("position",new T.Float32BufferAttribute(pos,3));g.setAttribute("color",new T.Float32BufferAttribute(colors,3));g.setAttribute("bend",new T.Float32BufferAttribute(wind,1));g.setIndex(indices);
 const m=new T.ShaderMaterial({vertexColors:true,side:T.DoubleSide,uniforms:{time:{value:0}},
 vertexShader:`attribute float bend;uniform float time;varying vec3 tint;
 void main(){vec3 p=position;p.x+=bend*.16*sin(p.z*.8+time*.47);p.z+=bend*.08*cos(p.x+time*.38);tint=color;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`,
 fragmentShader:`varying vec3 tint;void main(){gl_FragColor=vec4(tint,1.);
 #include <colorspace_fragment>
 }`});
 return new T.Mesh(g,m);
}
