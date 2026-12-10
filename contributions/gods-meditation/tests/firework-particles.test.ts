import test from "node:test";
import assert from "node:assert/strict";
const threeModule: string = "three";
const {AdditiveBlending} = await import(threeModule);
const {fireworkTiming, makeFireworkParticles} = await import(new URL("../scripts/creation/firework-particles.js", import.meta.url).href);
const {makeNightScene} = await import(new URL("../scripts/creation/night-scenes.js", import.meta.url).href);

test("the four fireworks keep separate coloured bursts, two waves and a bounded geometry", () => {
  const keep = <T>(resource: T): T => resource;
  const {layers:[body, glow], update} = makeFireworkParticles(keep, keep);
  assert.equal(body.material.premultipliedAlpha, true);
  assert.equal(glow.material.blending, AdditiveBlending);
  for (const layer of [body, glow]) {
    assert.equal(layer.material.depthTest, true);
    assert.equal(layer.material.depthWrite, false);
  }
  const {motion, shape, tint} = body.geometry.attributes;
  assert.equal(fireworkTiming.hold, .78);
  assert.equal(body.geometry.instanceCount, 640);
  assert.equal(glow.geometry.instanceCount, 96);
  assert.ok((body.geometry.instanceCount + glow.geometry.instanceCount) * 4 < 3076);
  for (let burst = 0; burst < 4; burst++) {
    const heads = [0, 0], trailSpans = [0, 0, 0], colour = [];
    for (let i = 0; i < motion.count; i++) {
      if (Math.abs(motion.getX(i) - burst * fireworkTiming.phaseStep) > 1e-5) continue;
      colour.push([tint.getX(i), tint.getY(i), tint.getZ(i)]);
      assert.ok(motion.getY(i) + motion.getW(i) < fireworkTiming.period);
      if (shape.getX(i) < 2) heads[Number(motion.getY(i) > 0)]++;
      else trailSpans[shape.getZ(i)]++;
      if (motion.getY(i) > 0) assert.ok(Math.abs(motion.getY(i) - fireworkTiming.secondWave) < 1e-5);
    }
    assert.deepEqual(heads, [74, 38]);
    assert.deepEqual(trailSpans, [16, 16, 16]);
    assert.equal(new Set(colour.map(value => value.join(","))).size, 1);
  }
  assert.equal(body.material.uniforms.t, glow.material.uniforms.t);
  update(19.24);
  assert.equal(body.material.uniforms.t.value, 19.24);
});

test("leaving the fireworks disposes both batches and discards the previous clock", () => {
  const scene = makeNightScene("fireworks");
  const particles = scene.root.children.filter((child: {name: string}) => child.name.startsWith("firework-"));
  assert.equal(particles.length, 2);
  let releases = 0;
  for (const layer of particles) {
    layer.geometry.addEventListener("dispose", () => releases++);
    layer.material.addEventListener("dispose", () => releases++);
  }
  scene.update(1.1);
  scene.dispose();
  scene.dispose();
  scene.update(20);
  assert.equal(releases, 4);
  assert.equal(scene.root.children.length, 0);
  assert.equal(particles[0].material.uniforms.t.value, 1.1);
  const fresh = makeNightScene("fireworks");
  assert.equal(fresh.root.getObjectByName("firework-accents").material.uniforms.t.value, 0);
  fresh.dispose();
});
