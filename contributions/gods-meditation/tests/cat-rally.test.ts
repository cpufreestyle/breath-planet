import test from "node:test";
import assert from "node:assert/strict";
import { RallyPhysics, RallyTrack, WORLD_SCALE } from "../scripts/xr/rally-track.js";
import { createHandSteeringWheel, HANDBRAKE_LOCAL, WHEEL_CENTER_LOCAL } from "../scripts/xr/rally-hand-wheel.js";

test("Cat Island rally circuit spline clears all 20 building bounding boxes without clipping", () => {
  const track = new RallyTrack(WORLD_SCALE);
  assert.ok(track.totalLength > 240 && track.totalLength < 400, `Unexpected track length: ${track.totalLength}`);

  // Sample every 1 meter along the entire closed circuit
  for (let s = 0; s < track.totalLength; s += 1.0) {
    const sp = track.sampleAtS(s);
    const [x, y, z] = sp.pos;
    assert.ok(Number.isFinite(x) && Number.isFinite(y) && Number.isFinite(z));
    for (const b of track.buildings) {
      const inside = x > b.minX && x < b.maxX && z > b.minZ && z < b.maxZ;
      assert.equal(inside, false, `Track s=${s.toFixed(1)} (${x.toFixed(1)}, ${z.toFixed(1)}) clips building ${b.id}`);
    }
  }
});

test("RallyPhysics handles spline drift scoring, nitro boost, guardrail bounce, lap wrap, and pace notes", () => {
  const track = new RallyTrack(WORLD_SCALE);
  const phys = new RallyPhysics(track);
  assert.equal(phys.mode, "rally");
  assert.equal(phys.autoDemo, true);

  // Manual throttle + steer + handbrake drift
  for (let i = 0; i < 90; i++) {
    phys.step(1 / 60, { throttle: 1, steer: 0.85, handbrake: i > 20 && i < 60, boost: i >= 60 });
  }
  assert.equal(phys.autoDemo, false);
  const tel = phys.getTelemetry();
  assert.ok(tel.kmh > 30, `Expected forward speed, got ${tel.kmh}`);
  assert.ok(tel.driftScore > 0, `Expected drift score > 0, got ${tel.driftScore}`);
  assert.ok(tel.boost < 100, `Expected nitro boost to consume while boosting, got ${tel.boost}`);
  assert.ok(tel.paceNote && tel.paceNote.label.length > 0);
  assert.ok(Math.abs(phys.lat) <= track.roadHalfWidth, `Car escaped road bounds: lat=${phys.lat}`);

  // Drive enough distance to complete at least 1 lap cleanly
  const startLaps = phys.laps;
  for (let i = 0; i < 900; i++) {
    phys.step(1 / 60, { throttle: 1, steer: 0, boost: true });
  }
  assert.ok(phys.laps > startLaps, `Expected at least 1 lap completed, laps=${phys.laps}`);
});

test("Free-roam mode slides smoothly off Cat Island buildings and transitions seamlessly back to rally", () => {
  const track = new RallyTrack(WORLD_SCALE);
  const phys = new RallyPhysics(track);
  phys.setMode("freeroam");
  assert.equal(phys.mode, "freeroam");

  // Aim car directly toward the "memory" (档案馆) building and drive into it
  const mem = track.buildings.find((b) => b.id === "memory");
  assert.ok(mem);
  phys.pos[0] = (mem.minX + mem.maxX) * 0.5;
  phys.pos[2] = mem.maxZ + 3.0;
  phys.headingYaw = Math.PI; // Facing -Z directly into building
  phys.yaw = Math.PI;
  phys.speed = 20;

  for (let i = 0; i < 60; i++) {
    phys.step(1 / 60, { throttle: 1, steer: 0.15 });
  }
  // Must stay outside the building AABB
  const [x, , z] = phys.pos;
  const insideBuilding = x > mem.minX + 0.05 && x < mem.maxX - 0.05 && z > mem.minZ + 0.05 && z < mem.maxZ - 0.05;
  assert.equal(insideBuilding, false, `Free-roam car penetrated memory building at (${x}, ${z})`);
  assert.ok(phys.landmark && phys.landmark.name.length > 0);

  // Switch back to rally mode smoothly
  phys.setMode("rally");
  assert.equal(phys.mode, "rally");
  phys.step(1 / 60, { throttle: 0.8 });
  assert.ok(Number.isFinite(phys.pos[0]) && Number.isFinite(phys.pos[2]) && Number.isFinite(phys.yaw));
});

