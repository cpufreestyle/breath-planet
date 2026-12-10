// Cat Island Rally Track Spline, Building Colliders & Dual-Mode Arcade-Sim Physics.
// Pure math module (no DOM/WebGL dependencies) so it can be unit-tested in Node directly.

export const WORLD_SCALE = 1.8; // 1 Cat Island unit -> 1.8m real-world driving scale
export const ROAD_SURFACE_Y = 0.08 * WORLD_SCALE; // Cat Island street height in meters
export const ROAD_HALF_WIDTH = 2.85; // Half-width in real meters (5.7m rally stage width)

// Verified building-free closed-loop waypoints in Cat Island native coordinates (x, z).
// Threads North Boulevard -> East Ring -> Mid Avenue -> Central Plaza -> Harborfront -> West Ring.
export const CIRCUIT_WAYPOINTS_NATIVE = [
  [-23.6, 4.4],
  [-12.0, 4.1],
  [2.0, 4.0],
  [16.0, 4.2],
  [23.8, 5.2],
  [24.4, 12.0],
  [24.2, 21.4],
  [18.5, 22.7],
  [6.0, 22.6],
  [-4.8, 23.0],
  [-5.8, 29.2],
  [-6.2, 34.8],
  [-14.5, 35.4],
  [-23.4, 34.2],
  [-24.4, 24.0],
  [-24.4, 13.0],
];

// Native Cat Island building bounding boxes (10 core + 10 expanded tech) for Free-Roam collision.
export const CAT_ISLAND_BUILDINGS_NATIVE = [
  { id: "memory", name: "档案馆", minX: -4.3, maxX: 4.3, minZ: -8.3, maxZ: 0.7 },
  { id: "dispatch", name: "调度所", minX: -17.6, maxX: -8.4, minZ: -6.6, maxZ: 1.2 },
  { id: "film", name: "放映港", minX: 8.1, maxX: 18.0, minZ: -6.3, maxZ: 1.7 },
  { id: "desk-assistant", name: "市政厅", minX: -22.4, maxX: -13.6, minZ: 11.8, maxZ: 20.2 },
  { id: "reading-radar", name: "向量矩阵", minX: -10.4, maxX: -1.6, minZ: 11.8, maxZ: 20.2 },
  { id: "project-atlas", name: "作品星云", minX: 1.6, maxX: 10.4, minZ: 11.8, maxZ: 20.6 },
  { id: "skill-alignment", name: "规则实验", minX: 13.6, maxX: 22.4, minZ: 11.8, maxZ: 20.2 },
  { id: "tongpin-knowledge", name: "同频馆", minX: -22.4, maxX: -13.6, minZ: 24.8, maxZ: 33.2 },
  { id: "skill-learning", name: "学学馆", minX: 1.6, maxX: 10.4, minZ: 24.8, maxZ: 33.3 },
  { id: "absorber", name: "外事馆", minX: 13.6, maxX: 22.4, minZ: 24.8, maxZ: 33.2 },
  // West & East expanded tech islands
  { id: "stone-cloud", name: "石纹云", minX: -33.6, maxX: -26.8, minZ: 8.3, maxZ: 14.5 },
  { id: "cehua-agent", name: "策划者", minX: -42.6, maxX: -35.8, minZ: 8.3, maxZ: 14.5 },
  { id: "daily-news", name: "AI日报", minX: -33.6, maxX: -26.8, minZ: -0.9, maxZ: 5.3 },
  { id: "podcast-neo", name: "播客阁", minX: -42.6, maxX: -35.8, minZ: -0.9, maxZ: 5.3 },
  { id: "cognitive-lego", name: "认知乐高", minX: -42.6, maxX: -35.8, minZ: 17.3, maxZ: 23.5 },
  { id: "project-graph", name: "项目图谱塔", minX: 25.8, maxX: 32.6, minZ: 4.3, maxZ: 10.5 },
  { id: "demo-composer", name: "演示工厂", minX: 34.4, maxX: 41.2, minZ: 4.3, maxZ: 10.5 },
  { id: "agent-gateway", name: "Agent驿站", minX: 42.4, maxX: 49.2, minZ: 4.3, maxZ: 10.5 },
  { id: "opc-roadshow", name: "OPC路演", minX: 34.4, maxX: 41.2, minZ: 13.3, maxZ: 19.5 },
  { id: "community-os", name: "社区OS", minX: 42.4, maxX: 49.2, minZ: 13.3, maxZ: 19.5 },
];

