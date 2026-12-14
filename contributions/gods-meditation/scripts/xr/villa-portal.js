import * as T from "three";

// In the pinned WebXRManager, setSession registers its listeners synchronously,
// before awaiting the XR layer, and only removes them on a real session end.
// Roll back just this registration batch if the compositor rejects the layer.
export async function bindIslandLayer(renderer,session){
  const add=session.addEventListener,own=Object.getOwnPropertyDescriptor(session,"addEventListener"),batch=[];
  let binding;
  try{
    Object.defineProperty(session,"addEventListener",{configurable:true,value(...args){
      add.apply(session,args);batch.push(args);
    }});
    try{binding=renderer.xr.setSession(session)}
    finally{
      if(own)Object.defineProperty(session,"addEventListener",own);else delete session.addEventListener;
    }
    await binding;
  }catch(error){
    for(const args of batch)session.removeEventListener(...args);
    throw error;
  }
}

// Three changes the stencil test for every material. Use its state cache and
// lock the buffer across the destination draw, including both XR sub-cameras.
function stencilScope(gl,buffer){
  const front=new Int32Array(7),back=new Int32Array(7);
  const fields=["WRITEMASK","FUNC","REF","VALUE_MASK","FAIL","PASS_DEPTH_FAIL","PASS_DEPTH_PASS"];
  const keys=prefix=>fields.map(field=>gl[prefix+field]);
  const frontKeys=keys("STENCIL_"),backKeys=keys("STENCIL_BACK_");
  let enabled,clear;
  return {
    save(){
      enabled=gl.isEnabled(gl.STENCIL_TEST);
      clear=gl.getParameter(gl.STENCIL_CLEAR_VALUE);
      for(let i=0;i<fields.length;i++){
        front[i]=gl.getParameter(frontKeys[i]);back[i]=gl.getParameter(backKeys[i]);
      }
    },
    readOnly(){
      buffer.setTest(true);buffer.setFunc(gl.EQUAL,1,0xff);
      buffer.setOp(gl.KEEP,gl.KEEP,gl.KEEP);buffer.setMask(0);buffer.setLocked(true);
    },
    restore(){
      buffer.setLocked(false);buffer.setTest(enabled);buffer.setClear(clear);
      buffer.setMask(front[0]);buffer.setFunc(front[1],front[2],front[3]);
      buffer.setOp(front[4],front[5],front[6]);
      if(front.some((v,i)=>v!==back[i])){
        gl.stencilMaskSeparate(gl.BACK,back[0]);gl.stencilFuncSeparate(gl.BACK,back[1],back[2],back[3]);
        gl.stencilOpSeparate(gl.BACK,back[4],back[5],back[6]);
        buffer.reset(); // The next Three material must program both faces.
      }
    }
  };
}

