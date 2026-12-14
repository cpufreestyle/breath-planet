import {Mesh, PlaneGeometry, ShaderMaterial} from "three";

// Render into both eye buffers. The static quad incurs no draws outside a crossing.
export function createSceneCurtain(scene, invalidate = () => {}) {
  const material = new ShaderMaterial({
    uniforms: {amount: {value: 0}},
    vertexShader: "void main(){gl_Position=vec4(position.xy,0.,1.);}",
    fragmentShader: "uniform float amount;void main(){gl_FragColor=vec4(.035,.055,.065,amount);}",
    transparent: true, depthTest: false, depthWrite: false
  });
  const quad = new Mesh(new PlaneGeometry(2, 2), material);
  quad.frustumCulled = false;
  quad.renderOrder = 100000;
  quad.visible = false;
  scene.add(quad);
  let started = 0, duration = 0, closing = true, pending = false;
  function fade(cover, milliseconds) {
    closing = cover;
    started = performance.now();
    duration = milliseconds;
    quad.visible = true;
    update();
    invalidate();
    return new Promise(resolve => setTimeout(resolve, milliseconds));
  }
  function update() {
    if (!quad.visible) return;
    const t = Math.min(1, (performance.now() - started) / duration);
    const eased = t * t * (3 - 2 * t);
    material.uniforms.amount.value = closing ? eased : 1 - eased;
  }
  async function cross(action) {
    if (pending) return;
    pending = true;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    try {
      await fade(true, reduced ? 48 : 180);
      await action();
    } finally {
      await fade(false, reduced ? 48 : 250);
      quad.visible = false;
      pending = false;
      invalidate();
    }
  }
  return {cross, update, get active(){return quad.visible}, dispose(){
    scene.remove(quad); quad.geometry.dispose(); material.dispose();
  }};
}
