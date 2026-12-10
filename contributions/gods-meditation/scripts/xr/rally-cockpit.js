// PICO Space Pro-optimized Procedural 3D Rally Cockpit, 3D Windshield Rain Shader,
// Animated Wipers, 1-Layer Instanced Rain Streaks, Drift Spray & VR Comfort Vignette.
// Inspired by HILL PASS TRAIL CockpitV4, engineered for 72/90Hz mobile stereo WebXR.

import {
  AdditiveBlending,
  BoxGeometry,
  BufferGeometry,
  CanvasTexture,
  Color,
  CylinderGeometry,
  DoubleSide,
  DynamicDrawUsage,
  Float32BufferAttribute,
  Group,
  InstancedMesh,
  Matrix4,
  Mesh,
  MeshBasicMaterial,
  MeshStandardMaterial,
  Object3D,
  PlaneGeometry,
  RingGeometry,
  ShaderMaterial,
  SphereGeometry,
  SRGBColorSpace,
  TorusGeometry,
  Vector3,
} from "three";

const WINDSHIELD_VS = /* glsl */ `
varying vec2 vUv;
varying vec3 vNormalW;
varying vec3 vViewDir;
void main() {
  vUv = uv;
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vNormalW = normalize(mat3(modelMatrix) * normal);
  vViewDir = normalize(cameraPosition - wp.xyz);
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`;

// Single-layer true-3D windshield raindrop shader with real wiper arc clearing.
// Runs directly on the curved windshield mesh (~0.7m from eyes) so VR stereo depth is 100% accurate.
const WINDSHIELD_FS = /* glsl */ `
precision mediump float;
varying vec2 vUv;
varying vec3 vNormalW;
varying vec3 vViewDir;
uniform float uTime;
uniform float uRain;
uniform float uSpeed;
uniform float uWiperAngle;

float hash21(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

// Evaluate one crisp animated drop cell (single-pass mobile-friendly)
float rainDropMask(vec2 uv, vec2 grid, float t) {
  vec2 st = uv * grid;
  float colId = floor(st.x);
  float colSeed = hash21(vec2(colId, 7.13));
  st.y += t * (0.45 + colSeed * 0.55);
  vec2 id = floor(st);
  vec2 f = fract(st) - 0.5;
  float h = hash21(id + colSeed * 19.0);
  if (h < 0.44) return 0.0;
  float wobble = sin(st.y * 2.6 + h * 6.2831) * 0.12;
  float dropY = sin(t * 1.4 + h * 6.2831) * 0.22;
  vec2 d = (f - vec2(wobble, dropY)) * vec2(1.0, 1.45);
  float r = mix(0.14, 0.28, fract(h * 11.7));
  float body = smoothstep(r, r * 0.35, length(d));
  // Subtle trailing streak above each drop
  float trail = smoothstep(r * 0.55, 0.0, abs(f.x - wobble)) *
                smoothstep(dropY, dropY + 0.42, f.y) *
                smoothstep(0.5, dropY + 0.1, f.y) * 0.35;
  return clamp(body + trail, 0.0, 1.0);
}

void main() {
  float fres = pow(1.0 - abs(dot(normalize(vNormalW), normalize(vViewDir))), 3.0);
  // Black ceramic frit border & top sun strip (classic rally windshield detail)
  float fritX = smoothstep(0.455, 0.494, abs(vUv.x - 0.5));
  float fritY = smoothstep(0.470, 0.496, abs(vUv.y - 0.5));
  float topTint = smoothstep(0.82, 0.98, vUv.y) * 0.34;
  float frit = clamp(fritX + fritY, 0.0, 1.0);

  // Compute swept wiper clearing zone for left & right wiper pivots along bottom edge
  vec2 pL = vUv - vec2(0.28, 0.02);
  vec2 pR = vUv - vec2(0.72, 0.02);
  float rL = length(pL);
  float rR = length(pR);
  float aL = atan(pL.y, pL.x);
  float aR = atan(pR.y, pR.x);
  // Wiper trails clear a bright arc behind the moving blade
  float sweepCenter = mix(0.32, 2.65, uWiperAngle);
  float clearedL = smoothstep(0.62, 0.56, rL) * smoothstep(0.55, 0.05, abs(aL - sweepCenter));
  float clearedR = smoothstep(0.62, 0.56, rR) * smoothstep(0.55, 0.05, abs(aR - sweepCenter));
  float wiperClear = clamp(max(clearedL, clearedR) * 0.85, 0.0, 0.85);

  float drop = 0.0;
  if (uRain > 0.02) {
    float spdFlow = 1.0 + uSpeed * 0.04;
    float d1 = rainDropMask(vUv, vec2(18.0, 10.0), uTime * spdFlow);
    float d2 = rainDropMask(vUv + vec2(0.37, 0.19), vec2(29.0, 16.0), uTime * 0.72 * spdFlow);
    drop = clamp((d1 * 0.85 + d2 * 0.55) * uRain * (1.0 - wiperClear), 0.0, 1.0);
  }

  vec3 glassTint = mix(vec3(0.56, 0.72, 0.84), vec3(0.03, 0.035, 0.045), clamp(frit + topTint * 0.75, 0.0, 1.0));
  vec3 dropHighlight = vec3(0.86, 0.94, 1.0) * drop * (0.55 + fres * 0.45);
  vec3 col = glassTint * (0.28 + fres * 0.45) + dropHighlight;
  float alpha = clamp(0.04 + fres * 0.16 + topTint * 0.42 + frit * 0.88 + drop * 0.42, 0.03, 0.94);
  gl_FragColor = vec4(col, alpha);
}
`;

