"""量《清空》房间 GLB 的真实内部范围：地板平面、天花板高度、家具质心、窗户朝向。

运行时要把镜头放进屋里并正对家具密集的一侧，靠猜坐标已经翻过一次车
（按包围盒 min y 抬 1.77 反而钻到地板底下）。这里把节点矩阵全部乘进去，
输出可以直接抄进 BreathScene.kt 的常数。

    python scripts/room_bounds.py <room.glb>
"""
import json, struct, sys
import numpy as np

d = open(sys.argv[1], 'rb').read()
jl, = struct.unpack('<I', d[12:16])
g = json.loads(d[20:20+jl].decode())
off = 20 + jl
off += (-off) % 4
CT = {5120: np.int8, 5121: np.uint8, 5122: np.int16, 5123: np.uint16, 5125: np.uint32, 5126: np.float32}
NC = {'SCALAR': 1, 'VEC2': 2, 'VEC3': 3, 'VEC4': 4}
nodes = g['nodes']


def acc(i):
    a = g['accessors'][i]
    bv = g['bufferViews'][a['bufferView']]
    dt = CT[a['componentType']]
    return np.frombuffer(d, dtype=dt, count=a['count']*NC[a['type']],
                         offset=off+8+bv['byteOffset']+a.get('byteOffset', 0)).reshape(a['count'], NC[a['type']])


def mat4(n):
    if 'matrix' in n:
        return np.array(n['matrix'], dtype=float).reshape(4, 4, order='F')
    M = np.eye(4)
    if 'rotation' in n:
        x, y, z, w = n['rotation']
        M[:3, :3] = [[1-2*(y*y+z*z), 2*(x*y-z*w), 2*(x*z+y*w)],
                     [2*(x*y+z*w), 1-2*(x*x+z*z), 2*(y*z-x*w)],
                     [2*(x*z-y*w), 2*(y*z+x*w), 1-2*(x*x+y*y)]]
    if 'scale' in n:
        M[:3, :3] *= np.array(n['scale'])
    if 'translation' in n:
        M[:3, 3] = n['translation']
    return M


def world_pts(ni, M=np.eye(4), out=None, path=()):
    n = nodes[ni]
    M = M @ mat4(n)
    name = n.get('name') or ''
    if n.get('mesh') is not None:
        prim = g['meshes'][n['mesh']]['primitives'][0]
        p = acc(prim['attributes']['POSITION']).astype(float)
        wp = (np.c_[p, np.ones(len(p))] @ M.T)[:, :3]
        out.append((('/'.join(path + (name,)) or '#%d' % ni), wp))
    for c in n.get('children', []):
        world_pts(c, M, out, path + (name,))
    return out


roots = g['scenes'][0]['nodes']
pts = []
for r in roots:
    world_pts(r, np.eye(4), pts)
allp = np.vstack([p for _, p in pts])
print('整场景 bbox', np.round(allp.min(0), 2), np.round(allp.max(0), 2))

floor = max(pts, key=lambda t: (np.ptp(t[1][:, 0]) * np.ptp(t[1][:, 2])) if len(t[1]) else 0)
print('最大水平面 %s: x[%.2f,%.2f] y=%.2f z[%.2f,%.2f] 面积 %.1fm²' % (
    floor[0], floor[1][:, 0].min(), floor[1][:, 0].max(), np.median(floor[1][:, 1]),
    floor[1][:, 2].min(), floor[1][:, 2].max(),
    np.ptp(floor[1][:, 0])*np.ptp(floor[1][:, 2])))

furn = [q for name, q in pts if any(seg.startswith(('furniture', 'item')) for seg in name.split('/'))]
if furn:
    F = np.vstack(furn)
    print('家具+物品 %d 个网格, 质心 (%.2f, %.2f, %.2f), bbox %s..%s' % (
        len(furn), F[:, 0].mean(), F[:, 1].mean(), F[:, 2].mean(),
        np.round(F.min(0), 2), np.round(F.max(0), 2)))
for name, p in pts:
    if p[:, 1].max() > 2.5 and np.ptp(p[:, 1]) < 0.6:
        print('高位薄面(疑似天花板) %s: y≈%.2f 水平 x[%.2f,%.2f] z[%.2f,%.2f]' % (
            name, np.median(p[:, 1]), p[:, 0].min(), p[:, 0].max(), p[:, 2].min(), p[:, 2].max()))
        break
emis = []
for mi, m in enumerate(g['materials']):
    e = m.get('emissiveFactor')
    if e and max(e) > 0.3:
        for ni, n in enumerate(nodes):
            if n.get('mesh') == mi:
                M = np.eye(4)
                for r in roots:
                    pass
                emis.append((m.get('name'), ni))
print('自发光材质数', len([m for m in g['materials'] if (m.get('emissiveFactor') or [0])[0] > 0.3 or (m.get('emissiveFactor') or [0, 0, 1])[2] > 0.3]))
blends = [m.get('name') for m in g['materials'] if m.get('alphaMode', 'OPAQUE') != 'OPAQUE']
print('非 OPAQUE 材质', blends[:10], '共', len(blends))
