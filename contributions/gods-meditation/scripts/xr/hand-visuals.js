// Articulated 3D Dual-Hand Visual Renderer & Pinch/Aim Detector for WebXR.
// Supports BOTH:
//   1. Full 25-joint WebXR XRHand ("xr-hand") when runtime grants hand-tracking joints.
//   2. EXT_hand_interaction / gripSpace / targetRaySpace ("grip-hand") fallback on headsets
//      (such as PICO OS 6 Browser) that expose hand pose & select/pinch without raw XRHand joints.
// Renders all 25 joints + 28 bone/palm segments per hand with only 2 InstancedMeshes
// (ultra-low draw calls for 72/90Hz PICO Space Pro stereo rendering) and optional aim rays.

import {
  AdditiveBlending,
  CylinderGeometry,
  DynamicDrawUsage,
  Group,
  InstancedMesh,
  Matrix4,
  MathUtils,
  Mesh,
  MeshBasicMaterial,
  MeshStandardMaterial,
  Quaternion,
  SphereGeometry,
  Vector3,
} from "three";

export const HAND_JOINTS = [
  "wrist",
  "thumb-metacarpal",
  "thumb-phalanx-proximal",
  "thumb-phalanx-distal",
  "thumb-tip",
  "index-finger-metacarpal",
  "index-finger-phalanx-proximal",
  "index-finger-phalanx-intermediate",
  "index-finger-phalanx-distal",
  "index-finger-tip",
  "middle-finger-metacarpal",
  "middle-finger-phalanx-proximal",
  "middle-finger-phalanx-intermediate",
  "middle-finger-phalanx-distal",
  "middle-finger-tip",
  "ring-finger-metacarpal",
  "ring-finger-phalanx-proximal",
  "ring-finger-phalanx-intermediate",
  "ring-finger-phalanx-distal",
  "ring-finger-tip",
  "pinky-finger-metacarpal",
  "pinky-finger-phalanx-proximal",
  "pinky-finger-phalanx-intermediate",
  "pinky-finger-phalanx-distal",
  "pinky-finger-tip",
];

// Parent -> child bone pairs + palm knuckle arch
export const HAND_BONES = [
  // Thumb
  [0, 1], [1, 2], [2, 3], [3, 4],
  // Index
  [0, 5], [5, 6], [6, 7], [7, 8], [8, 9],
  // Middle
  [0, 10], [10, 11], [11, 12], [12, 13], [13, 14],
  // Ring
  [0, 15], [15, 16], [16, 17], [17, 18], [18, 19],
  // Pinky
  [0, 20], [20, 21], [21, 22], [22, 23], [23, 24],
  // Knuckle palm arch
  [6, 11], [11, 16], [16, 21],
];

// Local-space anatomical template for a RIGHT hand (meters, centered near palm/wrist, fingers along -Z).
// Mirrored along X for left hand. Used when runtime exposes EXT_hand_interaction grip/ray pose without XRHand joints.
const RIGHT_TEMPLATE_OPEN = [
  [0.000, -0.010,  0.045], // 0 wrist
  [-0.026, -0.008,  0.022], // 1 thumb-meta
  [-0.044, -0.006, -0.002], // 2 thumb-prox
  [-0.052, -0.004, -0.024], // 3 thumb-dist
  [-0.054, -0.002, -0.042], // 4 thumb-tip
  [-0.024,  0.002,  0.008], // 5 index-meta
  [-0.026,  0.006, -0.024], // 6 index-prox
  [-0.027,  0.005, -0.055], // 7 index-inter
  [-0.027,  0.001, -0.078], // 8 index-dist
  [-0.026, -0.004, -0.095], // 9 index-tip
  [-0.005,  0.004,  0.008], // 10 middle-meta
  [-0.005,  0.008, -0.027], // 11 middle-prox
  [-0.005,  0.006, -0.062], // 12 middle-inter
  [-0.005,  0.001, -0.088], // 13 middle-dist
  [-0.005, -0.005, -0.106], // 14 middle-tip
  [ 0.014,  0.002,  0.011], // 15 ring-meta
  [ 0.016,  0.005, -0.023], // 16 ring-prox
  [ 0.017,  0.003, -0.055], // 17 ring-inter
  [ 0.018, -0.002, -0.079], // 18 ring-dist
  [ 0.018, -0.007, -0.096], // 19 ring-tip
  [ 0.031, -0.002,  0.016], // 20 pinky-meta
  [ 0.034,  0.000, -0.015], // 21 pinky-prox
  [ 0.036, -0.003, -0.041], // 22 pinky-inter
  [ 0.037, -0.008, -0.060], // 23 pinky-dist
  [ 0.038, -0.013, -0.074], // 24 pinky-tip
];