// Build a curved lofted windshield BufferGeometry in cockpit local space (car faces +Z, driver looks +Z).
function createWindshieldGeometry() {
  const cols = 12;
  const positions = [];
  const uvs = [];
  const indices = [];
  for (let i = 0; i <= cols; i++) {
    const t = i / cols;
    const u = t * 2 - 1;
    const curve = (1 - u * u) * 0.055;
    // Bottom edge (above dash, z = +0.76)
    positions.push(u * 0.68, 0.70 + curve * 0.3, 0.76 + curve);
    uvs.push(t, 0);
    // Top edge (header, z = +0.30)
    positions.push(u * 0.56, 1.24 + curve * 0.85, 0.30 + curve * 0.55);
    uvs.push(t, 1);
  }
  for (let i = 0; i < cols; i++) {
    const a = i * 2;
    const b = a + 1;
    const c = a + 2;
    const d = a + 3;
    indices.push(a, c, b, b, c, d);
  }
  const geo = new BufferGeometry();
  geo.setAttribute("position", new Float32BufferAttribute(positions, 3));
  geo.setAttribute("uv", new Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

export function createRallyCockpit() {
  const root = new Group();
  root.name = "cat-rally-cockpit";

  // Chassis spring group (receives subtle roll/pitch/susp bounce while XR head remains horizon-locked!)
  const chassis = new Group();
  chassis.name = "rally-cockpit-chassis";
  root.add(chassis);

  const geos = [];
  const mats = [];
  const texs = [];
  const trackGeo = (g) => { geos.push(g); return g; };
  const trackMat = (m) => { mats.push(m); return m; };

  const matDash = trackMat(new MeshStandardMaterial({ color: 0x1a1e24, roughness: 0.88, metalness: 0.08 }));
  const matCarbon = trackMat(new MeshStandardMaterial({ color: 0x11151b, roughness: 0.38, metalness: 0.25 }));
  const matCage = trackMat(new MeshStandardMaterial({ color: 0x1b4d8a, roughness: 0.32, metalness: 0.55 }));
  const matMetal = trackMat(new MeshStandardMaterial({ color: 0x8e99a6, roughness: 0.28, metalness: 0.82 }));
  const matHood = trackMat(new MeshStandardMaterial({ color: 0x1e60a8, roughness: 0.26, metalness: 0.35 }));
  const matAccent = trackMat(new MeshStandardMaterial({ color: 0xff6b18, emissive: 0x662200, roughness: 0.35, metalness: 0.2 }));
  const matGrip = trackMat(new MeshStandardMaterial({ color: 0x14161a, roughness: 0.94, metalness: 0.02 }));
  const matMarker = trackMat(new MeshStandardMaterial({ color: 0xff6b18, emissive: 0x993300, roughness: 0.4 }));

  const addPart = (parent, geo, mat, x, y, z, rx = 0, ry = 0, rz = 0) => {
    const m = new Mesh(trackGeo(geo), mat);
    m.position.set(x, y, z);
    m.rotation.set(rx, ry, rz);
    parent.add(m);
    return m;
  };

  // Driver sits at x = +0.30 (left-hand drive when facing +Z: +X is left in Three.js Y-up facing +Z)
  const driverX = 0.28;

  // 1. Dashboard & Cowl (Rest Frame anchor)
  addPart(chassis, new BoxGeometry(1.38, 0.28, 0.44), matDash, 0, 0.58, 0.62);
  addPart(chassis, new BoxGeometry(1.36, 0.04, 0.28), matCarbon, 0, 0.72, 0.72, 0.08, 0, 0);
  // Instrument hood cowl over driver LCD
  addPart(chassis, new BoxGeometry(0.38, 0.14, 0.16), matCarbon, driverX, 0.76, 0.50, -0.06, 0, 0);
  // Center console & rally switch panel
  addPart(chassis, new BoxGeometry(0.24, 0.36, 0.65), matCarbon, -0.04, 0.38, 0.38, 0.12, 0, 0);
  // Rally orange handbrake lever
  const handbrake = addPart(chassis, new CylinderGeometry(0.012, 0.014, 0.26, 8), matMetal, -0.09, 0.52, 0.24, -0.22, 0, 0);
  addPart(handbrake, new CylinderGeometry(0.018, 0.018, 0.08, 8), matAccent, 0, 0.14, 0);
  // Hood & hood scoop visible through lower windshield (gives huge sense of forward speed!)
  addPart(chassis, new BoxGeometry(1.34, 0.06, 1.05), matHood, 0, 0.64, 1.34, 0.05, 0, 0);
  addPart(chassis, new BoxGeometry(0.42, 0.075, 0.34), matHood, 0, 0.70, 1.24, 0.04, 0, 0);
  addPart(chassis, new BoxGeometry(0.36, 0.04, 0.04), matCarbon, 0, 0.70, 1.42);
  // Subtle fender arches left/right
  for (const side of [-1, 1]) {
    addPart(chassis, new BoxGeometry(0.16, 0.09, 0.92), matHood, side * 0.62, 0.67, 1.30, 0.05, 0, side * -0.14);
  }

  // 2. Tubular Rally Roll Cage & A-Pillars + Roof Header (strong VR Rest Frame!)
  for (const side of [-1, 1]) {
    // Slanted A-pillar
    addPart(chassis, new CylinderGeometry(0.024, 0.028, 0.74, 8), matCage, side * 0.61, 0.98, 0.52, -0.70, 0, side * 0.16);
    // Side roof rail
    addPart(chassis, new CylinderGeometry(0.022, 0.022, 0.92, 8), matCage, side * 0.55, 1.26, -0.14, Math.PI * 0.5, 0, 0);
    // Door sill & mirror housing
    addPart(chassis, new BoxGeometry(0.06, 0.42, 1.05), matCarbon, side * 0.69, 0.52, 0.22);
    addPart(chassis, new BoxGeometry(0.14, 0.09, 0.07), matHood, side * 0.79, 0.76, 0.54, 0, side * 0.22, 0);
  }
  // Roof cross-header & sun visor strip
  addPart(chassis, new CylinderGeometry(0.022, 0.022, 1.12, 8), matCage, 0, 1.26, 0.30, 0, 0, Math.PI * 0.5);
  addPart(chassis, new BoxGeometry(1.14, 0.05, 0.26), matCarbon, 0, 1.29, 0.18, 0.14, 0, 0);
  // Rearview mirror
  addPart(chassis, new BoxGeometry(0.22, 0.052, 0.024), matCarbon, 0.02, 1.16, 0.34, 0.06, 0.12, 0);

  // 3. Live 512x256 Digital Dash LCD
  const dashCanvas = document.createElement("canvas");
  dashCanvas.width = 512;
  dashCanvas.height = 256;
  const dashCtx = dashCanvas.getContext("2d");
  const dashTex = new CanvasTexture(dashCanvas);
  dashTex.colorSpace = SRGBColorSpace;
  texs.push(dashTex);
  const dashMat = trackMat(new MeshBasicMaterial({ map: dashTex }));
  addPart(chassis, new PlaneGeometry(0.32, 0.145), dashMat, driverX, 0.745, 0.418, -0.14, Math.PI, 0);

  // 4. Live Rotating Steering Wheel (rotates smoothly with steer + drift countersteer!)
  const wheelPivot = new Group();
  wheelPivot.position.set(driverX, 0.66, 0.32);
  wheelPivot.rotation.set(-0.24, 0, 0);
  chassis.add(wheelPivot);

  addPart(wheelPivot, new TorusGeometry(0.145, 0.016, 10, 32), matGrip, 0, 0, 0);
  // Top 12-o'clock orange rally center stripe
  addPart(wheelPivot, new BoxGeometry(0.022, 0.036, 0.036), matMarker, 0, 0.145, 0);
  // Spokes + center hub + shifting paddles
  addPart(wheelPivot, new BoxGeometry(0.26, 0.028, 0.012), matMetal, 0, -0.01, 0.012);
  addPart(wheelPivot, new BoxGeometry(0.034, 0.13, 0.012), matMetal, 0, -0.07, 0.012);
  addPart(wheelPivot, new CylinderGeometry(0.052, 0.056, 0.032, 14), matCarbon, 0, 0, 0.014, Math.PI * 0.5, 0, 0);
  // Shift LED bar on wheel hub
  const wheelLedMat = trackMat(new MeshBasicMaterial({ color: 0x22e67b }));
  addPart(wheelPivot, new BoxGeometry(0.068, 0.010, 0.006), wheelLedMat, 0, 0.032, -0.004);
  // Hand-tracking grip highlight rings on left & right of steering wheel rim
  const gripRingMatL = trackMat(new MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.9 }));
  const gripRingMatR = trackMat(new MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.9 }));
  const gripRingL = addPart(wheelPivot, new TorusGeometry(0.028, 0.006, 8, 18), gripRingMatL, 0.145, 0.01, 0, 0, Math.PI * 0.5, 0);
  const gripRingR = addPart(wheelPivot, new TorusGeometry(0.028, 0.006, 8, 18), gripRingMatR, -0.145, 0.01, 0, 0, Math.PI * 0.5, 0);
  gripRingL.visible = false;
  gripRingR.visible = false;
  // Handbrake glow ring when right hand pulls virtual handbrake
  const hbRingMat = trackMat(new MeshBasicMaterial({ color: 0xff6b18, transparent: true, opacity: 0.9 }));
  const hbRing = addPart(handbrake, new TorusGeometry(0.032, 0.006, 8, 18), hbRingMat, 0, 0.14, 0, Math.PI * 0.5, 0, 0);
  hbRing.visible = false;
  for (const side of [-1, 1]) {
    addPart(wheelPivot, new BoxGeometry(0.026, 0.065, 0.006), matMetal, side * 0.092, 0.012, 0.042);
  }
  // Steering column
  addPart(chassis, new CylinderGeometry(0.036, 0.042, 0.22, 10), matCarbon, driverX, 0.64, 0.44, Math.PI * 0.5 - 0.24, 0, 0);

  // 5. Dual Animated Windshield Wipers (outside windshield base)
  const wiperL = new Group();
  wiperL.position.set(0.32, 0.70, 0.80);
  wiperL.rotation.set(-0.72, 0, 0);
  chassis.add(wiperL);
  addPart(wiperL, new BoxGeometry(0.014, 0.44, 0.010), matCarbon, 0, 0.22, 0);

  const wiperR = new Group();
  wiperR.position.set(-0.24, 0.70, 0.80);
  wiperR.rotation.set(-0.72, 0, 0);
  chassis.add(wiperR);
  addPart(wiperR, new BoxGeometry(0.014, 0.42, 0.010), matCarbon, 0, 0.21, 0);

  // 6. Curved 3D Windshield with True-3D Raindrop & Wiper-Clear Shader
  const windshieldMat = trackMat(
    new ShaderMaterial({
      vertexShader: WINDSHIELD_VS,
      fragmentShader: WINDSHIELD_FS,
      transparent: true,
      depthWrite: false,
      side: DoubleSide,
      uniforms: {
        uTime: { value: 0 },
        uRain: { value: 1.0 },
        uSpeed: { value: 0 },
        uWiperAngle: { value: 0.1 },
      },
    })
  );
  const windshieldMesh = new Mesh(trackGeo(createWindshieldGeometry()), windshieldMat);
  windshieldMesh.renderOrder = 20;
  chassis.add(windshieldMesh);

  // 7. 1-Layer Instanced Rain Streaks (380 streaks looping in front of the windshield, PICO-friendly!)
  const RAIN_COUNT = 380;
  const rainGeo = trackGeo(new BoxGeometry(0.012, 0.46, 0.012));
  const rainMat = trackMat(
    new MeshBasicMaterial({
      color: 0xcbe4ff,
      transparent: true,
      opacity: 0.48,
      depthWrite: false,
      blending: AdditiveBlending,
    })
  );
  const rainMesh = new InstancedMesh(rainGeo, rainMat, RAIN_COUNT);
  rainMesh.instanceMatrix.setUsage(DynamicDrawUsage);
  rainMesh.frustumCulled = false;
  rainMesh.renderOrder = 15;
  root.add(rainMesh);

  const rainDrops = [];
  for (let i = 0; i < RAIN_COUNT; i++) {
    rainDrops.push({
      x: (Math.random() - 0.5) * 16,
      y: Math.random() * 9.5,
      z: 1.6 + Math.random() * 20,
      vy: 13.5 + Math.random() * 6.0,
    });
  }

  // 8. Drift Spray / Nitro Spark Pool (64 instances, zero allocation per frame)
  const SPARK_COUNT = 64;
  const sparkGeo = trackGeo(new BoxGeometry(0.055, 0.055, 0.16));
  const sparkMat = trackMat(
    new MeshBasicMaterial({
      color: 0xffaa44,
      transparent: true,
      opacity: 0.85,
      depthWrite: false,
      blending: AdditiveBlending,
    })
  );
  const sparkMesh = new InstancedMesh(sparkGeo, sparkMat, SPARK_COUNT);
  sparkMesh.instanceMatrix.setUsage(DynamicDrawUsage);
  sparkMesh.frustumCulled = false;
  sparkMesh.renderOrder = 16;
  root.add(sparkMesh);

  const sparks = Array.from({ length: SPARK_COUNT }, () => ({
    active: false,
    x: 0,
    y: -99,
    z: 0,
    vx: 0,
    vy: 0,
    vz: 0,
    life: 0,
    maxLife: 0.45,
  }));
  let sparkCursor = 0;

  // 9. VR Comfort Vignette (attached gently around eye line; fades in during sharp drifts to prevent motion sickness)
  const vignetteMat = trackMat(
    new MeshBasicMaterial({
      color: 0x05080d,
      transparent: true,
      opacity: 0,
      depthTest: false,
      depthWrite: false,
      side: DoubleSide,
    })
  );
  const vignetteMesh = new Mesh(trackGeo(new RingGeometry(0.30, 0.72, 32)), vignetteMat);
  vignetteMesh.position.set(driverX, 1.04, 0.25);
  vignetteMesh.rotation.y = Math.PI;
  vignetteMesh.renderOrder = 9500;
  vignetteMesh.visible = false;
  root.add(vignetteMesh);

  // 10. Lightweight 3rd-Person / Top-Down God's-Eye Exterior Rally Car
  const exterior = new Group();
  exterior.name = "rally-exterior-car";
  exterior.visible = false;
  root.add(exterior);
  const matGlassExt = trackMat(new MeshStandardMaterial({ color: 0x162432, roughness: 0.12, metalness: 0.7 }));
  const matBrake = trackMat(new MeshStandardMaterial({ color: 0xff2211, emissive: 0x660800, roughness: 0.3 }));
  const matHead = trackMat(new MeshBasicMaterial({ color: 0xfff5d6 }));
  const matBeam = trackMat(
    new MeshBasicMaterial({
      color: 0xfff0c2,
      transparent: true,
      opacity: 0.24,
      depthWrite: false,
      side: DoubleSide,
      blending: AdditiveBlending,
    })
  );
  const matTire = trackMat(new MeshStandardMaterial({ color: 0x181a1e, roughness: 0.9 }));

  addPart(exterior, new BoxGeometry(1.74, 0.54, 3.75), matHood, 0, 0.56, 0.12);
  addPart(exterior, new BoxGeometry(1.46, 0.48, 1.76), matGlassExt, 0, 1.02, -0.05);
  addPart(exterior, new BoxGeometry(1.50, 0.09, 1.28), matHood, 0, 1.28, -0.08);
  // High-contrast orange rally roof & hood racing stripe (super readable from God's-eye top-down!)
  addPart(exterior, new BoxGeometry(0.32, 0.04, 3.45), matAccent, 0, 0.85, 0.18);
  addPart(exterior, new BoxGeometry(0.32, 0.04, 1.22), matAccent, 0, 1.33, -0.08);
  // Rear rally wing
  addPart(exterior, new BoxGeometry(1.68, 0.07, 0.30), matAccent, 0, 1.26, -1.56, 0.18, 0, 0);
  // Forward headlight cones projected on asphalt (looks incredible in rainy top-down God view!)
  for (const side of [-1, 1]) {
    addPart(exterior, new BoxGeometry(0.06, 0.30, 0.24), matCarbon, side * 0.64, 1.06, -1.52);
    addPart(exterior, new BoxGeometry(0.28, 0.11, 0.06), matBrake, side * 0.58, 0.68, -1.78);
    addPart(exterior, new BoxGeometry(0.30, 0.12, 0.06), matHead, side * 0.58, 0.64, 2.02);
    addPart(exterior, new PlaneGeometry(1.25, 4.6), matBeam, side * 0.62, 0.12, 4.25, -Math.PI * 0.5, 0, 0);
  }
  const wheels = [];
  for (const [wx, wz] of [
    [0.84, 1.18],
    [-0.84, 1.18],
    [0.84, -1.08],
    [-0.84, -1.08],
  ]) {
    const w = addPart(exterior, new CylinderGeometry(0.34, 0.34, 0.26, 14), matTire, wx, 0.34, wz, 0, 0, Math.PI * 0.5);
    wheels.push(w);
  }

  // 11. Subtle glowing single-hand air-twist halo mounted in rig-space by caller
  const handGizmo = new Group();
  handGizmo.name = "rally-hand-twist-gizmo";
  handGizmo.visible = false;
  const gizmoRingMat = trackMat(new MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.82, depthTest: false }));
  const gizmoArrowMat = trackMat(new MeshBasicMaterial({ color: 0xff6b18, transparent: true, opacity: 0.92, depthTest: false }));
  addPart(handGizmo, new TorusGeometry(0.052, 0.0045, 8, 24), gizmoRingMat, 0, 0, 0);
  addPart(handGizmo, new BoxGeometry(0.012, 0.036, 0.008), gizmoArrowMat, 0, 0.055, 0);
  handGizmo.renderOrder = 10001;

  // Reusable scratch objects (zero per-frame heap allocation)
  const dummy = new Object3D();
  const zeroMat = new Matrix4().makeScale(0, 0, 0);
  const tmpColor = new Color();
  let dashFrame = 0;

  function paintDash(tel) {
    if (!dashCtx) return;
    const W = 512;
    const H = 256;
    dashCtx.fillStyle = "#080c12";
    dashCtx.fillRect(0, 0, W, H);
    dashCtx.strokeStyle = tel.boosting ? "#ff6b18" : "#223447";
    dashCtx.lineWidth = 6;
    dashCtx.strokeRect(8, 8, W - 16, H - 16);

    // 14 RPM shift LEDs
    for (let i = 0; i < 14; i++) {
      const on = i / 13 <= tel.rpmNorm;
      dashCtx.fillStyle = !on ? "#17202b" : i < 8 ? "#22e67b" : i < 11 ? "#ffaa22" : "#ff2e2e";
      dashCtx.fillRect(28 + i * 33, 24, 24, 18);
    }

    // Center Gear box
    dashCtx.fillStyle = "#111a24";
    dashCtx.fillRect(204, 58, 104, 112);
    dashCtx.strokeStyle = "#ff6b18";
    dashCtx.lineWidth = 3;
    dashCtx.strokeRect(204, 58, 104, 112);
    dashCtx.fillStyle = "#ffffff";
    dashCtx.font = "900 78px sans-serif";
    dashCtx.textAlign = "center";
    dashCtx.textBaseline = "middle";
    dashCtx.fillText(tel.gear, 256, 118);

    // Left: Speed KM/H
    dashCtx.fillStyle = "#ffefd3";
    dashCtx.font = "900 66px sans-serif";
    dashCtx.textAlign = "left";
    dashCtx.fillText(String(tel.kmh).padStart(3, "0"), 28, 114);
    dashCtx.fillStyle = "#ff6b18";
    dashCtx.font = "700 20px sans-serif";
    dashCtx.fillText("KM/H", 30, 158);

    // Right: Mode + Drift / Boost
    dashCtx.textAlign = "right";
    dashCtx.fillStyle = tel.mode === "rally" ? "#45d9ff" : "#5ef2a5";
    dashCtx.font = "700 22px sans-serif";
    dashCtx.fillText(tel.mode === "rally" ? "环岛拉力" : "自由逛岛", W - 28, 84);
    dashCtx.fillStyle = "#f5f3ee";
    dashCtx.font = "900 28px sans-serif";
    dashCtx.fillText(`x${tel.driftCombo.toFixed(1)}`, W - 28, 124);
    dashCtx.fillStyle = "#ffaa44";
    dashCtx.font = "700 18px sans-serif";
    dashCtx.fillText(`氮气 ${tel.boost}%`, W - 28, 158);

    // Bottom bar: Pace note / Landmark
    dashCtx.fillStyle = "#121c26";
    dashCtx.fillRect(24, 190, W - 48, 44);
    dashCtx.fillStyle = tel.paceNote?.severity === "danger" ? "#ff4433" : "#ffe6a8";
    dashCtx.font = "700 22px sans-serif";
    dashCtx.textAlign = "center";
    const line =
      tel.mode === "rally"
        ? `${tel.paceNote?.label || "直道"} · ${tel.paceNote?.dist || 0}m · ${tel.landmark?.name || "猫岛"}`
        : `正在经过 · ${tel.landmark?.name || "猫岛街区"}`;
    dashCtx.fillText(line, W * 0.5, 214, W - 64);

    dashTex.needsUpdate = true;
  }

  function update(physics, dt, { isCockpit = true, isXr = false, comfortVignette = true, handWheel = null } = {}) {
    const tel = physics.getTelemetry();
    const isRain = physics.weather === "rain";

    chassis.visible = isCockpit;
    exterior.visible = !isCockpit;

    // Transfer chassis roll/pitch/bounce to the car interior (never rolls XR player camera!)
    chassis.position.set(0, physics.suspBounce, 0);
    chassis.rotation.set(physics.bodyPitch, 0, physics.bodyRoll);

    // Steering wheel & handbrake feedback (including optical hand-tracking grip highlight!)
    wheelPivot.rotation.z = physics.steerInput * 1.45 - physics.driftAngle * 0.9;
    handbrake.rotation.x = physics.isBraking ? -0.45 : -0.22;
    wheelLedMat.color.setHex(tel.rpmNorm > 0.84 ? 0xff2e2e : tel.boosting ? 0x38bdf8 : 0x22e67b);
    const hw = handWheel;
    gripRingL.visible = !!(isCockpit && hw?.leftGripping);
    gripRingR.visible = !!(isCockpit && hw?.rightGripping);
    hbRing.visible = !!(isCockpit && hw?.handbrake);
    if (gripRingL.visible) gripRingMatL.color.setHex(hw.boost ? 0xff6b18 : 0x38bdf8);
    if (gripRingR.visible) gripRingMatR.color.setHex(hw.boost ? 0xff6b18 : 0x38bdf8);

    // Update one-hand air-twist holographic gizmo
    if (hw?.gestureType === "one-hand-twist" && (hw.rightLocal || hw.leftLocal)) {
      const p = hw.rightLocal || hw.leftLocal;
      handGizmo.visible = true;
      handGizmo.position.set(p.x, p.y, p.z);
      handGizmo.rotation.set(0, 0, hw.steer * 1.15);
      gizmoRingMat.color.setHex(hw.boost ? 0xff6b18 : hw.brake > 0.2 ? 0xff3b30 : 0x38bdf8);
    } else {
      handGizmo.visible = false;
    }

    // Animated dual wipers + synchronized 3D windshield raindrop clearing
    const wipeWave = isRain ? 0.5 + 0.5 * Math.sin(physics.simTime * (3.6 + Math.min(2.2, physics.speed * 0.06))) : 0.04;
    const bladeRot = -0.95 + wipeWave * 1.85;
    wiperL.rotation.z = bladeRot;
    wiperR.rotation.z = bladeRot * 0.92;
    windshieldMat.uniforms.uTime.value = physics.simTime;
    windshieldMat.uniforms.uRain.value = isRain ? 1.0 : 0.0;
    windshieldMat.uniforms.uSpeed.value = physics.speed;
    windshieldMat.uniforms.uWiperAngle.value = wipeWave;

    // 3rd-person wheel spin & brake glow
    if (!isCockpit) {
      exterior.position.set(0, physics.suspBounce, 0);
      exterior.rotation.set(physics.bodyPitch, 0, physics.bodyRoll);
      matBrake.emissive.setHex(physics.brakeGlow > 0.25 ? 0xff2200 : 0x330400);
      for (const w of wheels) w.rotation.x = physics.wheelSpin;
    }

    // Update 512x256 digital LCD every 4 frames to save mobile texture bandwidth
    if ((dashFrame++ & 3) === 0) paintDash(tel);

    // Update 1-layer instanced rain streaks in local car-front volume
    rainMesh.visible = isRain;
    if (isRain) {
      const fwdSpd = Math.max(4, physics.speed * 0.85);
      const tiltX = Math.min(0.45, physics.speed * 0.012);
      for (let i = 0; i < RAIN_COUNT; i++) {
        const d = rainDrops[i];
        d.y -= d.vy * dt;
        d.z -= fwdSpd * dt;
        d.x -= physics.driftAngle * physics.speed * 0.22 * dt;
        if (d.y < 0.1 || d.z < 1.2 || Math.abs(d.x) > 8.5) {
          d.x = (Math.random() - 0.5) * 16;
          d.y = 5.5 + Math.random() * 4.5;
          d.z = 3.5 + Math.random() * 19;
        }
        dummy.position.set(d.x, d.y, d.z);
        dummy.rotation.set(tiltX, 0, -physics.driftAngle * 0.35);
        dummy.scale.set(1, 1 + physics.speed * 0.025, 1);
        dummy.updateMatrix();
        rainMesh.setMatrixAt(i, dummy.matrix);
      }
      rainMesh.instanceMatrix.needsUpdate = true;
    }

    // Emit & step drift spray / boost sparks
    const emitCount = tel.drifting || physics.boosting ? (physics.boosting ? 3 : 2) : 0;
    for (let e = 0; e < emitCount; e++) {
      const p = sparks[sparkCursor++ % SPARK_COUNT];
      const side = (sparkCursor & 1) ? 0.82 : -0.82;
      p.active = true;
      p.x = side + (Math.random() - 0.5) * 0.25;
      p.y = 0.16;
      p.z = isCockpit ? 1.8 : -1.55;
      p.vx = (Math.random() - 0.5) * 2.2 - physics.driftAngle * 4.5;
      p.vy = 1.2 + Math.random() * 1.8;
      p.vz = -physics.speed * 0.45 - Math.random() * 3.0;
      p.life = 0;
      p.maxLife = 0.32 + Math.random() * 0.22;
    }
    sparkMat.color.copy(tmpColor.setHex(physics.boosting ? 0x55ccff : isRain ? 0xb8dcff : 0xffaa44));
    let anySpark = false;
    for (let i = 0; i < SPARK_COUNT; i++) {
      const p = sparks[i];
      if (!p.active) {
        sparkMesh.setMatrixAt(i, zeroMat);
        continue;
      }
      p.life += dt;
      if (p.life >= p.maxLife) {
        p.active = false;
        sparkMesh.setMatrixAt(i, zeroMat);
        continue;
      }
      anySpark = true;
      p.vy -= 7.5 * dt;
      p.x += p.vx * dt;
      p.y = Math.max(0.05, p.y + p.vy * dt);
      p.z += p.vz * dt;
      const sc = 1.0 - p.life / p.maxLife;
      dummy.position.set(p.x, p.y, p.z);
      dummy.rotation.set(0, 0, 0);
      dummy.scale.set(sc, sc, sc * 1.6);
      dummy.updateMatrix();
      sparkMesh.setMatrixAt(i, dummy.matrix);
    }
    sparkMesh.visible = anySpark;
    if (anySpark) sparkMesh.instanceMatrix.needsUpdate = true;

    // VR Comfort Vignette: gently darkens far periphery during hard turns/drifts
    if (isXr && isCockpit && comfortVignette) {
      const motionStress = Math.min(1, Math.abs(physics.yawRate) * 0.45 + Math.abs(physics.driftAngle) * 0.85);
      const targetOp = motionStress > 0.22 ? Math.min(0.58, (motionStress - 0.22) * 0.72) : 0;
      vignetteMat.opacity += (targetOp - vignetteMat.opacity) * Math.min(1, dt * 8);
      vignetteMesh.visible = vignetteMat.opacity > 0.015;
    } else {
      vignetteMesh.visible = false;
      vignetteMat.opacity = 0;
    }
  }

  function dispose() {
    root.removeFromParent();
    handGizmo.removeFromParent();
    for (const g of geos) g.dispose();
    for (const m of mats) m.dispose();
    for (const t of texs) t.dispose();
    rainMesh.dispose?.();
    sparkMesh.dispose?.();
    geos.length = 0;
    mats.length = 0;
    texs.length = 0;
  }

  return {
    root,
    handGizmo,
    driverEyeLocal: new Vector3(driverX, 1.02, -0.14),
    update,
    dispose,
  };
}