export const ISLAND_LANDMARKS_NATIVE = [
  ...CAT_ISLAND_BUILDINGS_NATIVE.map((b) => ({
    id: b.id,
    name: b.name,
    x: (b.minX + b.maxX) * 0.5,
    z: (b.minZ + b.maxZ) * 0.5,
  })),
  { id: "harbor-ferris", name: "滨海摩天轮", x: -25.0, z: 36.5 },
  { id: "central-plaza", name: "海港中央广场", x: -5.8, z: 30.0 },
  { id: "north-boulevard", name: "猫岛北大道", x: 0.0, z: 4.0 },
];

// Island perimeter bounds for free-roam (scaled meters)
export const FREE_ROAM_BOUNDS_NATIVE = {
  minX: -26.2,
  maxX: 26.2,
  minZ: 2.0,
  maxZ: 36.8,
};

function wrapAngle(a) {
  while (a > Math.PI) a -= Math.PI * 2;
  while (a < -Math.PI) a += Math.PI * 2;
  return a;
}

function catmullRom(p0, p1, p2, p3, t) {
  const t2 = t * t;
  const t3 = t2 * t;
  return (
    0.5 *
    (2 * p1 +
      (-p0 + p2) * t +
      (2 * p0 - 5 * p1 + 4 * p2 - p3) * t2 +
      (-p0 + 3 * p1 - 3 * p2 + p3) * t3)
  );
}

export class RallyTrack {
  constructor(scale = WORLD_SCALE) {
    this.scale = scale;
    this.roadHalfWidth = ROAD_HALF_WIDTH;
    this.surfaceY = 0.08 * scale;
    this.points = [];
    this.cumS = [];
    this.totalLength = 0;
    this.buildings = CAT_ISLAND_BUILDINGS_NATIVE.map((b) => ({
      id: b.id,
      name: b.name,
      minX: b.minX * scale,
      maxX: b.maxX * scale,
      minZ: b.minZ * scale,
      maxZ: b.maxZ * scale,
    }));
    this.landmarks = ISLAND_LANDMARKS_NATIVE.map((l) => ({
      id: l.id,
      name: l.name,
      x: l.x * scale,
      z: l.z * scale,
    }));
    this.bounds = {
      minX: FREE_ROAM_BOUNDS_NATIVE.minX * scale,
      maxX: FREE_ROAM_BOUNDS_NATIVE.maxX * scale,
      minZ: FREE_ROAM_BOUNDS_NATIVE.minZ * scale,
      maxZ: FREE_ROAM_BOUNDS_NATIVE.maxZ * scale,
    };
    this._buildSpline();
  }

  _buildSpline() {
    const ctrl = CIRCUIT_WAYPOINTS_NATIVE.map(([x, z]) => [x * this.scale, z * this.scale]);
    const n = ctrl.length;
    const subSteps = 20;
    const raw = [];
    for (let i = 0; i < n; i++) {
      const p0 = ctrl[(i - 1 + n) % n];
      const p1 = ctrl[i];
      const p2 = ctrl[(i + 1) % n];
      const p3 = ctrl[(i + 2) % n];
      for (let k = 0; k < subSteps; k++) {
        const t = k / subSteps;
        raw.push([
          catmullRom(p0[0], p1[0], p2[0], p3[0], t),
          catmullRom(p0[1], p1[1], p2[1], p3[1], t),
        ]);
      }
    }
    let acc = 0;
    this.points = raw;
    this.cumS = [0];
    for (let i = 1; i < raw.length; i++) {
      acc += Math.hypot(raw[i][0] - raw[i - 1][0], raw[i][1] - raw[i - 1][1]);
      this.cumS.push(acc);
    }
    acc += Math.hypot(raw[0][0] - raw[raw.length - 1][0], raw[0][1] - raw[raw.length - 1][1]);
    this.totalLength = acc;

    // Precompute yaw & curvature per sample point for fast lookup & pace notes
    this.yaws = new Float32Array(raw.length);
    this.curvatures = new Float32Array(raw.length);
    for (let i = 0; i < raw.length; i++) {
      const prev = raw[(i - 1 + raw.length) % raw.length];
      const next = raw[(i + 1) % raw.length];
      this.yaws[i] = Math.atan2(next[0] - prev[0], next[1] - prev[1]);
    }
    for (let i = 0; i < raw.length; i++) {
      const prevIdx = (i - 2 + raw.length) % raw.length;
      const nextIdx = (i + 2) % raw.length;
      const dy = wrapAngle(this.yaws[nextIdx] - this.yaws[prevIdx]);
      const ds = Math.max(0.5, (this.totalLength / raw.length) * 4);
      this.curvatures[i] = dy / ds;
    }
  }

