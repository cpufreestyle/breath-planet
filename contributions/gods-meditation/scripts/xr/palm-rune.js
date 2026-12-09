import {
  AdditiveBlending, BoxGeometry, BufferGeometry, Color, DoubleSide, DynamicDrawUsage,
  Float32BufferAttribute, Group, InstancedBufferAttribute, InstancedMesh, Matrix4,
  Mesh, MeshBasicMaterial, Object3D, PlaneGeometry, Points, PointsMaterial, RingGeometry, ShaderMaterial, Vector3
} from "three";
import { makePalmHalo } from "./palm-aftermath.js";

const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
const ease = x => x * x * (3 - 2 * x);
const fingers = [
  [-.52, -.12, -.90, .32, .17],
  [-.36, -.42, -.53, -1.02, .123],
  [-.08, -.47, -.13, -1.19, .13],
  [.19, -.45, .28, -1.06, .123],
  [.42, -.38, .62, -.83, .11]
];

export function palmSdf(x, z) {
  let d = (Math.hypot(x / .61, (z + .02) / .67) - 1) * .61;
  for (const [ax, az, bx, bz, r] of fingers) {
    const dx = bx - ax, dz = bz - az;
    const t = clamp(((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz), 0, 1);
    d = Math.min(d, Math.hypot(x - ax - t * dx, z - az - t * dz) - r);
  }
  return d;
}

// Early-Z friendly deep palm relief with scorched rim and rune-matched glowing fissures.
function makeScorchedCraterGeometry() {
  const pos = [], uvs = [], colors = [], indices = [];
  const nx = 38, nz = 40;
  const c = new Color();
  for (let j = 0; j <= nz; j++) for (let i = 0; i <= nx; i++) {
    const u = i / nx, v = j / nz;
    const x = -1.32 + 2.64 * u, z = -1.56 + 2.64 * v;
    const d = palmSdf(x, z);
    const wall = clamp((d + .16) / .20, 0, 1);
    // Deep recessed palm cavity + raised scorched earth lip; kept slightly above street (y>=0.008 at rim)
    // so polygonOffset cleanly avoids z-fighting without overriding gl_FragDepth.
    const pit = -.32 * (1 - ease(wall));
    const lip = .105 * Math.exp(-((d - .055) ** 2) / .0042);
    const outerFlat = smoothstep(.18, .36, d);
    const height = (pit + lip) * (1 - outerFlat) + .018 * outerFlat;
    const grain = .04 * Math.sin(i * 67.3 + j * 43.1);
    const charFactor = clamp(1 - (d + .06) / .38, 0, 1);
    c.setHex(d > .03 ? 0x5c402c : 0x1e1612).lerp(new Color(0x120d0b), charFactor * .65);
    c.multiplyScalar(.78 + .25 * wall + grain);
    pos.push(x, height, z);
    uvs.push(x / 1.32, z / 1.56);
    colors.push(c.r, c.g, c.b);
  }
  for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) {
    const x = -1.32 + 2.64 * (i + .5) / nx, z = -1.56 + 2.64 * (j + .5) / nz;
    if (palmSdf(x, z) > .38) continue;
    const a = j * (nx + 1) + i, b = a + nx + 1;
    indices.push(a, b, a + 1, b, b + 1, a + 1);
  }
  const g = new BufferGeometry();
  g.setAttribute("position", new Float32BufferAttribute(pos, 3));
  g.setAttribute("uv", new Float32BufferAttribute(uvs, 2));
  g.setAttribute("color", new Float32BufferAttribute(colors, 3));
  g.setIndex(indices);
  g.computeVertexNormals();
  return g;
}

