// Two-Hand Simultaneous Pinch-to-Zoom Controller for Cat Island.
// Requires BOTH left & right hands tracked AND pinching simultaneously before scaling triggers:
// spreading both pinched hands apart zooms Cat Island larger; bringing them together zooms smaller.
// Renders a glowing connecting beam and live "% · FOV°" scale pill between both hands while active.

import {
  AdditiveBlending,
  CanvasTexture,
  CylinderGeometry,
  DoubleSide,
  Group,
  MathUtils,
  Mesh,
  MeshBasicMaterial,
  PlaneGeometry,
  Quaternion,
  Vector3,
} from "three";

export const ISLAND_DEFAULT_SCALE = 0.031;
export const ISLAND_MIN_SCALE = 0.010;
export const ISLAND_MAX_SCALE = 0.072;
export const ISLAND_NATIVE_WIDTH = 92;
export const ISLAND_NATIVE_CENTER_Z = 14;
export const ISLAND_WAIST_DISTANCE = 1.35;

const MIN_SPAN_M = 0.06;


export function estimateIslandFovDeg(scale, distance = ISLAND_WAIST_DISTANCE) {
  const halfWidth = ISLAND_NATIVE_WIDTH * scale * 0.5;
  const effDist = Math.max(0.32, distance - Math.min(0.42, 12 * scale));
  return Math.round((2 * Math.atan(halfWidth / effDist) * 180) / Math.PI);
}

