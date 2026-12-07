// Unified Cat Island First-Person Rally & Free-Roam Controller.
// Supports:
//   1. Desktop 3D Perspective Mode (Cockpit + Chase views, Rally + Free-Roam, Minimap & Drift HUD)
//   2. PICO Space Pro WebXR MR/VR Mode (Horizon-Locked 3D Cockpit, Seamless Sandbox <-> 1:1 Zoom,
//      Gamepad + Auto-Cruise, MR Passthrough Sky Toggle, Comfort Vignette, Zero-Alloc Render Loop)

import {
  BackSide,
  CanvasTexture,
  Color,
  DoubleSide,
  Euler,
  FogExp2,
  Group,
  HemisphereLight,
  Matrix4,
  Mesh,
  MeshBasicMaterial,
  NoBlending,
  PerspectiveCamera,
  PlaneGeometry,
  Quaternion,
  Scene,
  ShaderMaterial,
  SphereGeometry,
  Vector3,
  WebGLRenderer,
} from "three";
import { RallyPhysics, RallyTrack, WORLD_SCALE } from "./rally-track.js";
import { createRallyCockpit } from "./rally-cockpit.js";
import { createRallyAudio } from "./rally-audio.js";
import { createHandSteeringWheel } from "./rally-hand-wheel.js";

const SKY_RAIN = new Color(0x162230);
const SKY_CLEAR = new Color(0x7caad6);

function easeInOutCubic(t) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

// Inject crisp HILL-PASS-TRAIL-inspired desktop rally HUD styles once.
function ensureDesktopStyles() {
  if (document.getElementById("cat-rally-style")) return;
  const st = document.createElement("style");
  st.id = "cat-rally-style";
  st.textContent = `
#cat-rally-launch {
  position: fixed; bottom: 16px; right: 16px; z-index: 2147483644;
  padding: 10px 18px; border: 2px solid #f5f3ee; border-radius: 12px;
  background: #0e1720; color: #ffefd3; font: 800 14px/1.2 system-ui, sans-serif;
  box-shadow: 4px 4px 0 #ff6b18; cursor: pointer; letter-spacing: 0.6px;
}
#cat-rally-launch:hover { background: #ff6b18; color: #0b0d11; border-color: #0b0d11; }
#cat-rally-overlay {
  position: fixed; inset: 0; z-index: 2147483645; background: #162230;
  display: none; overflow: hidden; user-select: none;
  font-family: "Segoe UI", "PingFang SC", "Microsoft YaHei", system-ui, sans-serif;
}
#cat-rally-overlay.open { display: block; }
#cat-rally-canvas { position: absolute; inset: 0; width: 100%; height: 100%; display: block; }
.cr-hud { position: absolute; inset: 0; pointer-events: none; color: #f5f3ee; }
.cr-box {
  background: rgba(11, 15, 22, 0.88); border: 2px solid #f5f3ee;
  box-shadow: 4px 4px 0 #090b0f; transform: skewX(-9deg);
}
.cr-box > * { transform: skewX(9deg); }
.cr-drift { position: absolute; top: 16px; left: 18px; padding: 8px 14px; min-width: 170px; }
.cr-drift-lbl { font-size: 11px; font-weight: 800; letter-spacing: 1.2px; color: #ff9c55; }
.cr-drift-val { font-size: 32px; font-weight: 900; font-style: italic; line-height: 1.02; color: #fff; }
.cr-drift-sub { font-size: 11px; font-weight: 800; color: #0b0d11; background: #f5f3ee; display: inline-block; padding: 1px 6px; margin-top: 3px; }
.cr-pace {
  position: absolute; top: 16px; left: 50%; transform: translateX(-50%) skewX(-9deg);
  display: flex; align-items: center; gap: 10px; padding: 7px 16px;
  background: #f5f3ee; color: #0b0d11; border: 2px solid #0b0d11; box-shadow: 4px 4px 0 #0b0d11;
}
.cr-pace > * { transform: skewX(9deg); }
.cr-pace-badge { padding: 3px 8px; background: #ff6b18; color: #0b0d11; font-weight: 900; font-size: 13px; }
.cr-pace[data-sev="danger"] .cr-pace-badge { background: #e52521; color: #fff; }
.cr-pace-main { font-size: 16px; font-weight: 900; font-style: italic; }
.cr-pace-mod { font-size: 11px; font-weight: 800; color: #4a5568; }
.cr-boost { position: absolute; top: 16px; right: 18px; padding: 8px 14px; width: 196px; }
.cr-boost-bar { height: 10px; background: rgba(255,255,255,0.16); margin-top: 5px; overflow: hidden; }
.cr-boost-fill { height: 100%; background: linear-gradient(90deg, #ff6b18, #38bdf8); width: 100%; }
.cr-map-wrap { position: absolute; bottom: 18px; left: 18px; display: flex; flex-direction: column; gap: 5px; }
.cr-map-ring {
  width: 132px; height: 132px; border-radius: 50%; overflow: hidden;
  border: 3px solid #0b0d11; box-shadow: 0 0 0 2px #f5f3ee, 4px 4px 0 #090b0f; background: #141c24;
}
.cr-map-tag { font-size: 11px; font-weight: 800; background: #0b0d11; border: 1.5px solid #f5f3ee; padding: 2px 8px; display: inline-block; }
.cr-speed {
  position: absolute; bottom: 18px; left: 50%; transform: translateX(-50%) skewX(-9deg);
  padding: 6px 18px; display: flex; align-items: baseline; gap: 10px;
}
#cat-rally-overlay.cockpit-view .cr-speed { display: none; }
.cr-speed-num { font-size: 40px; font-weight: 900; font-style: italic; line-height: 0.95; }
.cr-speed-gear { padding: 2px 9px; background: #ff6b18; color: #0b0d11; font-size: 18px; font-weight: 900; }
.cr-controls {
  position: absolute; bottom: 18px; right: 18px; pointer-events: auto;
  display: flex; flex-direction: column; align-items: flex-end; gap: 7px;
}
.cr-btn-row { display: flex; flex-wrap: wrap; gap: 6px; justify-content: flex-end; }
.cr-btn {
  cursor: pointer; padding: 6px 11px; border: 2px solid #0b0d11;
  background: #f5f3ee; color: #0b0d11; box-shadow: 2.5px 2.5px 0 #0b0d11;
  font: 800 12px/1.1 system-ui, sans-serif; transform: skewX(-8deg);
}
.cr-btn:hover { background: #ff6b18; color: #0b0d11; }
.cr-btn.primary { background: #ff6b18; color: #0b0d11; }
.cr-btn.exit { background: #1c2836; color: #f5f3ee; border-color: #f5f3ee; }
.cr-hints { font-size: 11px; font-weight: 700; color: #e2e8f0; text-shadow: 1px 1px 0 #0b0d11; }
`;
  document.head.append(st);
}