  wrapS(s) {
    const L = this.totalLength;
    return ((s % L) + L) % L;
  }

  sampleAtS(s) {
    const sw = this.wrapS(s);
    const n = this.points.length;
    // Binary search in cumS
    let lo = 0;
    let hi = n - 1;
    while (lo < hi) {
      const mid = (lo + hi + 1) >> 1;
      if (this.cumS[mid] <= sw) lo = mid;
      else hi = mid - 1;
    }
    const nextIdx = (lo + 1) % n;
    const s0 = this.cumS[lo];
    const s1 = nextIdx === 0 ? this.totalLength : this.cumS[nextIdx];
    const segLen = Math.max(1e-4, s1 - s0);
    const t = Math.max(0, Math.min(1, (sw - s0) / segLen));
    const p0 = this.points[lo];
    const p1 = this.points[nextIdx];
    const x = p0[0] + (p1[0] - p0[0]) * t;
    const z = p0[1] + (p1[1] - p0[1]) * t;
    const dyaw = wrapAngle(this.yaws[nextIdx] - this.yaws[lo]);
    const yaw = wrapAngle(this.yaws[lo] + dyaw * t);
    const curv = this.curvatures[lo] + (this.curvatures[nextIdx] - this.curvatures[lo]) * t;
    const sy = Math.sin(yaw);
    const cy = Math.cos(yaw);
    // Forward = (sy, 0, cy), Right = (-cy, 0, sy) in Three.js Y-up right-handed coords
    return {
      s: sw,
      pos: [x, this.surfaceY, z],
      yaw,
      curv,
      fwd: [sy, 0, cy],
      right: [-cy, 0, sy],
    };
  }

  projectToTrack(x, z) {
    let bestDistSq = Infinity;
    let bestIdx = 0;
    for (let i = 0; i < this.points.length; i++) {
      const dx = x - this.points[i][0];
      const dz = z - this.points[i][1];
      const d2 = dx * dx + dz * dz;
      if (d2 < bestDistSq) {
        bestDistSq = d2;
        bestIdx = i;
      }
    }
    const sp = this.sampleAtS(this.cumS[bestIdx]);
    const dx = x - sp.pos[0];
    const dz = z - sp.pos[2];
    const lat = dx * sp.right[0] + dz * sp.right[2];
    return { s: sp.s, lat, dist: Math.sqrt(bestDistSq), sample: sp };
  }

  getUpcomingPaceNote(s, lookAheadMeters = 52) {
    let peakCurv = 0;
    let peakDist = 0;
    for (let d = 10; d <= lookAheadMeters; d += 4) {
      const sp = this.sampleAtS(s + d);
      if (Math.abs(sp.curv) > Math.abs(peakCurv)) {
        peakCurv = sp.curv;
        peakDist = d;
      }
    }
    const mag = Math.abs(peakCurv);
    if (mag < 0.032) {
      return { severity: "fast", dir: "straight", label: "全油直道", mod: "保持线路", dist: Math.round(lookAheadMeters) };
    }
    // Positive curvature = turning left (yaw increasing CCW around +Y), negative = right
    const dir = peakCurv > 0 ? "left" : "right";
    const dirCn = dir === "left" ? "左" : "右";
    if (mag >= 0.105) {
      return { severity: "danger", dir, label: `发卡${dirCn}弯`, mod: "手刹漂移", dist: Math.round(peakDist) };
    }
    if (mag >= 0.068) {
      return { severity: "sharp", dir, label: `2级${dirCn}急弯`, mod: "减速切弯", dist: Math.round(peakDist) };
    }
    return { severity: "medium", dir, label: `4级${dirCn}弯`, mod: "顺势侧滑", dist: Math.round(peakDist) };
  }

