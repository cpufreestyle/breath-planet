export const skyCoordinates = `
vec2 skyUV(vec3 n){
 return vec2(fract(.5+(atan(n.x,-n.z)+.382)/6.2831853),clamp(asin(clamp(n.y,0.,1.))*.63662,.002,.998));
}`;

export const waterVertex = `
varying vec3 p,eye;
void main(){
 p=position;
 vec4 view=modelViewMatrix*vec4(position,1.);
 eye=vec3(dot(-view.xyz,modelViewMatrix[0].xyz),dot(-view.xyz,modelViewMatrix[1].xyz),dot(-view.xyz,modelViewMatrix[2].xyz));
 gl_Position=projectionMatrix*view;
}`;

export const waterFragment = `
varying vec3 p,eye;
uniform float t,detailMix,skyMix;
uniform sampler2D detailMap,skyMap;
uniform int kind;
`+skyCoordinates+`
void main(){
 vec2 q=p.xz;
 vec3 viewDir=normalize(eye);
 vec2 ripples=texture2D(detailMap,q*.13+vec2(.013,-.008)*t).rg+
              texture2D(detailMap,q*mat2(.181,.138,-.138,.181)+vec2(-.009,.012)*t).gr-1.;
 float swell=sin(q.y*.95+q.x*.37+t*.52);
 vec3 normal=normalize(vec3(ripples.x*.19*detailMix+.026*swell,1.,ripples.y*.19*detailMix+.037*cos(q.y*1.6-t*.45)));
 vec3 reflected=reflect(-viewDir,normal),sunDir=normalize(vec3(-.37,.28,-.92));
 float fresnel=.035+.89*pow(1.-clamp(dot(viewDir,normal),0.,1.),4.);
 float spec=clamp(dot(reflected,sunDir),0.,1.);
 bool night=kind==1;
 vec3 sky=night?mix(vec3(.1,.13,.23),vec3(.025,.035,.085),clamp(reflected.y*2.,0.,1.)):mix(vec3(.8,.46,.26),vec3(.27,.50,.65),clamp(reflected.y*2.,0.,1.));
 if(!night)sky=mix(sky,texture2D(skyMap,skyUV(reflected)).rgb,skyMix*.9);
 float shore=q.y+3.6-.75*sin(q.x*.35)-.21*sin(q.x*1.05);
 float depth=smoothstep(0.,8.,-shore);
 vec3 water=night?vec3(.009,.024,.044):mix(vec3(.13,.50,.40),vec3(.026,.20,.26),depth);
 vec3 c=mix(water,sky,fresnel*.72);
 c+=(night?vec3(.45,.52,.66):vec3(1.3,.78,.42))*(.28*pow(spec,48.)+.88*pow(spec,480.));
 if(!night){
   float grain=texture2D(detailMap,q*.68).b;
   float crest=shore+.20*swell+.09*ripples.x;
   float foam=(1.-smoothstep(.035,.20,abs(crest)))*(.34+.6*grain);
   vec3 sand=mix(vec3(.42,.27,.14),vec3(.72,.52,.32),smoothstep(0.,1.7,crest));
   sand+=.025*ripples.x+.028*grain;
   vec2 foot=q-vec2(-3.6,-3.5),axis=vec2(.35,.94);
   float along=dot(foot,axis),across=abs(dot(foot,vec2(axis.y,-axis.x)));
   float shadow=(1.-smoothstep(.07,.23,across))*smoothstep(-.1,.2,along)*(1.-smoothstep(3.8,4.6,along));
   vec2 crown=foot-axis*4.;float angle=atan(crown.y,crown.x);
   float vein=sin(angle*4.5+.35*length(crown))*3.;
   float leaf=exp(-vein*vein)*(1.-smoothstep(.1,1.25,length(crown)));
   sand*=1.-.19*max(shadow,leaf);
   c=mix(c,sand,smoothstep(.05,.27,crest));c=mix(c,vec3(.9,.87,.70),foam);
 }
 gl_FragColor=vec4(c,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
}`;

export const seabedFragment = `
varying vec3 p,eye;
uniform float t,detailMix;
uniform sampler2D detailMap;
void main(){
 vec2 q=p.xz;
 float caustic=texture2D(detailMap,q*.18+vec2(.009,-.004)*t).b;
 float crossWave=texture2D(detailMap,q*.117-vec2(.003,.006)*t).b;
 float dune=.5+.5*sin(q.x*3.2+q.y*1.8+1.4*sin(q.y*.8));
 vec3 sand=mix(vec3(.10,.30,.26),vec3(.19,.40,.32),dune);
 sand+=vec3(.28,.53,.39)*caustic*(.2+.8*crossWave)*detailMix;
 gl_FragColor=vec4(mix(sand,vec3(.033,.17,.21),smoothstep(3.,23.,length(eye))),1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
}`;