function drawMinimap(ctx, track, physics) {
  if (!ctx) return;
  const W = ctx.canvas.width;
  const H = ctx.canvas.height;
  const cx = W * 0.5;
  const cy = H * 0.5;
  ctx.clearRect(0, 0, W, H);
  ctx.fillStyle = "#121a24";
  ctx.fillRect(0, 0, W, H);

  ctx.save();
  ctx.translate(cx, cy);
  // Rotate minimap so car heading points UP
  ctx.rotate(physics.yaw - Math.PI);
  const scale = 1.15;

  // Draw Cat Island buildings
  ctx.fillStyle = "rgba(148, 163, 184, 0.28)";
  for (const b of track.buildings) {
    const bx = (b.minX - physics.pos[0]) * scale;
    const bz = (b.minZ - physics.pos[2]) * scale;
    const bw = (b.maxX - b.minX) * scale;
    const bh = (b.maxZ - b.minZ) * scale;
    ctx.fillRect(bx, bz, bw, bh);
  }

  // Draw rally circuit spline
  ctx.beginPath();
  for (let i = 0; i < track.points.length; i += 2) {
    const px = (track.points[i][0] - physics.pos[0]) * scale;
    const pz = (track.points[i][1] - physics.pos[2]) * scale;
    if (i === 0) ctx.moveTo(px, pz);
    else ctx.lineTo(px, pz);
  }
  ctx.closePath();
  ctx.strokeStyle = physics.mode === "rally" ? "#ff6b18" : "rgba(255, 107, 24, 0.45)";
  ctx.lineWidth = 3.5;
  ctx.stroke();
  ctx.restore();

  // Car marker at center pointing UP
  ctx.fillStyle = "#38bdf8";
  ctx.beginPath();
  ctx.moveTo(cx, cy - 8);
  ctx.lineTo(cx - 5.5, cy + 6);
  ctx.lineTo(cx + 5.5, cy + 6);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = "#ffffff";
  ctx.lineWidth = 1.5;
  ctx.stroke();
}

