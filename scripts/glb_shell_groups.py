"""从 room.glb 推导「房间壳体」分组，生成 / 校验 Kotlin 常量。

为什么要分组
    《清空 · MR》的房间 GLB 里，墙板 / 天花板 / 窗框 / 踢脚线 / 窗外景片 与
    挂在墙上的小摆件都挂在同一个 `room` 节点下。壳体透光改造只该让「壳体」变半透明，
    小摆件变半透明会变成一团鬼影。

分组（三类动作）
    TRANSPARENT  墙体系 + 天花板 + 窗框门框 → 改半透明（opacity + BlendingMode.TRANSPARENT）
                 地板 / 里屋地面 也在这里：不透明的地板是一整块没贴图的灰板，
                 会把玩家真实的地板整片盖住，和「透过墙看到真房间」自相矛盾。
    HIDE         窗外景片 + 墙上的平面挂画 → 直接隐藏
    BAKED_BEAMS  烘焙光束 → 始终隐藏，改用窗边实时布光
                 理由：这些是零厚度的平面，墙一透明它们就成了「悬在真实房间里的画」；
                 窗户外面应该直接看到你家的真房间，而不是一张假的室外布景。
    OPAQUE       地毯 / 墙上的小摆件 → 不动

跑法
    python scripts/glb_shell_groups.py           # 打印统计
    python scripts/glb_shell_groups.py --write   # 生成 Kotlin 常量
    python scripts/glb_shell_groups.py --check   # 校验 Kotlin 常量与当前 GLB 是否一致
"""

import json
import os
import struct
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
GLB = ROOT / 'space-pro/app/src/main/assets/models/room.glb'
OUT = ROOT / 'space-pro/app/src/main/java/com/spatialfab/app/game/RoomShellNodes.kt'

# 墙体系：上下墙板、踢脚线、门框、窗框窗棂
TRANSPARENT_MATERIALS = [
    'Material_1',   # 天花板
    'Material_2',   # 上半墙板
    'Material_3',   # 下半墙板
    'Material_0',   # 地板（不透明会整片盖住真实地板）
    'Material_4',   # 里屋地面（同上）
    'Material_5',   # 里屋隔断墙
    'Material_7',   # 踢脚线
    'Material_8',   # 门框 / 窗台
    'Material_9',   # 窗棂
    'Material_12',  # 窗侧框
]
# 零厚度平面装饰：墙透明后必须一起消失
HIDE_MATERIALS = [
    'Material_10',  # 窗外大景片
    'Material_11',  # 窗外小景片
    'Material_13',  # 挂画横杆
    'Material_14',  # 墙面板
    'Material_15',  # 墙上小挂画 1
    'Material_16',  # 墙上小挂画 2
]
# 保持原样
OPAQUE_MATERIALS = [
    'Material_23',  # 地毯
    'Material_6',   # 墙上的小摆件
    'Material_17', 'Material_18', 'Material_19', 'Material_20',
    'Material_21', 'Material_22',
]


def load_gltf(path):
    data = open(path, 'rb').read()
    assert data[:4] == b'glTF', 'not a GLB'
    off = 12
    while off < len(data):
        length, kind = struct.unpack_from('<II', data, off)
        if kind == 0x4E4F534A:  # JSON chunk
            return json.loads(data[off + 8:off + 8 + length].decode('utf-8'))
        off += 8 + length
    raise RuntimeError('no JSON chunk')


def collect():
    g = load_gltf(GLB)
    nodes = g['nodes']
    meshes = g['meshes']
    mats = g['materials']

    parent = {}
    for i, n in enumerate(nodes):
        for c in n.get('children', []):
            parent[c] = i

    def in_room(i):
        j = i
        while j in parent:
            j = parent[j]
            if nodes[j].get('name') == 'room':
                return True
        return False

    groups = {'TRANSPARENT': [], 'HIDE': [], 'BAKED_BEAMS': [], 'OPAQUE': []}
    for i, n in enumerate(nodes):
        if 'mesh' not in n or not in_room(i):
            continue
        prim = meshes[n['mesh']]['primitives'][0]
        mi = prim.get('material')
        name = mats[mi].get('name') if mi is not None else None
        node_name = n.get('name')
        if name in TRANSPARENT_MATERIALS:
            groups['TRANSPARENT'].append(node_name)
        elif name in HIDE_MATERIALS:
            groups['HIDE'].append(node_name)
        elif name == 'Material_25':
            groups['BAKED_BEAMS'].append(node_name)
        elif name in OPAQUE_MATERIALS:
            groups['OPAQUE'].append(node_name)
        else:
            raise RuntimeError('未分类材质 %s（节点 %s）——请补进上面的材质表' % (name, node_name))
    for k in groups:
        groups[k] = sorted(groups[k])
    return groups


def kotlin_set(var, items):
    lines = []
    for i in range(0, len(items), 5):
        lines.append('        ' + ', '.join('"%s"' % x for x in items[i:i + 5]) + ',')
    return '    val %s: Set<String> = setOf(\n%s\n    )\n' % (var, '\n'.join(lines))


TEMPLATE = '''package com.spatialfab.app.game

/**
 * 房间壳体的节点分组——由 `scripts/glb_shell_groups.py` 从 `room.glb` 推导生成，**勿手改**。
 *
 * 生成命令：`python scripts/glb_shell_groups.py --write`
 * 校验命令：`python scripts/glb_shell_groups.py --check`
 *
 * 为什么要分组：room.glb 里墙板 / 天花板 / 窗框 / 踢脚线 / 窗外景片 与挂在墙上的
 * 小摆件都在 `room` 节点下。壳体透光改造只让「壳体」半透明，小摆件必须保持不透明，
 * 否则那些小物件会变成一团鬼影。
 *
 * - TRANSPARENT：墙体系 + 天花板 + 门窗框 → 改半透明，真房间从墙后透进来
 * - HIDE：窗外景片、墙上的平面挂画 → 隐藏，避免透视中出现悬浮的布景片。
 * - BAKED_BEAMS：三片烘焙光束 → 始终隐藏，改用窗边实时布光。
 * - OPAQUE：地毯 / 墙上的小摆件 → 不动
 */
internal object RoomShellNodes {

    /** 墙体系 + 天花板 + 门窗框 + 地板——要改半透明。 */
%s
    /** 零厚度平面装饰。 */
%s
    /** 从窗边穿到地板以下的旧光束片。 */
%s
    /** 保持不透明。 */
%s
    /** 全部需要处理的壳体节点。 */
    val SHELL: Set<String> = TRANSPARENT + HIDE + BAKED_BEAMS
}
'''


def render(groups):
    return TEMPLATE % (
        kotlin_set('TRANSPARENT', groups['TRANSPARENT']),
        kotlin_set('HIDE', groups['HIDE']),
        kotlin_set('BAKED_BEAMS', groups['BAKED_BEAMS']),
        kotlin_set('OPAQUE', groups['OPAQUE']),
    )


def main():
    groups = collect()
    print('=== 分组统计 ===')
    for k in groups:
        print('%-12s %2d 个' % (k, len(groups[k])))

    body = render(groups)
    if '--write' in sys.argv:
        with open(OUT, 'w', encoding='utf-8') as f:
            f.write(body)
        print('written:', OUT)
    elif '--check' in sys.argv:
        current = open(OUT, encoding='utf-8').read() if os.path.exists(OUT) else ''
        if current != body:
            print('MISMATCH: %s 与当前 room.glb 不一致，重跑 --write' % OUT)
            sys.exit(1)
        print('OK: %s 与当前 room.glb 一致' % OUT)


if __name__ == '__main__':
    main()
