// Single-Hand Proximity Pinch-to-Pick-Up for ANY Cat Island Object (Buildings, People, Cars, Boats, Props).
// Bring either tracked hand within proximity of any Cat Island building, resident/cat, or prop:
//   - A glowing proximity halo locks onto the nearest reachable object.
//   - Pinch thumb+index to lift that exact object off the island and carry it freely in 3D space
//     (with subtle elastic squash-pop & gentle sway).
//   - Release follows hand momentum, then gravity, bounce and ground friction.
// All scene transforms (including InstancedMesh parts via userData.xrInstance) are applied in
// beforeRender() and cleanly restored in afterRender() so underlying simulation stays untouched.

import {
  Box3,
  DodecahedronGeometry,
  DynamicDrawUsage,
  Group,
  InstancedMesh,
  MathUtils,
  Matrix4,
  Mesh,
  MeshBasicMaterial,
  Quaternion,
  TorusGeometry,
  Vector3,
} from "three";
import { createIslandGrabParts, islandNodeVisible } from "./island-grab-parts.js";
import { measureIslandObject } from "./island-bounds.js";

const GRAB_DROPOUT_MS = 180;
const PROXIMITY_WORLD_M = 0.17;
const MAX_PROP_SPAN_NATIVE = 42;
const SPRING_K = 190;
const SPRING_DAMP = 16;

const WALL_REACH_M = 0.055;
const PERSON_KINDS = new Set(["person", "resident", "cat", "dog", "visit"]);
const CHIP_COUNT = 32;