// ============================================================================
// DESKTOP 3D RALLY CONTROLLER
// ============================================================================
export function createDesktopRally(getSource, onLaunchClick = null) {
  ensureDesktopStyles();

  let active = false;
  let viewMode = "cockpit"; // "cockpit" | "topdown" | "chase"
  let rafId = 0;
  let lastTime = 0;
  let renderer = null;
  let camera = null;
  let world = null;
  let worldRoot = null;
  let cockpit = null;
  let audio = null;
  let track = null;
  let physics = null;
  let smoothChaseYaw = 0;
  const keys = new Set();

  // Launch button on Cat Island desktop page
  const launchBtn = document.createElement("button");
  launchBtn.id = "cat-rally-launch";
  launchBtn.type = "button";
  launchBtn.textContent = "🏎️ 猫岛飞车";
  launchBtn.title = "第一人称雨夜拉力 / 自由逛岛飞车";
  launchBtn.hidden = true;

  // Fullscreen overlay + HUD
  const overlay = document.createElement("div");
  overlay.id = "cat-rally-overlay";
  overlay.innerHTML = `
    <canvas id="cat-rally-canvas"></canvas>
    <div class="cr-hud">
      <div class="cr-box cr-drift">
        <div class="cr-drift-lbl">✦ 猫岛漂移分 · <span id="cr-lap">第 1 圈</span></div>
        <div class="cr-drift-val" id="cr-drift-val">0</div>
        <div class="cr-drift-sub" id="cr-drift-sub">自动巡航中 · 按 WASD 接管</div>
      </div>
      <div class="cr-pace" id="cr-pace" data-sev="fast">
        <span class="cr-pace-badge" id="cr-pace-dist">50m</span>
        <div>
          <div class="cr-pace-main" id="cr-pace-label">全油直道</div>
          <div class="cr-pace-mod" id="cr-pace-mod">保持线路</div>
        </div>
      </div>
      <div class="cr-box cr-boost">
        <div class="cr-drift-lbl">⚡ 氮气 BOOST · <span id="cr-boost-pct">100%</span></div>
        <div class="cr-boost-bar"><div class="cr-boost-fill" id="cr-boost-fill"></div></div>
      </div>
      <div class="cr-map-wrap">
        <div class="cr-map-ring"><canvas id="cr-minimap" width="132" height="132"></canvas></div>
        <div class="cr-map-tag" id="cr-landmark">猫岛北大道</div>
      </div>
      <div class="cr-box cr-speed">
        <span class="cr-speed-gear" id="cr-gear">3</span>
        <span class="cr-speed-num" id="cr-speed">0</span>
        <span style="font-size:12px;font-weight:900;color:#ff6b18">KM/H</span>
      </div>
      <div class="cr-controls">
        <div class="cr-hints">WASD 驾驶 · SPACE 漂移 · SHIFT 氮气 · V 切视角 · M 环岛/自由 · T 雨夜/晴朗 · ESC 返回</div>
        <div class="cr-btn-row">
          <button class="cr-btn primary" id="cr-mode-btn">环岛拉力</button>
          <button class="cr-btn" id="cr-view-btn">第一人称座舱</button>
          <button class="cr-btn" id="cr-weather-btn">雨夜</button>
          <button class="cr-btn" id="cr-audio-btn">🔊 声浪</button>
          <button class="cr-btn exit" id="cr-exit-btn">返回猫岛</button>
        </div>
      </div>
    </div>
  `;

  const q = (id) => overlay.querySelector("#" + id);
  const canvas = q("cat-rally-canvas");
  const minimapCtx = q("cr-minimap").getContext("2d");

  const eyeScratch = new Vector3();
  const lookScratch = new Vector3();
  const upScratch = new Vector3(0, 1, 0);

  function syncButtons() {
    if (!physics) return;
    overlay.classList.toggle("cockpit-view", viewMode === "cockpit");
    q("cr-mode-btn").textContent = physics.mode === "rally" ? "模式：环岛拉力" : "模式：自由逛岛";
    q("cr-view-btn").textContent =
      viewMode === "cockpit" ? "视角：第一人称座舱" : viewMode === "topdown" ? "视角：上帝俯视" : "视角：车外追尾";
    q("cr-weather-btn").textContent = physics.weather === "rain" ? "天气：雨夜" : "天气：晴朗";
    q("cr-audio-btn").textContent = audio?.muted ? "🔇 静音" : "🔊 声浪";
    if (world) {
      const rain = physics.weather === "rain";
      world.background = rain ? SKY_RAIN : SKY_CLEAR;
      world.fog = new FogExp2(rain ? 0x1b2738 : 0x99bddb, rain ? 0.0082 : 0.0030);
    }
  }

  function toggleMode() {
    if (!physics) return;
    physics.setMode(physics.mode === "rally" ? "freeroam" : "rally");
    syncButtons();
  }

  function toggleView() {
    const order = ["cockpit", "topdown", "chase"];
    viewMode = order[(order.indexOf(viewMode) + 1) % order.length];
    syncButtons();
  }

  function toggleWeather() {
    if (!physics) return;
    physics.setWeather(physics.weather === "rain" ? "clear" : "rain");
    syncButtons();
  }

  function toggleAudio() {
    if (!audio) return;
    audio.setMuted(!audio.muted);
    syncButtons();
  }

  function onKeyDown(e) {
    if (!active) return;
    const code = e.code;
    keys.add(code);
    if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "Space"].includes(code)) e.preventDefault();
    if (code === "KeyV") toggleView();
    else if (code === "KeyM") toggleMode();
    else if (code === "KeyT") toggleWeather();
    else if (code === "Escape") close();
  }

  function onKeyUp(e) {
    keys.delete(e.code);
  }

  function onResize() {
    if (!renderer || !camera || !active) return;
    const w = window.innerWidth;
    const h = window.innerHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / Math.max(1, h);
    camera.updateProjectionMatrix();
  }

  function readKeyboardInput() {
    const left = keys.has("KeyA") || keys.has("ArrowLeft") ? 1 : 0;
    const right = keys.has("KeyD") || keys.has("ArrowRight") ? 1 : 0;
    return {
      steer: right - left,
      throttle: keys.has("KeyW") || keys.has("ArrowUp") ? 1 : 0,
      brake: keys.has("KeyS") || keys.has("ArrowDown") ? 1 : 0,
      handbrake: keys.has("Space"),
      boost: keys.has("ShiftLeft") || keys.has("ShiftRight"),
    };
  }

  function frame(now) {
    if (!active) return;
    rafId = window.requestAnimationFrame(frame);
    const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) * 0.001));
    lastTime = now;

    const src = getSource();
    if (!src?.scene || !renderer || !world || !cockpit || !physics) return;

    physics.step(dt, readKeyboardInput());
    cockpit.root.position.set(physics.pos[0], physics.pos[1], physics.pos[2]);
    cockpit.root.rotation.set(0, physics.yaw, 0);
    cockpit.root.updateMatrixWorld(true);

    const isCockpit = viewMode === "cockpit";
    cockpit.update(physics, dt, { isCockpit, isXr: false, comfortVignette: false });
    audio?.update(physics, { isCockpit, voice: false });

    // Update camera
    if (isCockpit) {
      const speedFrac = Math.min(1, physics.speed / 34);
      const targetFov = 70 + speedFrac * 5 + (physics.boosting ? 5 : 0);
      camera.fov += (targetFov - camera.fov) * Math.min(1, dt * 6);
      camera.near = 0.05;
      camera.updateProjectionMatrix();

      eyeScratch.copy(cockpit.driverEyeLocal);
      eyeScratch.x += Math.max(-0.02, Math.min(0.02, -physics.driftAngle * 0.03));
      eyeScratch.y += physics.suspBounce * 0.45;
      cockpit.root.localToWorld(eyeScratch);
      camera.position.copy(eyeScratch);

      // Apex look-into-turn anticipation
      lookScratch.set(
        cockpit.driverEyeLocal.x - physics.steerInput * 0.9 - physics.driftAngle * 1.6,
        cockpit.driverEyeLocal.y - 0.14,
        12.0
      );
      cockpit.root.localToWorld(lookScratch);
      camera.up.copy(upScratch);
      camera.lookAt(lookScratch);
    } else if (viewMode === "topdown") {
      // God's-eye elevated isometric/top-down follow camera (Art of Rally style!)
      let dy = physics.headingYaw - smoothChaseYaw;
      while (dy > Math.PI) dy -= Math.PI * 2;
      while (dy < -Math.PI) dy += Math.PI * 2;
      smoothChaseYaw += dy * Math.min(1, dt * 4.5);
      const sy = Math.sin(smoothChaseYaw);
      const cy = Math.cos(smoothChaseYaw);
      camera.fov += (52 - camera.fov) * Math.min(1, dt * 6);
      camera.near = 0.5;
      camera.updateProjectionMatrix();
      camera.position.set(physics.pos[0] - sy * 12.5, physics.pos[1] + 18.5, physics.pos[2] - cy * 12.5);
      camera.up.copy(upScratch);
      camera.lookAt(physics.pos[0] + sy * 4.0, physics.pos[1] + 0.6, physics.pos[2] + cy * 4.0);
    } else {
      let dy = physics.headingYaw - smoothChaseYaw;
      while (dy > Math.PI) dy -= Math.PI * 2;
      while (dy < -Math.PI) dy += Math.PI * 2;
      smoothChaseYaw += dy * Math.min(1, dt * 7.5);
      const sy = Math.sin(smoothChaseYaw);
      const cy = Math.cos(smoothChaseYaw);
      const dist = 4.3 + (physics.boosting ? 0.55 : 0);
      camera.fov += (60 + (physics.boosting ? 6 : 0) - camera.fov) * Math.min(1, dt * 6);
      camera.near = 0.2;
      camera.updateProjectionMatrix();
      let camX = physics.pos[0] - sy * dist;
      let camZ = physics.pos[2] - cy * dist;
      // Prevent chase camera from clipping inside Cat Island buildings
      const safeCam = track.resolveFreeRoamCollision(camX, camZ, 0, 0, 0.85);
      camX = safeCam.x;
      camZ = safeCam.z;
      camera.position.set(camX, physics.pos[1] + 2.45, camZ);
      camera.up.copy(upScratch);
      camera.lookAt(physics.pos[0] + sy * 10, physics.pos[1] + 1.0, physics.pos[2] + cy * 10);
    }

    // Borrow Cat Island scene for this frame & restore cleanly in finally (exact spatial.js pattern)
    const s = src.scene;
    const prevParent = s.parent;
    const lights = [];
    s.traverseVisible((l) => {
      if (l.isPointLight || l.isSpotLight) {
        lights.push([l, l.intensity, l.distance]);
        l.intensity *= WORLD_SCALE ** l.decay;
        l.distance *= WORLD_SCALE;
      }
    });
    worldRoot.add(s);
    try {
      renderer.render(world, camera);
    } finally {
      worldRoot.remove(s);
      if (prevParent) prevParent.add(s);
      for (const [l, intensity, distance] of lights) {
        l.intensity = intensity;
        l.distance = distance;
      }
      s.updateMatrixWorld(true);
    }

    // Update desktop HUD
    const tel = physics.getTelemetry();
    q("cr-drift-val").textContent = tel.driftScore.toLocaleString();
    q("cr-lap").textContent = tel.mode === "rally" ? `第 ${tel.laps + 1} 圈` : "自由漫游";
    q("cr-drift-sub").textContent = tel.autoDemo
      ? "自动巡航中 · 按 WASD 接管"
      : tel.drifting
      ? `漂移连击 x${tel.driftCombo.toFixed(1)} (+${tel.driftBank})`
      : `当前位置 · ${tel.landmark?.name || "猫岛"}`;
    q("cr-speed").textContent = String(tel.kmh);
    q("cr-gear").textContent = tel.gear;
    q("cr-boost-pct").textContent = `${tel.boost}%`;
    q("cr-boost-fill").style.width = `${tel.boost}%`;
    q("cr-landmark").textContent = `${tel.mode === "rally" ? "环岛拉力" : "自由逛岛"} · ${tel.landmark?.name || "猫岛"}`;
    const paceEl = q("cr-pace");
    paceEl.dataset.sev = tel.paceNote?.severity || "fast";
    q("cr-pace-dist").textContent = `${tel.paceNote?.dist || 0}m`;
    q("cr-pace-label").textContent = tel.paceNote?.label || "直道";
    q("cr-pace-mod").textContent = tel.paceNote?.mod || "";
    drawMinimap(minimapCtx, track, physics);
  }

  function open(initialMode = "rally") {
    const src = getSource();
    if (active || !src?.scene) return false;
    active = true;
    keys.clear();
    track = new RallyTrack(WORLD_SCALE);
    physics = new RallyPhysics(track);
    physics.setMode(initialMode);
    smoothChaseYaw = physics.yaw;

    renderer = new WebGLRenderer({ canvas, antialias: true, powerPreference: "high-performance" });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.toneMapping = src.renderer.toneMapping;
    renderer.toneMappingExposure = src.renderer.toneMappingExposure;
    renderer.outputColorSpace = src.renderer.outputColorSpace;

    camera = new PerspectiveCamera(70, window.innerWidth / Math.max(1, window.innerHeight), 0.05, 260);
    world = new Scene();
    world.environment = src.scene.environment;
    worldRoot = new Group();
    worldRoot.scale.setScalar(WORLD_SCALE);
    world.add(worldRoot);
    world.add(new HemisphereLight(0xcfe4ff, 0x263240, 1.35));

    cockpit = createRallyCockpit();
    world.add(cockpit.root);
    audio = createRallyAudio();
    audio.start();

    overlay.classList.add("open");
    launchBtn.hidden = true;
    onResize();
    syncButtons();

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("keyup", onKeyUp);
    window.addEventListener("resize", onResize);
    lastTime = performance.now();
    rafId = window.requestAnimationFrame(frame);
    return true;
  }

  function close() {
    if (!active) return;
    active = false;
    window.cancelAnimationFrame(rafId);
    window.removeEventListener("keydown", onKeyDown);
    window.removeEventListener("keyup", onKeyUp);
    window.removeEventListener("resize", onResize);
    keys.clear();
    overlay.classList.remove("open");
    launchBtn.hidden = false;

    audio?.dispose();
    audio = null;
    cockpit?.dispose();
    cockpit = null;
    renderer?.dispose();
    renderer = null;
    world = null;
    worldRoot = null;
    camera = null;
  }

  q("cr-mode-btn").onclick = toggleMode;
  q("cr-view-btn").onclick = toggleView;
  q("cr-weather-btn").onclick = toggleWeather;
  q("cr-audio-btn").onclick = toggleAudio;
  q("cr-exit-btn").onclick = close;
  launchBtn.onclick = () => {
    if (onLaunchClick && onLaunchClick()) return;
    open("rally");
  };

  function mount() {
    if (!launchBtn.isConnected) document.body.append(launchBtn, overlay);
  }

  return {
    mount,
    showButton(v) {
      launchBtn.hidden = !v || active;
    },
    open,
    close,
    setMode(m) {
      physics?.setMode(m);
      syncButtons();
    },
    setView(v) {
      if (v === "cockpit" || v === "topdown" || v === "chase") {
        viewMode = v;
        syncButtons();
      }
    },
    setWeather(w) {
      physics?.setWeather(w);
      syncButtons();
    },
    get active() {
      return active;
    },
    get state() {
      return physics ? { active, view: viewMode, ...physics.getTelemetry() } : { active: false };
    },
  };
}

