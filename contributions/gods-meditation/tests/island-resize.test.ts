import test from "node:test";
import assert from "node:assert/strict";
const threeModule = "three";
const { Group, Scene, Vector3 } = await import(threeModule);
import {
  createIslandResize,
  estimateIslandFovDeg,
  ISLAND_DEFAULT_SCALE,
  ISLAND_MAX_SCALE,
  ISLAND_MIN_SCALE,
  ISLAND_WAIST_DISTANCE,
} from "../scripts/xr/island-resize.js";

function installMinimalCanvas() {
  const prevDoc = (globalThis as Record<string, unknown>).document;
  (globalThis as Record<string, unknown>).document = {
    createElement() {
      return {
        width: 0,
        height: 0,
        getContext() {
          return {
            clearRect() {},
            beginPath() {},
            roundRect() {},
            fill() {},
            stroke() {},
            fillText() {},
          };
        },
      };
    },
  };
  return () => {
    if (prevDoc === undefined) delete (globalThis as Record<string, unknown>).document;
    else (globalThis as Record<string, unknown>).document = prevDoc;
  };
}

test("Default waist Cat Island scale covers ~110 deg horizontal FOV", () => {
  const fov = estimateIslandFovDeg(ISLAND_DEFAULT_SCALE, ISLAND_WAIST_DISTANCE);
  assert.ok(fov >= 105 && fov <= 118, `expected ~110 deg FOV, got ${fov}`);
});

test("Cat Island scaling ONLY activates when BOTH hands are tracked and pinched simultaneously", () => {
  const restore = installMinimalCanvas();
  try {
    const world = new Scene();
    const stage = new Group();
    world.add(stage);

    let appliedScale = ISLAND_DEFAULT_SCALE;
    const resize = createIslandResize({
      world,
      stage,
      initialScale: ISLAND_DEFAULT_SCALE,
      distance: ISLAND_WAIST_DISTANCE,
      onScale: (s) => {
        appliedScale = s;
      },
    });

    const viewerPose = {
      transform: { position: { x: 0, y: 1.6, z: 0 }, orientation: { x: 0, y: 0, z: 0, w: 1 } },
    };

    const hands = {
      left: true,
      right: true,
      leftPinch: false,
      rightPinch: true, // ONLY right hand pinched -> must NOT scale!
      leftPinchPos: new Vector3(-0.2, 1.15, -0.5),
      rightPinchPos: new Vector3(0.2, 1.15, -0.5),
      leftInput: null,
      rightInput: null,
      joints: 50,
    };

    // Single-hand pinch must never trigger resize
    for (let t = 100; t <= 300; t += 40) {
      hands.rightPinchPos.x += 0.1;
      const st = resize.update(null, null, null, viewerPose, hands, t);
      assert.equal(st.dragging, false);
    }
    assert.equal(appliedScale, ISLAND_DEFAULT_SCALE);

    // Now BOTH hands pinch together at span = 0.30m
    hands.leftPinch = true;
    hands.rightPinch = true;
    hands.leftPinchPos.set(-0.15, 1.15, -0.5);
    hands.rightPinchPos.set(0.15, 1.15, -0.5);
    const sStart = resize.update(null, null, null, viewerPose, hands, 340);
    assert.equal(sStart.dragging, true);
    assert.equal(sStart.source, "two-hand-pinch");

    const start = stage.position.clone();
    hands.leftPinchPos.x += 0.12;
    hands.rightPinchPos.x += 0.12;
    resize.update(null,null,null,viewerPose,hands,350);
    assert.ok(Math.abs(stage.position.x - start.x - 0.12) < 1e-5);
    assert.equal(appliedScale, ISLAND_DEFAULT_SCALE);
    hands.leftPinchPos.set(0.12,1.15,-0.65);
    hands.rightPinchPos.set(0.12,1.15,-0.35);
    resize.update(null,null,null,viewerPose,hands,360);
    assert.ok(Math.abs(stage.rotation.y + Math.PI/2) < 1e-5);

    // Spread hands apart to 0.56m -> scales up
    hands.leftPinchPos.set(-0.28, 1.15, -0.5);
    hands.rightPinchPos.set(0.28, 1.15, -0.5);
    for (let t = 380; t <= 660; t += 40) {
      resize.update(null, null, null, viewerPose, hands, t);
    }
    assert.ok(appliedScale > ISLAND_DEFAULT_SCALE * 1.5, `expected two-hand zoom in, got ${appliedScale}`);
    assert.ok(appliedScale <= ISLAND_MAX_SCALE);

    // Bring hands close together to 0.14m -> scales down
    hands.leftPinchPos.set(-0.07, 1.15, -0.5);
    hands.rightPinchPos.set(0.07, 1.15, -0.5);
    for (let t = 700; t <= 1020; t += 40) {
      resize.update(null, null, null, viewerPose, hands, t);
    }
    assert.ok(appliedScale < ISLAND_DEFAULT_SCALE * 0.65, `expected two-hand zoom out, got ${appliedScale}`);
    assert.ok(appliedScale >= ISLAND_MIN_SCALE);

    // Release one hand -> ends scaling after grace window
    hands.leftPinch = false;
    const sEnd = resize.update(null, null, null, viewerPose, hands, 1300);
    assert.equal(sEnd.dragging, false);

    resize.dispose();
    assert.equal(resize.root.parent, null);
  } finally {
    restore();
  }
});
