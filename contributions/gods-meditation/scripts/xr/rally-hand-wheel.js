// Spatial Hand-Tracking Virtual Steering Wheel & One-Hand Air-Twist Controller.
// Designed for PICO Space Pro optical XRHand tracking:
//   - Cockpit 2-hand mode: classic two-hand steering wheel grip on the 3D wheel rim
//   - One-hand air-twist mode (works anywhere in Top-Down view, and as 1-hand fallback in Cockpit!):
//       * Pinch or close fist anywhere comfortably in front of you to anchor neutral pose
//       * Twist wrist (roll like doorknob OR yaw horizontally like steering a toy car) -> Steer left/right
//       * Push hand forward (+Z) -> Accelerate (push further -> Nitro Boost!)
//       * Pull hand back (-Z) -> Brake / Reverse (pull back while twisting -> Handbrake Drift!)
//   - 140ms optical joint dropout grace prevents mid-drift drops on brief hand occlusion
//   - Pure math core (zero DOM dependency) so it can be unit-tested in Node directly.

import { Vector3 } from "three";

export const WHEEL_CENTER_LOCAL = { x: 0.28, y: 0.66, z: 0.32 };
export const HANDBRAKE_LOCAL = { x: -0.09, y: 0.56, z: 0.24 };

const DROPOUT_GRACE_MS = 140;
const PINCH_START = 0.038;
const PINCH_RELEASE = 0.056;
const FIST_START = 0.092;
const FIST_RELEASE = 0.118;

function wrapAngle(a) {
  while (a > Math.PI) a -= Math.PI * 2;
  while (a < -Math.PI) a += Math.PI * 2;
  return a;
}

function clamp(v, lo, hi) {
  return Math.max(lo, Math.min(hi, v));
}

