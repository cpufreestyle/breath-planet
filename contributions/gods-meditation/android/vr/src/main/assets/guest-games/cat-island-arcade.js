export const entry = new URLSearchParams(location.search);
export const fromIsland = entry.get('island') === '1';

export function islandReturnURL() {
  const url = new URL('/xr/cat-city/index.html', location.href);
  if (url.hostname === 'localhost' && url.port === '18743') url.hostname = '127.0.0.1';
  url.searchParams.set('entry', 'island');
  url.searchParams.set('mode', 'mr');
  url.searchParams.set('guest-return', '1');
  if (entry.get('from') === 'creation') url.searchParams.set('from', 'creation');
  if (entry.get('villa') === '1') url.searchParams.set('villa', '1');
  return url;
}

export function makeIslandEntry({ title, instructions, original, alternate, start }) {
  const shell = document.createElement('section');
  shell.className = 'island-guest-entry';
  shell.innerHTML = `<div><h1></h1><p class="hint"></p><p class="status" role="status"></p><nav>
    <button type="button">在 MR 中开始</button><button type="button">平面游玩</button>
    <a>返回猫岛</a><a>原作在线版</a></nav></div>`;
  const [go, flat] = shell.querySelectorAll('button');
  const [back, online] = shell.querySelectorAll('a');
  const status = shell.querySelector('.status');
  const nav = shell.querySelector('nav');
  shell.querySelector('h1').textContent = title;
  shell.querySelector('.hint').textContent = instructions;
  back.href = islandReturnURL();
  online.href = original;
  if (alternate) {
    const extra = document.createElement('a');
    extra.href = alternate;
    extra.textContent = '在线 V12 高清版';
    nav.append(extra);
  }
  document.body.append(shell);
  const flatBack = document.getElementById('arcade-back');
  flatBack.textContent = '返回猫岛';
  flatBack.onclick = () => location.replace(back.href);
  const reopen = document.createElement('button');
  reopen.className = 'island-guest-reopen';
  reopen.type = 'button';
  reopen.textContent = '打开 MR';
  reopen.hidden = true;
  flatBack.after(reopen);
  reopen.onclick = () => { reopen.hidden = true; shell.hidden = false; go.focus(); };
  flat.onclick = () => { shell.hidden = true; reopen.hidden = false; };
  go.disabled = true;
  flat.disabled = true;
  status.textContent = '正在载入棋盘…';
  go.onclick = async () => {
    go.disabled = true;
    status.textContent = '正在打开透视…';
    try {
      if (!navigator.xr) throw new Error('每次打开猫岛后需在支持透视的头显上使用。');
      await start();
      shell.hidden = true;
    } catch (error) {
      status.textContent = error.message === 'opaque'
        ? '当前会话没有提供真实透视。'
        : '未能打开透视。请确认浏览器在前台并允许 MR，再点一次。';
    } finally {
      go.disabled = false;
    }
  };
  return {
    ready() {
      status.textContent = '';
      go.disabled = false;
      flat.disabled = false;
    },
    resume() {
      shell.hidden = false;
      reopen.hidden = true;
      status.textContent = '已退出透视，可重新进入或返回猫岛。';
      go.focus({ preventScroll: true });
    },
    async leave(session) {
      if (!session) { location.replace(back.href); return; }
      if (session.visibilityState !== 'visible') return;
      try { await session.end(); }
      catch { return; }
      location.replace(back.href);
    }
  };
}

// The first tracked viewer pose sets a level board. It stays put when the user looks away.
export function setWaistBoard(THREE, pose, position, quaternion) {
  const { position: eye, orientation } = pose.transform;
  quaternion.set(orientation.x, orientation.y, orientation.z, orientation.w);
  const forward = new THREE.Vector3(0, 0, -1).applyQuaternion(quaternion).setY(0);
  if (forward.lengthSq() < 0.01) forward.set(0, 0, -1);
  forward.normalize();
  position.set(eye.x, Math.min(1.18, Math.max(0.54, eye.y - 0.52)), eye.z).addScaledVector(forward, 0.96);
  quaternion.setFromAxisAngle(new THREE.Vector3(0, 1, 0), Math.atan2(-forward.x, -forward.z));
}

export function arcadeLabel(THREE, lines, width, height, accent) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = Math.round(512 * height / width);
  const g = canvas.getContext('2d');
  const map = new THREE.CanvasTexture(canvas);
  map.colorSpace = THREE.SRGBColorSpace;
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(width, height), new THREE.MeshBasicMaterial({ map, transparent: true, depthTest: false, depthWrite: false, toneMapped: false }));
  mesh.renderOrder = 12;
  mesh.userData.write = (nextLines) => {
    g.clearRect(0, 0, canvas.width, canvas.height);
    g.beginPath();
    g.roundRect(2, 2, canvas.width - 4, canvas.height - 4, 14);
    g.fillStyle = '#18363c';
    g.fill();
    g.lineWidth = 3;
    g.strokeStyle = accent;
    g.stroke();
    g.fillStyle = '#fff3df';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.font = '600 43px sans-serif';
    nextLines.forEach((line, index) => g.fillText(line, 256, canvas.height * (index + 1) / (nextLines.length + 1), 474));
    map.needsUpdate = true;
  };
  mesh.userData.write(lines);
  return mesh;
}