  nearestLandmark(x, z) {
    let best = this.landmarks[0];
    let bestD2 = Infinity;
    for (const lm of this.landmarks) {
      const dx = x - lm.x;
      const dz = z - lm.z;
      const d2 = dx * dx + dz * dz;
      if (d2 < bestD2) {
        bestD2 = d2;
        best = lm;
      }
    }
    return { id: best.id, name: best.name, dist: Math.sqrt(bestD2) };
  }

  resolveFreeRoamCollision(x, z, vx, vz, radius = 1.35) {
    let cx = x;
    let cz = z;
    let nvx = vx;
    let nvz = vz;
    let hit = false;

    // Resolve against island perimeter bounds
    if (cx < this.bounds.minX + radius) {
      cx = this.bounds.minX + radius;
      nvx = Math.max(0, -nvx * 0.35);
      hit = true;
    } else if (cx > this.bounds.maxX - radius) {
      cx = this.bounds.maxX - radius;
      nvx = Math.min(0, -nvx * 0.35);
      hit = true;
    }
    if (cz < this.bounds.minZ + radius) {
      cz = this.bounds.minZ + radius;
      nvz = Math.max(0, -nvz * 0.35);
      hit = true;
    } else if (cz > this.bounds.maxZ - radius) {
      cz = this.bounds.maxZ - radius;
      nvz = Math.min(0, -nvz * 0.35);
      hit = true;
    }

    // Resolve circle-vs-AABB against all Cat Island buildings
    for (const b of this.buildings) {
      const nearX = Math.max(b.minX, Math.min(cx, b.maxX));
      const nearZ = Math.max(b.minZ, Math.min(cz, b.maxZ));
      const dx = cx - nearX;
      const dz = cz - nearZ;
      const d2 = dx * dx + dz * dz;
      if (d2 < radius * radius) {
        hit = true;
        if (d2 > 1e-6) {
          const d = Math.sqrt(d2);
          const nx = dx / d;
          const nz = dz / d;
          const pen = radius - d;
          cx += nx * pen;
          cz += nz * pen;
          const vn = nvx * nx + nvz * nz;
          if (vn < 0) {
            nvx -= 1.32 * vn * nx;
            nvz -= 1.32 * vn * nz;
          }
        } else {
          // Inside AABB fallback: push out along shortest axis
          const dl = cx - b.minX;
          const dr = b.maxX - cx;
          const dt = cz - b.minZ;
          const db = b.maxZ - cz;
          const m = Math.min(dl, dr, dt, db);
          if (m === dl) cx = b.minX - radius;
          else if (m === dr) cx = b.maxX + radius;
          else if (m === dt) cz = b.minZ - radius;
          else cz = b.maxZ + radius;
          nvx *= 0.4;
          nvz *= 0.4;
        }
      }
    }
    return { x: cx, z: cz, vx: nvx, vz: nvz, hit };
  }
}

export class RallyPhysics {
  constructor(track) {
    this.track = track;
    this.mode = "rally"; // "rally" | "freeroam"
    this.weather = "rain"; // "rain" | "clear"
    this.reset();
  }

  reset() {
    this.s = 14.0;
    this.lat = 0.0;
    this.latVel = 0.0;
    this.speed = 18.0; // m/s (~65 km/h start)
    this.yawRate = 0.0;
    this.driftAngle = 0.0;
    this.steerInput = 0.0;
    this.wheelSpin = 0.0;
    this.bodyRoll = 0.0;
    this.bodyRollVel = 0.0;
    this.bodyPitch = 0.0;
    this.bodyPitchVel = 0.0;
    this.suspBounce = 0.0;
    this.suspVel = 0.0;
    this.weightShift = 0.0;
    this.boosting = false;
    this.boost = 100.0;
    this.isBraking = false;
    this.brakeGlow = 0.0;
    this.backfireEvent = false;
    this.backfireTimer = 0.0;
    this.prevThrottle = 0.0;
    this.autoDemo = true;
    this.driftScore = 0;
    this.driftCombo = 1.0;
    this.driftBank = 0;
    this.laps = 0;
    this.totalDistance = 0;
    this.collisionImpact = 0;
    this.simTime = 0;
    const sp = this.track.sampleAtS(this.s);
    this.pos = [sp.pos[0], sp.pos[1], sp.pos[2]];
    this.yaw = sp.yaw;
    this.headingYaw = sp.yaw;
    this.velX = Math.sin(this.yaw) * this.speed;
    this.velZ = Math.cos(this.yaw) * this.speed;
    this.fwd = [Math.sin(this.yaw), 0, Math.cos(this.yaw)];
    this.right = [-Math.cos(this.yaw), 0, Math.sin(this.yaw)];
    this.paceNote = this.track.getUpcomingPaceNote(this.s);
    this.landmark = this.track.nearestLandmark(this.pos[0], this.pos[2]);
  }

