"""
减面 room.glb：只针对那两个 50 万面的柜内静物（wooden-box / cloth-tiger）。

背景：
  整个房间 510,162 面，其中 499,864 面属于一个巨型 mesh（柜内摆设），
  真正能被玩家交互的 29 件遗物加起来才 6,800 面。
  实测加载耗时 91.7 秒（模拟器），真机再快也不能让玩家干等一分半。

策略：
  - 只对超过阈值的大 mesh 做 decimate，其余原样保留
  - COLLAPSE + 保留 UV：木盒/布老虎是柜内静物，不近看不糊
  - 不 join、不改名、不动层级 —— 代码靠 `item:<name>` 节点名找遗物，必须保住
  - 导出后自动校验：item: 节点数量与面数是否与预期一致

用法：
  blender --background --python scripts/glb_optimize.py -- <in.glb> <out.glb> [ratio]
"""

import bpy
import sys

argv = sys.argv[sys.argv.index("--") + 1 :] if "--" in sys.argv else []
if len(argv) < 2:
    print(__doc__)
    sys.exit(1)

SRC = argv[0]
DST = argv[1]
RATIO = float(argv[2]) if len(argv) > 2 else 0.10
HEAVY_THRESHOLD = 50_000  # 只处理超过这个面数的 mesh


def tri_count(mesh) -> int:
    return sum(max(0, len(p.vertices) - 2) for p in mesh.polygons)


bpy.ops.import_scene.gltf(filepath=SRC)

before_total = sum(tri_count(o.data) for o in bpy.data.objects if o.type == "MESH")
items_before = sorted(o.name for o in bpy.data.objects if o.name.startswith("item:"))
print(f"导入: mesh 对象 {sum(1 for o in bpy.data.objects if o.type=='MESH')} 个，"
      f"三角面 {before_total:,}，item: 节点 {len(items_before)} 个")

# 减面
bpy.ops.object.select_all(action="DESELECT")
changed = []
for obj in list(bpy.data.objects):
    if obj.type != "MESH":
        continue
    mesh = obj.data
    tris = tri_count(mesh)
    if tris < HEAVY_THRESHOLD:
        continue
    bpy.ops.object.select_all(action="DESELECT")
    obj.select_set(True)
    bpy.context.view_layer.objects.active = obj
    mod = obj.modifiers.new(name="opt_decimate", type="DECIMATE")
    mod.ratio = RATIO
    mod.decimate_type = "COLLAPSE"
    bpy.ops.object.modifier_apply(modifier=mod.name)
    after = tri_count(obj.data)
    changed.append((obj.name, tris, after))
    print(f"  减面 {obj.name[:40]:40s} {tris:9,} → {after:8,} 面")

after_total = sum(tri_count(o.data) for o in bpy.data.objects if o.type == "MESH")
print(f"减面后总三角面: {before_total:,} → {after_total:,} "
      f"（降 {(1-after_total/max(before_total,1))*100:.1f}%）")

# 导出
bpy.ops.export_scene.gltf(
    filepath=DST,
    export_format="GLB",
    export_apply=False,
    export_yup=True,
    export_materials="EXPORT",
    export_image_format="AUTO",
    export_texcoords=True,
    export_normals=True,
    export_extras=True,
)
print(f"导出: {DST}")

# 校验：重新导入看 item: 节点是否齐全
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.gltf(filepath=DST)
items_after = sorted(o.name for o in bpy.data.objects if o.name.startswith("item:"))
after_total2 = sum(tri_count(o.data) for o in bpy.data.objects if o.type == "MESH")
print("=" * 64)
print(f"校验: item: 节点 {len(items_after)} 个（导入前 {len(items_before)} 个）"
      f"   总三角面 {after_total2:,}")
missing = set(items_before) - set(items_after)
if missing:
    print(f"❌ 丢失节点: {sorted(missing)}")
else:
    print("✅ 全部 item: 节点保留")
if len(items_after) != len(items_before):
    print("❌ 节点数量不一致")
