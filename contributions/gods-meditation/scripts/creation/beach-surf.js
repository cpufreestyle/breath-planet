import * as T from "three";

// Near-shore vertices are concentrated where a breaking crest has a profile.
// The far sheet and dry back beach need only a handful of rows.
function shorelineGrid(){
 const xSteps=64,vertices=[],indices=[],rows=[];
 const segment=(a,b,n)=>{for(let i=0;i<n;i++)rows.push(a+(b-a)*i/n)};
 segment(-42.5,-9,10);segment(-9,2.3,54);segment(2.3,42.5,5);rows.push(42.5);
 for(let j=0;j<rows.length;j++)for(let i=0;i<=xSteps;i++){
  const u=2*i/xSteps-1;
  vertices.push(42.5*(.12*u+.88*u*u*u),0,rows[j]);
  if(j && i){
   const k=j*(xSteps+1)+i;
   indices.push(k-xSteps-2,k-1,k-xSteps-1,k-xSteps-1,k-1,k);
  }
 }
 const g=new T.BufferGeometry();
 g.setAttribute("position",new T.Float32BufferAttribute(vertices,3));g.setIndex(indices);g.computeBoundingSphere();return g;
}

// Positive cross-shore distance points up the beach. One incoming swell fans
// into shallow water, breaks, runs up the slope and drains through the ripples.
const motion=`
 uniform float time;
 float beach(vec2 p){return p.y+2.20+.34*sin(p.x*.71)+.15*sin(p.x*1.42-.63);}
 float localPhase(vec2 p){return fract(time/7.6+.059*sin(p.x*.53-.8)+.027*sin(p.x*1.22));}
 float shoreRock(vec2 p){
  float left=length((p-vec2(-3.64,-2.59))/vec2(1.43,.72));
  float right=length((p-vec2(3.48,-4.04))/vec2(1.56,.70));
  return min(left,right);
 }
 float crestAt(float phase){return -4.9+9.85*phase;}
 float breaker(float d,float phase){
  float lip=crestAt(phase),diff=d-lip;
  float width=mix(.86,.23,smoothstep(-.18,.18,diff));
  return exp(-diff*diff/(width*width))*smoothstep(-4.9,-3.9,lip)*(1.-smoothstep(-1.05,.13,lip));
 }
 float reachAt(float phase){
  float surge=smoothstep(.365,.655,phase)*(1.-smoothstep(.68,1.,phase));
  return -.86+1.81*surge;
 }`;

