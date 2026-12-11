import * as T from "three";

// Baked UV photography and tangent-space normals give bark and litter their
// own scale. Lighting and extinction use seat coordinates for both XR eyes.
export function lightForest(tree,base){
 const local={value:new T.Matrix4()},clock={value:0};
 const materials=new Set();
 tree.traverse(o=>{if(o.material)materials.add(o.material)});
 for(const m of materials){
   const name=m.name.replace(/^Glade_/,"");
   if(name==="Canopy"||name==="Fronds"){m.transparent=false;m.alphaTest=.32;m.depthWrite=true}
   m.onBeforeCompile=shader=>{
     Object.assign(shader.uniforms,{forestLocal:local,forestTime:clock});
     const declarations="uniform mat4 forestLocal; varying vec3 forestPoint;\n";
     shader.vertexShader=declarations+shader.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
        forestPoint=(forestLocal*modelMatrix*vec4(transformed,1.)).xyz;`);
     shader.fragmentShader=declarations+"uniform float forestTime;\n#define GLADE_"+name+"\n"+shader.fragmentShader.replace("#include <opaque_fragment>",`
       vec3 p=forestPoint;
       vec3 n=normalize(mat3(forestLocal)*(normal*mat3(viewMatrix)));
       float range=length(p.xz);
       float slot=exp(-pow((p.x+0.24*p.z-1.2)/4.5,2.));
       float breakup=.5+.5*sin(p.x*2.6+p.z*.72+sin(p.z*1.7))*sin(p.z*2.1-p.x*.84);
       float sky=.19+.23*max(n.y,0.)+.30*max(dot(n,normalize(vec3(.61,.49,-.72))),0.);
       vec3 lit=diffuseColor.rgb*vec3(.60,.81,1.)*sky*(.61+.33*slot+.17*breakup);
       #ifdef GLADE_Litter
         float hollow=exp(-abs(p.x-(1.05-.22*p.z+.75*sin(-p.z*.41-.8)))*.83);
         lit*=mix(vec3(.60,.77,.74),vec3(.39,.54,.60),hollow);
         vec2 fall=p.xz-vec2(-1.95,-1.20);
         float along=clamp(dot(fall,vec2(.35,-.937)),0.,4.95);
         lit*=.54+.46*smoothstep(.18,.90,length(fall-along*vec2(.35,-.937)));
         lit+=vec3(.008,.012,.016)*hollow*smoothstep(3.,7.,-p.z)*pow(max(0.,n.y),8.)*smoothstep(.68,.99,breakup);
       #endif
       #ifdef GLADE_Fallen
         float fleck=.5+.5*sin(p.x*37.+p.z*18.)*cos(p.z*42.-p.x*11.);
         lit*=vec3(.70,.85,.78)*(.33+.53*fleck);
       #endif
       #ifdef GLADE_Fern
         lit*=vec3(.85,1.25,.97);
       #endif
       #ifdef GLADE_Sapwood
         float grain=.58+.34*abs(sin(p.y*79.+p.x*58.+sin(p.x*27.)));
         lit*=grain;
       #endif
       #ifdef GLADE_Water
         float drift=sin(p.z*4.4+p.x*3.2+forestTime*.23+sin(p.x*5.8+p.z*1.2));
         float cloud=.5+.5*sin(p.x*6.85+sin(p.z*1.28)*1.17+drift*.11);
         float window=exp(-pow((p.x-2.35+p.z*.10)/1.45,2.))*.74+.1;
         float shimmer=smoothstep(.42,.96,cloud)*window*(.47+.23*drift);
         lit=mix(vec3(.009,.017,.019),vec3(.075,.115,.165),shimmer);

       #endif
       float mist=1.-exp(-max(0.,range-5.)*(.031+.008*slot));
       vec3 haze=mix(vec3(.020,.043,.059),vec3(.068,.123,.185),slot*.66+.18);
       outgoingLight=mix(lit,haze,mist);
       #ifdef GLADE_Distance
         float back=smoothstep(29.,35.,range);
         outgoingLight=mix(vec3(dot(diffuseColor.rgb,vec3(.21,.72,.07))),diffuseColor.rgb,.44)*mix(vec3(.40,.51,.52),vec3(.57,.64,.71),back)+mix(vec3(.007,.013,.020),vec3(.017,.030,.044),back);
       #endif
       #include <opaque_fragment>`);
   };
   m.customProgramCacheKey=()=>"rain-hollow-"+name;
 }
 // The base grove remains available while loading and when the mesh is missing.
 for(const child of base.children)child.visible=false;
 const dome=new T.Mesh(new T.SphereGeometry(45,32,16),new T.ShaderMaterial({
   side:T.BackSide,depthWrite:false,
   vertexShader:"varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
   fragmentShader:`varying vec3 v;void main(){vec3 d=normalize(v);
     float opening=pow(max(dot(d,normalize(vec3(.42,.25,-1.))),0.),9.);
     vec3 c=mix(vec3(.040,.073,.105),vec3(.10,.17,.26),smoothstep(-.03,.48,d.y));
     c+=vec3(.073,.11,.15)*opening;gl_FragColor=vec4(c,1.);
     #include <colorspace_fragment>
   }`
 }));dome.renderOrder=-100;tree.add(dome);
 let seed=211;const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 const pos=[],phases=[];
 for(const [x,z,r,n] of [[-.15,-4.55,1.12,23],[.6,-6.8,1.15,7],[4.2,-15,2,4],[-5,4,1.6,6]]){
   for(let i=0;i<n;i++){pos.push(x+(random()-.5)*2*r,.25+random()**1.6*1.25,z+(random()-.5)*2*r);phases.push(random()*6.28)}
 }
 const g=new T.BufferGeometry();g.setAttribute("position",new T.Float32BufferAttribute(pos,3));g.setAttribute("phase",new T.Float32BufferAttribute(phases,1));
 const flies=new T.Points(g,new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{time:clock},
   vertexShader:`attribute float phase;uniform float time;varying float a;void main(){vec3 p=position;p.x+=.11*sin(time*.29+phase);p.y+=.085*cos(time*.37+phase);vec4 mv=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*mv;a=.22+.76*pow(.5+.5*sin(phase+time*.79),2.);gl_PointSize=clamp(42./max(1.,-mv.z),2.,7.);}`,
   fragmentShader:`varying float a;void main(){float r=length(gl_PointCoord-.5)*2.;if(r>=1.)discard;gl_FragColor=vec4(mix(vec3(.47,.72,.21),vec3(.91,.97,.53),1.-smoothstep(0.,.44,r)),a*(1.-smoothstep(.12,1.,r)));}`
 }));tree.add(flies);
 return t=>{base.updateWorldMatrix(true,false);local.value.copy(base.matrixWorld).invert();clock.value=t};
}