function smoothstep(a, b, x) {
  const t = clamp((x - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
}

// Procedural Buddha Palm Sigil Shader (rotating golden-fire rings + five-finger palm rune core)
const RUNE_VERT = `
varying vec2 vUv;
void main() {
  vUv = uv * 2.0 - 1.0;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`;

const RUNE_FRAG = `
uniform float uTime;
uniform float uWrite;
uniform float uPower;
uniform float uSeed;
varying vec2 vUv;

float sdSeg(vec2 p, vec2 a, vec2 b) {
  vec2 pa = p - a, ba = b - a;
  float h = clamp(dot(pa, ba) / dot(ba, ba), 0.0, 1.0);
  return length(pa - ba * h);
}

float sdPalm(vec2 p) {
  vec2 q = p * 1.48;
  float d = (length(vec2(q.x / 0.61, (q.y + 0.02) / 0.67)) - 1.0) * 0.61;
  d = min(d, sdSeg(q, vec2(-0.52, -0.12), vec2(-0.90,  0.32)) - 0.16);
  d = min(d, sdSeg(q, vec2(-0.36, -0.42), vec2(-0.53, -1.02)) - 0.115);
  d = min(d, sdSeg(q, vec2(-0.08, -0.47), vec2(-0.13, -1.19)) - 0.12);
  d = min(d, sdSeg(q, vec2( 0.19, -0.45), vec2( 0.28, -1.06)) - 0.115);
  d = min(d, sdSeg(q, vec2( 0.42, -0.38), vec2( 0.62, -0.83)) - 0.105);
  return d;
}

void main() {
  vec2 p = vUv;
  float r = length(p);
  if (r > 1.0 || uWrite <= 0.01) discard;
  float a = atan(p.y, p.x);
  float turn = uTime * 1.1 + uSeed;

  // Outer rotating dial + broken arcane ring + 8-point lotus star
  float ring1 = smoothstep(0.032, 0.0, abs(r - 0.94));
  float ring2 = smoothstep(0.018, 0.0, abs(r - 0.84));
  float ticks = smoothstep(0.28, 0.0, abs(fract((a + turn * 0.5) / 6.2832 * 24.0) - 0.5)) * step(0.84, r) * step(r, 0.94);
  float broken = smoothstep(0.02, 0.0, abs(r - 0.74)) * step(0.32, fract((a - turn * 0.8) / 6.2832 * 12.0));
  float star = smoothstep(0.03, 0.0, abs(r - (0.64 + 0.08 * cos((a + turn * 0.4) * 5.0))));

  // Inner Buddha Palm outline & radiant heart
  float pd = sdPalm(vec2(p.x, -p.y));
  float palmRim = smoothstep(0.065, 0.0, abs(pd)) * 1.45;
  float palmFill = smoothstep(0.03, -0.14, pd) * (0.28 + 0.22 * sin(uTime * 8.0 + r * 9.0));
  float core = exp(-r * r * 6.5) * 0.6;

  // Progressive write sweep around circumference
  float sweep = fract(a / 6.2832 + 0.5);
  float drawn = smoothstep(sweep - 0.08, sweep, uWrite * 1.12);
  float tipSpark = exp(-pow(abs(sweep - fract(uWrite)), 2.0) * 180.0) * (1.0 - smoothstep(0.95, 1.0, uWrite));

  float intensity = (ring1 + ring2 * 0.85 + ticks * 0.7 + broken * 0.8 + star * 0.65 + palmRim + palmFill + core) * drawn + tipSpark * 1.8;
  intensity *= uPower;
  if (intensity < 0.02) discard;

  vec3 fire = mix(vec3(1.0, 0.34, 0.06), vec3(1.0, 0.86, 0.32), clamp(intensity * 0.65, 0.0, 1.0));
  vec3 hot = mix(fire, vec3(1.0, 0.98, 0.90), smoothstep(1.15, 2.1, intensity));
  gl_FragColor = vec4(hot * intensity, clamp(intensity * 0.92, 0.0, 1.0));
}`;

const CRATER_VERT = `
varying vec3 vColor;
varying vec2 vLocal;
varying vec3 vNormalDir;
void main() {
  vColor = color;
  vLocal = position.xz;
  vNormalDir = normalize(normal);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`;

const CRATER_FRAG = `
uniform float uHeat;
uniform float uTime;
uniform float uSeed;
varying vec3 vColor;
varying vec2 vLocal;
varying vec3 vNormalDir;

void main() {
  vec3 light = normalize(vec3(-0.46, 0.84, 0.27));
  float ndl = 0.58 + 0.46 * max(0.0, dot(vNormalDir, light));
  float r = length(vLocal);
  float a = atan(vLocal.y, vLocal.x);
  // Rune-matched scorched ring & radial fissures glowing with cooling magma/embers
  float runeRing = smoothstep(0.075, 0.0, abs(r - 0.88)) + smoothstep(0.055, 0.0, abs(r - 0.52));
  float cracks = smoothstep(0.08, 0.0, abs(sin(a * 5.0 + uSeed + r * 4.2))) * smoothstep(1.25, 0.15, r);
  float fissure = clamp(runeRing * 0.75 + cracks * 0.9, 0.0, 1.0);
  float emberPulse = 0.75 + 0.25 * sin(uTime * 5.2 + r * 7.0 + a * 3.0);
  float scorch = smoothstep(1.38, 0.55, r);

  vec3 base = mix(vColor * ndl, vec3(0.07, 0.05, 0.045), scorch * 0.72);
  vec3 glowCol = mix(vec3(0.95, 0.24, 0.03), vec3(1.0, 0.82, 0.34), clamp(uHeat * 1.1, 0.0, 1.0));
  // Keep residual dark-red ember glow inside rune cracks even after initial cooling
  float glowStrength = fissure * (0.14 + uHeat * 1.35) * emberPulse;
  vec3 finalCol = base + glowCol * glowStrength;
  float alpha = 1.0 - smoothstep(1.18, 1.44, r);
  if (alpha < 0.02) discard;
  gl_FragColor = vec4(finalCol, alpha);
  #include <colorspace_fragment>
}`;

const SMOKE_VERT = `
attribute float aAlpha;
attribute float aKind;
varying vec2 vQuad;
varying vec3 vTint;
varying float vAlpha;
varying float vKind;
void main() {
  vQuad = position.xy * 2.0;
  vTint = instanceColor;
  vAlpha = aAlpha;
  vKind = aKind;
  mat4 bb = modelViewMatrix * instanceMatrix;
  vec4 center = bb[3];
  vec2 ext = vec2(length(bb[0].xyz), length(bb[1].xyz));
  center.xy += position.xy * ext;
  gl_Position = projectionMatrix * center;
}`;

const SMOKE_FRAG = `
varying vec2 vQuad;
varying vec3 vTint;
varying float vAlpha;
varying float vKind;
void main() {
  float r = length(vQuad);
  if (r > 1.0) discard;
  float soft = smoothstep(1.0, 0.15, r);
  float spark = pow(max(1.0 - r, 0.0), 2.4);
  float a = (vKind > 0.5 ? spark : soft * 0.78) * vAlpha;
  if (a < 0.01) discard;
  vec3 col = vKind > 0.5 ? vTint * 1.65 : vTint;
  gl_FragColor = vec4(col, a);
  #include <colorspace_fragment>
}`;

const FX_CAP = 320;

export function createPalmRuneSystem(root) {
  const handEffects = new Map();
  const areaRing=Array.from({length:32},(_,i)=>{
    const a=2*Math.PI*i/32;
    return new Vector3(Math.cos(a)*.058,0,Math.sin(a)*.058);
  });
  const newHandEffect = source => {
    const suffix = source ? "-" + (source.handedness ?? "unknown") : "";
    const geometry = new BufferGeometry();
    const positions = new Float32BufferAttribute(new Float32Array(24 * 3), 3).setUsage(DynamicDrawUsage);
    geometry.setAttribute("position", positions);
    const material = new PointsMaterial({color:0xffcb72, size:3, sizeAttenuation:false, transparent:true, depthWrite:false, blending:AdditiveBlending});
    material.onBeforeCompile = shader => {
      shader.fragmentShader = shader.fragmentShader.replace("#include <map_particle_fragment>", `
        #include <map_particle_fragment>
        float radius = length(gl_PointCoord * 2.0 - 1.0);
        if (radius >= 1.0) discard;
        float core = 1.0 - smoothstep(0.05, 0.40, radius);
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(1.0, 0.96, 0.83), core);
        diffuseColor.a *= (1.0 - smoothstep(0.10, 1.0, radius));
      `);
    };
    material.customProgramCacheKey = () => "palm-charge-photon";
    const gather = new Points(geometry,material);
    gather.name = "divine-palm-inflow" + suffix;
    gather.frustumCulled = false;
    gather.visible = false;
    root.add(gather);
    const halo = makePalmHalo(root,"divine-palm-outline"+suffix);
    return { gather,positions,halo,outline:[], locked:false, width:0, lastUpdate:0 };
  };
  function focusPalm(point,progress,locked,now,cityUnitsPerMeter,source,outline,worldToLocal){
    let effect = handEffects.get(source);
    if (!effect && !point) return;
    if (!effect) {
      effect = newHandEffect(source);
      handEffects.set(source,effect);
    }
    const {gather,positions,halo} = effect;
    effect.lastUpdate = now;
    effect.locked = !!point && !!locked;
    gather.visible = !!point;
    halo.mesh.visible = false;
    if (!point) {
      effect.outline.length = 0;
      return;
    }
    const amount = clamp(progress || 0,0,1);
    gather.material.opacity = locked ? .94 : .34 + amount*.51;
    gather.material.size = 3.4 + amount*2.2;
    gather.scale.setScalar(cityUnitsPerMeter);
    gather.position.copy(point);
    for(let i=0;i<positions.count;i++){
      const phase=(i/positions.count+now*(.0010+amount*.0013))%1;
      const angle=i*2.39996+phase*2.7;
      const radius=(.16+amount*.075+(i%5)*.023)*(1-phase)**1.55;
      positions.setXYZ(i,Math.cos(angle)*radius,(i%3-1)*radius*.85,Math.sin(angle)*radius);
    }
    positions.needsUpdate=true;
    if (locked && outline?.length >= 3) {
      for (let i = 0; i < outline.length; i++) {
        effect.outline[i] ??= new Vector3();
        effect.outline[i].copy(outline[i]);
        if (worldToLocal) effect.outline[i].applyMatrix4(worldToLocal);
        effect.outline[i].sub(point);
      }
      effect.outline.length = outline.length;
      effect.width = cityUnitsPerMeter * .007;
      halo.mesh.position.copy(point);
      halo.mesh.scale.setScalar(1);
      halo.mesh.visible = halo.write(effect.outline,effect.width);
      halo.uniforms.tick.value = now * .001;
    }else if(locked){
      // Grip-only tracking reports a position but no finger outline.
      effect.outline.length=0;
      halo.mesh.position.copy(point);
      halo.mesh.scale.setScalar(cityUnitsPerMeter);
      halo.mesh.visible=halo.write(areaRing,.006);
      halo.uniforms.tick.value=now*.001;
    }
  }
  function handSnapshot(source) {
    const effect = handEffects.get(source);
    if (!effect?.locked || !effect.outline.length) return null;
    return { origin:effect.gather.position.clone(), outline:effect.outline.map(p=>p.clone()), width:effect.width };
  }
  function clearHands() {
    for (const [source,effect] of handEffects) {
      if (source) disposeHand(source,effect);
      else focusPalm(null,0,false,0,1);
    }
  }
  function disposeHand(source,effect) {
    effect.gather.removeFromParent();
    effect.gather.geometry.dispose();
    effect.gather.material.dispose();
    effect.halo.dispose();
    handEffects.delete(source);
  }
  const craterGeo = makeScorchedCraterGeometry();
  const runePlaneGeo = new PlaneGeometry(2, 2);
  const rubbleGeo = new BoxGeometry(1, 1, 1);
  const rubbleMat = new MeshBasicMaterial({ color: 0x4b3b30 });
  const envGeo = new BoxGeometry(.48, .035, .32);
  const envMat = new MeshBasicMaterial({ color: 0xfff3dc });
  const chimePostGeo = new BoxGeometry(.16, 2.8, .16);
  const chimeBarGeo = new BoxGeometry(1.15, .12, .12);
  const chimeTubeGeo = new BoxGeometry(.09, .78, .09);
  const woodMat = new MeshBasicMaterial({ color: 0x6f4b32 });
  const brassMat = new MeshBasicMaterial({ color: 0xe8b95c });
  const waveGeo = new RingGeometry(.86, 1.0, 48);
  waveGeo.rotateX(-Math.PI / 2);

  // Shared zero-alloc particle pool for fluid air-rune trails, comet fire wake, smoke plumes & embers
  const pGeo = new PlaneGeometry(1, 1);
  const pAlpha = new InstancedBufferAttribute(new Float32Array(FX_CAP), 1).setUsage(DynamicDrawUsage);
  const pKind = new InstancedBufferAttribute(new Float32Array(FX_CAP), 1).setUsage(DynamicDrawUsage);
  pGeo.setAttribute("aAlpha", pAlpha);
  pGeo.setAttribute("aKind", pKind);
  const pMat = new ShaderMaterial({
    vertexShader: SMOKE_VERT,
    fragmentShader: SMOKE_FRAG,
    transparent: true,
    depthWrite: false
  });
  const pMesh = new InstancedMesh(pGeo, pMat, FX_CAP);
  pMesh.name = "divine-palm-rune-fx";
  pMesh.count = 0;
  pMesh.frustumCulled = false;
  pMesh.renderOrder = 6;
  pMesh.instanceMatrix.setUsage(DynamicDrawUsage);
  const tmpColor = new Color();
  pMesh.setColorAt(0, tmpColor);
  pMesh.instanceColor.setUsage(DynamicDrawUsage);
  root.add(pMesh);

  const pool = Array.from({ length: FX_CAP }, () => ({
    owner: null, active: false, born: 0, life: 1,
    x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0,
    size0: .1, size1: .2, grav: 0, drag: 0, kind: 1, color: 0xffc857, alpha: 1
  }));
  let poolCursor = 0;

  // Active air-drawn rune visual (shown while drawing & armed in city-local coordinates)
  const runeMat = new ShaderMaterial({
    uniforms: { uTime: { value: 0 }, uWrite: { value: 0 }, uPower: { value: 1 }, uSeed: { value: 0 } },
    vertexShader: RUNE_VERT,
    fragmentShader: RUNE_FRAG,
    transparent: true,
    depthWrite: false,
    side: DoubleSide,
    blending: AdditiveBlending
  });
  const runeMesh = new Mesh(runePlaneGeo, runeMat);
  runeMesh.name = "divine-air-rune";
  runeMesh.visible = false;
  runeMesh.renderOrder = 8;
  root.add(runeMesh);

  const runeState = {
    phase: "idle", // "idle" | "drawing" | "armed"
    fingers: 1,
    points: [],
    length: 0,
    center: new Vector3(),
    normal: new Vector3(0, 0, 1),
    angle: Math.PI,
    scale: 1,
    seed: 0,
    startedAt: 0,
    armedAt: 0,
    lastPointAt: 0
  };

  const dummy = new Object3D();
  const vA = new Vector3(), vB = new Vector3();
  let serial = 0;

  function rng() {
    serial = (Math.imul(serial + 1, 1664525) + 1013904223) >>> 0;
    return serial / 4294967296;
  }

  function spawnFx(owner, opts) {
    for (let k = 0; k < FX_CAP; k++) {
      const idx = (poolCursor + k) % FX_CAP;
      const p = pool[idx];
      if (!p.active || k === FX_CAP - 1) {
        poolCursor = (idx + 1) % FX_CAP;
        p.owner = owner;
        p.active = true;
        p.born = opts.born;
        p.life = opts.life ?? .6;
        p.x = opts.x; p.y = opts.y; p.z = opts.z;
        p.vx = opts.vx ?? 0; p.vy = opts.vy ?? 0; p.vz = opts.vz ?? 0;
        p.size0 = opts.size0 ?? .2;
        p.size1 = opts.size1 ?? .05;
        p.grav = opts.grav ?? 0;
        p.drag = opts.drag ?? 1.2;
        p.kind = opts.kind ?? 1; // 1 = glowing fire/spark, 0 = dark smoke
        p.color = opts.color ?? 0xffc857;
        p.alpha = opts.alpha ?? .9;
        return;
      }
    }
  }

  function clearFx(owner) {
    let any = false;
    for (const p of pool) {
      if (owner == null || p.owner === owner) {
        p.active = false;
        p.owner = null;
      } else if (p.active) any = true;
    }
    if (!any) pMesh.count = 0;
  }

  function beginRune(localPoint, fingerCount = 1, time = 0) {
    runeState.phase = "drawing";
    runeState.fingers = fingerCount >= 2 ? 2 : 1;
    runeState.points.length = 0;
    runeState.points.push(localPoint.clone());
    runeState.length = 0;
    runeState.center.copy(localPoint);
    runeState.angle = Math.PI;
    runeState.scale = runeState.fingers === 2 ? 1.25 : 1.0;
    runeState.seed = rng() * 6.283;
    runeState.startedAt = time;
    runeState.lastPointAt = time;
    runeMesh.visible = true;
    runeMesh.position.copy(localPoint);
    runeMesh.scale.setScalar(.75);
    runeMat.uniforms.uWrite.value = .12;
    runeMat.uniforms.uPower.value = runeState.fingers === 2 ? 1.45 : 1.1;
    runeMat.uniforms.uSeed.value = runeState.seed;
  }

  function traceRune(localPoint, fingerCount = 1, time = 0) {
    if (runeState.phase === "idle") {
      beginRune(localPoint, fingerCount, time);
      return runeState;
    }
    if (runeState.phase !== "drawing") return runeState;
    if (fingerCount >= 2) {
      runeState.fingers = 2;
      runeState.scale = 1.28;
    }
    const last = runeState.points[runeState.points.length - 1];
    const step = last.distanceTo(localPoint);
    if (step < .35) return runeState;
    if (runeState.points.length < 48) runeState.points.push(localPoint.clone());
    else runeState.points[runeState.points.length - 1].copy(localPoint);
    runeState.length += step;
    runeState.lastPointAt = time;

    // Recompute stroke center and drawn direction angle
    runeState.center.set(0, 0, 0);
    for (const pt of runeState.points) runeState.center.add(pt);
    runeState.center.divideScalar(runeState.points.length);
    const first = runeState.points[0];
    if (localPoint.distanceToSquared(first) > 1) {
      runeState.angle = Math.atan2(localPoint.x - first.x, localPoint.z - first.z);
    }

    // Spawn Harry-Potter style fluid sparkling trail particles
    const burst = runeState.fingers === 2 ? 5 : 3;
    for (let i = 0; i < burst; i++) {
      const a = rng() * 6.283;
      const sp = .6 + rng() * 1.4;
      spawnFx(runeState, {
        born: time,
        life: .48 + rng() * .35,
        x: localPoint.x + (rng() - .5) * .45,
        y: localPoint.y + (rng() - .5) * .45,
        z: localPoint.z + (rng() - .5) * .45,
        vx: Math.cos(a) * sp,
        vy: .5 + rng() * 1.1,
        vz: Math.sin(a) * sp,
        size0: runeState.fingers === 2 ? .68 : .48,
        size1: .08,
        drag: 2.2,
        kind: 1,
        color: i % 2 ? 0xffdf7a : (runeState.fingers === 2 ? 0xff7b29 : 0xffb347),
        alpha: .95
      });
    }

    const progress = clamp(runeState.length / 10.5, .15, 1);
    runeMesh.position.copy(runeState.center);
    runeMesh.scale.setScalar((1.6 + 1.8 * progress) * runeState.scale);
    runeMat.uniforms.uWrite.value = progress;
    runeMat.uniforms.uPower.value = (1.05 + .55 * progress) * (runeState.fingers === 2 ? 1.25 : 1);

    if (runeState.length >= 9.5 && runeState.points.length >= 4) {
      runeState.phase = "armed";
      runeState.armedAt = time;
      runeMat.uniforms.uWrite.value = 1;
    }
    return runeState;
  }

  function finishRune(time = 0) {
    if (runeState.phase === "drawing") {
      if (runeState.length >= 4.2 && runeState.points.length >= 3) {
        runeState.phase = "armed";
        runeState.armedAt = time;
        runeMat.uniforms.uWrite.value = 1;
        return true;
      }
      cancelRune();
      return false;
    }
    return runeState.phase === "armed";
  }

  function consumeRune() {
    if (runeState.phase === "idle") return null;
    const payload = {
      origin: runeState.center.clone(),
      angle: runeState.angle,
      scale: runeState.scale,
      fingers: runeState.fingers,
      seed: runeState.seed
    };
    cancelRune();
    return payload;
  }

  function cancelRune() {
    runeState.phase = "idle";
    runeState.points.length = 0;
    runeState.length = 0;
    runeMesh.visible = false;
    clearFx(runeState);
  }

  // Build one complete, fully reversible comet-palm impact with scorched crater, smoke, rubble,
  // expanding shockwave ring, flipping envelopes & downstreet swaying wind chimes.
  function createImpact(site, radius, opts = {}) {
    const startTime = opts.time ?? 0;
    const angle = opts.angle ?? Math.PI;
    const energy = opts.fingers === 2 ? 1.28 : 1.0;
    const seed = opts.seed ?? (rng() * 6.283);
    const flightDuration = opts.flightDuration ?? .26;
    const cometOrigin = opts.hand?.origin ?? (opts.cometOrigin
      ? opts.cometOrigin.clone()
      : new Vector3(site.x - Math.sin(angle) * radius * 1.4, site.y + Math.max(9.5, radius * 3.1), site.z - Math.cos(angle) * radius * 1.4));

    const visual = new Group();
    visual.name = "palm-comet-impact";
    root.add(visual);

    // 1. Comet fiery palm sigil streaking from air to ground
    const cometMat = new ShaderMaterial({
      uniforms: { uTime: { value: 0 }, uWrite: { value: 1 }, uPower: { value: 1.85 * energy }, uSeed: { value: seed } },
      vertexShader: RUNE_VERT,
      fragmentShader: RUNE_FRAG,
      transparent: true,
      depthWrite: false,
      side: DoubleSide,
      blending: AdditiveBlending
    });
    const cometMesh = new Mesh(runePlaneGeo, cometMat);
    cometMesh.rotation.x = -Math.PI / 2;
    cometMesh.scale.setScalar(radius * 1.18);
    cometMesh.renderOrder = 8;
    visual.add(cometMesh);
    const handHalo = opts.hand ? makePalmHalo(visual,"divine-palm-falling-outline") : null;
    if (handHalo) {
      handHalo.mesh.position.copy(cometOrigin);
      handHalo.mesh.visible = handHalo.write(opts.hand.outline,opts.hand.width);
      cometMesh.visible = false;
    }

    // 2. Early-Z friendly deep scorched palm crater with rune-matched burning fissures
    const craterMat = new ShaderMaterial({
      uniforms: { uHeat: { value: 1.0 }, uTime: { value: 0 }, uSeed: { value: seed } },
      vertexShader: CRATER_VERT,
      fragmentShader: CRATER_FRAG,
      vertexColors: true,
      transparent: true,
      depthWrite: true,
      polygonOffset: true,
      polygonOffsetFactor: -2,
      polygonOffsetUnits: -2,
      side: DoubleSide
    });
    const craterGroup = new Group();
    craterGroup.position.copy(site);
    craterGroup.rotation.y = angle;
    craterGroup.scale.setScalar(radius * (opts.fingers === 2 ? 1.15 : 1.0));
    craterGroup.visible = false;
    const hole = new Mesh(craterGeo, craterMat);
    hole.renderOrder = 3;
    craterGroup.add(hole);
    visual.add(craterGroup);

    // 3. Expanding golden shockwave ring on the street
    const waveMat = new MeshBasicMaterial({
      color: 0xffb84d,
      transparent: true,
      opacity: .92,
      side: DoubleSide,
      depthWrite: false,
      blending: AdditiveBlending
    });
    const waveRing = new Mesh(waveGeo, waveMat);
    waveRing.position.set(site.x, site.y + .14, site.z);
    waveRing.visible = false;
    waveRing.renderOrder = 5;
    visual.add(waveRing);

    // 4. Ballistic scattered rubble blocks (individual parabolic arcs + spin)
    const rubbleCount = opts.fingers === 2 ? 26 : 20;
    const rubble = new InstancedMesh(rubbleGeo, rubbleMat, rubbleCount);
    rubble.frustumCulled = false;
    rubble.visible = false;
    visual.add(rubble);
    const chunks = [];
    for (let i = 0; i < rubbleCount; i++) {
      const a = (i / rubbleCount) * 6.283 + (rng() - .5) * .35;
      const dist = radius * (.52 + rng() * .85);
      const peak = radius * (.32 + rng() * .55) * energy;
      chunks.push({
        ax: Math.cos(a), az: Math.sin(a), dist, peak,
        sx: (.22 + rng() * .26) * (radius / 3.5),
        sy: (.15 + rng() * .16) * (radius / 3.5),
        sz: (.20 + rng() * .24) * (radius / 3.5),
        rx: rng() * 6.28, ry: a, rz: rng() * 6.28,
        spin: 3.5 + rng() * 5.5,
        dur: .42 + rng() * .34
      });
    }

    // 5. "掌风过街" Near-field flipping envelopes (triggered as shockwave passes ~3..8 units)
    const envCount = 6;
    const envelopes = new InstancedMesh(envGeo, envMat, envCount);
    envelopes.name = "palm-chain-envelopes";
    envelopes.frustumCulled = false;
    envelopes.visible = false;
    visual.add(envelopes);
    const dirX = Math.sin(angle), dirZ = Math.cos(angle);
    const sideX = dirZ, sideZ = -dirX;
    const envItems = [];
    for (let i = 0; i < envCount; i++) {
      const d = radius * (.95 + i * .26);
      const lat = (i % 2 ? 1 : -1) * (.8 + (i % 3) * .9);
      envItems.push({
        dist: d,
        x0: site.x + dirX * d + sideX * lat,
        z0: site.z + dirZ * d + sideZ * lat,
        pushX: dirX * (2.2 + rng() * 2.4) + sideX * lat * .45,
        pushZ: dirZ * (2.2 + rng() * 2.4) + sideZ * lat * .45,
        lift: 1.5 + rng() * 1.4,
        phase: rng() * 6.28
      });
    }

    // 6. "掌风过街" Downstreet hanging wind chime (sways when shockwave arrives further downstreet)
    const chimeDist = Math.max(8.5, radius * 2.7);
    const chimeGroup = new Group();
    chimeGroup.name = "palm-chain-windchime";
    chimeGroup.position.set(site.x + dirX * chimeDist, site.y, site.z + dirZ * chimeDist);
    chimeGroup.rotation.y = angle;
    const post = new Mesh(chimePostGeo, woodMat);
    post.position.set(-.65, 1.4, 0);
    const bar = new Mesh(chimeBarGeo, woodMat);
    bar.position.set(0, 2.75, 0);
    const chimePivot = new Group();
    chimePivot.position.set(.05, 2.68, 0);
    for (let i = -1; i <= 1; i++) {
      const tube = new Mesh(chimeTubeGeo, brassMat);
      tube.position.set(i * .24, -.44, 0);
      tube.scale.y = 1 - Math.abs(i) * .16;
      chimePivot.add(tube);
    }
    chimeGroup.add(post, bar, chimePivot);
    visual.add(chimeGroup);

    const impact = {
      site: site.clone(),
      radius,
      angle,
      energy,
      seed,
      startTime,
      flightDuration,
      waveSpeed: 22,
      waveMax: Math.max(16, radius * 4.4),
      cometOrigin,
      visual,
      cometMesh,
      cometMat,
      handHalo,
      craterGroup,
      craterMat,
      hole,
      waveRing,
      waveMat,
      rubble,
      chunks,
      collapse:opts.collapse,
      envelopes,
      envItems,
      chimeGroup,
      chimePivot,
      chimeDist,
      lastSmokeAt: 0,
      lastTrailAt: 0,
      impacted: false,
      chainTriggered: { envelopes: false, windChime: false, affectedActors: 0 }
    };
    return impact;
  }

  function updateImpact(impact, now, ageSec) {
    const tFlight = clamp(ageSec / impact.flightDuration, 0, 1);
    impact.cometMat.uniforms.uTime.value = ageSec;
    impact.craterMat.uniforms.uTime.value = ageSec;

    if (tFlight < 1) {
      // Blazing comet descent
      const k = tFlight * tFlight;
      vA.lerpVectors(impact.cometOrigin, impact.site, k);
      vA.y += Math.sin(tFlight * Math.PI) * 1.1;
      if (impact.handHalo) {
        impact.handHalo.mesh.position.copy(vA);
        impact.handHalo.mesh.scale.setScalar(1+tFlight*tFlight*.85);
        impact.handHalo.uniforms.tick.value = now*.001;
      } else {
        impact.cometMesh.visible = true;
        impact.cometMesh.position.copy(vA);
        impact.cometMesh.rotation.z = ageSec * 5.2;
      }
      if (now - impact.lastTrailAt >= 18) {
        impact.lastTrailAt = now;
        for (let i = 0; i < 4; i++) {
          spawnFx(impact, {
            born: now,
            life: .28 + rng() * .22,
            x: vA.x + (rng() - .5) * impact.radius * .55,
            y: vA.y + (rng() - .5) * .6,
            z: vA.z + (rng() - .5) * impact.radius * .55,
            vx: (rng() - .5) * 2.2,
            vy: 2.2 + rng() * 3.0,
            vz: (rng() - .5) * 2.2,
            size0: impact.radius * (.24 + rng() * .16),
            size1: .08,
            drag: 1.6,
            kind: 1,
            color: i % 2 ? 0xffe484 : 0xff5a1f,
            alpha: .95
          });
        }
      }
      return 0;
    }

    // Impact moment & aftermath
    impact.cometMesh.visible = false;
    if (impact.handHalo) impact.handHalo.mesh.visible = false;
    const after = ageSec - impact.flightDuration;
    if (!impact.impacted) {
      impact.impacted = true;
      // Fire & ember burst right at touchdown
      for (let i = 0; i < 24; i++) {
        const a = rng() * 6.283;
        const sp = (4 + rng() * 9) * impact.energy;
        spawnFx(impact, {
          born: now,
          life: .45 + rng() * .5,
          x: impact.site.x + Math.cos(a) * impact.radius * .25,
          y: impact.site.y + .25,
          z: impact.site.z + Math.sin(a) * impact.radius * .25,
          vx: Math.cos(a) * sp,
          vy: 3.0 + rng() * 6.5,
          vz: Math.sin(a) * sp,
          size0: impact.radius * (.22 + rng() * .14),
          size1: .06,
          grav: 9.5,
          drag: .9,
          kind: 1,
          color: i % 3 === 0 ? 0xfff0a8 : (i % 2 ? 0xff7b29 : 0xe84118),
          alpha: 1.0
        });
      }
    }

    // Deep scorched crater reveal & cooling embers
    const craterGrow = ease(clamp(after / .22, 0, 1));
    impact.craterGroup.visible = true;
    impact.craterGroup.scale.y = Math.max(.04, craterGrow * impact.radius * (impact.energy > 1.1 ? 1.15 : 1.0));
    impact.craterMat.uniforms.uHeat.value = Math.exp(-after * .55);

    // Ongoing rising smoke & ember sparks from the scorched pit (for 14s)
    if (after < 14 && now - impact.lastSmokeAt >= 120) {
      impact.lastSmokeAt = now;
      const a = rng() * 6.283;
      const r = rng() * impact.radius * .72;
      spawnFx(impact, {
        born: now,
        life: 1.8 + rng() * 1.4,
        x: impact.site.x + Math.cos(a) * r,
        y: impact.site.y + .18,
        z: impact.site.z + Math.sin(a) * r,
        vx: (rng() - .5) * .65,
        vy: 1.15 + rng() * .95,
        vz: (rng() - .5) * .65,
        size0: impact.radius * .24,
        size1: impact.radius * .78,
        drag: .55,
        kind: 0,
        color: 0x241e1b,
        alpha: .52 * Math.max(.25, 1 - after / 15)
      });
      if (after < 6) {
        spawnFx(impact, {
          born: now,
          life: .9 + rng() * .6,
          x: impact.site.x + Math.cos(a) * r * .7,
          y: impact.site.y + .16,
          z: impact.site.z + Math.sin(a) * r * .7,
          vx: (rng() - .5) * 1.1,
          vy: 1.8 + rng() * 2.0,
          vz: (rng() - .5) * 1.1,
          size0: .22,
          size1: .05,
          drag: .8,
          kind: 1,
          color: 0xff8c2b,
          alpha: .88 * (1 - after / 6)
        });
      }
    }

    // Shockwave ring expansion
    const waveR = after * impact.waveSpeed;
    if (waveR < impact.waveMax) {
      impact.waveRing.visible = true;
      impact.waveRing.scale.set(Math.max(.5, waveR), 1, Math.max(.5, waveR));
      impact.waveMat.opacity = (1 - waveR / impact.waveMax) * .85;
    } else {
      impact.waveRing.visible = false;
    }

    // Ballistic rubble chunks
    impact.rubble.visible = true;
    for (let i = 0; i < impact.chunks.length; i++) {
      const ch = impact.chunks[i];
      const u = clamp(after / ch.dur, 0, 1);
      const h = 4 * u * (1 - u) * ch.peak;
      const d = ch.dist * ease(u);
      const collapse=i%2===0?impact.collapse:null;
      const origin=collapse?.base??impact.site;
      const fall=collapse?collapse.height*(.08+.05*(i%5))*(1-u)**2:0;
      dummy.position.set(origin.x+ch.ax*d,origin.y+ch.sy*.5+h+fall,origin.z+ch.az*d);
      dummy.rotation.set(ch.rx + ch.spin * u, ch.ry, ch.rz + ch.spin * u * .7);
      dummy.scale.set(ch.sx, ch.sy, ch.sz);
      dummy.updateMatrix();
      impact.rubble.setMatrixAt(i, dummy.matrix);
    }
    impact.rubble.instanceMatrix.needsUpdate = true;

    // Chain reaction 1: near-field fluttering envelopes triggered by wave arrival
    let anyEnv = false;
    for (let i = 0; i < impact.envItems.length; i++) {
      const item = impact.envItems[i];
      const localT = after - item.dist / impact.waveSpeed;
      if (localT < 0) {
        dummy.position.set(item.x0, impact.site.y + .05, item.z0);
        dummy.rotation.set(0, item.phase, 0);
        dummy.scale.set(1, 1, 1);
      } else {
        anyEnv = true;
        impact.chainTriggered.envelopes = true;
        const u = clamp(localT / 1.15, 0, 1);
        const hop = Math.sin(u * Math.PI) * item.lift;
        const flutter = Math.sin(localT * 11 + item.phase) * (1 - u);
        dummy.position.set(
          item.x0 + item.pushX * ease(u),
          impact.site.y + .05 + hop,
          item.z0 + item.pushZ * ease(u)
        );
        dummy.rotation.set(flutter * 1.4, item.phase + u * 4.5, flutter * 1.1);
        dummy.scale.set(1, 1, 1);
      }
      dummy.updateMatrix();
      impact.envelopes.setMatrixAt(i, dummy.matrix);
    }
    impact.envelopes.visible = anyEnv || after > .02;
    impact.envelopes.instanceMatrix.needsUpdate = true;

    // Chain reaction 2: downstreet wind chime sways once shockwave arrives at chimeDist
    const chimeLocal = after - impact.chimeDist / impact.waveSpeed;
    if (chimeLocal > 0) {
      impact.chainTriggered.windChime = true;
      const sway = Math.sin(chimeLocal * 6.8) * Math.exp(-chimeLocal * .72) * .62 * impact.energy;
      impact.chimePivot.rotation.z = sway;
      impact.chimePivot.rotation.x = sway * .45;
    } else {
      impact.chimePivot.rotation.set(0, 0, 0);
    }

    return waveR;
  }

  function removeImpact(impact) {
    if (!impact) return;
    clearFx(impact);
    impact.visual.removeFromParent();
    impact.cometMat.dispose();
    impact.handHalo?.dispose();
    impact.craterMat.dispose();
    impact.waveMat.dispose();
    impact.rubble.dispose();
    impact.envelopes.dispose();
  }

  function updateFx(now) {
    for (const [source,effect] of handEffects) {
      if (source && now - effect.lastUpdate > 1800) disposeHand(source,effect);
    }
    if (runeState.phase !== "idle") {
      runeMat.uniforms.uTime.value = (now - runeState.startedAt) * .001;
      if (runeState.phase === "armed") {
        // Gentle orbiting sparks while suspended rune waits to be pushed/slapped
        if (now - runeState.lastPointAt >= 65) {
          runeState.lastPointAt = now;
          const a = rng() * 6.283;
          const rad = 1.8 * runeState.scale;
          spawnFx(runeState, {
            born: now,
            life: .55,
            x: runeState.center.x + Math.cos(a) * rad,
            y: runeState.center.y + Math.sin(a) * rad * .5,
            z: runeState.center.z + Math.sin(a) * rad,
            vx: -Math.sin(a) * 1.2,
            vy: .6,
            vz: Math.cos(a) * 1.2,
            size0: .38,
            size1: .05,
            drag: 1.5,
            kind: 1,
            color: 0xffe082,
            alpha: .9
          });
        }
      }
    }

    let count = 0;
    for (const p of pool) {
      if (!p.active) continue;
      const age = (now - p.born) * .001;
      if (age < 0) continue;
      const k = age / p.life;
      if (k >= 1) {
        p.active = false;
        p.owner = null;
        continue;
      }
      const dr = p.drag;
      const tt = dr > .001 ? (1 - Math.exp(-dr * age)) / dr : age;
      const px = p.x + p.vx * tt;
      const py = Math.max(.04, p.y + p.vy * tt - .5 * p.grav * age * age);
      const pz = p.z + p.vz * tt;
      const sz = p.size0 + (p.size1 - p.size0) * k;
      const fade = smoothstep(0, .1, k) * (1 - k * k);

      dummy.position.set(px, py, pz);
      dummy.rotation.set(0, 0, 0);
      dummy.scale.set(sz, sz, 1);
      dummy.updateMatrix();
      pMesh.setMatrixAt(count, dummy.matrix);
      pMesh.setColorAt(count, tmpColor.setHex(p.color));
      pAlpha.setX(count, fade * p.alpha);
      pKind.setX(count, p.kind);
      count++;
    }
    pMesh.count = count;
    if (count > 0) {
      pAlpha.clearUpdateRanges(); pAlpha.addUpdateRange(0, count); pAlpha.needsUpdate = true;
      pKind.clearUpdateRanges(); pKind.addUpdateRange(0, count); pKind.needsUpdate = true;
      pMesh.instanceMatrix.clearUpdateRanges(); pMesh.instanceMatrix.addUpdateRange(0, count * 16); pMesh.instanceMatrix.needsUpdate = true;
      pMesh.instanceColor.clearUpdateRanges(); pMesh.instanceColor.addUpdateRange(0, count * 3); pMesh.instanceColor.needsUpdate = true;
    }
  }

  function dispose() {
    cancelRune();
    clearFx();
    runeMesh.removeFromParent();
    pMesh.removeFromParent();
    for (const [source,effect] of handEffects) disposeHand(source,effect);
    pMesh.dispose();
    pGeo.dispose();
    pMat.dispose();
    runePlaneGeo.dispose();
    runeMat.dispose();
    craterGeo.dispose();
    rubbleGeo.dispose();
    rubbleMat.dispose();
    envGeo.dispose();
    envMat.dispose();
    chimePostGeo.dispose();
    chimeBarGeo.dispose();
    chimeTubeGeo.dispose();
    woodMat.dispose();
    brassMat.dispose();
    waveGeo.dispose();
  }

  return {
    focusPalm,
    handSnapshot,
    clearHands,
    runeState,
    beginRune,
    traceRune,
    finishRune,
    consumeRune,
    cancelRune,
    createImpact,
    updateImpact,
    removeImpact,
    updateFx,
    clearFx,
    get fxCount() { return pMesh.count; },
    dispose
  };
}