// Pinch-closed offsets for thumb (2..4) and index (7..9) so pinch visually touches fingertips!
const RIGHT_TEMPLATE_PINCH_OVERRIDE = {
  2: [-0.036, -0.010, -0.010],
  3: [-0.034, -0.010, -0.036],
  4: [-0.028, -0.009, -0.056],
  7: [-0.026, -0.002, -0.048],
  8: [-0.027, -0.008, -0.058],
  9: [-0.027, -0.010, -0.059],
};

const PINCH_START = 0.028;
const PINCH_END = 0.044;
const DROPOUT_GRACE_MS = 140;

const DEFAULT_JOINT_RADIUS = (index) => {
  if (index === 0) return 0.017; // wrist
  if (index === 4 || index === 9 || index === 14 || index === 19 || index === 24) return 0.0078; // fingertips
  if (index === 1 || index === 5 || index === 10 || index === 15 || index === 20) return 0.011; // metacarpals
  return 0.009;
};

export function createHandVisuals(world) {
  const root = new Group();
  root.name = "xr-dual-hand-visuals";
  root.renderOrder = 9000;
  world.add(root);

  const MAX_JOINTS = HAND_JOINTS.length * 2;
  const MAX_BONES = HAND_BONES.length * 2;

  const jointGeo = new SphereGeometry(1, 8, 6);
  const jointMat = new MeshStandardMaterial({
    color: 0xdff6ff,
    emissive: 0x1b5e7a,
    emissiveIntensity: 0.72,
    roughness: 0.30,
    metalness: 0.15,
    transparent: true,
    opacity: 0.92,
  });
  const jointMesh = new InstancedMesh(jointGeo, jointMat, MAX_JOINTS);
  jointMesh.instanceMatrix.setUsage(DynamicDrawUsage);
  jointMesh.frustumCulled = false;
  jointMesh.renderOrder = 9001;
  root.add(jointMesh);

  const boneGeo = new CylinderGeometry(0.85, 1.0, 1.0, 8);
  const boneMat = new MeshStandardMaterial({
    color: 0x9ce2ff,
    emissive: 0x144963,
    emissiveIntensity: 0.58,
    roughness: 0.34,
    metalness: 0.18,
    transparent: true,
    opacity: 0.86,
  });
  const boneMesh = new InstancedMesh(boneGeo, boneMat, MAX_BONES);
  boneMesh.instanceMatrix.setUsage(DynamicDrawUsage);
  boneMesh.frustumCulled = false;
  boneMesh.renderOrder = 9000;
  root.add(boneMesh);

  const rayGeo = new CylinderGeometry(0.0014, 0.0032, 1.0, 6);
  rayGeo.translate(0, 0.5, 0);
  rayGeo.rotateX(Math.PI * 0.5);

  const sides = {
    left: makeHandAux(0x52e5ff),
    right: makeHandAux(0xffb454),
  };

  function makeHandAux(colorHex) {
    const rayMat = new MeshBasicMaterial({
      color: colorHex,
      transparent: true,
      opacity: 0.36,
      blending: AdditiveBlending,
      depthWrite: false,
    });
    const ray = new Mesh(rayGeo, rayMat);
    ray.visible = false;
    ray.renderOrder = 9002;
    root.add(ray);

    return {
      ray,
      rayMat,
      pinching: false,
      pinchBlend: 0,
      lastSeen: -1e9,
      lastPinchFire: -1e9,
      positions: Array.from({ length: HAND_JOINTS.length }, () => new Vector3()),
      radii: new Float32Array(HAND_JOINTS.length),
      valid: new Uint8Array(HAND_JOINTS.length),
      jointSpaces: null,
      trackedHand: null,
      poseMatrices: new Float32Array(HAND_JOINTS.length * 16),
    };
  }

  // Track active select/pinch state for EXT_hand_interaction fallback inputs
  const pointerPinchState = new WeakMap();
  function setPointerPinch(inputSource, pressed) {
    if (!inputSource) return;
    pointerPinchState.set(inputSource, !!pressed);
  }

  // Zero-allocation scratch objects
  const wristRotation = { left: new Quaternion(), right: new Quaternion() };
  const tmpMat = new Matrix4();
  const tmpPos = new Vector3();
  const tmpLocal = new Vector3();
  const tmpDir = new Vector3();
  const tmpMid = new Vector3();
  const tmpScale = new Vector3();
  const tmpQuat = new Quaternion();
  const gripPos = new Vector3();
  const gripQuat = new Quaternion();
  const upAxis = new Vector3(0, 1, 0);
  const zAxis = new Vector3(0, 0, 1);
  const rayForward = new Vector3(0, 0, -1);

  const status = {
    left: false,
    right: false,
    leftPinch: false,
    rightPinch: false,
    leftRotation: null,
    rightRotation: null,
    leftPinchPos: new Vector3(),
    rightPinchPos: new Vector3(),
    leftRayActive: false,
    leftRayOrigin: new Vector3(),
    leftRayDir: new Vector3(0, 0, -1),
    rightRayActive: false,
    rightRayOrigin: new Vector3(),
    rightRayDir: new Vector3(0, 0, -1),
    leftInput: null,
    rightInput: null,
    joints: 0,
    mode: "none",
    sourceCount: 0,
  };

  function isGamepadPinched(input) {
    const b0 = input?.gamepad?.buttons?.[0];
    return !!(b0 && (b0.pressed || b0.value > 0.55));
  }

  function populateGripHand(aux, side, poseTransform, pinchAmount) {
    const mirror = side === "left" ? -1 : 1;
    gripPos.set(poseTransform.position.x, poseTransform.position.y, poseTransform.position.z);
    gripQuat.set(
      poseTransform.orientation.x,
      poseTransform.orientation.y,
      poseTransform.orientation.z,
      poseTransform.orientation.w
    );
    for (let i = 0; i < HAND_JOINTS.length; i++) {
      const open = RIGHT_TEMPLATE_OPEN[i];
      const closed = RIGHT_TEMPLATE_PINCH_OVERRIDE[i];
      const lx = closed ? open[0] + (closed[0] - open[0]) * pinchAmount : open[0];
      const ly = closed ? open[1] + (closed[1] - open[1]) * pinchAmount : open[1];
      const lz = closed ? open[2] + (closed[2] - open[2]) * pinchAmount : open[2];
      tmpLocal.set(lx * mirror, ly, lz).applyQuaternion(gripQuat).add(gripPos);
      aux.positions[i].copy(tmpLocal);
      aux.radii[i] = DEFAULT_JOINT_RADIUS(i);
      aux.valid[i] = 1;
    }
    return HAND_JOINTS.length;
  }

  function emitVisualsForSide(aux, side, input, frame, space, now, showRays, onHandPinch, emitJoint, emitBone) {
    // Emit joint instances
    for (let i = 0; i < HAND_JOINTS.length; i++) {
      if (aux.valid[i]) {
        const r = aux.radii[i];
        tmpScale.set(r, r, r);
        tmpQuat.identity();
        tmpMat.compose(aux.positions[i], tmpQuat, tmpScale);
        emitJoint(tmpMat);
      }
    }

    // Emit bone cylinder instances
    for (let b = 0; b < HAND_BONES.length; b++) {
      const [aIdx, bIdx] = HAND_BONES[b];
      if (!aux.valid[aIdx] || !aux.valid[bIdx]) continue;
      const pa = aux.positions[aIdx];
      const pb = aux.positions[bIdx];
      tmpDir.subVectors(pb, pa);
      const len = tmpDir.length();
      if (len < 0.002) continue;
      tmpMid.copy(pa).add(pb).multiplyScalar(0.5);
      tmpDir.multiplyScalar(1 / len);
      tmpQuat.setFromUnitVectors(upAxis, tmpDir);
      const rad = Math.max(0.004, Math.min(aux.radii[aIdx], aux.radii[bIdx]) * 0.78);
      tmpScale.set(rad, len, rad);
      tmpMat.compose(tmpMid, tmpQuat, tmpScale);
      emitBone(tmpMat);
    }

    // Pinch midpoint for proximity interactions.
    if (aux.valid[4] && aux.valid[9]) {
      tmpMid.copy(aux.positions[4]).add(aux.positions[9]).multiplyScalar(0.5);
      if (side === "left") status.leftPinchPos.copy(tmpMid);
      else status.rightPinchPos.copy(tmpMid);
    }

    // Subtle hand aim ray + export exact WYSIWYG ray origin & direction for menu hit-testing
    let rayOk = false;
    const rayPose = input.targetRaySpace ? frame.getPose?.(input.targetRaySpace, space) : null;
    if (rayPose) {
      const t = rayPose.transform;
      tmpPos.set(t.position.x, t.position.y, t.position.z);
      tmpQuat.set(t.orientation.x, t.orientation.y, t.orientation.z, t.orientation.w);
      tmpDir.copy(rayForward).applyQuaternion(tmpQuat).normalize();
      rayOk = true;
    } else if (aux.valid[6] && aux.valid[9]) {
      tmpPos.copy(aux.positions[9]);
      tmpDir.subVectors(aux.positions[9], aux.positions[6]).normalize();
      rayOk = true;
    }
    if (side === "left") {
      status.leftRayActive = rayOk;
      if (rayOk) {
        status.leftRayOrigin.copy(tmpPos);
        status.leftRayDir.copy(tmpDir);
      }
    } else {
      status.rightRayActive = rayOk;
      if (rayOk) {
        status.rightRayOrigin.copy(tmpPos);
        status.rightRayDir.copy(tmpDir);
      }
    }
    if (showRays && rayOk) {
      aux.ray.visible = true;
      aux.ray.position.copy(tmpPos);
      aux.ray.quaternion.setFromUnitVectors(zAxis, tmpDir);
      aux.ray.scale.set(1, 1, aux.pinching ? 1.85 : 1.45);
      aux.rayMat.opacity = aux.pinching ? 0.78 : 0.36;
    } else {
      aux.ray.visible = false;
    }

    if (aux.pinching && onHandPinch && now - aux.lastPinchFire > 320) {
      // Rising-edge gate is handled by caller before calling emitVisualsForSide
      aux.lastPinchFire = now;
      onHandPinch(input, side);
    }
  }

  function update(session, frame, space, now, { showRays = true, onHandPinch = null } = {}) {
    let jointSlot = 0;
    let boneSlot = 0;
    let visibleJoints = 0;
    let usedXrHand = false;
    let usedGripHand = false;
    const seenSide = { left: false, right: false };
    status.leftRotation = status.rightRotation = null;
    status.leftInput = null;
    status.rightInput = null;
    status.leftRayActive = false;
    status.rightRayActive = false;
    status.sourceCount = session?.inputSources?.length || 0;

    const emitJoint = (m) => {
      if (jointSlot < MAX_JOINTS) jointMesh.setMatrixAt(jointSlot++, m);
    };
    const emitBone = (m) => {
      if (boneSlot < MAX_BONES) boneMesh.setMatrixAt(boneSlot++, m);
    };

    if (session && frame && space) {
      // Pass 1: Real 25-joint WebXR XRHand (supports left, right, or unassigned "none" handedness)
      if (frame.getJointPose) {
        for (const input of session.inputSources) {
          if (!input.hand) continue;
          const side =
            input.handedness === "left"
              ? "left"
              : input.handedness === "right"
                ? "right"
                : !seenSide.right
                  ? "right"
                  : !seenSide.left
                    ? "left"
                    : null;
          if (!side || seenSide[side]) continue;
          const aux = sides[side];
          let count = 0;

          if (aux.trackedHand !== input.hand) {
            aux.trackedHand = input.hand;
            aux.jointSpaces = HAND_JOINTS.map(name => input.hand.get(name));
          }
          const spaces = aux.jointSpaces;
          // Bulk pose reads avoid 50 JS/native crossings and pose wrappers per stereo frame.
          // Partial tracking still gets individual poses for the joints that remain valid.
          if (frame.fillPoses && spaces.every(Boolean) && frame.fillPoses(spaces, space, aux.poseMatrices)) {
            const hasRadii = frame.fillJointRadii?.(spaces, aux.radii);
            for (let i = 0; i < spaces.length; i++) {
              aux.positions[i].fromArray(aux.poseMatrices, i * 16 + 12);
              aux.radii[i] = hasRadii ? MathUtils.clamp(aux.radii[i], 0.0045, 0.025) : DEFAULT_JOINT_RADIUS(i);
              aux.valid[i] = 1;
            }
            status[side + "Rotation"] = wristRotation[side].setFromRotationMatrix(tmpMat.fromArray(aux.poseMatrices));
            count = spaces.length;
          } else {
            for (let i = 0; i < HAND_JOINTS.length; i++) {
              const joint = spaces[i];
              const pose = joint ? frame.getJointPose(joint, space) : null;
              if (pose) {
                if (i === 0 && pose.transform.orientation) {
                  status[side + "Rotation"] = wristRotation[side].copy(pose.transform.orientation);
                }
                const p = pose.transform.position;
                aux.positions[i].set(p.x, p.y, p.z);
                aux.radii[i] = Math.max(0.0045, Math.min(0.025, pose.radius || DEFAULT_JOINT_RADIUS(i)));
                aux.valid[i] = 1;
                count++;
              } else {
                aux.valid[i] = 0;
              }
            }

          }

          if (count >= 5) {
            seenSide[side] = true;
            usedXrHand = true;
            aux.lastSeen = now;
            visibleJoints += count;
            if (side === "left") status.leftInput = input;
            else status.rightInput = input;

            const wasPinching = aux.pinching;
            if (aux.valid[4] && aux.valid[9]) {
              const d = aux.positions[4].distanceTo(aux.positions[9]);
              aux.pinching = d < (wasPinching ? PINCH_END : PINCH_START);
            }
            const risingPinch = aux.pinching && !wasPinching;
            emitVisualsForSide(
              aux,
              side,
              input,
              frame,
              space,
              now,
              showRays,
              risingPinch ? onHandPinch : null,
              emitJoint,
              emitBone
            );
          }
        }
      }

      // Pass 2: EXT_hand_interaction / gripSpace / transient-pointer fallback (including handedness="none")
      for (const input of session.inputSources) {
        if (input.targetRayMode === "gaze" || input.targetRayMode === "screen") continue;
        const side =
          input.handedness === "left"
            ? "left"
            : input.handedness === "right"
              ? "right"
              : !seenSide.right
                ? "right"
                : !seenSide.left
                  ? "left"
                  : null;
        if (!side || seenSide[side]) continue;
        const pose =
          (input.gripSpace ? frame.getPose?.(input.gripSpace, space) : null) ||
          (input.targetRaySpace ? frame.getPose?.(input.targetRaySpace, space) : null);
        if (!pose || status.leftInput === input || status.rightInput === input) continue;
        status[side + "Rotation"] = wristRotation[side].copy(pose.transform.orientation);

        const aux = sides[side];
        seenSide[side] = true;
        usedGripHand = true;
        aux.lastSeen = now;
        if (side === "left") status.leftInput = input;
        else status.rightInput = input;

        const wasPinching = aux.pinching;
        aux.pinching = !!pointerPinchState.get(input) || isGamepadPinched(input);
        aux.pinchBlend += ((aux.pinching ? 1 : 0) - aux.pinchBlend) * 0.45;

        visibleJoints += populateGripHand(aux, side, pose.transform, aux.pinchBlend);
        const risingPinch = aux.pinching && !wasPinching;
        emitVisualsForSide(
          aux,
          side,
          input,
          frame,
          space,
          now,
          showRays,
          risingPinch ? onHandPinch : null,
          emitJoint,
          emitBone
        );
      }
    }

    // Clear unseen sides (respecting 140ms optical dropout grace)
    for (const side of ["left", "right"]) {
      const aux = sides[side];
      if (!seenSide[side]) {
        aux.ray.visible = false;
        if (now - aux.lastSeen > DROPOUT_GRACE_MS) {
          aux.pinching = false;
          aux.pinchBlend = 0;
        }
      }
    }

    jointMesh.count = jointSlot;
    boneMesh.count = boneSlot;
    jointMesh.visible = jointSlot > 0;
    boneMesh.visible = boneSlot > 0;
    if (jointSlot > 0 || status.joints > 0) {
      jointMesh.instanceMatrix.needsUpdate = true;
      boneMesh.instanceMatrix.needsUpdate = true;
    }

    status.left = seenSide.left;
    status.right = seenSide.right;
    status.leftPinch = sides.left.pinching;
    status.rightPinch = sides.right.pinching;
    status.joints = visibleJoints;
    status.mode = usedXrHand ? "xr-hand" : usedGripHand ? "grip-hand" : "none";
    return status;
  }

  function dispose() {
    root.removeFromParent();
    jointGeo.dispose();
    jointMat.dispose();
    boneGeo.dispose();
    boneMat.dispose();
    rayGeo.dispose();
    for (const side of ["left", "right"]) {
      sides[side].rayMat.dispose();
    }
    jointMesh.dispose?.();
    boneMesh.dispose?.();
  }

  return { root, update, setPointerPinch, status, dispose };
}