export function createIslandGrab({ stage, model, getScale, getTargets, onSound }) {
  const root = new Group();
  root.name = "cat-island-object-grab";
  root.renderOrder = 9400;
  model.add(root);

  // Glowing tactile proximity/grab ring rendered around the hovered or held object (in model-local space)
  const ringGeo = new TorusGeometry(1.0, 0.08, 10, 28);
  const ringMat = new MeshBasicMaterial({
    color: 0x7be8ff,
    transparent: true,
    opacity: 0,
    depthTest: false,
    depthWrite: false,
    toneMapped: false,
  });
  const ring = new Mesh(ringGeo, ringMat);
  ring.rotation.x = Math.PI * 0.5;
  ring.visible = false;
  ring.renderOrder = 9401;
  root.add(ring);
  const chipGeo = new DodecahedronGeometry(1, 0);
  const chipMat = new MeshBasicMaterial({ color: 0xc4b29a });
  const debris = new InstancedMesh(chipGeo, chipMat, CHIP_COUNT);
  debris.name = "cat-island-grab-debris";
  debris.count = 0;
  debris.frustumCulled = false;
  debris.instanceMatrix.setUsage(DynamicDrawUsage);
  root.add(debris);
  const chips = Array.from({ length: CHIP_COUNT }, () => ({ position: new Vector3(), velocity: new Vector3(), life: 0, size: 1 }));
  let chipCursor = 0;
  let nextDebrisAt = 0;

  // Cached candidate targets from meditationCity.xrTargets() + extra visible scene props
  let cachedScene = null;
  let cachedTargetCount = -1;
  let cachedSceneChildren = -1;
  const candidates = [];
  let grabParts = null;
  const detachedBuildings = new Map();

  // Persistent placed offsets per object so dropped objects stay where you put them
  // Map<Object3D, { dx, dy, dz, vy, settling }>
  const placed = new Map();

  let hoverEntry = null;
  let hoverSide = null;
  let grabbing = false;
  let grabSide = null;
  let heldEntry = null;
  let lastGrabSeenAt = -1e9;
  let lastTime = null;

  // Elastic spring state for the lifted object
  let pop = 0;
  let popVel = 0;

  let prevLeftPinch = false;
  let prevRightPinch = false;

  // Zero-allocation scratch objects
  const handModel = new Vector3();
  const objCenter = new Vector3();
  const grabOffsetNative = new Vector3();
  const desiredNative = new Vector3();
  const tmpBox = new Box3();
  const tmpSize = new Vector3();
  const tmpCenter = new Vector3();
  const probeBox = new Box3();
  const probeMatrix = new Matrix4();
  const probePosition = new Vector3();
  const probeRotation = new Quaternion();
  const lastHand = new Vector3();
  const throwVelocity = new Vector3();
  const recentVelocity = new Vector3();
  const chipMatrix = new Matrix4();
  const chipScale = new Vector3();
  const chipRotation = new Quaternion();
  const spinAxis = new Vector3(1, 0.35, 0.2).normalize();
  const initialHand = new Quaternion(), initialObject = new Quaternion();
  const localHand = new Quaternion(), delta = new Quaternion();
  const parentInverse = new Matrix4(), parentRotation = new Quaternion();
  let orientationTracked = false;
  function sampleHand(entry, position, rotation) {
    // The simulation scene is detached during input. Its world coordinates are island-native.
    model.worldToLocal(handModel.copy(position));
    entry.obj.parent?.worldToLocal(handModel);
    if (!rotation) return false;
    model.getWorldQuaternion(parentRotation);
    localHand.copy(parentRotation).invert().multiply(rotation);
    if (entry.obj.parent) {
      entry.obj.parent.getWorldQuaternion(parentRotation);
      localHand.premultiply(parentRotation.invert());
    }
    return true;
  }
  const instOrigMat = new Matrix4();
  const instQuat = new Quaternion();

  // Save records restored in afterRender()
  const savedObjects = [];
  const savedInstances = [];

  const status = {
    touching: false,
    touchSide: null,
    hoveredId: null,
    hoveredKind: null,
    grabbing: false,
    grabSide: null,
    heldId: null,
    heldKind: null,
    placedCount: 0,
    deform: 0,
  };

  function measureLocalRadius(obj, bounds = null) {
    try {
      if (bounds) measureIslandObject(obj, bounds, obj);
      if (bounds) tmpBox.copy(bounds).applyMatrix4(obj.matrixWorld);
      else tmpBox.setFromObject(obj);
      if (!tmpBox.isEmpty()) {
        tmpBox.getSize(tmpSize);
        const maxSpan = Math.max(tmpSize.x, tmpSize.y, tmpSize.z);
        if (maxSpan > MAX_PROP_SPAN_NATIVE || maxSpan < 0.05) return null;
        tmpBox.getCenter(tmpCenter);
        return {
          radius: MathUtils.clamp(Math.hypot(tmpSize.x, tmpSize.z) * 0.5, 0.8, 9.5),
          centerOffsetY: MathUtils.clamp(tmpCenter.y - obj.position.y, 0.2, 10),
        };
      }
    } catch {
      // Fallback for non-standard geometry
    }
    return { radius: 2.2, centerOffsetY: 1.5 };
  }

  function refreshCandidates(cityScene) {
    const apiTargets = getTargets?.() || [];
    const childCount = cityScene?.children?.length ?? 0;
    if (
      cachedScene === cityScene &&
      cachedTargetCount === apiTargets.length &&
      cachedSceneChildren === childCount &&
      candidates.length > 0
    ) {
      return;
    }
    if (cachedScene !== cityScene) {
      grabParts?.dispose();
      grabParts = cityScene ? createIslandGrabParts(cityScene) : null;
    }
    cachedScene = cityScene;
    cachedTargetCount = apiTargets.length;
    cachedSceneChildren = childCount;
    candidates.length = 0;

    const seen = new Set();

    // 1. Primary authored targets from Cat Island (every building + every actor/cat/resident)
    for (let i = 0; i < apiTargets.length; i++) {
      const t = apiTargets[i];
      if (!t?.object || seen.has(t.object)) continue;
      seen.add(t.object);
      const bounds = t.kind === "building" ? new Box3() : null;
      const metrics = measureLocalRadius(t.object, bounds) || {
        radius: t.kind === "building" ? 4.2 : 1.8,
        centerOffsetY: t.kind === "building" ? 3.5 : 1.1,
      };
      candidates.push({
        id: String(t.id ?? `target-${i}`),
        kind: t.kind || "prop",
        obj: t.object,
        bounds,
        limbs: t.limbs || [],
        radius: metrics.radius,
        centerOffsetY: metrics.centerOffsetY,
      });
    }

    // 2. Individually authored geometry omitted from the city's target API.
    for (const target of grabParts?.targets || []) {
      if (seen.has(target.object)) continue;
      seen.add(target.object);
      if (target.parent && !target.object.parent) target.parent.add(target.object);
      target.bounds.getSize(tmpSize);
      candidates.push({ ...target, obj: target.object,
        radius: MathUtils.clamp(Math.hypot(tmpSize.x,tmpSize.z)*.5,.8,9.5),
        centerOffsetY: tmpSize.y*.5 });
    }

    // Known visible loose meshes. Never treat a district, effect container,
    // decoration batch or dormant interior as a pickup object.
    cityScene?.traverse(obj => {
      if (seen.has(obj)||!obj.isMesh||obj.isInstancedMesh) return;
      if (!/^(Harbor launch|Passenger ferry|Green skiff|leisure-(ferris|carousel)-rotor)$/.test(obj.name)
          && !obj.userData.customBuildingId) return;
      const bounds=new Box3();
      const metrics=measureLocalRadius(obj,bounds);
      if (!metrics||bounds.isEmpty()) return;
      seen.add(obj);
      candidates.push({id:obj.userData.customBuildingId||obj.name,kind:obj.userData.customBuildingId?"building":"prop",obj,bounds,...metrics});
    });
  }

  function getEntryCenter(entry, out) {
    if (entry.bounds && !entry.bounds.isEmpty()) {
      return entry.bounds.getCenter(out).applyMatrix4(getObjectMatrix(entry.obj,probeMatrix));
    }
    const p = entry.obj.position;
    const off = placed.get(entry.obj);
    out.set(
      p.x + (off ? off.dx : 0),
      p.y + entry.centerOffsetY + (off ? off.dy : 0),
      p.z + (off ? off.dz : 0)
    );
    if (entry.obj.parent) out.applyMatrix4(entry.obj.parent.matrixWorld);
    return out;
  }

  function getObjectMatrix(object, out) {
    object.updateWorldMatrix(true, false);
    const rec = placed.get(object);
    if (!rec) return out.copy(object.matrixWorld);
    probePosition.copy(rec.basePosition ?? object.position);
    probePosition.x += rec.dx;
    probePosition.y += rec.dy;
    probePosition.z += rec.dz;
    probeRotation.copy(rec.baseRotation ?? object.quaternion).premultiply(rec.rotation);
    out.compose(probePosition, probeRotation, object.scale);
    if (object.parent) out.premultiply(object.parent.matrixWorld);
    return out;
  }

  function findNearestCandidate(handWorldPos, scale) {
    handModel.copy(handWorldPos);
    model.worldToLocal(handModel);
    const reachNative = PROXIMITY_WORLD_M / Math.max(0.005, scale);

    let best = null;
    let bestScore = Infinity;
    let nearBuilding = null, exactNew = null;
    let exactDistance = 0.022 / Math.max(0.005, scale);
    let closestWall = WALL_REACH_M / Math.max(0.005, scale);

    for (let i = 0; i < candidates.length; i++) {
      const entry = candidates[i];
      if (!islandNodeVisible(entry.obj)||entry.visible?.()===false) continue;
      if (!placed.has(entry.obj)&&entry.sync?.()===false) continue;
      if (entry.bounds && !entry.bounds.isEmpty()) {
        probeBox.copy(entry.bounds).applyMatrix4(getObjectMatrix(entry.obj, probeMatrix));
        let distance = probeBox.distanceToPoint(handModel);
        const limit=entry.kind==="rail" ? 0.04/Math.max(.005,scale) : reachNative;
        if(distance>=limit)continue;
        if(entry.distance)distance=entry.distance(handModel,probeMatrix,limit);
        if((entry.kind==="aircraft"||entry.kind==="rail")&&distance<exactDistance){
          exactNew=entry;exactDistance=distance;
        }
        if (entry.kind==="building"&&distance < closestWall) {
          nearBuilding = entry;
          closestWall = distance;
        }
        if (distance < limit && distance < bestScore) {
          bestScore = distance;
          best = entry;
        }
        continue;
      }
      getEntryCenter(entry, objCenter);
      const dist = handModel.distanceTo(objCenter);
      const threshold = reachNative + entry.radius * 0.72;
      if (dist <= threshold) {
        const score = Math.max(0, dist - entry.radius * 0.72);
        if (score < bestScore) {
          bestScore = score;
          best = entry;
        }
      }
    }
    return exactNew || nearBuilding || best;
  }

  function soundKind(entry) {
    return entry.kind === "building" ? "building" : PERSON_KINDS.has(entry.kind) ? "person" : "prop";
  }

  function emitDebris(entry, count) {
    getEntryCenter(entry, objCenter);
    const span = Math.max(0.65, entry.radius);
    for (let i = 0; i < count; i++) {
      const chip = chips[chipCursor++ % CHIP_COUNT];
      const angle = chipCursor * 2.399963;
      const x = Math.cos(angle), z = Math.sin(angle);
      chip.position.copy(objCenter).add(probePosition.set(x * span * 0.65, -entry.centerOffsetY * 0.45, z * span * 0.65));
      chip.velocity.set(x * (1.8 + i * 0.8), 0.6 + i * 0.9, z * (1.8 + i * 0.8));
      chip.life = 0.6 + (chipCursor % 4) * 0.08;
      chip.size = MathUtils.clamp(span * (0.048 + (chipCursor % 3) * 0.018), 0.07, 0.48);
    }
  }

  function updateDebris(dt, gravity, now) {
    let count = 0;
    for (const chip of chips) {
      if (chip.life <= 0) continue;
      chip.life -= dt;
      chip.velocity.y -= gravity * dt;
      chip.position.addScaledVector(chip.velocity, dt);
      if (chip.life <= 0 || chip.position.y < 0) continue;
      chipRotation.setFromAxisAngle(spinAxis, now * 0.008 + chip.size * 4);
      chipScale.setScalar(chip.size * Math.min(1, chip.life * 6));
      debris.setMatrixAt(count++, chipMatrix.compose(chip.position, chipRotation, chipScale));
    }
    debris.count = count;
    if (count) debris.instanceMatrix.needsUpdate = true;
  }

  function startGrab(side, entry, handWorldPos, now, rotation) {
    entry.prepare?.();
    if(entry.prepare&&entry.kind==="building"&&!detachedBuildings.has(entry.obj)){
      detachedBuildings.set(entry.obj,{id:entry.id,kind:entry.kind,object:entry.obj});
    }
    delta.identity();
    grabbing = true;
    grabSide = side;
    heldEntry = entry;
    lastGrabSeenAt = now;

    orientationTracked = sampleHand(entry, handWorldPos, rotation);
    lastHand.copy(handModel);
    throwVelocity.set(0, 0, 0);
    initialHand.copy(localHand).invert();

    let rec = placed.get(entry.obj);
    if (!rec) {
      rec = {
        entry, savedPosition: new Vector3(), savedRotation: new Quaternion(), rotation: new Quaternion(),
        parts: [], limbs: (entry.limbs || []).map(node => ({ node, original: new Quaternion() })),
        dx: 0, dy: 0, dz: 0, velocity: new Vector3(), settling: false, landed: false, reaction: 0,
      };
      entry.obj.traverse(node => {
        const part = node.userData.xrInstance;
        if (part) rec.parts.push({ ...part, node, original: new Matrix4(), inverse: new Matrix4() });
      });
      if (entry.instance || entry.freeze) {
        rec.basePosition=entry.obj.position.clone();
        rec.baseRotation=entry.obj.quaternion.clone();
      }
      placed.set(entry.obj, rec);
    }
    const base=rec.basePosition??entry.obj.position;
    initialObject.copy(rec.rotation).multiply(rec.baseRotation??entry.obj.quaternion);
    rec.settling = false;
    rec.velocity.set(0, 0, 0);
    rec.landed = false;
    rec.reaction = 0;

    // Offset from fingertips to current object origin so the object never jumps on initial pinch
    grabOffsetNative.set(
      base.x + rec.dx - handModel.x,
      base.y + rec.dy - handModel.y,
      base.z + rec.dz - handModel.z
    );
    popVel += 7.5;
    const kind = soundKind(entry);
    onSound?.("grab-" + kind);
    if (kind === "building") {
      emitDebris(entry, 7);
      nextDebrisAt = now + 145;
    }
  }

  function releaseGrab(throwing = false) {
    if (!grabbing) return;
    if (heldEntry) {
      const rec = placed.get(heldEntry.obj);
      if (rec) {
        rec.settling = true;
        rec.velocity.set(0, 0, 0);
        if (throwing) rec.velocity.copy(throwVelocity);
      }
    }
    grabbing = false;
    grabSide = null;
    heldEntry = null;
    popVel -= 4.0;
    if (throwing) onSound?.("release");
  }

  function cancel() {
    if (grabbing) releaseGrab();
    hoverEntry = null;
    hoverSide = null;
  }

  function landingHeight(rec) {
    if (rec.entry.kind!=="aircraft") return 0;
    const object=rec.entry.obj;
    probeRotation.copy(rec.baseRotation).premultiply(rec.rotation);
    probeMatrix.compose(probePosition.set(0,0,0),probeRotation,object.scale);
    probeBox.copy(rec.entry.bounds).applyMatrix4(probeMatrix);
    return .2-rec.basePosition.y-probeBox.min.y;
  }

  function update(handsStatus, now, { enabled = true, cityScene = null } = {}) {
    const dt = lastTime === null ? 0.016 : MathUtils.clamp((now - lastTime) * 0.001, 0.001, 0.08);
    lastTime = now;

    if (cityScene) refreshCandidates(cityScene);

    const scale = getScale ? getScale() : model.scale.x || 0.031;
    const gravity = 4.2 / Math.max(0.005, scale);
    const leftSeen = !!handsStatus?.left;
    const rightSeen = !!handsStatus?.right;
    const leftPinch = !!handsStatus?.leftPinch;
    const rightPinch = !!handsStatus?.rightPinch;

    if (!enabled || !stage.visible) {
      if (grabbing) releaseGrab();
      hoverEntry = null;
      hoverSide = null;
    } else {
      if (!grabbing) {
        let found = null;
        let side = null;
        if (rightSeen && !(leftPinch && !prevLeftPinch && !rightPinch)) {
          found = findNearestCandidate(handsStatus.rightPinchPos, scale);
          if (found) side = "right";
        }
        if (!found && leftSeen) {
          found = findNearestCandidate(handsStatus.leftPinchPos, scale);
          if (found) side = "left";
        }
        hoverEntry = found;
        hoverSide = side;

        // Rising pinch edge while hand is within proximity of an object picks it up!
        if (found && side === "right" && rightPinch && !prevRightPinch) {
          startGrab("right", found, handsStatus.rightPinchPos, now, handsStatus.rightRotation);
        } else if (found && side === "left" && leftPinch && !prevLeftPinch) {
          startGrab("left", found, handsStatus.leftPinchPos, now, handsStatus.leftRotation);
        }
      }

      if (grabbing && heldEntry) {
        const activePinch = grabSide === "right" ? rightPinch : leftPinch;
        const activeSeen = grabSide === "right" ? rightSeen : leftSeen;
        const activePos = grabSide === "right" ? handsStatus.rightPinchPos : handsStatus.leftPinchPos;

        if (activePinch && activeSeen) {
          lastGrabSeenAt = now;
          const hasRotation = sampleHand(heldEntry, activePos, handsStatus[grabSide + "Rotation"]);
          recentVelocity.subVectors(handModel, lastHand).divideScalar(dt)
            .clampLength(0, 2.4 / Math.max(0.005, scale));
          throwVelocity.lerp(recentVelocity, 1 - Math.exp(-25 * dt));
          lastHand.copy(handModel);
          const rec = placed.get(heldEntry.obj);
          if (rec) {
            if (hasRotation && !orientationTracked) {
              initialHand.copy(localHand).invert();
              orientationTracked = true;
            }
            if (hasRotation) delta.copy(localHand).multiply(initialHand);
            else if (!orientationTracked) delta.identity();
            desiredNative.copy(grabOffsetNative).applyQuaternion(delta).add(handModel);
            const base=rec.basePosition??heldEntry.obj.position;
            instQuat.copy(rec.baseRotation??heldEntry.obj.quaternion).invert();
            rec.rotation.slerp(localHand.copy(delta).multiply(initialObject).multiply(instQuat), 1-Math.exp(-32*dt));
            const targetDx = desiredNative.x - base.x;
            const targetDy = Math.max(landingHeight(rec)-0.5, desiredNative.y - base.y);
            const targetDz = desiredNative.z - base.z;
            const follow = 1 - Math.exp(-24 * dt);
            rec.dx += (targetDx - rec.dx) * follow;
            rec.dy += (targetDy - rec.dy) * follow;
            rec.dz += (targetDz - rec.dz) * follow;
          }
          if (heldEntry.kind === "building" && now >= nextDebrisAt && rec?.dy > 0.15) {
            emitDebris(heldEntry, 3);
            nextDebrisAt = now + 145;
          }
        } else if ((activeSeen && !activePinch) || now - lastGrabSeenAt > GRAB_DROPOUT_MS) {
          releaseGrab(activeSeen && now - lastGrabSeenAt <= GRAB_DROPOUT_MS);
        }
      }
    }

    prevLeftPinch = leftPinch;
    prevRightPinch = rightPinch;

    // Native-space flight with an island surface at the authored object height.
    for (const [obj, rec] of placed) {
      if (heldEntry && heldEntry.obj === obj) continue;
      rec.reaction = Math.max(0, rec.reaction - dt);
      if (rec.settling) {
        rec.velocity.y -= gravity * dt;
        rec.dx += rec.velocity.x * dt;
        rec.dy += rec.velocity.y * dt;
        rec.dz += rec.velocity.z * dt;
        const floor=landingHeight(rec);
        if (rec.dy <= floor) {
          rec.dy = floor;
          if (!rec.landed && rec.velocity.y < -2) {
            const kind = soundKind(rec.entry);
            rec.landed = true;
            rec.reaction = kind === "person" ? 0.56 : 0;
            onSound?.("land-" + kind);
            if (kind === "building") emitDebris(rec.entry, 8);
          }
          rec.velocity.y = rec.velocity.y < -4.5 ? -rec.velocity.y * 0.26 : 0;
          const friction = Math.exp(-11 * dt);
          rec.velocity.x *= friction;
          rec.velocity.z *= friction;
          if (rec.velocity.lengthSq() < 0.08) rec.settling = false;
        }
      }
      if (!rec.settling && !rec.reaction && Math.abs(rec.rotation.w) > 0.99999 && Math.abs(rec.dx) < 0.02 && Math.abs(rec.dy) < 0.02 && Math.abs(rec.dz) < 0.02) {
        placed.delete(obj);
      }
    }
    updateDebris(dt, gravity, now);

    // Damped spring for tactile pop while holding
    const targetPop = grabbing ? 1.0 : 0.0;
    const accel = (targetPop - pop) * SPRING_K - popVel * SPRING_DAMP;
    popVel += accel * dt;
    pop += popVel * dt;
    if (!grabbing && Math.abs(pop) < 0.002 && Math.abs(popVel) < 0.01) {
      pop = 0;
      popVel = 0;
    }

    // Update tactile hover/grab halo ring around the active object
    const activeEntry = grabbing ? heldEntry : hoverEntry;
    if (activeEntry && activeEntry.obj.visible) {
      getEntryCenter(activeEntry, objCenter);
      ring.visible = true;
      ring.position.set(objCenter.x, Math.max(0.2, objCenter.y - activeEntry.centerOffsetY + 0.35), objCenter.z);
      const pulse = grabbing ? 1.12 + 0.1 * Math.sin(now * 0.014) : 1.0 + 0.06 * Math.sin(now * 0.009);
      const rail=activeEntry.kind==="rail";
      const contact=handsStatus?.[(grabbing?grabSide:hoverSide)+"PinchPos"];
      if(rail&&contact)ring.position.copy(model.worldToLocal(objCenter.copy(contact)));
      ring.scale.setScalar((rail?1.2:Math.max(1.2,activeEntry.radius*1.18))*pulse);
      ringMat.color.setHex(grabbing ? 0xffae3d : 0x7be8ff);
      ringMat.opacity = grabbing ? 0.92 : 0.62;
    } else {
      ring.visible = false;
    }

    status.touching = !!hoverEntry;
    status.touchSide = hoverSide;
    status.hoveredId = hoverEntry?.id ?? null;
    status.hoveredKind = hoverEntry?.kind ?? null;
    status.grabbing = grabbing;
    status.grabSide = grabSide;
    status.heldId = heldEntry?.id ?? null;
    status.heldKind = heldEntry?.kind ?? null;
    status.placedCount = placed.size;
    status.deform = pop;
    return status;
  }

  function beforeRender(cityScene) {
    savedObjects.length = 0;
    savedInstances.length = 0;
    if (cityScene && candidates.length === 0) refreshCandidates(cityScene);
    if (placed.size === 0) return;

    for (const [obj, rec] of placed) {
      obj.updateWorldMatrix(true, true);
      for (const part of rec.parts) part.inverse.copy(part.node.matrixWorld).invert();
      rec.savedPosition.copy(obj.position);
      rec.savedRotation.copy(obj.quaternion);
      rec.object = obj;
      savedObjects.push(rec);
      if(rec.basePosition){
        obj.position.copy(rec.basePosition);
        obj.quaternion.copy(rec.baseRotation);
      }
      obj.position.x += rec.dx;
      obj.position.y += rec.dy;
      obj.position.z += rec.dz;
      obj.quaternion.premultiply(rec.rotation);
      const held = heldEntry?.obj === obj;
      const actor = PERSON_KINDS.has(rec.entry.kind);
      const t = lastTime * 0.001;
      const airborne = rec.settling && rec.dy > 0.05;
      const reaction = actor && (held || airborne || rec.reaction > 0);
      if (reaction) {
        const strength = held || airborne ? 1 : rec.reaction / 0.56;
        instQuat.setFromAxisAngle(spinAxis, strength * Math.sin(t * 18) * (held ? 0.18 : 0.28));
        obj.quaternion.multiply(instQuat);
        for (let i = 0; i < rec.limbs.length; i++) {
          const { node, original } = rec.limbs[i];
          original.copy(node.quaternion);
          node.rotateX(strength * Math.sin(t * 27 + i * Math.PI * 0.75) * 0.85);
          node.rotateZ(strength * (0.23 + Math.sin(t * 21 + i) * 0.27) * (i % 2 ? -1 : 1));
        }
      }
      rec.posedLimbs = reaction;
      obj.updateWorldMatrix(false, true);
      if(rec.entry.instance){
        const {mesh,index}=rec.entry.instance;
        rec.originalInstance??=new Matrix4();
        mesh.getMatrixAt(index,rec.originalInstance);
        mesh.setMatrixAt(index,obj.matrix);
        mesh.instanceMatrix.needsUpdate=true;
        savedInstances.push({mesh,index,original:rec.originalInstance,frustumCulled:mesh.frustumCulled});
        mesh.frustumCulled=false;
      }
      // Include changes to both the carried pivot and the original actor's limb pose.
      for (const part of rec.parts) {
        const { mesh,index,original } = part;
        mesh.updateWorldMatrix(true,false);
        mesh.getMatrixAt(index,original);
        instOrigMat.multiplyMatrices(part.node.matrixWorld, part.inverse);
        parentInverse.copy(mesh.matrixWorld).invert().multiply(instOrigMat)
          .multiply(mesh.matrixWorld).multiply(original);
        mesh.setMatrixAt(index,parentInverse);
        mesh.instanceMatrix.needsUpdate=true;
        savedInstances.push(part);
      }
    }
  }

  function afterRender() {
    for (let i = 0; i < savedObjects.length; i++) {
      const s = savedObjects[i];
      s.object.position.copy(s.savedPosition);
      s.object.quaternion.copy(s.savedRotation);
      if (s.posedLimbs) {
        for (const { node, original } of s.limbs) node.quaternion.copy(original);
      }
      s.object.updateWorldMatrix(false, true);
    }
    savedObjects.length = 0;

    for (let i = savedInstances.length - 1; i >= 0; i--) {
      const s = savedInstances[i];
      s.mesh.setMatrixAt(s.index, s.original);
      s.mesh.instanceMatrix.needsUpdate = true;
      if(s.frustumCulled!==undefined)s.mesh.frustumCulled=s.frustumCulled;
    }
    savedInstances.length = 0;
  }

  function dispose() {
    afterRender();
    placed.clear();
    detachedBuildings.clear();
    grabParts?.dispose();
    grabParts=null;
    candidates.length = 0;
    root.removeFromParent();
    ringGeo.dispose();
    ringMat.dispose();
    debris.dispose();
    chipGeo.dispose();
    chipMat.dispose();
  }

  return {
    root,
    status,
    get grabbing() {
      return grabbing;
    },
    get touching() {
      return !!hoverEntry;
    },
    get heldObject() {
      return heldEntry?.obj ?? null;
    },
    update,
    beforeRender,
    getObjectMatrix,
    getPlacedBuildingTargets:()=>Array.from(detachedBuildings.values()),
    afterRender,
    cancel,
    dispose,
  };
}
