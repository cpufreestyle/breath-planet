import test from "node:test";
import assert from "node:assert/strict";
import { createHandVisuals, HAND_JOINTS } from "../scripts/xr/hand-visuals.js";
const threeModule = "three";
const { Scene } = await import(threeModule);

function makeFakeHand(side: "left" | "right", pinchDist: number, baseX: number) {
  const joints = new Map<string, { name: string; pos: [number, number, number]; radius: number }>();
  for (let i = 0; i < HAND_JOINTS.length; i++) {
    const name = HAND_JOINTS[i];
    let x = baseX + (i % 5) * 0.015;
    let y = 1.05 + Math.floor(i / 5) * 0.012;
    let z = -0.45 - (i % 5) * 0.015;
    if (name === "thumb-tip") {
      x = baseX;
      y = 1.08;
      z = -0.46;
    } else if (name === "index-finger-tip") {
      x = baseX + pinchDist;
      y = 1.08;
      z = -0.46;
    }
    joints.set(name, { name, pos: [x, y, z], radius: 0.009 });
  }
  return {
    handedness: side,
    targetRayMode: "tracked-pointer",
    targetRaySpace: { rayOf: side },
    hand: joints,
  };
}

function makeFakeFrame(basePos = { x: 0, y: 1.08, z: -0.46 }) {
  return {
    getJointPose(joint: { pos: [number, number, number]; radius: number }) {
      return {
        radius: joint.radius,
        transform: {
          position: { x: joint.pos[0], y: joint.pos[1], z: joint.pos[2] },
          orientation: { x: 0, y: 0, z: 0, w: 1 },
        },
      };
    },
    getPose() {
      return {
        transform: {
          position: basePos,
          orientation: { x: 0, y: 0, z: 0, w: 1 },
        },
      };
    },
  };
}

test("createHandVisuals renders both 25-joint hands, detects pinch with hysteresis, and disposes cleanly", () => {
  const world = new Scene();
  const visuals = createHandVisuals(world);

  const leftOpen = makeFakeHand("left", 0.06, -0.2);
  const rightOpen = makeFakeHand("right", 0.06, 0.2);
  const session = { inputSources: [leftOpen, rightOpen] };
  const frame = makeFakeFrame();

  const s1 = visuals.update(session, frame, {}, 1000);
  assert.equal(s1.left, true);
  assert.equal(s1.right, true);
  assert.equal(s1.joints, 50);
  assert.equal(s1.leftPinch, false);
  assert.equal(s1.rightPinch, false);
  assert.ok(Math.abs(s1.rightPinchPos.x - 0.23) < 1e-4);

  // Pinch right hand (< 0.028m) triggers onHandPinch once
  const pinchEvents: string[] = [];
  const rightPinch = makeFakeHand("right", 0.015, 0.2);
  const s2 = visuals.update({ inputSources: [leftOpen, rightPinch] }, frame, {}, 1050, {
    showRays: false,
    onHandPinch: (_input, side) => pinchEvents.push(side),
  });
  assert.equal(s2.rightPinch, true);
  assert.deepEqual(pinchEvents, ["right"]);
  assert.equal(world.children[0].children.filter((node: { visible: boolean }) => node.visible).length, 2, "only joints and bones are visible during a proximity pinch");

  // Hysteresis keeps pinch active at 0.036m (< 0.044m) without double-firing
  const rightHold = makeFakeHand("right", 0.036, 0.2);
  const s3 = visuals.update({ inputSources: [leftOpen, rightHold] }, frame, {}, 1100, {
    onHandPinch: (_input, side) => pinchEvents.push(side),
  });
  assert.equal(s3.rightPinch, true);
  assert.deepEqual(pinchEvents, ["right"]);

  // Optical dropout grace keeps pinch alive for 100ms, clears after 140ms
  const s4 = visuals.update({ inputSources: [] }, frame, {}, 1180);
  assert.equal(s4.right, false);
  assert.equal(s4.rightPinch, true);
  const s5 = visuals.update({ inputSources: [] }, frame, {}, 1300);
  assert.equal(s5.rightPinch, false);
  assert.equal(s5.joints, 0);

  visuals.dispose();
  assert.equal(visuals.root.parent, null);
});

test("createHandVisuals falls back to articulated grip-hand silhouette when EXT_hand_interaction exposes gripSpace without XRHand", () => {
  const world = new Scene();
  const visuals = createHandVisuals(world);

  const leftGrip = { handedness: "left", targetRayMode: "tracked-pointer", gripSpace: "L", targetRaySpace: "LR", hand: null };
  const rightGrip = { handedness: "right", targetRayMode: "tracked-pointer", gripSpace: "R", targetRaySpace: "RR", hand: null };
  const frame = {
    getPose(space: unknown) {
      const x = space === "L" || space === "LR" ? -0.22 : 0.22;
      return {
        transform: {
          position: { x, y: 1.02, z: -0.42 },
          orientation: { x: 0, y: 0, z: 0, w: 1 },
        },
      };
    },
  };

  const s1 = visuals.update({ inputSources: [leftGrip, rightGrip] }, frame, {}, 2000);
  assert.equal(s1.mode, "grip-hand");
  assert.equal(s1.left, true);
  assert.equal(s1.right, true);
  assert.equal(s1.joints, 50);
  assert.equal(s1.rightPinch, false);

  visuals.setPointerPinch(rightGrip, true);
  const s2 = visuals.update({ inputSources: [leftGrip, rightGrip] }, frame, {}, 2040);
  assert.equal(s2.rightPinch, true);
  assert.ok(s2.rightPinchPos.x > 0.1);

  visuals.dispose();
});
