import {
  AdditiveBlending, BufferGeometry, Color, DoubleSide, DynamicDrawUsage, Float32BufferAttribute,
  InstancedBufferAttribute, InstancedMesh, Mesh, Object3D, PlaneGeometry, ShaderMaterial, Vector3
} from "three";

const MAX_OUTLINE_POINTS = 64;
const GOLDEN_ANGLE = Math.PI * (3 - Math.sqrt(5));
const ASH_CAP = 132;
const CLOUD_CAP = 60;
const SMOKE_CAP = 56;
const smooth = (a, b, x) => {
  const t = Math.max(0, Math.min(1, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

export function makePalmHalo(root, name) {
  const geometry = new BufferGeometry();
  const position = new Float32BufferAttribute(new Float32Array(MAX_OUTLINE_POINTS * 6 * 3), 3)
    .setUsage(DynamicDrawUsage);
  const uv = new Float32BufferAttribute(new Float32Array(MAX_OUTLINE_POINTS * 6 * 2), 2);
  for (let i = 0; i < MAX_OUTLINE_POINTS; i++) {
    for (let j = 0; j < 6; j++) uv.setXY(i * 6 + j, j === 0 || j === 2 || j === 3 ? 0 : 1, i / MAX_OUTLINE_POINTS);
  }
  geometry.setAttribute("position", position);
  geometry.setAttribute("uv", uv);
  const material = new ShaderMaterial({
    uniforms: { strength: { value: 1 }, tick: { value: 0 } },
    vertexShader: `
      varying vec2 vUv;
      void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }`,
    fragmentShader: `
      uniform float strength;
      uniform float tick;
      varying vec2 vUv;
      void main(){
        float d=abs(vUv.x*2.0-1.0);
        float fade=(1.0-smoothstep(0.05,1.0,d))*strength;
        float pulse=0.77+0.23*sin(tick*10.0+vUv.y*40.0);
        vec3 color=mix(vec3(1.0,0.38,0.055),vec3(1.0,0.96,0.72),1.0-smoothstep(0.06,0.65,d));
        gl_FragColor=vec4(color,fade*pulse);
      }`,
    transparent: true, depthWrite: false, side: DoubleSide, blending: AdditiveBlending
  });
  const mesh = new Mesh(geometry, material);
  mesh.name = name;
  mesh.frustumCulled = false;
  mesh.renderOrder = 9;
  mesh.visible = false;
  root.add(mesh);
  const normal = new Vector3(), cross = new Vector3(), side = new Vector3();
  const a = new Vector3(), b = new Vector3();
  function write(points, width) {
    const count = Math.min(MAX_OUTLINE_POINTS, points.length);
    if (count < 3) return false;
    normal.set(0, 0, 0);
    for (let i = 0; i < count; i++) normal.add(cross.crossVectors(points[i], points[(i + 1) % count]));
    if (normal.lengthSq() < 1e-10) normal.set(0, 1, 0);
    else normal.normalize();
    for (let i = 0; i < count; i++) {
      const from = points[i], to = points[(i + 1) % count];
      side.subVectors(to, from).cross(normal).normalize().multiplyScalar(width);
      const offset = i * 6;
      a.copy(from).add(side); b.copy(to).add(side);
      position.setXYZ(offset, a.x, a.y, a.z);
      position.setXYZ(offset + 2, b.x, b.y, b.z);
      position.setXYZ(offset + 3, b.x, b.y, b.z);
      a.copy(from).sub(side); b.copy(to).sub(side);
      position.setXYZ(offset + 1, a.x, a.y, a.z);
      position.setXYZ(offset + 4, a.x, a.y, a.z);
      position.setXYZ(offset + 5, b.x, b.y, b.z);
    }
    geometry.setDrawRange(0, count * 6);
    position.needsUpdate = true;
    return true;
  }
  function dispose() { mesh.removeFromParent(); geometry.dispose(); material.dispose(); }
  return { mesh, write, dispose, uniforms: material.uniforms };
}

export function createPalmAftermath(root) {
  const ashGeo = new PlaneGeometry(1, 1).rotateX(-Math.PI / 2);
  const ashMat = new ShaderMaterial({
    vertexShader: `
      varying vec2 vUv;
      varying vec2 vGround;
      void main(){
        vec4 ground=instanceMatrix*vec4(position,1.0);
        vUv=uv*2.0-1.0;
        vGround=ground.xz;
        gl_Position=projectionMatrix*modelViewMatrix*ground;
      }`,
    fragmentShader: `
      varying vec2 vUv;
      varying vec2 vGround;
      void main(){
        float speck=fract(sin(dot(floor(vGround*3.4),vec2(91.7,67.1)))*4471.73);
        float rim=length(vUv)+(speck-0.5)*0.19;
        float alpha=(1.0-smoothstep(0.48,1.0,rim))*(0.54+speck*0.33);
        if(alpha<0.045) discard;
        gl_FragColor=vec4(mix(vec3(0.09,0.079,0.068),vec3(0.29,0.27,0.24),speck*speck),alpha);
      }`,
    transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2
  });
  const ash = new InstancedMesh(ashGeo, ashMat, ASH_CAP);
  ash.name = "palm-island-ash";
  ash.renderOrder = 2;
  ash.frustumCulled = false;
  ash.count = 0;
  ash.instanceMatrix.setUsage(DynamicDrawUsage);
  root.add(ash);

  const plumeGeo = new PlaneGeometry(1, 1);
  const opacity = new InstancedBufferAttribute(new Float32Array(CLOUD_CAP + SMOKE_CAP), 1).setUsage(DynamicDrawUsage);
  plumeGeo.setAttribute("opacityAt", opacity);
  const plumeMat = new ShaderMaterial({
    vertexShader: `
      attribute float opacityAt;
      varying vec2 vUv;
      varying vec3 vTint;
      varying float vOpacity;
      void main(){
        mat4 m=modelViewMatrix*instanceMatrix;
        vec4 p=m[3];
        p.xy+=position.xy*vec2(length(m[0].xyz),length(m[1].xyz));
        vUv=uv*2.0-1.0;
        vTint=instanceColor;
        vOpacity=opacityAt;
        gl_Position=projectionMatrix*p;
      }`,
    fragmentShader: `
      varying vec2 vUv;
      varying vec3 vTint;
      varying float vOpacity;
      void main(){
        float turbulence=(sin(vUv.x*11.0+vUv.y*9.0)+sin(vUv.x*16.0-vUv.y*7.0))*0.055;
        float edge=length(vUv)+turbulence;
        float density=(1.0-smoothstep(0.18,1.0,edge))*vOpacity;
        if(density<0.018) discard;
        gl_FragColor=vec4(vTint*(0.80+0.23*vUv.y+0.38*turbulence),density);
        #include <colorspace_fragment>
      }`,
    transparent: true, depthWrite: false
  });
  const plume = new InstancedMesh(plumeGeo, plumeMat, CLOUD_CAP + SMOKE_CAP);
  plume.name = "palm-mushroom-and-ruins-smoke";
  plume.renderOrder = 7;
  plume.frustumCulled = false;
  plume.count = 0;
  const color = new Color();
  plume.setColorAt(0, color);
  plume.instanceColor.setUsage(DynamicDrawUsage);
  plume.instanceMatrix.setUsage(DynamicDrawUsage);
  root.add(plume);
  const dummy = new Object3D();
  const core = new Color();
  let n = 0, a = 0;
  function smoke(x, y, z, width, height, tint, density) {
    if (n >= CLOUD_CAP + SMOKE_CAP) return;
    dummy.position.set(x, y, z);
    dummy.scale.set(width, height, 1);
    dummy.rotation.set(0, 0, 0);
    dummy.updateMatrix();
    plume.setMatrixAt(n, dummy.matrix);
    plume.setColorAt(n, tint);
    opacity.setX(n++, density);
  }
  function ashPatch(x, y, z, width, depth, angle) {
    if (a >= ASH_CAP) return;
    dummy.position.set(x, y, z);
    dummy.scale.set(width, 1, depth);
    dummy.rotation.set(0, angle, 0);
    dummy.updateMatrix();
    ash.setMatrixAt(a++, dummy.matrix);
  }
  function update(now, clouds, ruins) {
    n = 0; a = 0;
    const visibleClouds = clouds.filter(cloud=>now-cloud.at<8500).slice(-2);
    const clusterCount = Math.floor(CLOUD_CAP / Math.max(1,visibleClouds.length));
    const stemCount = Math.max(8,Math.round(clusterCount*.30));
    for (const cloud of visibleClouds) {
      const age = Math.max(0, (now - cloud.at) * .001);
      const rise = smooth(0, 1.7, age);
      const density = smooth(0, .28, age) * (1 - smooth(3.2, 8.5, age));
      const { x, y, z } = cloud.site;
      const span = cloud.span;
      if (density > .02) {
        for (let i = 0; i < clusterCount; i++) {
          const stem = i < stemCount;
          const layer = stem ? i / (stemCount-1) : (i-stemCount) / (clusterCount-stemCount-1);
          const angle = i * GOLDEN_ANGLE + age * .17;
          const swirl = Math.sin(i * 1.57 + age * 1.15);
          const height = span * rise * (stem ? .05 + .60 * layer : .63 + .15 * (1 - layer ** 2) + .10 * swirl);
          const radius = span * (stem ? .045 + .025 * swirl : (.10 + .29 * Math.sqrt(layer)) * (.60 + rise * .40));
          const size = span * (stem ? .16 + .05 * layer : .23 + .08 * swirl);
          const hot = (1 - smooth(.05, 1.8, age)) * (stem ? 1 : .60) * (.76 + .24 * swirl);
          core.setHex(i % 3 ? 0x534941 : 0x7c7168);
          color.setHex(0xff9b40).lerp(core, 1 - hot);
          smoke(x + Math.cos(angle) * radius + rise * age * span * .018, y + height, z + Math.sin(angle) * radius,
            size * (.35 + rise * .65), size * (stem ? 1.03 : .76), color, density * (stem ? .54 : .67));
        }
      }
    }
    const stride = Math.max(1, Math.ceil(ruins.length * 2 / SMOKE_CAP));
    for (let i = 0; i < ruins.length; i++) {
      const { base, width, depth, amount } = ruins[i];
      if (amount < .50) continue;
      const patchCount = ruins[i].scenery ? 2 : 3;
      for (let j = 0; j < patchCount; j++) {
        const angle = (i * 3 + j) * GOLDEN_ANGLE;
        const offset = j === 0 ? 0 : .58 + j * .16;
        ashPatch(base.x + Math.cos(angle) * width * offset, base.y + .04 + j * .016,
          base.z + Math.sin(angle) * depth * offset, Math.max(3, width) * (j ? 1.05 : 1.95),
          Math.max(3, depth) * (j ? 1.05 : 1.95), angle);
      }
      if (i % stride) continue;
      for (let j = 0; j < 2; j++) {
        const phase = (now * .00031 + i * .371 + j * .50) % 1;
        const size = Math.max(2.4, Math.min(9, width * .7));
        const drift = Math.sin(i * 2.87 + phase * 2.5);
        color.setHex(j ? 0x4c433c : 0x6a5e53);
        smoke(base.x + drift * size * phase, base.y + .65 + phase * size * 1.65,
          base.z + phase * size * .22, size * (.42 + phase * .70), size * (.65 + phase * .45),
          color, smooth(0, .17, phase) * (1 - smooth(.44, 1, phase)) * .50);
      }
    }
    ash.count = a;
    plume.count = n;
    if (a) ash.instanceMatrix.needsUpdate = true;
    if (n) {
      plume.instanceMatrix.needsUpdate = true;
      plume.instanceColor.needsUpdate = true;
      opacity.needsUpdate = true;
    }
    return visibleClouds.length;
  }
  function dispose() {
    for (const mesh of [ash, plume]) {
      mesh.removeFromParent();
      mesh.geometry.dispose();
      mesh.material.dispose();
      mesh.dispose();
    }
  }
  return { update, dispose };
}