export function createHandSteeringWheel(options = {}) {
  const wheelX = options.wheelX ?? WHEEL_CENTER_LOCAL.x;
  const wheelY = options.wheelY ?? WHEEL_CENTER_LOCAL.y;
  const wheelZ = options.wheelZ ?? WHEEL_CENTER_LOCAL.z;
  const hbX = options.hbX ?? HANDBRAKE_LOCAL.x;
  const hbY = options.hbY ?? HANDBRAKE_LOCAL.y;
  const hbZ = options.hbZ ?? HANDBRAKE_LOCAL.z;

  // Per-handedness tracking state ("left" | "right")
  // mode: "idle" | "wheel" | "twist" | "handbrake"
  const hands = {
    left: { mode: "idle", lastSeen: -1e9, pos: new Vector3(), anchorAngle: 0, gripZ0: wheelZ, anchorRoll: 0, anchorYaw: 0, curRoll: 0, curYaw: 0 },
    right: { mode: "idle", lastSeen: -1e9, pos: new Vector3(), anchorAngle: 0, gripZ0: wheelZ, anchorRoll: 0, anchorYaw: 0, curRoll: 0, curYaw: 0 },
  };

  let smoothSteer = 0;
  const tmpTip = new Vector3();
  const tmpThumb = new Vector3();
  const tmpMid = new Vector3();
  const tmpWrist = new Vector3();
  const tmpIdxMeta = new Vector3();
  const tmpPinkyMeta = new Vector3();
  const tmpMidMeta = new Vector3();
  const tmpLocal = new Vector3();
  const tmpBar = new Vector3();
  const tmpFwd = new Vector3();

  function jointPos(input, frame, space, name, out) {
    const joint = input.hand?.get(name);
    if (!joint) return false;
    const pose = frame.getJointPose?.(joint, space);
    if (!pose) return false;
    const p = pose.transform.position;
    out.set(p.x, p.y, p.z);
    return true;
  }

  function evaluateHand(side, localPos, gripping, roll, yaw, now, allowFreeTwist) {
    const h = hands[side];
    h.pos.copy(localPos);
    h.curRoll = roll;
    h.curYaw = yaw;
    h.lastSeen = now;

    const dxW = localPos.x - wheelX;
    const dyW = localPos.y - wheelY;
    const dzW = localPos.z - wheelZ;
    const radialW = Math.hypot(dxW, dyW);
    const inWheelZone = !allowFreeTwist && radialW >= 0.045 && radialW <= 0.34 && Math.abs(dzW) <= 0.26;

    const distHb = Math.hypot(localPos.x - hbX, localPos.y - hbY, localPos.z - hbZ);
    const inHbZone = !allowFreeTwist && side === "right" && distHb <= 0.20;

    if (h.mode === "idle") {
      if (gripping) {
        if (inHbZone && !inWheelZone) {
          h.mode = "handbrake";
        } else if (inWheelZone) {
          h.mode = "wheel";
          h.anchorAngle = Math.atan2(dyW, dxW);
          h.anchorRoll = roll;
          h.anchorYaw = yaw;
          h.gripZ0 = localPos.z;
        } else {
          // One-hand free air-twist control (works anywhere in Top-Down view, or comfortably in mid-air in Cockpit!)
          h.mode = "twist";
          h.anchorRoll = roll;
          h.anchorYaw = yaw;
          h.gripZ0 = localPos.z;
        }
      }
    } else if (h.mode === "wheel") {
      if (!gripping || radialW > 0.48 || Math.abs(dzW) > 0.38 || allowFreeTwist) {
        h.mode = gripping && allowFreeTwist ? "twist" : "idle";
        if (h.mode === "twist") {
          h.anchorRoll = roll;
          h.anchorYaw = yaw;
          h.gripZ0 = localPos.z;
        }
      }
    } else if (h.mode === "twist") {
      if (!gripping) {
        h.mode = "idle";
      }
    } else if (h.mode === "handbrake") {
      if (!gripping || distHb > 0.34 || allowFreeTwist) {
        h.mode = "idle";
      }
    }
  }

  // Testable pure update taking already-converted rig-local hand samples:
  // samples: { left?: { pos: {x,y,z}, gripping: boolean, roll?: number, yaw?: number }, right?: ... }
  // controlMode: "cockpit" | "topdown"
  function stepLocal(samples, now, controlMode = "cockpit") {
    const allowFreeTwist = controlMode === "topdown";
    for (const side of ["left", "right"]) {
      const s = samples?.[side];
      const h = hands[side];
      if (s && s.pos) {
        tmpLocal.set(s.pos.x, s.pos.y, s.pos.z);
        const roll = Number(s.roll) || 0;
        const yaw = Number(s.yaw) || 0;
        evaluateHand(side, tmpLocal, !!s.gripping, roll, yaw, now, allowFreeTwist);
      } else if (h.mode !== "idle" && now - h.lastSeen > DROPOUT_GRACE_MS) {
        h.mode = "idle";
      }
    }

    const L = hands.left;
    const R = hands.right;
    const leftWheel = L.mode === "wheel";
    const rightWheel = R.mode === "wheel";
    const leftTwist = L.mode === "twist";
    const rightTwist = R.mode === "twist";
    let handbrake = R.mode === "handbrake";

    const active = leftWheel || rightWheel || leftTwist || rightTwist || handbrake;

    let rawSteer = 0;
    let avgPushZ = 0;
    let gestureType = "none";

    if (leftWheel && rightWheel) {
      // Two-hand virtual steering wheel
      gestureType = "two-hand-wheel";
      const dx = L.pos.x - R.pos.x;
      const dy = L.pos.y - R.pos.y;
      if (Math.hypot(dx, dy) > 0.04) {
        const angle = Math.atan2(dy, dx);
        rawSteer = clamp(angle / 0.82, -1, 1);
      }
      avgPushZ = (L.pos.z - L.gripZ0 + (R.pos.z - R.gripZ0)) * 0.5;
    } else if (leftTwist || rightTwist) {
      // Single-hand wrist-twist & forward/backward push-pull control!
      // Prefer right hand if both are in twist mode, otherwise whichever hand is gripping.
      gestureType = "one-hand-twist";
      const h = rightTwist ? R : L;
      const dRoll = wrapAngle(h.curRoll - h.anchorRoll);
      const dYaw = wrapAngle(h.curYaw - h.anchorYaw);
      // Combine wrist roll (doorknob turn) & horizontal hand yaw (steering toy car from above)
      const combinedTwist = dRoll * 0.8 + dYaw * 0.9;
      rawSteer = clamp(combinedTwist / 0.72, -1, 1);
      avgPushZ = h.pos.z - h.gripZ0;
    } else if (leftWheel || rightWheel) {
      // Single-hand on cockpit wheel rim: supports BOTH rim sweep AND wrist twist!
      gestureType = "one-hand-wheel";
      const h = leftWheel ? L : R;
      const curAngle = Math.atan2(h.pos.y - wheelY, h.pos.x - wheelX);
      const rimDelta = wrapAngle(curAngle - h.anchorAngle);
      const twistDelta = wrapAngle(h.curRoll - h.anchorRoll) * 0.75 + wrapAngle(h.curYaw - h.anchorYaw) * 0.85;
      const chosen = Math.abs(twistDelta) > Math.abs(rimDelta) ? twistDelta : rimDelta;
      rawSteer = clamp(chosen / 0.85, -1, 1);
      avgPushZ = h.pos.z - h.gripZ0;
    }

    smoothSteer += (rawSteer - smoothSteer) * (active ? 0.38 : 0.22);
    if (!active && Math.abs(smoothSteer) < 0.01) smoothSteer = 0;

    let throttle = 0;
    let brake = 0;
    let boost = false;

    if (gestureType === "one-hand-twist") {
      // Explicit forward/backward hand travel:
      // Neutral deadzone |dz| < 0.025m -> gentle coast; push forward (+Z) -> throttle & boost; pull back (-Z) -> brake/drift
      if (avgPushZ > 0.025) {
        throttle = clamp(0.28 + ((avgPushZ - 0.025) / 0.115) * 0.72, 0.28, 1.0);
        boost = avgPushZ > 0.135;
      } else if (avgPushZ < -0.025) {
        brake = clamp((-avgPushZ - 0.025) / 0.095, 0, 1);
        throttle = 0;
        // Sharp pullback while twisting initiates a clean single-hand drift!
        if (avgPushZ < -0.09 && Math.abs(smoothSteer) > 0.36) handbrake = true;
      } else {
        throttle = 0.24;
      }
    } else if (leftWheel || rightWheel) {
      if (avgPushZ < -0.075) {
        brake = clamp((-avgPushZ - 0.075) / 0.11, 0, 1);
        throttle = 0;
      } else {
        throttle = clamp(0.76 + Math.max(0, avgPushZ) * 3.0, 0.72, 1.0);
        boost = avgPushZ > 0.105;
      }
    }

    return {
      active,
      gestureType,
      handsOnWheel: (leftWheel || leftTwist ? 1 : 0) + (rightWheel || rightTwist ? 1 : 0),
      leftGripping: leftWheel || leftTwist,
      rightGripping: rightWheel || rightTwist,
      leftLocal: leftWheel || leftTwist ? { x: L.pos.x, y: L.pos.y, z: L.pos.z } : null,
      rightLocal: rightWheel || rightTwist ? { x: R.pos.x, y: R.pos.y, z: R.pos.z } : null,
      pushZ: Number(avgPushZ.toFixed(3)),
      steer: smoothSteer,
      throttle,
      brake,
      handbrake,
      boost,
    };
  }

  // WebXR frame sampler converting XRHand joints into rig-local space (position + wrist roll & yaw)
  function sampleXr(session, frame, space, rig, now, controlMode = "cockpit") {
    const samples = {};
    if (!session || !frame || !space || !rig || !frame.getJointPose) {
      return stepLocal(samples, now, controlMode);
    }
    rig.updateMatrixWorld(true);
    for (const input of session.inputSources) {
      if (!input.hand) continue;
      const side = input.handedness === "left" ? "left" : input.handedness === "right" ? "right" : null;
      if (!side) continue;
      const hasIdx = jointPos(input, frame, space, "index-finger-tip", tmpTip);
      const hasThumb = jointPos(input, frame, space, "thumb-tip", tmpThumb);
      const hasMid = jointPos(input, frame, space, "middle-finger-tip", tmpMid);
      const hasWrist = jointPos(input, frame, space, "wrist", tmpWrist);
      if (!hasIdx || !hasThumb) continue;

      const h = hands[side];
      const alreadyGripping = h.mode !== "idle";
      const pinchDist = tmpTip.distanceTo(tmpThumb);
      const pinched = pinchDist < (alreadyGripping ? PINCH_RELEASE : PINCH_START);

      let fisted = false;
      if (hasMid && hasWrist) {
        const fistDist = tmpMid.distanceTo(tmpWrist);
        fisted = fistDist < (alreadyGripping ? FIST_RELEASE : FIST_START);
      }

      // Compute hardware-independent wrist roll (knuckle bar) & hand yaw (wrist -> middle knuckle) in rig-local space
      let roll = 0;
      let yaw = 0;
      const hasIdxM = jointPos(input, frame, space, "index-finger-metacarpal", tmpIdxMeta);
      const hasPinkyM = jointPos(input, frame, space, "pinky-finger-metacarpal", tmpPinkyMeta);
      if (hasIdxM && hasPinkyM) {
        rig.worldToLocal(tmpIdxMeta);
        rig.worldToLocal(tmpPinkyMeta);
        // Orient knuckle bar so +X is always toward left in rig space (+Z forward, +Y up, +X left)
        if (side === "right") tmpBar.subVectors(tmpIdxMeta, tmpPinkyMeta);
        else tmpBar.subVectors(tmpPinkyMeta, tmpIdxMeta);
        if (Math.hypot(tmpBar.x, tmpBar.y) > 0.015) {
          // Clockwise twist (turn right) lifts +X end (+Y) -> atan2(+y, +x) > 0
          roll = Math.atan2(tmpBar.y, tmpBar.x);
        }
      }
      const hasMidM = jointPos(input, frame, space, "middle-finger-metacarpal", tmpMidMeta);
      if (hasWrist && hasMidM) {
        rig.worldToLocal(tmpWrist);
        rig.worldToLocal(tmpMidMeta);
        tmpFwd.subVectors(tmpMidMeta, tmpWrist);
        if (Math.hypot(tmpFwd.x, tmpFwd.z) > 0.015) {
          // Pointing hand toward -X (right) gives -tmpFwd.x > 0 -> yaw > 0
          yaw = Math.atan2(-tmpFwd.x, tmpFwd.z);
        }
      }

      // Grip anchor point: midpoint between thumb and index tip in rig-local space
      tmpLocal.copy(tmpTip).add(tmpThumb).multiplyScalar(0.5);
      rig.worldToLocal(tmpLocal);
      samples[side] = {
        pos: { x: tmpLocal.x, y: tmpLocal.y, z: tmpLocal.z },
        gripping: pinched || fisted,
        roll,
        yaw,
      };
    }
    return stepLocal(samples, now, controlMode);
  }

  function reset() {
    hands.left.mode = "idle";
    hands.right.mode = "idle";
    hands.left.lastSeen = -1e9;
    hands.right.lastSeen = -1e9;
    smoothSteer = 0;
  }

  return { sampleXr, stepLocal, reset };
}