export function createVillaPortal(renderer,display,foreground,gameEye){
  const maskMaterial=new T.MeshBasicMaterial({depthTest:true,depthWrite:false,colorWrite:false,
    stencilWrite:true,stencilRef:1,stencilFunc:T.AlwaysStencilFunc,stencilZPass:T.ReplaceStencilOp});
  const farMaterial=new T.ShaderMaterial({depthTest:true,depthFunc:T.AlwaysDepth,depthWrite:true,colorWrite:false,
    stencilWrite:true,stencilRef:1,stencilFunc:T.EqualStencilFunc,stencilWriteMask:0,
    vertexShader:`void main(){
      gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      gl_Position.z=gl_Position.w;
    }`,
    fragmentShader:"void main(){gl_FragColor=vec4(0.);}"});
  const aperture=new T.Scene(),overlay=new T.Scene();
  function surface(scene,geometry,material,name){
    const mesh=new T.Mesh(geometry,material);
    mesh.name=name;mesh.matrixAutoUpdate=false;scene.add(mesh);return mesh;
  }
  const mask=surface(aperture,display.geometry,maskMaterial,"portalMask");
  const far=surface(aperture,display.geometry,farMaterial,"portalFarDepth");
  far.renderOrder=1;
  const surfaces=foreground.map(source=>{
    const face=source.userData.panel?.face??source;
    const proxyMaterial=source.userData.panel?face.material.clone():face.material;
    if(source.userData.panel){
      // A close landscape prop cannot cover a button. The glass stencil
      // still clips the button wherever a cabinet or the return sign occludes it.
      Object.assign(proxyMaterial,{depthTest:false,depthWrite:false,stencilWrite:true,
        stencilWriteMask:0,stencilRef:1,stencilFunc:T.EqualStencilFunc});
    }
    const proxy=surface(overlay,face.geometry,proxyMaterial,"portalForeground");
    proxy.renderOrder=face.renderOrder;
    return {source,face,proxy};
  });
  const position=new T.Vector3(),rotation=new T.Quaternion(),scale=new T.Vector3();
  const center=new T.Vector3(),eye=new T.Vector3(),up=new T.Vector3(0,1,0),basis=new T.Matrix4();
  const authoredView=new T.Quaternion().setFromRotationMatrix(basis.lookAt(gameEye,new T.Vector3(0,1,-4),up)).invert();
  const lights=[];
  let lightsDirty=true,alignedLights=0;
  function alignLights(content){
    if(lightsDirty){
      lights.length=0;
      content.traverse(node=>{
        if(node.isHemisphereLight||node.isDirectionalLight||node.isPointLight||node.isSpotLight)
          lights.push({node,position:new T.Vector3()});
      });
      lightsDirty=false;
    }
    for(const light of lights){
      const node=light.node;
      light.position.copy(node.position);light.intensity=node.intensity;light.distance=node.distance;
      light.freeTarget=node.target&&!node.target.parent;
      alignedLights++;
      if(node.isHemisphereLight){
        // Three interprets this *world position* as a direction from zero.
        node.getWorldPosition(eye).sub(content.position).normalize();
        node.position.copy(node.parent.worldToLocal(eye));
      }
      if(node.isPointLight||node.isSpotLight){
        node.intensity*=content.scale.x**node.decay;node.distance*=content.scale.x;
      }
      if(light.freeTarget)content.add(node.target);
    }
  }
  function restoreLights(){
    while(alignedLights>0){
      const light=lights[--alignedLights];
      const node=light.node;
      if(node.isHemisphereLight)node.position.copy(light.position);
      if(node.isPointLight||node.isSpotLight){node.intensity=light.intensity;node.distance=light.distance}
      if(light.freeTarget){node.target.removeFromParent();node.target.updateMatrixWorld(true)}
    }
  }
  let target=null,scope=null,failed=false,previousMode,verifiedFrames=0;
  let restoredXRTarget=null;
  function mode(request){
    if(previousMode!==request){failed=false;previousMode=request;verifiedFrames=0}
    if(request!=="parallax"&&!failed){
      try{
        const gl=renderer.getContext?.();
        if(gl&&gl.getParameter(gl.STENCIL_BITS)>=1)return "stencil";
      }catch{failed=true}
    }
    verifiedFrames=0;
    return "parallax";
  }
  function stereo(world,content,camera,screen,seat){
    const gl=renderer.getContext(),buffer=renderer.state.buffers.stencil;
    scope??=stencilScope(gl,buffer);
    const autoClear=renderer.autoClear,autoClearStencil=renderer.autoClearStencil;
    const glassLayers=screen.layers.mask,displayLayers=display.layers.mask;
    const xrTarget=renderer.getRenderTarget(),samples=xrTarget?.samples;
    // The villa owns this WebGLRenderer. Consecutive stereo frames finish by
    // restoring this exact state. Re-reading 16 driver values at every frame
    // stalls the PICO emulator's GPU command stream.
    if(!xrTarget?.isXRRenderTarget||xrTarget!==restoredXRTarget)scope.save();
    restoredXRTarget=null;
    const storeDepth=xrTarget?.storeMultisampledDepthBuffer;
    let calls=0;
    position.copy(content.position);rotation.copy(content.quaternion);scale.copy(content.scale);
    function draw(scene){renderer.render(scene,camera);calls+=renderer.info.render.calls}
    try{
      // Keep the already-bound XR framebuffer intact between passes. Three
      // normally resolves (and on tile GPUs may discard) MSAA after EACH render.
      if(xrTarget?.isXRRenderTarget){xrTarget.samples=0;xrTarget.storeMultisampledDepthBuffer=true}
      screen.layers.mask=display.layers.mask=0; // Children and ray targets stay live.
      for(const item of surfaces)item.proxy.visible=item.source.visible;
      for(const item of surfaces){
        if(item.proxy.visible){
          item.face.updateWorldMatrix(true,false);item.proxy.matrix.copy(item.face.matrixWorld);
          item.proxy.matrixWorldNeedsUpdate=true;
          if(item.source.userData.panel){
            item.proxy.material.opacity=item.face.material.opacity;
            item.proxy.material.color.copy(item.face.material.color);
          }
        }
        item.source.visible=false;
      }
      buffer.setClear(0);renderer.autoClear=true;renderer.autoClearStencil=true;
      draw(world);
      renderer.autoClear=false;
      display.updateWorldMatrix(true,false);
      mask.matrix.copy(display.matrixWorld);far.matrix.copy(mask.matrix);
      mask.matrixWorldNeedsUpdate=far.matrixWorldNeedsUpdate=true;
      draw(aperture);
      // Anchor the authored landscape eye at the glass. Use the nominal seat
      // for composition so leaning or widening the IPD never moves the scenery.
      center.setFromMatrixPosition(mask.matrix);
      content.quaternion.setFromRotationMatrix(basis.lookAt(seat,center,up)).multiply(authoredView);
      // The 44 cm pane frames several metres of the authored landscape while
      // the foreground, pier and distant horizon keep separate binocular depths.
      content.scale.setScalar(.09);
      content.position.copy(center).sub(eye.copy(gameEye).multiply(content.scale).applyQuaternion(content.quaternion));
      alignLights(content);
      scope.readOnly();
      draw(content);
      buffer.setLocked(false);buffer.setTest(false);
      if(xrTarget?.isXRRenderTarget)xrTarget.samples=samples; // Resolve once, after the foreground.
      draw(overlay);
      if(verifiedFrames<2){
        const error=gl.getError();
        if(error!==gl.NO_ERROR)throw new Error("Portal WebGL error "+error);
        verifiedFrames++;
      }
    }finally{
      renderer.autoClear=autoClear;renderer.autoClearStencil=autoClearStencil;
      if(xrTarget?.isXRRenderTarget){xrTarget.samples=samples;xrTarget.storeMultisampledDepthBuffer=storeDepth}
      restoreLights();
      content.position.copy(position);content.quaternion.copy(rotation);content.scale.copy(scale);content.updateMatrixWorld(true);
      screen.layers.mask=glassLayers;display.layers.mask=displayLayers;
      for(const item of surfaces)item.source.visible=item.proxy.visible;
      scope.restore();
    }
    releaseTarget();
    if(xrTarget?.isXRRenderTarget)restoredXRTarget=xrTarget;
    return calls;
  }
  function releaseTarget(){
    if(!target)return;
    display.material.map=null;display.material.needsUpdate=true;target.dispose();target=null;
  }
  function parallax(content,camera){
    if(!target){
      target=new T.WebGLRenderTarget(448,280);
      display.material.map=target.texture;display.material.needsUpdate=true;
    }
    const prior=renderer.getRenderTarget(),xr=renderer.xr.enabled;
    try{
      renderer.xr.enabled=false;renderer.setRenderTarget(target);renderer.render(content,camera);
      return renderer.info.render.calls;
    }finally{
      try{renderer.setRenderTarget(prior)}finally{renderer.xr.enabled=xr}
    }
  }
  return {mode,stereo,parallax,otherDraw(){restoredXRTarget=null},failed(){failed=true},lightsChanged(){lightsDirty=true},
    reset(){failed=false;verifiedFrames=0;lightsDirty=true;lights.length=0},dispose(){
    releaseTarget();
    lights.length=0;
    for(const item of surfaces)if(item.source.userData.panel)item.proxy.material.dispose();
    maskMaterial.dispose();farMaterial.dispose();overlay.clear();aperture.clear();
  }};
}

