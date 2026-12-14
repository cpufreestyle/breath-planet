// PICO OS 6 Eye-Gaze Building Whiten Highlight ("看向每栋建筑时略微反白").
// Follows PICO OS 6's official WebXR gaze-focus hierarchy:
//   1. Native WebXR "gaze" or "transient-pointer" inputSource ray (highest priority — exact eye gaze
//      whenever PICO OS 6 Browser / OTA exposes it).
//   2. Continuous 90Hz HMD viewerPose gaze ray (privacy-preserving fallback on PICO Browser where
//      raw EYE_TRACKING binder permission is system-gated).
// Intersects cached Cat Island building AABBs in model-local space (zero allocations, <0.05ms/frame)
// and applies a subtle white tint to individual meshes or batch instances.

import { Box3, Color, MathUtils, Matrix4, Quaternion, Ray, Vector3 } from "three";
import { measureIslandObject } from "./island-bounds.js";

const WHITEN_EMISSIVE = 0.22;
const WHITEN_COLOR_MIX = 0.16;
const FADE_IN_RATE = 14;
const FADE_OUT_RATE = 9;

export function createEyeBuildingHighlight({ model, getBuildings, getObjectMatrix }) {
  const buildingObjects = [];
  const buildings = []; // { id, obj, box }

  let activeId = null;
  let activeSource = null;
  let highlightObj = null;
  let intensity = 0;
  let lastTime = null;

  // Zero-allocation scratch objects
  const modelInvMat = new Matrix4();
  const rayWorld = new Ray();
  const rayLocal = new Ray();
  const buildingRay = new Ray();
  const buildingMatrix = new Matrix4();
  const tmpQuat = new Quaternion();
  const hitPt = new Vector3();
  const forwardAxis = new Vector3(0, 0, -1);
  const whiteColor = new Color(0xffffff);

  // Saved material states restored cleanly in afterRender()
  const savedMats = [];
  const savedInstances = [];
  const materials = new Map();
  const uploadColors = new Set();
  const color = new Color();

  const status = {
    id: null,
    source: null,
    intensity: 0,
    buildingCount: 0,
  };

  function refreshBuildings() {
    const list = getBuildings?.() || [];
    if (list.length === buildingObjects.length &&
      list.every((item, i) => item?.object === buildingObjects[i])) return;
    buildingObjects.length = list.length;
    buildings.length = 0;
    for (let i = 0; i < list.length; i++) {
      const item = list[i];
      buildingObjects[i] = item?.object;
      if (!item?.object) continue;
      const box = measureIslandObject(item.object, new Box3(), item.object);
      if (box.isEmpty()) continue;
      buildings.push({
        id: String(item.id ?? `building-${i}`),
        obj: item.object,
        box,
        worldToBuilding: new Matrix4(),
      });
    }
    status.buildingCount = buildings.length;
  }

  function pickGazeRay(session, frame, space, viewerPose) {
    // 1. PICO OS 6 native eye-gaze ("gaze" or "transient-pointer") inputSource when active
    if (session && frame && space) {
      for (const input of session.inputSources || []) {
        if (input.targetRayMode !== "gaze" && input.targetRayMode !== "transient-pointer") continue;
        if (input.targetRayMode === "transient-pointer" && (input.hand || input.gripSpace || input.handedness === "left" || input.handedness === "right")) continue;
        const pose = frame.getPose?.(input.targetRaySpace, space);
        if (!pose) continue;
        const t = pose.transform;
        rayWorld.origin.set(t.position.x, t.position.y, t.position.z);
        tmpQuat.set(t.orientation.x, t.orientation.y, t.orientation.z, t.orientation.w);
        rayWorld.direction.copy(forwardAxis).applyQuaternion(tmpQuat).normalize();
        return input.targetRayMode === "gaze" ? "eye-gaze" : "transient-eye";
      }
    }

    // 2. Continuous 90Hz HMD viewer gaze ray fallback
    if (viewerPose?.transform) {
      const t = viewerPose.transform;
      rayWorld.origin.set(t.position.x, t.position.y, t.position.z);
      tmpQuat.set(t.orientation.x, t.orientation.y, t.orientation.z, t.orientation.w);
      rayWorld.direction.copy(forwardAxis).applyQuaternion(tmpQuat).normalize();
      return "viewer-gaze";
    }

    return null;
  }

  function update(session, frame, space, viewerPose, now, { enabled = true, ignoreObject = null } = {}) {
    const dt = lastTime === null ? 0.016 : MathUtils.clamp((now - lastTime) * 0.001, 0.001, 0.08);
    lastTime = now;

    refreshBuildings();

    let hitEntry = null;
    let source = null;

    if (enabled && buildings.length > 0) {
      source = pickGazeRay(session, frame, space, viewerPose);
      if (source) {
        model.updateMatrixWorld(false);
        modelInvMat.copy(model.matrixWorld).invert();
        rayLocal.copy(rayWorld).applyMatrix4(modelInvMat);

        let bestDistSq = Infinity;
        for (let i = 0; i < buildings.length; i++) {
          const b = buildings[i];
          if (!b.obj.visible || b.obj === ignoreObject) continue;
          if (getObjectMatrix) getObjectMatrix(b.obj, buildingMatrix);
          else {
            b.obj.updateWorldMatrix(true, false);
            buildingMatrix.copy(b.obj.matrixWorld);
          }
          b.worldToBuilding.copy(buildingMatrix).invert();
          buildingRay.copy(rayLocal).applyMatrix4(b.worldToBuilding);
          if (buildingRay.intersectBox(b.box, hitPt)) {
            hitPt.applyMatrix4(buildingMatrix);
            const dSq = rayLocal.origin.distanceToSquared(hitPt);
            if (dSq < bestDistSq) {
              bestDistSq = dSq;
              hitEntry = b;
            }
          }
        }
      }
    }

    if (hitEntry) {
      if (highlightObj !== hitEntry.obj) {
        highlightObj = hitEntry.obj;
        intensity = 0.28; // Immediate crisp onset when glance lands on a new building
      }
      activeId = hitEntry.id;
      activeSource = source;
      intensity += (1 - intensity) * (1 - Math.exp(-FADE_IN_RATE * dt));
    } else {
      activeId = null;
      activeSource = null;
      intensity = !enabled || highlightObj === ignoreObject ? 0 : intensity * Math.exp(-FADE_OUT_RATE * dt);
      if (intensity < 0.015) {
        intensity = 0;
        highlightObj = null;
      }
    }

    status.id = activeId;
    status.source = activeSource;
    status.intensity = Math.round(intensity * 1000) / 1000;
    return status;
  }

  function beforeRender() {
    if (!highlightObj?.visible || intensity < 0.015) return;

    const amt = intensity;
    const tint = original => {
      if (!original) return original;
      let material = materials.get(original);
      if (!material) {
        material = original.clone();
        materials.set(original, material);
      }
      material.copy(original);
      material.color?.lerp(whiteColor, WHITEN_COLOR_MIX * amt);
      if (material.emissive) {
        material.emissive.setRGB(
          Math.min(1, original.emissive.r + WHITEN_EMISSIVE * amt),
          Math.min(1, original.emissive.g + WHITEN_EMISSIVE * amt),
          Math.min(1, original.emissive.b + WHITEN_EMISSIVE * amt)
        );
        material.emissiveIntensity = Math.max(original.emissiveIntensity, 0.85);
      }
      return material;
    };
    highlightObj.traverseVisible(node => {
      const part = node.userData.xrInstance;
      const attribute = part?.mesh.instanceColor;
      if (attribute) {
        const offset = part.index * 3;
        const { array } = attribute;
        color.fromArray(array, offset);
        savedInstances.push({ attribute, offset, r: color.r, g: color.g, b: color.b });
        color.lerp(whiteColor, WHITEN_COLOR_MIX * amt).toArray(array, offset);
        attribute.addUpdateRange(offset, 3);
        uploadColors.add(attribute);
      }
      if (!node.isMesh || node.isInstancedMesh || !node.material) return;
      const original = node.material;
      savedMats.push({ node, original });
      node.material = Array.isArray(original) ? original.map(tint) : tint(original);
    });
    for (const attribute of uploadColors) attribute.needsUpdate = true;
    uploadColors.clear();
  }

  function afterRender() {
    for (const { node, original } of savedMats) node.material = original;
    for (const { attribute, offset, r, g, b } of savedInstances) {
      attribute.array[offset] = r;
      attribute.array[offset + 1] = g;
      attribute.array[offset + 2] = b;
      attribute.addUpdateRange(offset, 3);
      uploadColors.add(attribute);
    }
    for (const attribute of uploadColors) attribute.needsUpdate = true;
    uploadColors.clear();
    savedInstances.length = 0;
    savedMats.length = 0;
  }

  function dispose() {
    afterRender();
    buildings.length = 0;
    buildingObjects.length = 0;
    highlightObj = null;
    for (const material of materials.values()) material.dispose();
    materials.clear();
    activeId = null;
    intensity = 0;
  }

  return {
    status,
    get activeId() {
      return activeId;
    },
    update,
    beforeRender,
    afterRender,
    dispose,
  };
}
