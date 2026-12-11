import * as T from "three";

// An angular cut in seat coordinates is common to both eyes and survives head turns.
export function makeAperture(root,eye){
 const matrix={value:new T.Matrix4()},edge={value:1},patched=new WeakMap();
 const main=/void\s+main\s*\(\s*(?:void)?\s*\)\s*\{/;
 function prepare(mat,role){
   if(patched.has(mat)){patched.get(mat).value=role;return}
   const side={value:role},old=mat.onBeforeCompile,key=mat.customProgramCacheKey();
   mat.onBeforeCompile=function(s,renderer){
     old.call(this,s,renderer);
     Object.assign(s.uniforms,{gateMatrix:matrix,gateEye:{value:eye},gateEdge:edge,gateSide:side});
     // Use the shader's final projected position, including billboards, displaced
     // water and particle bursts. The off-axis projection differs for each XR eye.
     const last=s.vertexShader.lastIndexOf("}");
     const afterProjection=`
       vec3 gateView=vec3((gl_Position.x+projectionMatrix[2][0]*gl_Position.w)/projectionMatrix[0][0],
         (gl_Position.y+projectionMatrix[2][1]*gl_Position.w)/projectionMatrix[1][1],-gl_Position.w);
       gateRay=mat3(gateMatrix)*(gateView*mat3(viewMatrix));
       gateOrigin=(gateMatrix*vec4(cameraPosition,1.)).xyz-gateEye;
     `;
     s.vertexShader="uniform mat4 gateMatrix; uniform vec3 gateEye; varying vec3 gateRay,gateOrigin;\n"+s.vertexShader.slice(0,last)+afterProjection+s.vertexShader.slice(last);
     s.fragmentShader="uniform float gateEdge,gateSide; varying vec3 gateRay,gateOrigin;\n"+s.fragmentShader.replace(main,m=>m+`
       if(gateSide!=0.){
         vec3 ray=normalize(gateRay);float b=dot(ray,gateOrigin);
         float distanceToRim=-b+sqrt(max(0.,b*b-dot(gateOrigin,gateOrigin)+16.));
         vec3 point=gateOrigin+ray*max(.001,distanceToRim);
         if(gateSide*(-normalize(point).z-gateEdge)<0.)discard;
       }
     `);
   };
   mat.customProgramCacheKey=()=>key+"|seat-aperture";mat.needsUpdate=true;patched.set(mat,side)
 }
 function assign(group,role){group?.traverse(o=>{for(const m of [].concat(o.material||[]))prepare(m,role)})}
 const rim=new T.Mesh(new T.SphereGeometry(4,48,32),new T.ShaderMaterial({
  side:T.BackSide,transparent:true,depthTest:false,depthWrite:false,
  uniforms:{angle:{value:0},clock:{value:0},strength:{value:0}},
  vertexShader:"varying vec3 dir;void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
  fragmentShader:`varying vec3 dir;uniform float angle,clock,strength;void main(){
    vec3 d=normalize(dir);float a=acos(clamp(-d.z,-1.,1.)),b=atan(d.y,d.x);
    float delta=a-angle; if(abs(delta)>.083)discard;
    float curl=.006*sin(11.*b+clock*.75)+.003*sin(23.*b-clock);
    float silk=exp(-abs(delta-curl)*230.);
    float filament=exp(-abs(delta+.014+.004*sin(17.*b+clock))*390.);
    float dust=pow(max(0.,sin(61.*b-clock*1.7)*cos(9.*b+clock)),6.)*exp(-abs(delta-.028)*95.);
    float glow=.18*exp(-abs(delta)*45.);
    vec3 color=mix(vec3(.38,.83,.8),vec3(1.,.72,.35),.5+.5*sin(3.*b+clock*.15));
    gl_FragColor=vec4(color,min(.9,silk*.83+filament*.38+dust+glow)*strength);
  }`
 }));
 rim.position.copy(eye);rim.visible=false;rim.renderOrder=3;root.add(rim);
 function update(amount,t){
   root.updateWorldMatrix(true,false);matrix.value.copy(root.matrixWorld).invert();
   const angle=Math.PI*amount;edge.value=Math.cos(angle);rim.visible=amount>.001&&amount<.999;
   rim.material.uniforms.angle.value=angle;rim.material.uniforms.clock.value=t;
   rim.material.uniforms.strength.value=Math.min(1,amount*20,(1-amount)*20);
 }
 return {assign,prepare,rim,update,disable(mat){if(patched.has(mat))patched.get(mat).value=0}};
}