  setMode(nextMode) {
    if (nextMode !== "rally" && nextMode !== "freeroam") return;
    if (nextMode === this.mode) return;
    this.mode = nextMode;
    if (nextMode === "freeroam") {
      this.autoDemo = false;
      this.headingYaw = this.yaw - this.driftAngle;
      this.velX = Math.sin(this.headingYaw) * this.speed;
      this.velZ = Math.cos(this.headingYaw) * this.speed;
    } else {
      const proj = this.track.projectToTrack(this.pos[0], this.pos[2]);
      this.s = proj.s;
      const clampLat = Math.max(-this.track.roadHalfWidth + 1.0, Math.min(this.track.roadHalfWidth - 1.0, proj.lat));
      this.lat = clampLat;
      this.latVel = 0;
      this.driftAngle *= 0.4;
      const sp = this.track.sampleAtS(this.s);
      this.pos[0] = sp.pos[0] + sp.right[0] * this.lat;
      this.pos[2] = sp.pos[2] + sp.right[2] * this.lat;
      this.yaw = sp.yaw + this.driftAngle;
    }
  }

  setWeather(weather) {
    this.weather = weather === "clear" ? "clear" : "rain";
  }

  getTelemetry() {
    const kmh = Math.round(Math.abs(this.speed) * 3.6);
    const gear = kmh < 5 ? "N" : String(Math.min(6, 1 + Math.floor(kmh / 24)));
    const gearBand = 24;
    const inGear = (kmh % gearBand) / gearBand;
    const rpmNorm = kmh < 5 ? 0.16 : Math.max(0.22, Math.min(1.0, 0.25 + inGear * 0.52 + (kmh / 155) * 0.30));
    return {
      kmh,
      gear,
      rpmNorm,
      boost: Math.round(this.boost),
      boosting: this.boosting,
      driftScore: Math.round(this.driftScore),
      driftCombo: Number(this.driftCombo.toFixed(1)),
      driftBank: Math.round(this.driftBank),
      drifting: Math.abs(this.driftAngle) > 0.13 && this.speed > 9.0,
      laps: this.laps,
      mode: this.mode,
      weather: this.weather,
      autoDemo: this.autoDemo,
      paceNote: this.paceNote,
      landmark: this.landmark,
    };
  }

  step(dt, input = {}) {
    const clampedDt = Math.min(0.05, Math.max(0.001, dt));
    this.simTime += clampedDt;
    this.backfireEvent = false;
    this.collisionImpact = Math.max(0, this.collisionImpact - clampedDt * 4.5);

    const rawSteer = Math.max(-1, Math.min(1, Number(input.steer) || 0));
    const rawThrottle = Math.max(0, Math.min(1, Number(input.throttle) || 0));
    const rawBrake = Math.max(0, Math.min(1, Number(input.brake) || 0));
    const rawHandbrake = !!input.handbrake;
    const rawBoost = !!input.boost;
    const userActive =
      Math.abs(rawSteer) > 0.06 || rawThrottle > 0.06 || rawBrake > 0.06 || rawHandbrake || rawBoost;
    if (userActive) this.autoDemo = false;

    let steer = rawSteer;
    let throttle = rawThrottle;
    let brake = rawBrake;
    let handbrake = rawHandbrake;
    let wantBoost = rawBoost;

    const wetFactor = this.weather === "rain" ? 0.55 : 0.08;
    const surfaceGrip = 1.0 - wetFactor * 0.28;

    if (this.mode === "rally") {
      this._stepRally(clampedDt, { steer, throttle, brake, handbrake, wantBoost }, surfaceGrip);
    } else {
      this._stepFreeRoam(clampedDt, { steer, throttle, brake, handbrake, wantBoost }, surfaceGrip);
    }

    // Spring-damper chassis roll / pitch / road bounce (transferred to cockpit chassis, never rolls XR head!)
    const spdNorm = Math.min(1.0, Math.abs(this.speed) / 16.0);
    const targetRoll = Math.max(
      -0.075,
      Math.min(0.075, (this.driftAngle * 0.14 + this.steerInput * 0.04) * spdNorm)
    );
    const rollAcc = 74.0 * (targetRoll - this.bodyRoll) - 11.2 * this.bodyRollVel;
    this.bodyRollVel += rollAcc * clampedDt;
    this.bodyRoll = Math.max(-0.085, Math.min(0.085, this.bodyRoll + this.bodyRollVel * clampedDt));

    const targetPitch = Math.max(-0.045, Math.min(0.045, this.weightShift * 0.036));
    const pitchAcc = 66.0 * (targetPitch - this.bodyPitch) - 10.5 * this.bodyPitchVel;
    this.bodyPitchVel += pitchAcc * clampedDt;
    this.bodyPitch = Math.max(-0.055, Math.min(0.055, this.bodyPitch + this.bodyPitchVel * clampedDt));

    const roadRipple =
      (Math.sin(this.totalDistance * 1.45) * 0.009 + Math.sin(this.totalDistance * 3.9) * 0.005) * spdNorm;
    const suspAcc = 86.0 * (roadRipple - this.suspBounce) - 12.0 * this.suspVel;
    this.suspVel += suspAcc * clampedDt;
    this.suspBounce = Math.max(-0.025, Math.min(0.045, this.suspBounce + this.suspVel * clampedDt));

    this.wheelSpin += (this.speed / 0.36) * clampedDt;
    const cy = Math.cos(this.yaw);
    const sy = Math.sin(this.yaw);
    this.fwd = [sy, 0, cy];
    this.right = [-cy, 0, sy];
    this.landmark = this.track.nearestLandmark(this.pos[0], this.pos[2]);
  }

