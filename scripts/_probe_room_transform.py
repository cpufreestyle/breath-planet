import json, struct

p = 'D:/breath-planet/app/app/src/main/assets/models/room.glb'
d = open(p, 'rb').read()
off = 12
J = None
while off < len(d):
    ln, ty = struct.unpack_from('<II', d, off)
    if ty == 0x4E4F534A:
        J = json.loads(d[off + 8:off + 8 + ln].decode('utf-8'))
        break
    off += 8 + ln

nodes = J['nodes']


def qm(a, b):
    ax, ay, az, aw = a
    bx, by, bz, bw = b
    return (aw * bx + ax * bw + ay * bz - az * by,
            aw * by - ax * bz + ay * bw + az * bx,
            aw * bz + ax * by - ay * bx + az * bw,
            aw * bw - ax * bx - ay * by - az * bz)


def qrot(q, v):
    x, y, z, w = q
    vx, vy, vz = v
    ix = w * vx + y * vz - z * vy
    iy = w * vy + z * vx - x * vz
    iz = w * vz + x * vy - y * vx
    iw = -x * vx - y * vy - z * vz
    return (ix * w + iw * -x + iy * -z - iz * -y,
            iy * w + iw * -y + iz * -x - ix * -z,
            iz * w + iw * -z + ix * -y - iy * -x)


def walk(i, T=(0.0, 0.0, 0.0), R=(0.0, 0.0, 0.0, 1.0), S=(1.0, 1.0, 1.0), depth=0, maxd=2):
    n = nodes[i]
    lt = n.get('translation', [0, 0, 0])
    lr = n.get('rotation', [0, 0, 0, 1])
    ls = n.get('scale', [1, 1, 1])
    rl = qrot(R, lt)
    T2 = tuple(T[k] + S[k] * rl[k] for k in range(3))
    R2 = qm(R, lr)
    S2 = tuple(S[k] * ls[k] for k in range(3))
    tag = ''
    if 'mesh' in n:
        tag = ' [mesh]'
    print('  ' * depth + f"{i} {n.get('name')}{tag} T={[round(v, 3) for v in T2]} S={[round(v, 2) for v in S2]}")
    if depth < maxd:
        for c in n.get('children', []):
            walk(c, T2, R2, S2, depth + 1, maxd)


for r in J['scenes'][0]['nodes']:
    walk(r, maxd=2)

# item node world positions
parent = {}
for i, n in enumerate(nodes):
    for c in n.get('children', []):
        parent[c] = i


def chain(i):
    out = []
    while i in parent:
        i = parent[i]
        out.append(nodes[i].get('name'))
    return out


items = [(i, n) for i, n in enumerate(nodes) if n.get('name', '').startswith('item:')]
print()
print('item parents sample:')
for i, n in items[:8]:
    print('  ', n.get('name'), '<-', chain(i))
