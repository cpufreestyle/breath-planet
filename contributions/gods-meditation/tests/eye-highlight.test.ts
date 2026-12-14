import test from "node:test";
import assert from "node:assert/strict";
const threeModule = "three";
const { BoxGeometry, Color, Group, InstancedMesh, Mesh, MeshStandardMaterial, Object3D, Quaternion, Vector3 } = await import(threeModule);
type Vector3 = InstanceType<typeof Vector3>;
import { createEyeBuildingHighlight } from "../scripts/xr/eye-highlight.js";
import { ISLAND_DEFAULT_SCALE, ISLAND_NATIVE_CENTER_Z } from "../scripts/xr/island-resize.js";

function lookQuat(from: Vector3, to: Vector3) {
  const dir = new Vector3().subVectors(to, from).normalize();
  return new Quaternion().setFromUnitVectors(new Vector3(0, 0, -1), dir);
}

test("Eye gaze highlights the looked-at building with subtle whitening and restores original material in afterRender", () => {
  const stage = new Group();
  stage.position.set(0, 1.0, -1.35);
  const model = new Group();
  model.scale.setScalar(ISLAND_DEFAULT_SCALE);
  model.position.set(0, 0, -ISLAND_NATIVE_CENTER_Z * ISLAND_DEFAULT_SCALE);
  stage.add(model);
  stage.updateMatrixWorld(true);

  const matA = new MeshStandardMaterial({ color: 0x336699, emissive: 0x000000 });
  const bA = new Mesh(new BoxGeometry(6, 10, 6), matA);
  bA.position.set(-14, 5, ISLAND_NATIVE_CENTER_Z);
  const bB = new Mesh(new BoxGeometry(6, 10, 6), matA);
  bB.position.set(16, 5, ISLAND_NATIVE_CENTER_Z);

  const eyeHighlight = createEyeBuildingHighlight({
    model,
    getBuildings: () => [
      { id: "tower-a", kind: "building", object: bA },
      { id: "tower-b", kind: "building", object: bB },
    ],
  });

  const eyePos = new Vector3(0, 1.55, 0);
  const bAWorld = bA.position.clone().applyMatrix4(model.matrixWorld);
  const qLookA = lookQuat(eyePos, bAWorld);

  // Native PICO eye-gaze source looking directly at tower-a
  const session = { inputSources: [{ targetRayMode: "gaze", targetRaySpace: "eye" }] };
  const frame = {
    getPose(space: unknown) {
      if (space === "eye") {
        return {
          transform: {
            position: { x: eyePos.x, y: eyePos.y, z: eyePos.z },
            orientation: { x: qLookA.x, y: qLookA.y, z: qLookA.z, w: qLookA.w },
          },
        };
      }
      return null;
    },
  };
  const viewerPose = {
    transform: {
      position: { x: eyePos.x, y: eyePos.y, z: eyePos.z },
      orientation: { x: 0, y: 0, z: 0, w: 1 },
    },
  };

  for (let t = 100; t <= 300; t += 40) {
    eyeHighlight.update(session, frame, {}, viewerPose, t);
  }
  assert.equal(eyeHighlight.status.id, "tower-a");
  assert.equal(eyeHighlight.status.source, "eye-gaze");
  assert.ok(eyeHighlight.status.intensity > 0.7);

  const origR = matA.color.r;
  const origEmR = matA.emissive.r;

  eyeHighlight.beforeRender();
  assert.ok(bA.material.emissive.r > origEmR + 0.1, "gazed building emissive should whiten subtly");
  assert.ok(bA.material.color.r > origR, "gazed building color should brighten slightly toward white");
  assert.equal(bB.material, matA);
  assert.equal(bB.material.emissive.r, origEmR, "adjacent shared-material building must stay untouched");

  eyeHighlight.afterRender();
  assert.equal(bA.material, matA);
  assert.ok(Math.abs(matA.color.r - origR) < 1e-6);
  assert.ok(Math.abs(matA.emissive.r - origEmR) < 1e-6);

  eyeHighlight.dispose();
});

test("Gaze isolates instances sharing a batch and clears the previous building on switching", () => {
  const model = new Group();
  const material = new MeshStandardMaterial();
  const batch = new InstancedMesh(new BoxGeometry(2, 2, 2), material, 2);
  const base = new Color(0x774433);
  batch.setColorAt(0, base);
  batch.setColorAt(1, base);
  const buildings = [0, 1].map(index => {
    const object = new Group();
    object.position.set(index * 5, 0, -5);
    const part = new Object3D();
    part.userData.xrInstance = { mesh: batch, index };
    object.add(part);
    return { id: String(index), object };
  });
  const gaze = createEyeBuildingHighlight({ model, getBuildings: () => buildings });
  const inBatch = new Color();
  const origin = new Vector3();
  for (let index = 0; index < buildings.length; index++) {
    const orientation = lookQuat(origin, buildings[index].object.position);
    gaze.update(null, null, null, { transform: { position: origin, orientation } }, 20 * index);
    assert.equal(gaze.activeId, String(index));
    gaze.beforeRender();
    batch.getColorAt(index, inBatch);
    assert.ok(inBatch.r > base.r);
    batch.getColorAt(1 - index, inBatch);
    assert.ok(Math.abs(inBatch.r - base.r) < 1e-6);
    gaze.afterRender();
    batch.getColorAt(index, inBatch);
    assert.ok(Math.abs(inBatch.r - base.r) < 1e-6);
  }
  assert.equal(batch.material, material);
  gaze.dispose();
});