// A peripheral veil in each eye's clip space. The tracked projection, viewer
// pose and scene clocks continue uninterrupted through an immediate phase change.
export function villaCrossing(){
  let veil=null,start=null;
  function stop(){
    if(!veil)return;
    veil.removeFromParent();veil.geometry.dispose();veil.material.dispose();veil=null;
  }
  return {stop,begin(scene){
    stop();start=null;
    veil=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({
      transparent:true,depthTest:false,depthWrite:false,toneMapped:false,
      uniforms:{progress:{value:0}},
      vertexShader:"varying vec2 p;void main(){p=position.xy;gl_Position=vec4(p,0.,1.);}",
      fragmentShader:`varying vec2 p;uniform float progress;
        void main(){
          float r=length(p), edge=smoothstep(.32,1.2,r);
          float band=exp(-9.*abs(r-mix(.61,1.25,progress)));
          vec2 cell=floor(p*83.);
          float dust=step(.986,fract(sin(dot(cell,vec2(17.1,91.7)))*4375.1));
          float light=edge*(.13+band*(.30+.32*dust))*(1.-smoothstep(0.,1.,progress));
          gl_FragColor=vec4(1.,.75,.43,light);
        }`
    }));
    veil.name="villaCrossing";veil.frustumCulled=false;veil.renderOrder=Infinity;scene.add(veil);
  },update(now){
    if(!veil)return;
    start??=now;
    const t=(now-start)/.38;
    if(t>=1)stop();else veil.material.uniforms.progress.value=t;
  }};
}
