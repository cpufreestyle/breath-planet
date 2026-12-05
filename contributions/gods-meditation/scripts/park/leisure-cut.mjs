
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

function createCollector(THREE) {
  const parts = [];
  const mat4 = new THREE.Matrix4();
  const quat = new THREE.Quaternion();
  const euler = new THREE.Euler();
  const pos = new THREE.Vector3();
  const scl = new THREE.Vector3();
  const col = new THREE.Color();

  function push(rawGeo, hex, x = 0, y = 0, z = 0, sx = 1, sy = 1, sz = 1, rx = 0, ry = 0, rz = 0) {
    const g = rawGeo.index ? rawGeo.toNonIndexed() : rawGeo.clone();
    rawGeo.dispose();
    euler.set(rx, ry, rz);
    quat.setFromEuler(euler);
    pos.set(x, y, z);
    scl.set(sx, sy, sz);
    mat4.compose(pos, quat, scl);
    g.applyMatrix4(mat4);
    const count = g.attributes.position.count;
    col.setHex(hex);
    const colors = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      colors[i * 3] = col.r;
      colors[i * 3 + 1] = col.g;
      colors[i * 3 + 2] = col.b;
    }
    g.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    if (g.getAttribute('uv')) g.deleteAttribute('uv');
    if (!g.attributes.normal) g.computeVertexNormals();
    parts.push(g);
  }

  function pushRaw(rawGeo, hex) {
    const g = rawGeo.index ? rawGeo.toNonIndexed() : rawGeo.clone();
    rawGeo.dispose();
    const count = g.attributes.position.count;
    col.setHex(hex);
    const colors = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      colors[i * 3] = col.r;
      colors[i * 3 + 1] = col.g;
      colors[i * 3 + 2] = col.b;
    }
    g.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    if (g.getAttribute('uv')) g.deleteAttribute('uv');
    if (!g.attributes.normal) g.computeVertexNormals();
    parts.push(g);
  }

  return {
    box(hex, x, y, z, w, h, d, rx = 0, ry = 0, rz = 0) {
      push(new THREE.BoxGeometry(w, h, d), hex, x, y, z, 1, 1, 1, rx, ry, rz);
    },
    cyl(hex, x, y, z, rt, rb, h, seg = 8, rx = 0, ry = 0, rz = 0) {
      push(new THREE.CylinderGeometry(rt, rb, h, seg), hex, x, y, z, 1, 1, 1, rx, ry, rz);
    },
    cone(hex, x, y, z, r, h, seg = 8, rx = 0, ry = 0, rz = 0) {
      push(new THREE.ConeGeometry(r, h, seg), hex, x, y, z, 1, 1, 1, rx, ry, rz);
    },
    sphere(hex, x, y, z, r, ws = 7, hs = 5, sx = 1, sy = 1, sz = 1) {
      push(new THREE.SphereGeometry(r, ws, hs), hex, x, y, z, sx, sy, sz);
    },
    torus(hex, x, y, z, r, tube, rSeg = 6, tSeg = 18, rx = 0, ry = 0, rz = 0) {
      push(new THREE.TorusGeometry(r, tube, rSeg, tSeg), hex, x, y, z, 1, 1, 1, rx, ry, rz);
    },
    tube(hex, curve, tubularSegments = 48, radius = 0.14, radialSegments = 5, closed = false) {
      pushRaw(new THREE.TubeGeometry(curve, tubularSegments, radius, radialSegments, closed), hex);
    },
    strut(hex, a, b, radius = 0.09, seg = 5) {
      const dir = new THREE.Vector3().subVectors(b, a);
      const len = dir.length();
      if (len < 0.01) return;
      const mid = new THREE.Vector3().addVectors(a, b).multiplyScalar(0.5);
      const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
      const e = new THREE.Euler().setFromQuaternion(q);
      push(new THREE.CylinderGeometry(radius, radius, len, seg), hex, mid.x, mid.y, mid.z, 1, 1, 1, e.x, e.y, e.z);
    },
    build() {
      const merged = mergeGeometries(parts, false);
      for (const g of parts) g.dispose();
      parts.length = 0;
      merged.computeBoundingBox();
      merged.computeBoundingSphere();
      return merged;
    },
  };
}

