"""
统计 room.glb 的面数分布：找出真正的大头，别盲目减面。

只读，不导出、不改源文件。
用法：
  "C:/Program Files/Blender Foundation/blender-4.3.0-windows-x64/blender.exe" \
      --background --python scripts/glb_face_audit.py
"""

import bpy
import sys
from collections import defaultdict
from pathlib import Path

# 允许命令行传入：blender --background --python glb_face_audit.py -- <file.glb>
DEFAULT_SRC = str(Path(__file__).resolve().parents[1] / "space-pro/app/src/main/assets/models/room.glb")
argv = sys.argv[sys.argv.index("--") + 1 :] if "--" in sys.argv else []
SRC = argv[0] if argv else DEFAULT_SRC


def tri_count(obj) -> int:
    """三角面数（按 loop 三角化估算）。"""
    try:
        mesh = obj.data
        return sum(max(0, len(poly.vertices) - 2) for poly in mesh.polygons)
    except Exception:
        return 0


bpy.ops.import_scene.gltf(filepath=SRC)

meshes = [o for o in bpy.data.objects if o.type == "MESH"]
stats = []
for o in meshes:
    stats.append((tri_count(o), o.name))

total = sum(t for t, _ in stats)
print("=" * 70)
print(f"mesh 总数: {len(meshes)}   总三角面: {total:,}")
print(f"材质数: {len(bpy.data.materials)}   贴图: {len(bpy.data.images)}")
print("=" * 70)

# 按名字前缀归类
groups = defaultdict(lambda: [0, 0])
for t, n in stats:
    if n.startswith("item:"):
        key = "item:（可拾取遗物）"
    elif n.startswith("crystal"):
        key = "crystal"
    elif any(t in n.lower() for t in ("wooden", "cloth", "tiger", "box")):
        key = "重网格（木盒/布老虎/箱）"
    else:
        key = "家具与场景"
    groups[key][0] += 1
    groups[key][1] += t

print("\n--- 分组 ---")
for k, (cnt, tris) in sorted(groups.items(), key=lambda kv: -kv[1][1]):
    print(f"  {k:26s} {cnt:4d} 个 mesh  {tris:9,} 面  ({tris/max(total,1)*100:5.1f}%)")

print("\n--- 面数 top 20 ---")
for t, n in sorted(stats, reverse=True)[:20]:
    print(f"  {t:9,} 面  {n[:58]}")

# item: 节点数量（代码靠这个命名找遗物，减面/导出必须保住）
items = [n for _, n in stats if n.startswith("item:")]
print(f"\nitem: 前缀 mesh 共 {len(items)} 个 —— 减面与导出必须保留这些名字")
print("  " + ", ".join(sorted(items)[:12]) + (" ..." if len(items) > 12 else ""))