export function beachSurf(grain){
 const g=shorelineGrid();
 const m=new T.ShaderMaterial({uniforms:{time:{value:0},grain:{value:grain}},
  vertexShader:motion+`
  varying vec2 surfPoint;varying float elevation;
  void main(){
   surfPoint=position.xz;float rock=shoreRock(surfPoint);
   float d=beach(surfPoint)+.23*exp(-rock*rock),phase=localPhase(surfPoint);
   float offshore=1.-smoothstep(-1.70,-.54,d);
   float swell=sin(d*1.24-time*1.06+.44*sin(surfPoint.x*.53));
   float lee=clamp(rock*.56,.45,1.);
   float lift=(.044*swell+.021*sin(d*2.53+surfPoint.x*.41-time*1.51))*offshore*lee;
   lift+=.31*breaker(d,phase)*(.78+.22*sin(surfPoint.x*.91+.7));
   // The dry-beach fallback extends below the water. Keep offshore troughs
   // above it so a falling swell never exposes strips of sand in deep water.
   lift=max(-.042,lift);
   vec3 v=position;v.y+=lift;v.z+=.083*breaker(d,phase);
   elevation=lift;gl_Position=projectionMatrix*modelViewMatrix*vec4(v,1.);
  }`,
  fragmentShader:motion+`
  uniform sampler2D grain;varying vec2 surfPoint;varying float elevation;
  void main(){
   vec2 p=surfPoint;float phase=localPhase(p),rock=shoreRock(p);
   float d=beach(p)+.23*exp(-rock*rock);
   vec3 grainA=texture2D(grain,p*vec2(.136,.194)+vec2(.003,-.012)*time).rgb;
   vec2 ripple=texture2D(grain,p*mat2(.13,.19,-.19,.13)+vec2(.009,-.015)*time).rg;
   float facets=.54*grainA.r+.23*ripple.r+.23*grainA.g;
   float runup=smoothstep(.39,.67,phase)*(1.-smoothstep(.68,.83,phase));
   float backwash=smoothstep(.64,.82,phase)*(1.-smoothstep(.92,1.,phase));
   float reach=reachAt(phase)+.14*sin(p.x*3.1+.57*ripple.r)+.23*(grainA.r-.5);
   float depth=reach-d;
   float breakPos=crestAt(phase),distanceToLip=d-breakPos;
   float breaking=breaker(d,phase);
   float offshore=1.-smoothstep(-3.8,.48,d);
   float swell=sin(d*1.24-time*1.06+.44*sin(p.x*.53));
   vec3 sea=mix(vec3(.038,.144,.163),vec3(.081,.235,.247),facets+.16*swell);
   vec3 shallow=mix(vec3(.16,.31,.31),vec3(.218,.365,.35),facets);
   vec3 water=mix(shallow,sea,offshore);
   water+=vec3(.09,.14,.132)*max(0.,elevation*2.1);
   water+=vec3(.36,.22,.102)*exp(-abs(p.x+.34*abs(p.y))*.40)*smoothstep(.51,.85,facets+.13*swell);
   // Previous uprush leaves a gradually drying strip of reflective sand above the water.
   float dry=smoothstep(.42,1.36,d+.11*grainA.g);
   vec3 sand=mix(vec3(.235,.17,.117),vec3(.65,.49,.32),dry)
     *(.82+.23*grainA.g+.10*texture2D(grain,p*.59).b);
   float film=exp(-max(0.,d-reach)*2.7)*(1.-dry)*(.44+.46*backwash);
   sand=mix(sand,vec3(.32,.29,.228)+vec3(.31,.21,.13)*facets,film);
   vec3 c=mix(sand,water,smoothstep(-.016,.16,depth));
   // Two noise scales travel with the tongue. Their intersections perforate the
   // draining froth and leave narrow, detached streams behind the breaking edge.
   vec2 flow=p*vec2(.44,.69)-vec2(.023*time,.39*reach+.035*time);
   vec2 lace=texture2D(grain,flow).rg;
   vec2 bubbles=texture2D(grain,flow*2.52+vec2(.086,-.033)*time).gb;
   float cell=lace.r*.53+lace.g*.27+bubbles.x*.20;
   float network=1.-smoothstep(.022,.121,abs(cell-.48));
   float openLace=mix(.09,.89,network)*(.48+.52*bubbles.y);
   float wetMask=smoothstep(-.028,.04,depth);
   float edge=(1.-smoothstep(.035,.21,abs(depth-.035)))*(.30+.70*smoothstep(.20,.75,lace.g));
   float wake=exp(-max(depth,0.)/(.23+.49*runup))*(.32+.66*runup+.34*backwash);
   float curtain=exp(-abs(distanceToLip+.10)*4.2)*breaking*(.21+.79*smoothstep(.18,.72,cell));
   float washLine=.40+.60*network;
   float rockLace=exp(-abs(rock-1.)*6.3)*(.25+.75*breaking)*washLine*smoothstep(.02,.35,depth);
   float drains=backwash*(1.-smoothstep(.05,.76,depth))*smoothstep(.55,.75,lace.g)*.42;
   float foam=clamp(wetMask*(edge*(.31+.42*runup)+openLace*wake+curtain*.88+rockLace*.63+drains),0.,.93);
   c=mix(c,mix(vec3(.70,.79,.75),vec3(.90,.87,.75),.43+.32*lace.g),foam);
   gl_FragColor=vec4(c,1.);
   #include <tonemapping_fragment>
   #include <colorspace_fragment>
  }`});
 return {geometry:g,material:m};
}