export function createLeisureDistrict(THREE, scene) {
  const root = new THREE.Group();
  root.name = 'LeisureAndAerialDistrict';
  scene.add(root);

  const body = createCollector(THREE);
  const glow = createCollector(THREE);

  // Shared coastal palette harmonized with Cat Island
  const pierStone = 0xc2b093;
  const lightStone = 0xe4d6ba;
  const paverWarm = 0xd6c4a4;
  const wood = 0xa26e45;
  const darkWood = 0x6b452a;
  const grass = 0x6fa063;
  const grassLight = 0x86b873;
  const sakura = 0xf4a6be;
  const sakuraDeep = 0xe37da0;
  const leafDark = 0x457952;
  const leafMid = 0x5c965c;
  const cream = 0xf6ebd4;
  const brick = 0xb95f46;
  const coffeeBrown = 0x563222;
  const milkTea = 0xdcb080;
  const mint = 0x6ec9b3;
  const pinkPastel = 0xf2a8bc;
  const bobaDark = 0x261a16;
  const coralRed = 0xd94b3d;
  const sunYellow = 0xf5c542;
  const skyBlue = 0x4698c9;
  const aqua = 0x45c4d6;
  const poolGlow = 0x6ef0ff;
  const warmGlow = 0xffe49c;
  const pinkGlow = 0xff9ed2;
  const steel = 0xcbd5dc;
  const darkSteel = 0x41535c;
  const brass = 0xdca74f;
  const trackRed = 0xc55240;
  const ferrisCenter = new THREE.Vector3(-25.8, 6.9, 40.6);
  const carouselCenter = new THREE.Vector3(-33.4, 0.42, 39.8);
  const coasterCurve = new THREE.CatmullRomCurve3(
    [
      new THREE.Vector3(-36.4, 1.9, 38.2),
      new THREE.Vector3(-36.8, 7.6, 42.4), // Tall lift hill!
      new THREE.Vector3(-35.4, 10.6, 46.2), // Summit peak!
      new THREE.Vector3(-31.2, 3.2, 47.0), // Fast sea-level dive!
      new THREE.Vector3(-26.8, 7.2, 46.5), // Airtime camelback hill!
      new THREE.Vector3(-22.8, 4.2, 44.8), // Sweeping banked waterfront turn
      new THREE.Vector3(-23.2, 6.4, 41.4), // Mid-ridge swoop
      new THREE.Vector3(-26.6, 2.5, 37.9), // Low pass by carnival plaza
      new THREE.Vector3(-31.8, 4.4, 37.5), // Hop back toward station
    ],
    true,
    'catmullrom',
    0.5
  );

  {
    const cx = -29.8, cz = 42.2;
    // Festive stone carnival pier + wooden bridge from West Park (z = 34.4 -> 36.4)
    body.box(pierStone, -29.8, -0.32, 35.6, 4.2, 1.05, 3.2);
    body.box(pierStone, cx, -0.32, cz, 16.4, 1.2, 11.8);
    body.box(paverWarm, cx, 0.34, cz, 15.6, 0.12, 11.0);

    // Colorful entrance arch on the bridge from West Park
    body.cyl(coralRed, -31.5, 1.6, 36.3, 0.14, 0.16, 2.6, 6);
    body.cyl(coralRed, -28.1, 1.6, 36.3, 0.14, 0.16, 2.6, 6);
    body.torus(sunYellow, -29.8, 2.85, 36.3, 1.72, 0.16, 5, 14, 0, 0, 0);
    glow.torus(pinkGlow, -29.8, 2.85, 36.3, 1.72, 0.08, 4, 14, 0, 0, 0);

    // Game booths share the existing batches so the harbor draw count stays flat.
    for (const [bx, bz, colA, colB] of [
      [-29.8, 42.0, coralRed, cream],
      [-29.8, 44.3, mint, sunYellow],
    ]) {
      body.box(cream, bx, 1.05, bz, 2.1, 1.35, 1.45);
      body.cone(colA, bx, 2.12, bz, 1.45, 0.85, 4, 0, Math.PI / 4, 0);
      body.box(colB, bx, 1.66, bz, 2.28, 0.16, 1.64);
      glow.box(warmGlow, bx, 1.15, bz + 0.76, 1.45, 0.65, 0.06);
      for (const offset of [-0.82, 0.82]) {
        body.box(colA, bx + offset, 1.26, bz + 0.8, 0.12, 0.92, 0.11);
        glow.box(pinkGlow, bx + offset, 1.77, bz + 0.84, 0.22, 0.15, 0.12);
      }
    }
    body.cyl(coralRed, cx, 2.65, 42.15, 0.43, 0.43, 0.16, 12, Math.PI / 2, 0, 0);
    glow.torus(warmGlow, cx, 2.65, 42.24, 0.44, 0.055, 4, 12);
    glow.box(pinkGlow, cx, 2.65, 42.26, 0.09, 0.65, 0.06);
    glow.box(pinkGlow, cx, 2.65, 42.26, 0.65, 0.09, 0.06);
    body.box(mint, cx, 2.58, 44.39, 1.28, 0.57, 0.2);
    for (const offset of [-0.37, 0, 0.37]) {
      glow.box(warmGlow, cx + offset, 2.58, 44.51, 0.26, 0.31, 0.07);
      body.box(coralRed, cx + offset, 2.58, 44.56, 0.13, 0.13, 0.035, 0, 0, Math.PI / 4);
    }

    // --- Ferris Wheel Stationary A-Frame Support Legs ---
    const fx = ferrisCenter.x, fy = ferrisCenter.y, fz = ferrisCenter.z;
    for (const sz of [-0.75, 0.75]) {
      body.strut(cream, new THREE.Vector3(fx - 2.35, 0.4, fz + sz), new THREE.Vector3(fx, fy, fz + sz * 0.7), 0.13, 6);
      body.strut(cream, new THREE.Vector3(fx + 2.35, 0.4, fz + sz), new THREE.Vector3(fx, fy, fz + sz * 0.7), 0.13, 6);
    }
    body.cyl(brass, fx, fy, fz, 0.34, 0.34, 1.5, 8, Math.PI / 2, 0, 0);
    glow.sphere(sunYellow, fx, fy, fz + 0.78, 0.36, 7, 5);
    glow.sphere(sunYellow, fx, fy, fz - 0.78, 0.36, 7, 5);

    // --- Carousel Stationary Outer Canopy Roof & Center Column ---
    const kx = carouselCenter.x, ky = carouselCenter.y, kz = carouselCenter.z;
    body.cyl(lightStone, kx, ky + 0.12, kz, 2.35, 2.45, 0.24, 12);
    body.cyl(brass, kx, ky + 1.55, kz, 0.24, 0.28, 2.8, 8);
    // Alternating red & cream circus tent roof
    body.cone(coralRed, kx, ky + 3.45, kz, 2.6, 1.35, 10);
    body.cyl(sunYellow, kx, ky + 2.72, kz, 2.55, 2.55, 0.24, 10);
    glow.torus(warmGlow, kx, ky + 2.72, kz, 2.58, 0.08, 4, 16, Math.PI / 2, 0, 0);
    body.cyl(brass, kx, ky + 4.3, kz, 0.05, 0.12, 0.65, 5);

    // --- 3D Roller Coaster Twin Steel Track + Neon Rim + Support Columns ---
    body.tube(coralRed, coasterCurve, 38, 0.18, 4, true);
    // Second parallel inner rail slightly offset downward for steel truss look
    const lowerPts = coasterCurve.getPoints(30).map((p) => new THREE.Vector3(p.x, Math.max(0.8, p.y - 0.32), p.z));
    const lowerCurve = new THREE.CatmullRomCurve3(lowerPts, true);
    body.tube(cream, lowerCurve, 28, 0.1, 3, true);
    glow.tube(sunYellow, coasterCurve, 28, 0.06, 3, true);
    // 14 Steel Support Pillars down to the carnival pier deck
    for (let i = 0; i < 14; i++) {
      const p = coasterCurve.getPointAt(i / 14);
      const colH = Math.max(0.4, p.y - 0.35);
      body.cyl(steel, p.x, 0.35 + colH * 0.5, p.z, 0.09, 0.12, colH, 5);
    }
  }

  const bodyGeo = body.build();
  const bodyMat = new THREE.MeshStandardMaterial({
    vertexColors: true,
    roughness: 0.62,
    metalness: 0.14,
    fog: false,
  });
  const bodyMesh = new THREE.Mesh(bodyGeo, bodyMat);
  bodyMesh.castShadow = true;
  bodyMesh.receiveShadow = true;
  bodyMesh.name = 'leisure-static-body';
  root.add(bodyMesh);

  const glowGeo = glow.build();
  const glowMat = new THREE.MeshStandardMaterial({
    vertexColors: true,
    roughness: 0.24,
    metalness: 0.08,
    emissive: new THREE.Color(0xffe6a8),
    emissiveIntensity: 0.22,
    fog: false,
  });
  const glowMesh = new THREE.Mesh(glowGeo, glowMat);
  glowMesh.castShadow = false;
  glowMesh.receiveShadow = false;
  glowMesh.name = 'leisure-static-glow';
  root.add(glowMesh);

  // =========================================================================
  // DRAW CALL 3: Animated Ferris Wheel Rotor (Rim + Spokes + 10 Colorful Cabins)
  // =========================================================================
  const ferrisCol = createCollector(THREE);
  const wheelR = 4.9;
  ferrisCol.torus(cream, 0, 0, 0.26, wheelR, 0.11, 4, 14);
  ferrisCol.torus(cream, 0, 0, -0.26, wheelR, 0.11, 4, 14);
  ferrisCol.torus(sunYellow, 0, 0, 0, wheelR * 0.68, 0.06, 4, 12);
  const cabinColors = [coralRed, sunYellow, aqua, pinkPastel, mint];
  for (let i = 0; i < 10; i++) {
    const a = (i * Math.PI * 2) / 10;
    const cx = Math.cos(a) * wheelR;
    const cy = Math.sin(a) * wheelR;
    ferrisCol.strut(steel, new THREE.Vector3(0, 0, 0.2), new THREE.Vector3(cx, cy, 0.26), 0.045, 4);
    ferrisCol.strut(steel, new THREE.Vector3(0, 0, -0.2), new THREE.Vector3(cx, cy, -0.26), 0.045, 4);
    ferrisCol.box(cabinColors[i % cabinColors.length], cx, cy, 0, 0.68, 0.62, 0.72);
    ferrisCol.box(cream, cx, cy + 0.34, 0, 0.72, 0.1, 0.76);
  }
  const ferrisGeo = ferrisCol.build();
  const ferrisMat = new THREE.MeshStandardMaterial({
    vertexColors: true,
    roughness: 0.42,
    metalness: 0.22,
    emissive: new THREE.Color(0xffd27d),
    emissiveIntensity: 0.18,
    fog: false,
  });
  const ferrisMesh = new THREE.Mesh(ferrisGeo, ferrisMat);
  ferrisMesh.position.copy(ferrisCenter);
  ferrisMesh.castShadow = true;
  ferrisMesh.name = 'leisure-ferris-rotor';
  root.add(ferrisMesh);

  // =========================================================================
  // DRAW CALL 4: Animated Carousel Rotor (Deck + Brass Poles + 6 Mini Horses)
  // =========================================================================
  const carouselCol = createCollector(THREE);
  carouselCol.cyl(cream, 0, 0.25, 0, 2.15, 2.15, 0.16, 12);
  for (let i = 0; i < 6; i++) {
    const a = (i * Math.PI * 2) / 6;
    const hx = Math.cos(a) * 1.48;
    const hz = Math.sin(a) * 1.48;
    const horseY = 0.86 + (i % 2 === 0 ? 0.16 : -0.1);
    carouselCol.cyl(brass, hx, 1.35, hz, 0.04, 0.04, 2.1, 4);
    carouselCol.box(cabinColors[i % cabinColors.length], hx, horseY, hz, 0.26, 0.34, 0.62, 0, -a, 0);
    carouselCol.box(cream, hx, horseY + 0.22, hz, 0.2, 0.26, 0.22, 0, -a, 0);
  }
  const carouselGeo = carouselCol.build();
  const carouselMat = new THREE.MeshStandardMaterial({
    vertexColors: true,
    roughness: 0.5,
    emissive: new THREE.Color(0xffd98a),
    emissiveIntensity: 0.14,
    fog: false,
  });
  const carouselMesh = new THREE.Mesh(carouselGeo, carouselMat);
  carouselMesh.position.copy(carouselCenter);
  carouselMesh.name = 'leisure-carousel-rotor';
  root.add(carouselMesh);

  // =========================================================================
  // DRAW CALL 5: Animated 3-Car Roller Coaster Train (InstancedMesh)
  // =========================================================================
  const coasterCarCol = createCollector(THREE);
  coasterCarCol.box(sunYellow, 0, 0.26, 0, 0.62, 0.38, 1.02);
  coasterCarCol.box(coralRed, 0, 0.12, 0, 0.66, 0.16, 1.06);
  coasterCarCol.box(cream, 0, 0.42, 0.32, 0.54, 0.18, 0.22);
  const coasterCarGeo = coasterCarCol.build();
  const coasterCarMat = new THREE.MeshStandardMaterial({
    vertexColors: true,
    roughness: 0.35,
    metalness: 0.2,
    emissive: new THREE.Color(0xffca64),
    emissiveIntensity: 0.25,
    fog: false,
  });
  const coasterInst = new THREE.InstancedMesh(coasterCarGeo, coasterCarMat, 3);
  coasterInst.name = 'leisure-coaster-train';
  root.add(coasterInst);
  const car = new THREE.Object3D();
  for (let i = 0; i < 3; i++) {
    const t = .4 - i*.024;
    car.position.copy(coasterCurve.getPointAt(t));
    car.position.y += .22;
    car.lookAt(car.position.clone().add(coasterCurve.getTangentAt(t)));
    car.updateMatrix();
    root.add(new THREE.Mesh(coasterCarGeo,coasterCarMat)).children.at(-1).applyMatrix4(car.matrix);
  }
  root.remove(coasterInst);
  return root;
}

