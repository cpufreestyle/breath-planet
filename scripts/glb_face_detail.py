"""
诊断 room.glb 的结构：那个占 98% 面数的 mesh_uvobj 到底是什么，
以及 32 件遗物各自的真实面数（决定减面策略）。

用法：
  blender --background --python scripts/glb_face_detail.py -- <file.glb>
"""

import bpy
import sys
from collections import defaultdict
from pathlib import Path

argv = sys.argv[sys.argv.index("--") + 1 :] if "--" in sys.argv else []
SRC = (
    argv[0]
    if argv
    else str(Path(__file__).resolve().parents[1] / "space-pro/app/src/main/assets/models/room.glb")
)

bpy.ops.import_scene.gltf(filepath=SRC)


def tri_count(mesh) -> int:
    return sum(max(0, len(p.vertices) - 2) for p in mesh.polygons)


# 所有 mesh 数据块（含被多个对象共享的）
print("=" * 72)
print("--- mesh 数据块 top 8 ---")
blocks = sorted(((tri_count(m), m.name) for m in bpy.data.meshes), reverse=True)
for t, n in blocks[:8]:
    print(f"  {t:9,} 面  {n}")
print(f"  mesh 数据块总数={len(bpy.data.meshes)}  材质={len(bpy.data.materials)}")

# item: 节点（EMPTY 或 MESH）及其子树面数
print("=" * 72)
print("--- item: 遗物节点 ---")
items = []
for obj in bpy.data.objects:
    if not obj.name.startswith("item:"):
        continue
    tris = 0
    if obj.type == "MESH":
        tris = tri_count(obj.data)
    for child in obj.children_recursive:
        if child.type == "MESH":
            tris += tri_count(child.data)
    mats = []
    for child in [obj] + list(obj.children_recursive):
        if child.type == "MESH":
            for slot in child.material_slots:
                if slot.material:
                    mats.append(slot.material.name)
    items.append((tris, obj.name, obj.type, len(set(mats)), obj.dimensions[:]))

items.sort(reverse=True)
total_item = sum(t for t, *_ in items)
print(f"  item: 节点数={len(items)}  合计面数={total_item:,}")
for t, n, ty, nm, dim in items[:12]:
    d = ", ".join(f"{v:.2f}" for v in dim)
    print(f"  {t:8,} 面  {n[:34]:34s} type={ty:6s} 材质{nm:2d} 尺寸[{d}]")

# 全场景包围盒 vs mesh_uvobj 包围盒
print("=" * 72)
heavy = bpy.data.meshes.get("mesh_uvobj")
if heavy:
    users = [o for o in bpy.data.objects if o.type == "MESH" and o.data is heavy]
    print(f"--- mesh_uvobj 被 {len(users)} 个对象使用 ---")
    for o in users[:6]:
        print(f"  对象名={o.name[:50]:50s} 位置={[round(v,2) for v in o.location]}")
        print(f"      尺寸={[round(v,2) for v in o.dimensions]}  材质={[m.name for m in o.data.materials][:3]}")
        print(f"      父级={o.parent.name[:40] if o.parent else None}  隐藏={o.hide_render}")

# 全场景尺寸
xs = []
for o in bpy.data.objects:
    if o.type == "MESH":
        xs.append((o.matrix_world @ o.bound_box[0]).xyz)
        xs.append((o.matrix_world @ o.bound_box[6]).xyz)
if xs:
    mn = [min(p[i] for p in xs) for i in range(3)]
    mx = [max(p[i] for p in xs) for i in range(3)]
    print(f"--- 全场景包围盒 min={[round(v,2) for v in mn]} max={[round(v,2) for v in mx]} ---")