// Smooth MR <-> Full VR Horizon-Rising Immersion Gradient Dome Shader.
// In alpha-blend MR, outputs premultiplied alpha (rgb * a, a) with NoBlending so
// immersion=0 is 100% real-room MR passthrough, immersion=0.55 is a soft misty
// horizon-to-zenith MR/VR crossfade, and immersion=1.0 is 100% opaque Full VR!
const IMMERSION_DOME_VS = /* glsl */ `
varying vec3 vDir;
void main() {
  vDir = normalize(position);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

const IMMERSION_DOME_FS = /* glsl */ `
precision mediump float;
varying vec3 vDir;
uniform float uImmersion;
uniform float uRain;
uniform float uTime;
void main() {
  float elev = clamp(vDir.y, -0.25, 1.0);
  // Rainy twilight vs crisp clear sky gradient
  vec3 rainHoriz = vec3(0.14, 0.21, 0.30);
  vec3 rainZenith = vec3(0.035, 0.062, 0.105);
  vec3 clearHoriz = vec3(0.62, 0.78, 0.90);
  vec3 clearZenith = vec3(0.18, 0.42, 0.72);
  vec3 horiz = mix(clearHoriz, rainHoriz, uRain);
  vec3 zenith = mix(clearZenith, rainZenith, uRain);

  float hT = smoothstep(-0.08, 0.65, elev);
  vec3 sky = mix(horiz, zenith, hT);
  // Subtle distant Cat Island city-glow band along horizon in rain/night
  float cityGlow = exp(-abs(elev - 0.03) * 14.0) * (0.20 + 0.05 * sin(vDir.x * 6.0 + uTime * 0.4));
  sky += mix(vec3(0.22, 0.24, 0.26), vec3(0.36, 0.22, 0.14), uRain) * cityGlow;

  // Horizon-up smooth immersion curtain: as uImmersion glides 0 -> 1, the virtual sky
  // rises seamlessly from the street horizon up over the zenith into 100% opaque VR.
  float curtain = smoothstep(uImmersion * 1.45 - 0.45, uImmersion * 1.45 + 0.05, clamp(elev, 0.0, 1.0));
  float alpha = clamp((1.0 - curtain) * smoothstep(0.0, 0.08, uImmersion), 0.0, 1.0);
  if (uImmersion >= 0.995) alpha = 1.0;
  // Premultiplied alpha for alpha-blend XR compositor
  gl_FragColor = vec4(sky * alpha, alpha);
}
`;

// ============================================================================
// PICO WEBXR (MR & VR) SEAMLESS SANDBOX <-> 1:1 COCKPIT RALLY CONTROLLER
// ============================================================================
export function createXrRally(world, isArMode) {
  const track = new RallyTrack(WORLD_SCALE);
  const physics = new RallyPhysics(track);
  const cockpit = createRallyCockpit();
  const audio = createRallyAudio();
  const handWheel = createHandSteeringWheel();
  let lastHandState = { active: false, handsOnWheel: 0, leftGripping: false, rightGripping: false, handbrake: false };

  const rig = new Group();
  rig.name = "xr-rally-rig";
  rig.visible = false;
  rig.add(cockpit.root);
  rig.add(cockpit.handGizmo);
  rig.add(new HemisphereLight(0xcfe4ff, 0x263240, 1.35));
  world.add(rig);

  // Smooth MR <-> Full VR 360-degree Immersion Gradient Sky Dome
  const domeGeo = new SphereGeometry(98, 24, 16);
  const domeMat = new ShaderMaterial({
    vertexShader: IMMERSION_DOME_VS,
    fragmentShader: IMMERSION_DOME_FS,
    side: BackSide,
    depthTest: false,
    depthWrite: false,
    toneMapped: false,
    blending: NoBlending,
    uniforms: {
      uImmersion: { value: isArMode ? 0.0 : 1.0 },
      uRain: { value: 1.0 },
      uTime: { value: 0.0 },
    },
  });
  const immersionDome = new Mesh(domeGeo, domeMat);
  immersionDome.name = "xr-rally-immersion-dome";
  immersionDome.frustumCulled = false;
  immersionDome.renderOrder = -10000;
  immersionDome.visible = false;
  rig.add(immersionDome);

  // World container for 1:1 scaled Cat Island moving around the Horizon-Locked cockpit
  const cityWorldGroup = new Group();
  cityWorldGroup.name = "xr-rally-world-pivot";
  const cityScaleGroup = new Group();
  cityScaleGroup.scale.setScalar(WORLD_SCALE);
  cityWorldGroup.add(cityScaleGroup);
  rig.add(cityWorldGroup);

  // Spatial cockpit dashboard buttons (clean single row at upper windshield header)
  const rallyControls = [];
  const btnGeos = [];
  const btnMats = [];
  const btnTexs = [];

  function makeSpatialBtn(text, x, y, z, action) {
    const c = document.createElement("canvas");
    c.width = 320;
    c.height = 84;
    const ctx = c.getContext("2d");
    const tex = new CanvasTexture(c);
    btnTexs.push(tex);
    function paint(label) {
      ctx.clearRect(0, 0, 320, 84);
      ctx.fillStyle = "rgba(14, 24, 34, 0.92)";
      ctx.beginPath();
      ctx.roundRect(2, 2, 316, 80, 22);
      ctx.fill();
      ctx.strokeStyle = "#ff6b18";
      ctx.lineWidth = 4;
      ctx.stroke();
      ctx.fillStyle = "#ffefd3";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.font = "700 32px sans-serif";
      ctx.fillText(label, 160, 44, 296);
      tex.needsUpdate = true;
    }
    paint(text);
    const geo = new PlaneGeometry(0.18, 0.048);
    const mat = new MeshBasicMaterial({
      map: tex,
      side: DoubleSide,
      transparent: true,
      depthTest: false,
      depthWrite: false,
    });
    btnGeos.push(geo);
    btnMats.push(mat);
    const mesh = new Mesh(geo, mat);
    mesh.position.set(x, y, z);
    mesh.rotation.y = Math.PI;
    mesh.renderOrder = 10002;
    mesh.userData.fingerButton = true;
    rig.add(mesh);
    const item = { mesh, action, rename: paint };
    rallyControls.push(item);
    return item;
  }

  let phase = "idle"; // "idle" | "entering" | "driving" | "exiting"
  let xrViewMode = "cockpit"; // "cockpit" | "topdown" (God's-eye top-down driving!)
  let smoothTopYaw = 0;
  let transT = 0;
  let comfortVignette = true;
  // Continuous MR <-> Full VR immersion gradient (0 = pure MR passthrough, 0.55 = MR/VR blend, 1 = full VR)
  let immersionTarget = 1.0;
  let immersionCurrent = isArMode ? 0.0 : 1.0;
  let prevBButton = false;
  let lastTime = 0;
  const TOPDOWN_SCALE = 0.048; // 4.8x tabletop scale -> crisp 4.6m rain-soaked Cat Island & 10cm RC rally car!
  const TOPDOWN_CAR_LOCAL = { x: 0.28, y: 0.52, z: 0.94 }; // Comfortable God's-eye look-down spot right in front of player

  // Snapshot of tabletop transform when entering so exit shrinks back seamlessly
  const savedPos = new Vector3();
  const savedQuat = new Quaternion();
  const savedScale = new Vector3(0.01, 0.01, 0.01);
  const targetPos = new Vector3();
  const targetQuat = new Quaternion();
  const targetScale = new Vector3(WORLD_SCALE, WORLD_SCALE, WORLD_SCALE);
  const lerpPos = new Vector3();
  const lerpQuat = new Quaternion();
  const lerpScale = new Vector3();
  const tmpEuler = new Euler(0, 0, 0, "YXZ");
  const tmpEye = new Vector3();
  const tmpOffset = new Vector3();
  const tmpWorldMat = new Matrix4();

  function setView(v) {
    xrViewMode = v === "topdown" ? "topdown" : "cockpit";
    btnView.rename(xrViewMode === "topdown" ? "上帝俯视" : "车内座舱");
    smoothTopYaw = physics.headingYaw;
  }
  const btnView = makeSpatialBtn("车内座舱", 0.74, 1.18, 0.40, () => {
    setView(xrViewMode === "cockpit" ? "topdown" : "cockpit");
  });
  const btnMode = makeSpatialBtn("环岛拉力", 0.54, 1.18, 0.44, () => {
    physics.setMode(physics.mode === "rally" ? "freeroam" : "rally");
    btnMode.rename(physics.mode === "rally" ? "环岛拉力" : "自由逛岛");
  });
  const btnWeather = makeSpatialBtn("雨夜", 0.34, 1.18, 0.46, () => {
    physics.setWeather(physics.weather === "rain" ? "clear" : "rain");
    btnWeather.rename(physics.weather === "rain" ? "雨夜" : "晴朗");
  });
  const btnComfort = makeSpatialBtn("暗角:开", 0.14, 1.18, 0.46, () => {
    comfortVignette = !comfortVignette;
    btnComfort.rename(comfortVignette ? "暗角:开" : "暗角:关");
  });
  const immersionLevels = [
    { val: 1.0, label: "全VR沉浸" },
    { val: 0.55, label: "MR渐变" },
    { val: 0.0, label: "纯MR透视" },
  ];
  function immersionLabel(v) {
    if (v >= 0.85) return "全VR沉浸";
    if (v <= 0.15) return "纯MR透视";
    return `MR渐变 ${Math.round(v * 100)}%`;
  }
  function setImmersion(value) {
    immersionTarget = isArMode ? Math.max(0, Math.min(1, Number(value) || 0)) : 1.0;
    btnSky?.rename(immersionLabel(immersionTarget));
  }
  const btnSky = isArMode
    ? makeSpatialBtn("全VR沉浸", -0.06, 1.18, 0.46, () => {
        const curIdx = immersionLevels.findIndex((lv) => Math.abs(lv.val - immersionTarget) < 0.15);
        const next = immersionLevels[(curIdx + 1) % immersionLevels.length];
        setImmersion(next.val);
      })
    : null;
  makeSpatialBtn("退回沙盘", isArMode ? -0.26 : -0.06, 1.18, 0.42, () => exit());

  function readXrGamepads(session) {
    let steer = 0;
    let throttle = 0;
    let brake = 0;
    let handbrake = false;
    let boost = false;
    let toggleB = false;

    for (const src of session.inputSources) {
      const gp = src.gamepad;
      if (!gp) continue;
      // Thumbstick axes (indices 2,3 on standard xr-standard gamepad, fallback 0,1)
      const axX = gp.axes.length >= 4 ? gp.axes[2] : gp.axes[0] || 0;
      const axY = gp.axes.length >= 4 ? gp.axes[3] : gp.axes[1] || 0;
      if (Math.abs(axX) > Math.abs(steer)) steer = Math.abs(axX) > 0.12 ? axX : 0;

      const triggerVal = gp.buttons[0]?.value || 0;
      const squeezeVal = gp.buttons[1]?.value || 0;
      const btnA = !!gp.buttons[4]?.pressed;
      const btnB = !!gp.buttons[5]?.pressed;

      if (src.handedness === "right") {
        throttle = Math.max(throttle, triggerVal, axY < -0.15 ? -axY : 0);
        if (squeezeVal > 0.5 || btnA) boost = true;
        if (btnB) toggleB = true;
      } else if (src.handedness === "left") {
        brake = Math.max(brake, triggerVal, axY > 0.15 ? axY : 0);
        if (squeezeVal > 0.5 || btnA) handbrake = true;
      } else {
        throttle = Math.max(throttle, triggerVal);
      }
    }

    if (toggleB && !prevBButton) {
      physics.setMode(physics.mode === "rally" ? "freeroam" : "rally");
      btnMode.rename(physics.mode === "rally" ? "环岛拉力" : "自由逛岛");
    }
    prevBButton = toggleB;
    return { steer, throttle, brake, handbrake, boost };
  }

  function enter(viewerPose, tabletopModel, initialMode = "rally", options = {}) {
    if (phase === "entering" || phase === "driving") return;
    const immediate = !!options.immediate;
    const requestedImmersion =
      typeof options.immersion === "number" ? options.immersion : 1.0;

    // Capture tabletop model world matrix before transitioning
    tabletopModel.updateMatrixWorld(true);
    tabletopModel.matrixWorld.decompose(savedPos, savedQuat, savedScale);

    // Anchor Horizon-Locked cockpit right around the player's current eye position & yaw
    if (viewerPose) {
      const t = viewerPose.transform;
      tmpEye.set(t.position.x, t.position.y, t.position.z);
      tmpQuatFromPose(t.orientation, targetQuat);
      tmpEuler.setFromQuaternion(targetQuat, "YXZ");
      // Player looks along -Z in WebXR, cockpit faces +Z -> rotate rig by yaw + PI
      const rigYaw = tmpEuler.y + Math.PI;
      rig.rotation.set(0, rigYaw, 0);
      tmpOffset.copy(cockpit.driverEyeLocal).applyAxisAngle(new Vector3(0, 1, 0), rigYaw);
      rig.position.copy(tmpEye).sub(tmpOffset);
    } else {
      rig.position.set(-cockpit.driverEyeLocal.x, 0.45, -cockpit.driverEyeLocal.z);
      rig.rotation.set(0, Math.PI, 0);
    }
    rig.updateMatrixWorld(true);

    physics.reset();
    handWheel.reset();
    physics.setMode(initialMode);
    setView(options.view === "topdown" ? "topdown" : "cockpit");
    btnMode.rename(physics.mode === "rally" ? "环岛拉力" : "自由逛岛");
    setImmersion(requestedImmersion);
    immersionCurrent = immediate ? immersionTarget : isArMode ? 0.0 : 1.0;
    phase = immediate ? "driving" : "entering";
    transT = immediate ? 1 : 0;
    lastTime = performance.now();
    rig.visible = true;
    immersionDome.visible = true;
    audio.start();
  }

  function tmpQuatFromPose(o, out) {
    out.set(o.x, o.y, o.z, o.w);
  }

  function exit() {
    if (phase === "idle" || phase === "exiting") return;
    phase = "exiting";
    transT = 1;
    audio.stop();
  }

  function step(time, session, frame, space, sourceScene, tabletopModel) {
    if (phase === "idle") return null;
    const dt = Math.min(0.05, Math.max(0.001, (time - lastTime) * 0.001));
    lastTime = time;

    if (phase === "entering") {
      transT = Math.min(1, transT + dt / 0.85);
      if (transT >= 1) phase = "driving";
    } else if (phase === "exiting") {
      transT = Math.max(0, transT - dt / 0.72);
      if (transT <= 0) {
        phase = "idle";
        rig.visible = false;
        immersionDome.visible = false;
        handWheel.reset();
        return null;
      }
    }

    const gpInput = phase === "driving" ? readXrGamepads(session) : {};
    const hwState =
      phase === "driving"
        ? handWheel.sampleXr(session, frame, space, rig, time, xrViewMode)
        : { active: false, gestureType: "none", handsOnWheel: 0 };
    lastHandState = hwState;
    // Merge optical hand-tracking (two-hand wheel OR one-hand air-twist) with controller gamepad
    const input = hwState.active
      ? {
          steer: Math.abs(gpInput.steer || 0) > 0.14 ? gpInput.steer : hwState.steer,
          throttle: Math.max(gpInput.throttle || 0, hwState.throttle),
          brake: Math.max(gpInput.brake || 0, hwState.brake),
          handbrake: !!(gpInput.handbrake || hwState.handbrake),
          boost: !!(gpInput.boost || hwState.boost),
        }
      : gpInput;

    physics.step(dt, input);
    const isCockpitView = xrViewMode === "cockpit";
    cockpit.update(physics, dt, {
      isCockpit: isCockpitView,
      isXr: true,
      comfortVignette: isCockpitView && comfortVignette,
      handWheel: hwState,
    });
    if (phase === "driving") audio.update(physics, { isCockpit: isCockpitView, voice: true });

    // Smoothly glide MR <-> Full VR immersion dome
    const e = easeInOutCubic(transT);
    const goalImm = phase === "exiting" ? (isArMode ? 0.0 : 1.0) : (isArMode ? immersionTarget * e : 1.0);
    immersionCurrent += (goalImm - immersionCurrent) * Math.min(1, dt * 3.8);
    if (Math.abs(goalImm - immersionCurrent) < 0.004) immersionCurrent = goalImm;
    domeMat.uniforms.uImmersion.value = immersionCurrent;
    domeMat.uniforms.uRain.value = physics.weather === "rain" ? 1.0 : 0.0;
    domeMat.uniforms.uTime.value = physics.simTime;
    immersionDome.visible = immersionCurrent > 0.005;

    // Position Cat Island & Car according to active XR view:
    //   - "cockpit": 1:1 full-scale Cat Island rushing around Horizon-Locked cockpit
    //   - "topdown": God's-eye elevated RC view (4.6m glowing Cat Island below gaze, car visibly drifts!)
    let activeWorldScale = WORLD_SCALE;
    if (isCockpitView) {
      cityScaleGroup.scale.setScalar(WORLD_SCALE);
      cockpit.root.position.set(0, 0, 0);
      cockpit.root.rotation.set(0, 0, 0);
      cockpit.root.scale.setScalar(1.0);
      const negYaw = -physics.yaw;
      const cy = Math.cos(negYaw);
      const sy = Math.sin(negYaw);
      const rx = -(physics.pos[0] * cy + physics.pos[2] * sy);
      const rz = -(-physics.pos[0] * sy + physics.pos[2] * cy);
      cityWorldGroup.position.set(rx, -physics.pos[1], rz);
      cityWorldGroup.rotation.set(0, negYaw, 0);
    } else {
      activeWorldScale = TOPDOWN_SCALE;
      const ratio = TOPDOWN_SCALE / WORLD_SCALE;
      let dy = physics.headingYaw - smoothTopYaw;
      while (dy > Math.PI) dy -= Math.PI * 2;
      while (dy < -Math.PI) dy += Math.PI * 2;
      smoothTopYaw += dy * Math.min(1, dt * 5.0);

      cityScaleGroup.scale.setScalar(TOPDOWN_SCALE);
      cockpit.root.position.set(TOPDOWN_CAR_LOCAL.x, TOPDOWN_CAR_LOCAL.y, TOPDOWN_CAR_LOCAL.z);
      cockpit.root.rotation.set(0, physics.yaw - smoothTopYaw, 0);
      cockpit.root.scale.setScalar(ratio);

      const negYaw = -smoothTopYaw;
      const cy = Math.cos(negYaw);
      const sy = Math.sin(negYaw);
      const px = physics.pos[0] * ratio;
      const py = physics.pos[1] * ratio;
      const pz = physics.pos[2] * ratio;
      const rx = -(px * cy + pz * sy);
      const rz = -(-px * sy + pz * cy);
      cityWorldGroup.position.set(TOPDOWN_CAR_LOCAL.x + rx, TOPDOWN_CAR_LOCAL.y - py, TOPDOWN_CAR_LOCAL.z + rz);
      cityWorldGroup.rotation.set(0, negYaw, 0);
    }
    rig.updateMatrixWorld(true);

    // Seamless interpolation between tabletop sandbox (t=0) and active rally view (t=1)
    cockpit.root.visible = e > 0.25;
    for (const c of rallyControls) c.mesh.visible = e > 0.7;

    // In MR alpha-blend, keep framebuffer clear alpha = 0 so immersionDome drives the smooth 0..1 gradient!
    const useOpaqueClear = !isArMode;
    const clearColor = useOpaqueClear ? (physics.weather === "rain" ? SKY_RAIN : SKY_CLEAR) : null;
    const clearAlpha = useOpaqueClear ? 1 : 0;

    if (e >= 0.999) {
      cityScaleGroup.add(sourceScene);
      return {
        attachedTo: cityScaleGroup,
        scaleFactor: activeWorldScale,
        skyColor: clearColor,
        clearAlpha,
        state: {
          active: true,
          phase,
          view: xrViewMode,
          transition: 1,
          immersion: Number(immersionCurrent.toFixed(2)),
          immersionTarget: Number(immersionTarget.toFixed(2)),
          comfortVignette,
          handsOnWheel: lastHandState.handsOnWheel || 0,
          handSteering: !!lastHandState.active,
          gestureType: lastHandState.gestureType || "none",
          ...physics.getTelemetry(),
        },
      };
    }

    // During smooth zoom transition: interpolate sourceScene directly in world coordinates
    tabletopModel.updateMatrixWorld(true);
    tabletopModel.matrixWorld.decompose(savedPos, savedQuat, savedScale);
    cityScaleGroup.updateMatrixWorld(true);
    cityScaleGroup.matrixWorld.decompose(targetPos, targetQuat, targetScale);

    lerpPos.lerpVectors(savedPos, targetPos, e);
    lerpQuat.slerpQuaternions(savedQuat, targetQuat, e);
    lerpScale.lerpVectors(savedScale, targetScale, e);

    tmpWorldMat.compose(lerpPos, lerpQuat, lerpScale);
    sourceScene.matrixAutoUpdate = false;
    sourceScene.matrix.copy(tmpWorldMat);
    world.add(sourceScene);

    return {
      attachedTo: world,
      restoreMatrixAuto: true,
      scaleFactor: lerpScale.x,
      skyColor: clearColor,
      clearAlpha,
      state: {
        active: true,
        phase,
        view: xrViewMode,
        transition: Number(e.toFixed(2)),
        immersion: Number(immersionCurrent.toFixed(2)),
        immersionTarget: Number(immersionTarget.toFixed(2)),
        comfortVignette,
        handsOnWheel: lastHandState.handsOnWheel || 0,
        handSteering: !!lastHandState.active,
        gestureType: lastHandState.gestureType || "none",
        ...physics.getTelemetry(),
      },
    };
  }

  function detach(frameInfo, sourceScene) {
    if (!frameInfo) return;
    frameInfo.attachedTo.remove(sourceScene);
    if (frameInfo.restoreMatrixAuto) {
      sourceScene.matrixAutoUpdate = true;
      sourceScene.position.set(0, 0, 0);
      sourceScene.rotation.set(0, 0, 0);
      sourceScene.scale.set(1, 1, 1);
      sourceScene.updateMatrix();
    }
  }

  function dispose() {
    audio.dispose();
    cockpit.dispose();
    rig.removeFromParent();
    domeGeo.dispose();
    domeMat.dispose();
    for (const g of btnGeos) g.dispose();
    for (const m of btnMats) m.dispose();
    for (const t of btnTexs) t.dispose();
    rallyControls.length = 0;
  }

  return {
    enter,
    exit,
    step,
    detach,
    dispose,
    setImmersion,
    setView,
    setMode(m) {
      physics.setMode(m);
      btnMode.rename(physics.mode === "rally" ? "环岛拉力" : "自由逛岛");
    },
    setWeather(w) {
      physics.setWeather(w);
      btnWeather.rename(physics.weather === "rain" ? "雨夜" : "晴朗");
    },
    controls: rallyControls,
    get active() {
      return phase !== "idle";
    },
    get state() {
      return {
        active: phase !== "idle",
        phase,
        view: xrViewMode,
        immersion: Number(immersionCurrent.toFixed(2)),
        immersionTarget: Number(immersionTarget.toFixed(2)),
        comfortVignette,
        handsOnWheel: lastHandState.handsOnWheel || 0,
        handSteering: !!lastHandState.active,
        gestureType: lastHandState.gestureType || "none",
        ...physics.getTelemetry(),
      };
    },
  };
}