  _stepRally(dt, ctrl, surfaceGrip) {
    const sp = this.track.sampleAtS(this.s);
    let { steer, throttle, brake, handbrake, wantBoost } = ctrl;

    if (this.autoDemo) {
      const spAhead = this.track.sampleAtS(this.s + 15.0);
      const dyaw = wrapAngle(spAhead.yaw - sp.yaw);
      // Note: right = (-cos, 0, sin); positive steer turns right (decreasing yaw)
      steer = Math.max(-0.85, Math.min(0.85, -dyaw * 2.1 - this.lat * 0.35));
      const cornerSlow = Math.min(1.0, Math.abs(dyaw) * 1.4);
      const targetV = 24.5 - cornerSlow * 8.5;
      throttle = this.speed < targetV ? 0.85 : 0.25;
      brake = this.speed > targetV + 3.0 ? 0.35 : 0.0;
      handbrake = Math.abs(dyaw) > 0.42 && this.speed > 17.0;
      wantBoost = Math.abs(dyaw) < 0.08 && this.boost > 65;
    }

    this._applyPowertrain(dt, steer, throttle, brake, handbrake, wantBoost, surfaceGrip, 34.0, 44.0);

    const lookStep = Math.max(4.0, this.speed * 0.24);
    const spNext = this.track.sampleAtS(this.s + lookStep);
    const dyRoad = wrapAngle(spNext.yaw - sp.yaw);
    const roadCurv = dyRoad / lookStep;

    const spdNorm = Math.min(1.0, this.speed / 12.0);
    const speedSteerScale = 1.0 / (1.0 + this.speed * 0.018);
    const frontBite = 1.0 + Math.max(0, this.weightShift) * 0.28;
    const rearGrip = surfaceGrip * (handbrake ? 0.42 : 1.0 - throttle * 0.14);

    // Positive steerInput = turn right (negative yaw delta in Three.js Y-up)
    const desiredYawRate = -this.steerInput * speedSteerScale * (handbrake ? 2.35 : 1.45) * frontBite * spdNorm;
    const yawStiff = handbrake ? 4.4 : 6.4 * (0.65 + 0.35 * rearGrip);
    this.yawRate += (desiredYawRate - this.yawRate) * Math.min(1, dt * yawStiff);

    const targetDrift = Math.max(
      -0.58,
      Math.min(0.58, (this.yawRate * (handbrake ? 0.34 : 0.22)) / Math.max(0.45, rearGrip))
    );
    this.driftAngle += (targetDrift - this.driftAngle) * Math.min(1, dt * (handbrake ? 4.8 : 5.6));

    if (this.autoDemo) {
      const targetLat = Math.max(-1.2, Math.min(1.2, roadCurv * 22.0));
      this.lat += (targetLat - this.lat) * Math.min(1, dt * 3.4);
      this.latVel = (targetLat - this.lat) * 2.0;
    } else {
      const centrifugal = roadCurv * this.speed * this.speed * 0.022;
      const steerLatForce = this.steerInput * speedSteerScale * 13.0 * frontBite * spdNorm;
      const latGripDamp = (3.4 + 3.0 * surfaceGrip) * (handbrake ? 0.56 : 1.0);
      const latAcc = (steerLatForce + centrifugal) * (0.58 + 0.42 * surfaceGrip) - this.latVel * latGripDamp;
      this.latVel = Math.max(-11.0, Math.min(11.0, this.latVel + latAcc * dt));
      this.lat += this.latVel * dt;
    }

    // OBB guardrail elastic bounce
    const absDriftObb = Math.abs(this.driftAngle);
    const obbHalfLat = 0.92 * Math.cos(absDriftObb) + 1.85 * Math.sin(absDriftObb);
    const maxLat = Math.max(1.05, this.track.roadHalfWidth - obbHalfLat * 0.52);
    if (Math.abs(this.lat) > maxLat) {
      const pen = Math.abs(this.lat) - maxLat;
      this.lat = Math.sign(this.lat) * maxLat;
      this.latVel = -Math.sign(this.lat) * Math.min(2.8, Math.abs(this.latVel) * 0.35 + pen * 3.5);
      this.suspVel += 0.95;
      this.speed = Math.max(8.0, this.speed * (1.0 - 0.45 * dt));
      this.driftCombo = 1.0;
      this.driftBank = 0;
      this.collisionImpact = Math.min(1, this.collisionImpact + 0.6);
    }

    const ds = Math.max(0, this.speed * Math.cos(this.driftAngle * 0.65) * dt);
    const prevS = this.s;
    this.s = this.track.wrapS(this.s + ds);
    this.totalDistance += ds;
    if (prevS + ds >= this.track.totalLength) this.laps++;

    this._accumulateDrift(dt);

    const spNow = this.track.sampleAtS(this.s);
    this.pos[0] = spNow.pos[0] + spNow.right[0] * this.lat;
    this.pos[1] = spNow.pos[1];
    this.pos[2] = spNow.pos[2] + spNow.right[2] * this.lat;
    this.yaw = wrapAngle(spNow.yaw + this.driftAngle);
    this.headingYaw = spNow.yaw;
    this.paceNote = this.track.getUpcomingPaceNote(this.s);
  }