test("Spatial hand-tracking virtual steering wheel handles 2-hand steer, push boost, pull brake, handbrake & 140ms dropout grace", () => {
  const hw = createHandSteeringWheel();
  const { x: wx, y: wy, z: wz } = WHEEL_CENTER_LOCAL;

  // 1. Two hands gripping wheel level -> straight ahead with auto-cruise throttle
  let s = hw.stepLocal(
    {
      left: { pos: { x: wx + 0.14, y: wy, z: wz }, gripping: true },
      right: { pos: { x: wx - 0.14, y: wy, z: wz }, gripping: true },
    },
    1000
  );
  assert.equal(s.active, true);
  assert.equal(s.handsOnWheel, 2);
  assert.ok(Math.abs(s.steer) < 0.05);
  assert.ok(s.throttle >= 0.72);
  assert.equal(s.boost, false);

  // 2. Turn RIGHT (left hand up, right hand down) + push forward -> positive steer + nitro boost
  for (let i = 1; i <= 8; i++) {
    s = hw.stepLocal(
      {
        left: { pos: { x: wx + 0.11, y: wy + 0.09, z: wz + 0.12 }, gripping: true },
        right: { pos: { x: wx - 0.11, y: wy - 0.09, z: wz + 0.12 }, gripping: true },
      },
      1000 + i * 16
    );
  }
  assert.ok(s.steer > 0.55, `Expected right turn steer > 0.55, got ${s.steer}`);
  assert.equal(s.boost, true);
  assert.equal(s.brake, 0);

  // 3. Brief optical tracking dropout (80ms < 140ms grace) keeps wheel gripped!
  s = hw.stepLocal({}, 1200);
  assert.equal(s.active, true);
  assert.equal(s.handsOnWheel, 2);

  // 4. Pull hands back toward chest -> braking engages
  s = hw.stepLocal(
    {
      left: { pos: { x: wx + 0.14, y: wy, z: wz - 0.13 }, gripping: true },
      right: { pos: { x: wx - 0.14, y: wy, z: wz - 0.13 }, gripping: true },
    },
    1220
  );
  assert.ok(s.brake > 0.4, `Expected brake > 0.4 on pullback, got ${s.brake}`);
  assert.equal(s.throttle, 0);

  // 5. Right hand releases wheel and pulls rally handbrake while left hand steers
  hw.stepLocal(
    {
      left: { pos: { x: wx + 0.14, y: wy, z: wz }, gripping: true },
      right: { pos: { x: HANDBRAKE_LOCAL.x, y: HANDBRAKE_LOCAL.y, z: HANDBRAKE_LOCAL.z }, gripping: false },
    },
    1260
  );
  s = hw.stepLocal(
    {
      left: { pos: { x: wx + 0.14, y: wy, z: wz }, gripping: true },
      right: { pos: { x: HANDBRAKE_LOCAL.x, y: HANDBRAKE_LOCAL.y, z: HANDBRAKE_LOCAL.z }, gripping: true },
    },
    1280
  );
  assert.equal(s.handsOnWheel, 1);
  assert.equal(s.handbrake, true);
});

test("One-hand air-twist gesture in God-view topdown mode maps wrist twist to steer and push/pull to throttle, boost, brake & drift", () => {
  const hw = createHandSteeringWheel();

  // 1. Grab anywhere comfortably in mid-air in topdown mode -> anchors one-hand-twist
  let s = hw.stepLocal(
    { right: { pos: { x: -0.18, y: 0.78, z: 0.48 }, gripping: true, roll: 0.1, yaw: 0.0 } },
    2000,
    "topdown"
  );
  assert.equal(s.active, true);
  assert.equal(s.gestureType, "one-hand-twist");
  assert.equal(s.handsOnWheel, 1);
  assert.ok(s.throttle > 0.15 && s.throttle < 0.35, `Expected gentle neutral coast, got ${s.throttle}`);

  // 2. Twist wrist clockwise (right) & push hand forward -> right steer + high throttle + nitro boost
  for (let i = 1; i <= 8; i++) {
    s = hw.stepLocal(
      { right: { pos: { x: -0.18, y: 0.78, z: 0.63 }, gripping: true, roll: 0.65, yaw: 0.35 } },
      2000 + i * 16,
      "topdown"
    );
  }
  assert.ok(s.steer > 0.7, `Expected strong right steer > 0.7, got ${s.steer}`);
  assert.equal(s.throttle, 1.0);
  assert.equal(s.boost, true);
  assert.equal(s.brake, 0);

  // 3. Twist counter-clockwise (left) & pull hand back sharply -> left steer + brake + handbrake drift
  for (let i = 1; i <= 12; i++) {
    s = hw.stepLocal(
      { right: { pos: { x: -0.18, y: 0.78, z: 0.37 }, gripping: true, roll: -0.55, yaw: -0.35 } },
      2200 + i * 16,
      "topdown"
    );
  }
  assert.ok(s.steer < -0.55, `Expected left steer < -0.55, got ${s.steer}`);
  assert.ok(s.brake > 0.6, `Expected strong brake > 0.6, got ${s.brake}`);
  assert.equal(s.handbrake, true);
});