export function createIslandResize({
  world,
  stage,
  initialScale = ISLAND_DEFAULT_SCALE,
  distance = ISLAND_WAIST_DISTANCE,
  onScale,
}) {
  const parent = world || stage;
  const root = new Group();
  root.name = "cat-island-twohand-resize";
  root.renderOrder = 9500;
  parent.add(root);

  // Glowing elastic beam between left & right pinched hands while scaling
  const beamGeo = new CylinderGeometry(0.0045, 0.0045, 1.0, 8);
  const beamMat = new MeshBasicMaterial({
    color: 0x7be8ff,
    transparent: true,
    opacity: 0.85,
    blending: AdditiveBlending,
    depthTest: false,
    depthWrite: false,
    toneMapped: false,
  });
  const beam = new Mesh(beamGeo, beamMat);
  beam.visible = false;
  beam.renderOrder = 9501;
  root.add(beam);

  // Floating live scale pill at the midpoint between both hands
  const canvas = document.createElement("canvas");
  canvas.width = 448;
  canvas.height = 96;
  const ctx = canvas.getContext("2d");
  const badgeTex = new CanvasTexture(canvas);
  const badgeGeo = new PlaneGeometry(0.28, 0.06);
  const badgeMat = new MeshBasicMaterial({
    map: badgeTex,
    side: DoubleSide,
    transparent: true,
    depthTest: false,
    depthWrite: false,
    toneMapped: false,
  });
  const badge = new Mesh(badgeGeo, badgeMat);
  badge.visible = false;
  badge.renderOrder = 9503;
  root.add(badge);

  let lastBadgeText = "";
  function paintBadge(text) {
    if (!text) {
      badge.visible = false;
      return;
    }
    badge.visible = true;
    if (text === lastBadgeText) return;
    lastBadgeText = text;
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "rgba(18, 46, 56, 0.94)";
    ctx.beginPath();
    ctx.roundRect(4, 4, canvas.width - 8, canvas.height - 8, 36);
    ctx.fill();
    ctx.lineWidth = 4;
    ctx.strokeStyle = "#7be8ff";
    ctx.stroke();
    ctx.fillStyle = "#fff2d6";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = "700 34px sans-serif";
    ctx.fillText(text, canvas.width * 0.5, canvas.height * 0.51, canvas.width - 36);
    badgeTex.needsUpdate = true;
  }

  let currentScale = MathUtils.clamp(initialScale, ISLAND_MIN_SCALE, ISLAND_MAX_SCALE);
  let targetScale = currentScale;
  let dragging = false;
  let startSpan = 0.25;
  let startScale = currentScale;
  const initialMid = new Vector3();
  const initialOrigin = new Vector3();
  const initialRotation = new Quaternion();
  const turn = new Quaternion();
  let initialAngle = 0;
  let lastTime = null;

  // Zero-allocation scratch vectors
  const leftPos = new Vector3();
  const rightPos = new Vector3();
  const midPos = new Vector3();
  const spanDir = new Vector3();
  const eyePos = new Vector3();
  const upAxis = new Vector3(0, 1, 0);
  const tmpQuat = new Quaternion();

  const status = {
    hovered: false,
    dragging: false,
    scale: currentScale,
    fovDeg: estimateIslandFovDeg(currentScale, distance),
    source: null,
  };

  function setScale(next) {
    const clamped = MathUtils.clamp(next, ISLAND_MIN_SCALE, ISLAND_MAX_SCALE);
    currentScale = clamped;
    targetScale = clamped;
    status.scale = currentScale;
    status.fovDeg = estimateIslandFovDeg(currentScale, distance);
    onScale?.(currentScale);
  }

  function cancel() {
    dragging = false;
    beam.visible = false;
    badge.visible = false;
  }

  function update(_session, _frame, _space, viewerPose, handsStatus, now) {
    const dt = lastTime === null ? 0.016 : MathUtils.clamp((now - lastTime) * 0.001, 0.001, 0.1);
    lastTime = now;

    if (stage && !stage.visible) {
      cancel();
      status.hovered = false;
      status.dragging = false;
      status.source = null;
      return status;
    }

    const bothTracked = !!(handsStatus?.left && handsStatus?.right);
    const bothPinched = !!(bothTracked && handsStatus.leftPinch && handsStatus.rightPinch);

    if (bothPinched) {
      leftPos.set(handsStatus.leftPinchPos.x, handsStatus.leftPinchPos.y, handsStatus.leftPinchPos.z);
      rightPos.set(handsStatus.rightPinchPos.x, handsStatus.rightPinchPos.y, handsStatus.rightPinchPos.z);
      const span = Math.max(MIN_SPAN_M, leftPos.distanceTo(rightPos));
      midPos.copy(leftPos).add(rightPos).multiplyScalar(0.5);
      const angle = Math.atan2(rightPos.z - leftPos.z, rightPos.x - leftPos.x);

      if (!dragging) {
        dragging = true;
        turn.identity();
        initialMid.copy(midPos);
        initialOrigin.copy(stage.position);
        initialRotation.copy(stage.quaternion);
        initialAngle = angle;
        startSpan = span;
        startScale = currentScale;
      } else {
        const ratio = span / Math.max(MIN_SPAN_M, startSpan);
        targetScale = MathUtils.clamp(startScale * ratio, ISLAND_MIN_SCALE, ISLAND_MAX_SCALE);
        currentScale += (targetScale - currentScale) * (1 - Math.exp(-20 * dt));
        onScale?.(currentScale);
        if (Math.hypot(rightPos.x-leftPos.x, rightPos.z-leftPos.z) > MIN_SPAN_M)
          turn.setFromAxisAngle(upAxis, initialAngle - angle);
        stage.position.copy(initialOrigin).sub(initialMid).multiplyScalar(currentScale / startScale)
          .applyQuaternion(turn).add(midPos);
        stage.quaternion.copy(turn).multiply(initialRotation);
      }

      // Render glowing elastic beam & floating scale badge between both hands
      midPos.copy(leftPos).add(rightPos).multiplyScalar(0.5);
      spanDir.subVectors(rightPos, leftPos);
      const len = spanDir.length();
      if (len > 0.005) {
        spanDir.multiplyScalar(1 / len);
        beam.visible = true;
        beam.position.copy(midPos);
        tmpQuat.setFromUnitVectors(upAxis, spanDir);
        beam.quaternion.copy(tmpQuat);
        beam.scale.set(1, len, 1);
      } else {
        beam.visible = false;
      }

      const fovDeg = estimateIslandFovDeg(currentScale, distance);
      const pct = Math.round((currentScale / ISLAND_DEFAULT_SCALE) * 100);
      paintBadge(`双手缩放 ${pct}% · ${fovDeg}°`);
      badge.position.set(midPos.x, midPos.y + 0.065, midPos.z);
      if (viewerPose?.transform) {
        const p = viewerPose.transform.position;
        eyePos.set(p.x, p.y, p.z);
        badge.lookAt(eyePos);
      }
    } else if (dragging) {
      cancel();
    } else {
      beam.visible = false;
      badge.visible = false;
    }

    status.hovered = bothTracked;
    status.dragging = dragging;
    status.scale = currentScale;
    status.fovDeg = estimateIslandFovDeg(currentScale, distance);
    status.source = dragging ? "two-hand-pinch" : null;
    return status;
  }

  function dispose() {
    root.removeFromParent();
    beamGeo.dispose();
    beamMat.dispose();
    badgeGeo.dispose();
    badgeTex.dispose();
    badgeMat.dispose();
  }

  return {
    root,
    status,
    get dragging() {
      return dragging;
    },
    get hovered() {
      return status.hovered;
    },
    setScale,
    startSelect() {
      return false;
    },
    endSelect() {
      return false;
    },
    cancel,
    update,
    dispose,
  };
}