  _stepFreeRoam(dt, ctrl, surfaceGrip) {
    const { steer, throttle, brake, handbrake, wantBoost } = ctrl;
    // Allow reverse when stopped and holding brake
    const reversing = this.speed <= 0.4 && brake > 0.2 && throttle < 0.05;
    if (reversing) {
      this.speed = Math.max(-9.0, this.speed - 9.5 * dt);
      this.steerInput += (steer - this.steerInput) * Math.min(1, dt * 7.5);
      this.boosting = false;
      this.isBraking = true;
      this.brakeGlow += (1 - this.brakeGlow) * Math.min(1, dt * 10);
    } else {
      this._applyPowertrain(dt, steer, throttle, brake, handbrake, wantBoost, surfaceGrip, 30.0, 40.0);
    }

    const absSpd = Math.abs(this.speed);
    const spdNorm = Math.min(1.0, absSpd / 8.0);
    const dirSign = this.speed >= 0 ? 1 : -1;
    const speedSteerScale = 1.0 / (1.0 + absSpd * 0.025);
    const desiredYawRate = -this.steerInput * speedSteerScale * (handbrake ? 2.5 : 1.75) * spdNorm * dirSign;
    this.yawRate += (desiredYawRate - this.yawRate) * Math.min(1, dt * (handbrake ? 5.0 : 8.0));
    this.headingYaw = wrapAngle(this.headingYaw + this.yawRate * dt);

    const targetDrift =
      this.speed > 5.0
        ? Math.max(-0.56, Math.min(0.56, this.yawRate * (handbrake ? 0.34 : 0.16) / Math.max(0.5, surfaceGrip)))
        : 0;
    this.driftAngle += (targetDrift - this.driftAngle) * Math.min(1, dt * (handbrake ? 5.0 : 6.5));

    const moveYaw = wrapAngle(this.headingYaw - this.driftAngle * 0.42);
    const targetVx = Math.sin(moveYaw) * this.speed;
    const targetVz = Math.cos(moveYaw) * this.speed;
    const gripBlend = Math.min(1, dt * (handbrake ? 3.2 : 7.5 * surfaceGrip));
    this.velX += (targetVx - this.velX) * gripBlend;
    this.velZ += (targetVz - this.velZ) * gripBlend;

    const nextX = this.pos[0] + this.velX * dt;
    const nextZ = this.pos[2] + this.velZ * dt;
    const col = this.track.resolveFreeRoamCollision(nextX, nextZ, this.velX, this.velZ, 1.35);
    this.pos[0] = col.x;
    this.pos[1] = this.track.surfaceY;
    this.pos[2] = col.z;
    this.velX = col.vx;
    this.velZ = col.vz;
    if (col.hit) {
      const postSpeed = Math.hypot(this.velX, this.velZ);
      this.speed = dirSign * Math.min(Math.abs(this.speed), postSpeed);
      this.suspVel += 0.9;
      this.collisionImpact = Math.min(1, this.collisionImpact + 0.65);
      this.driftCombo = 1.0;
      this.driftBank = 0;
    }

    this.totalDistance += Math.hypot(this.velX, this.velZ) * dt;
    this.yaw = wrapAngle(this.headingYaw + this.driftAngle * 0.65);
    this._accumulateDrift(dt);
    this.paceNote = {
      severity: "fast",
      dir: "straight",
      label: "自由逛岛",
      mod: `附近 · ${this.landmark?.name || "猫岛街区"}`,
      dist: Math.round(this.landmark?.dist || 0),
    };
  }

  _applyPowertrain(dt, steer, throttle, brake, handbrake, wantBoost, surfaceGrip, maxCruise, maxBoost) {
    if (this.prevThrottle > 0.6 && throttle < 0.2 && this.speed > 14.0) {
      this.backfireEvent = true;
      this.backfireTimer = 0.16;
    } else {
      this.backfireTimer = Math.max(0, this.backfireTimer - dt);
    }
    this.prevThrottle = throttle;

    this.isBraking = brake > 0.12 || handbrake;
    this.brakeGlow += ((this.isBraking ? 1 : 0) - this.brakeGlow) * Math.min(1, dt * 12);

    const steerResp = Math.abs(steer) > Math.abs(this.steerInput) ? 7.2 : 10.2;
    this.steerInput += (steer - this.steerInput) * Math.min(1, dt * steerResp);

    const canBoost = wantBoost && this.boost > 4.0 && throttle > 0.05;
    this.boosting = canBoost;
    if (canBoost) {
      this.boost = Math.max(0, this.boost - 24.0 * dt);
    } else {
      this.boost = Math.min(100, this.boost + 7.5 * dt);
    }

    const maxSpeed = canBoost ? maxBoost : maxCruise;
    const driftScrub = Math.abs(this.driftAngle) * 4.4 * (this.speed / 26.0);
    const accel =
      throttle * (canBoost ? 22.0 : 15.0) * (0.76 + 0.24 * surfaceGrip) -
      brake * (22.0 * (0.7 + 0.3 * surfaceGrip)) -
      (handbrake ? 3.5 : 0.0) -
      driftScrub;
    const aeroDrag = 0.0075 * this.speed * this.speed + 1.1;
    this.speed += (accel - aeroDrag * 0.24) * dt;
    this.speed = Math.max(0, Math.min(maxSpeed, this.speed));

    const targetShift = Math.max(-1, Math.min(1, brake * 1.1 + (handbrake ? 0.3 : 0) - throttle * 0.85));
    this.weightShift += (targetShift - this.weightShift) * Math.min(1, dt * 7.2);
  }

  _accumulateDrift(dt) {
    const absDrift = Math.abs(this.driftAngle);
    if (absDrift > 0.13 && this.speed > 9.0) {
      const pts = absDrift * this.speed * 5.2 * dt;
      this.driftBank += pts;
      this.driftCombo = Math.min(5.0, this.driftCombo + dt * 0.38);
      this.driftScore += pts * this.driftCombo;
      this.boost = Math.min(100, this.boost + absDrift * dt * 18.0);
    } else {
      this.driftCombo = Math.max(1.0, this.driftCombo - dt * 0.65);
      this.driftBank = Math.max(0, this.driftBank - dt * 160);
    }
  }
}
