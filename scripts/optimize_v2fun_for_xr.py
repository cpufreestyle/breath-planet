"""Batch-decimate and align V2Fun GLBs from qingkong for PICO Space Pro (XR).

Reads the 12 V2Fun GLBs from D:/v2fun-ai-3d/qingkong/assembly/public/models/,
cleans outlier loose islands (e.g. thimble), applies the Three.js Y-up
orientation/origin alignment used in qingkong & breath-planet room.glb,
decimates geometry to mobile-XR face budgets, downscales baseColor textures
to JPEG, strips metallicRoughness textures (sets metalness=0.06, roughness=0.85
to avoid dark PBR metals without IBL), and exports lightweight GLBs into
app/app/src/main/assets/models/v2fun/.

Usage:
  D:/blender-4.3.0-windows-x64/blender-4.3.0-windows-x64/blender.exe ^
      --background --python scripts/optimize_v2fun_for_xr.py
"""

import math
import os
import bpy
import bmesh
from mathutils import Euler, Matrix, Vector

SRC_DIR = r"D:/v2fun-ai-3d/qingkong/assembly/public/models"
OUT_DIR = r"D:/breath-planet/app/app/src/main/assets/models/v2fun"

# glTF Y-up <-> Blender Z-up basis change:
# glTF (x, y, z) -> Blender (x, -z, y)
G2B = Matrix((
    (1.0, 0.0, 0.0, 0.0),
    (0.0, 0.0, -1.0, 0.0),
    (0.0, 1.0, 0.0, 0.0),
    (0.0, 0.0, 0.0, 1.0),
))
B2G = G2B.inverted()

# (id, filename, targetMaxDim_m, gltfEulerXYZ, alignMode, targetFaces, texMaxSide, extraOpts)
# alignMode matches room.glb item:* local origins:
#   "bottom"        -> center X/Z = 0, min Y = 0
#   "center"        -> center X/Y/Z = 0
#   ("center_y", y) -> center X/Z = 0, center Y = y
#   ("bottom_y", y) -> center X/Z = 0, min Y = y
ITEMS = [
    ("radio",        "radio-1972.glb",        0.42,  (0.0, 0.0, 0.0),            "bottom",             10000, 768, {}),
    ("shoes-his",    "shoes-his-2011.glb",    0.27,  (0.0, math.pi / 2, 0.0),    "bottom",              6000, 512, {"pair": True}),
    ("wall-clock",   "wall-clock-1989.glb",   0.46,  (-math.pi / 2, 0.0, 0.0),   ("center_y", -0.021), 10000, 768, {}),
    ("glasses-read", "glasses-read-1996.glb", 0.16,  (math.pi / 2, 0.0, 0.0),    ("bottom_y", -0.032),  6000, 512, {}),
    ("mug-award",    "mug-award-1978.glb",    0.095, (0.0, 0.0, 0.0),            "bottom",              7000, 512, {}),
    ("lamp-oil",     "lamp-oil-1955.glb",     0.32,  (0.0, 0.0, 0.0),            "bottom",              9000, 512, {}),
    ("suitcase",     "suitcase-1972.glb",     0.55,  (0.0, 0.0, 0.0),            "bottom",              9000, 768, {}),
    ("medal",        "medal-1983.glb",        0.15,  (-math.pi / 2, 0.0, 0.0),   ("center_y", 0.0275),  6000, 512, {}),
    ("shirt-his",    "shirt-his-2003.glb",    0.62,  (0.0, 0.0, math.pi / 2),    ("center_y", -0.2775), 9000, 512, {}),
    # Three standalone relics replacing crystal_0/1/2:
    ("key-brass",    "key-brass-1975.glb",    0.11,  (math.pi / 2, 0.0, 0.0),    "bottom",              5000, 512, {}),
    ("watch-his",    "watch-his-2011.glb",    0.22,  (0.0, 0.0, 0.0),            "bottom",              6000, 512, {}),
    ("thimble",      "thimble-1965.glb",      0.055, (0.0, 0.0, 0.0),            "bottom",              4000, 512, {"clean_outliers": True}),
]


def tri_count(mesh) -> int:
    return sum(max(0, len(p.vertices) - 2) for p in mesh.polygons)


def clean_stray_islands(obj, keep_ratio=0.05):
    """Drop tiny disconnected vertex islands (fixes AI outlier vertices like thimble)."""
    bm = bmesh.new()
    bm.from_mesh(obj.data)
    bm.verts.ensure_lookup_table()
    visited = set()
    islands = []
    for v in bm.verts:
        if v.index in visited:
            continue
        stack = [v]
        comp = []
        visited.add(v.index)
        while stack:
            cur = stack.pop()
            comp.append(cur)
            for e in cur.link_edges:
                nxt = e.other_vert(cur)
                if nxt.index not in visited:
                    visited.add(nxt.index)
                    stack.append(nxt)
        islands.append(comp)
    if len(islands) <= 1:
        bm.free()
        return
    max_len = max(len(c) for c in islands)
    to_del = []
    for c in islands:
        if len(c) < max_len * keep_ratio:
            to_del.extend(c)
    if to_del:
        bmesh.ops.delete(bm, geom=to_del, context="VERTS")
        bm.to_mesh(obj.data)
        obj.data.update()
        print(f"    stripped {len(to_del)} stray verts across {len(islands)} islands")
    bm.free()


def join_all_meshes():
    meshes = [o for o in bpy.data.objects if o.type == "MESH"]
    assert meshes, "No mesh objects found"
    bpy.ops.object.select_all(action="DESELECT")
    for o in meshes:
        o.select_set(True)
    bpy.context.view_layer.objects.active = meshes[0]
    bpy.ops.object.transform_apply(location=True, rotation=True, scale=True)
    if len(meshes) > 1:
        bpy.ops.object.join()
    obj = bpy.context.view_layer.objects.active
    # Unparent so world == local
    if obj.parent:
        mat = obj.matrix_world.copy()
        obj.parent = None
        obj.matrix_world = mat
        bpy.ops.object.transform_apply(location=True, rotation=True, scale=True)
    return obj


def world_bounds_blender(obj):
    xs = [v.co.x for v in obj.data.vertices]
    ys = [v.co.y for v in obj.data.vertices]
    zs = [v.co.z for v in obj.data.vertices]
    return Vector((min(xs), min(ys), min(zs))), Vector((max(xs), max(ys), max(zs)))


def process_item(item_id, filename, target_max_dim, gltf_euler, align_mode, target_faces, tex_max, extra):
    src = os.path.join(SRC_DIR, filename)
    dst = os.path.join(OUT_DIR, f"{item_id}.glb")
    bpy.ops.wm.read_factory_settings(use_empty=True)
    bpy.ops.import_scene.gltf(filepath=src)

    obj = join_all_meshes()
    orig_tris = tri_count(obj.data)

    if extra.get("clean_outliers"):
        clean_stray_islands(obj)

    # Apply glTF-space rotation (converted to Blender Z-up)
    if any(abs(a) > 1e-6 for a in gltf_euler):
        r_gltf = Euler(gltf_euler, "XYZ").to_matrix().to_4x4()
        r_bl = G2B @ r_gltf @ B2G
        obj.matrix_world = r_bl @ obj.matrix_world
        bpy.ops.object.select_all(action="DESELECT")
        obj.select_set(True)
        bpy.context.view_layer.objects.active = obj
        bpy.ops.object.transform_apply(location=True, rotation=True, scale=True)

    # Decimate geometry
    cur_tris = tri_count(obj.data)
    if cur_tris > target_faces:
        mod = obj.modifiers.new(name="xr_decimate", type="DECIMATE")
        mod.decimate_type = "COLLAPSE"
        mod.ratio = max(0.005, float(target_faces) / float(cur_tris))
        bpy.ops.object.select_all(action="DESELECT")
        obj.select_set(True)
        bpy.context.view_layer.objects.active = obj
        bpy.ops.object.modifier_apply(modifier=mod.name)

    # Scale to target_max_dim (meters)
    bmin, bmax = world_bounds_blender(obj)
    size = bmax - bmin
    max_dim = max(size.x, size.y, size.z)
    scale = target_max_dim / max(max_dim, 1e-6)
    obj.scale = (scale, scale, scale)
    bpy.ops.object.select_all(action="DESELECT")
    obj.select_set(True)
    bpy.context.view_layer.objects.active = obj
    bpy.ops.object.transform_apply(location=True, rotation=True, scale=True)

    # Mirror-pair for shoes-his (single shoe -> pair side-by-side along X, facing +Z)
    if extra.get("pair"):
        bmin0, bmax0 = world_bounds_blender(obj)
        c0 = (bmin0 + bmax0) * 0.5
        for v in obj.data.vertices:
            v.co -= c0
        obj.data.update()
        shoe_w = (bmax0.x - bmin0.x)
        gap = max(0.025, shoe_w * 0.25)
        shift_x = shoe_w * 0.5 + gap * 0.5
        dup = obj.copy()
        dup.data = obj.data.copy()
        bpy.context.collection.objects.link(dup)
        obj.location.x = -shift_x
        dup.location.x = shift_x
        dup.scale.x = -1.0
        bpy.ops.object.select_all(action="DESELECT")
        dup.select_set(True)
        bpy.context.view_layer.objects.active = dup
        bpy.ops.object.transform_apply(location=True, rotation=True, scale=True)
        bpy.ops.object.mode_set(mode="EDIT")
        bpy.ops.mesh.select_all(action="SELECT")
        bpy.ops.mesh.flip_normals()
        bpy.ops.object.mode_set(mode="OBJECT")
        bpy.ops.object.select_all(action="DESELECT")
        obj.select_set(True)
        dup.select_set(True)
        bpy.context.view_layer.objects.active = obj
        bpy.ops.object.transform_apply(location=True, rotation=True, scale=True)
        bpy.ops.object.join()

    # Align origin (in Blender: X=glTF X, Y=-glTF Z, Z=glTF Y)
    bmin, bmax = world_bounds_blender(obj)
    center = (bmin + bmax) * 0.5
    if align_mode == "bottom":
        offset = Vector((-center.x, -center.y, -bmin.z))
    elif align_mode == "center":
        offset = Vector((-center.x, -center.y, -center.z))
    elif isinstance(align_mode, tuple) and align_mode[0] == "center_y":
        offset = Vector((-center.x, -center.y, align_mode[1] - center.z))
    elif isinstance(align_mode, tuple) and align_mode[0] == "bottom_y":
        offset = Vector((-center.x, -center.y, align_mode[1] - bmin.z))
    else:
        raise ValueError(align_mode)

    for v in obj.data.vertices:
        v.co += offset
    obj.data.update()

    # Flatten materials (avoid pitch-black metallic PBR without IBL) and strip MR/normal heavy maps if unused
    kept_images = set()
    for mat in bpy.data.materials:
        if not mat.use_nodes or not mat.node_tree:
            continue
        bsdf = next((n for n in mat.node_tree.nodes if n.type == "BSDF_PRINCIPLED"), None)
        if not bsdf:
            continue
        bsdf.inputs["Metallic"].default_value = 0.06
        bsdf.inputs["Roughness"].default_value = 0.85
        for inp_name in ("Metallic", "Roughness", "Specular IOR Level", "Normal"):
            if inp_name in bsdf.inputs:
                for link in list(bsdf.inputs[inp_name].links):
                    mat.node_tree.links.remove(link)
        for link in bsdf.inputs["Base Color"].links:
            if link.from_node.type == "TEX_IMAGE" and link.from_node.image:
                kept_images.add(link.from_node.image)

    # Remove unreferenced images and resize kept baseColor textures
    for img in list(bpy.data.images):
        if img not in kept_images:
            bpy.data.images.remove(img)
            continue
        w, h = img.size[0], img.size[1]
        if max(w, h) > tex_max:
            sc = tex_max / float(max(w, h))
            img.scale(max(1, int(w * sc)), max(1, int(h * sc)))

    # Clean orphan objects/meshes so only our single mesh exports
    for o in list(bpy.data.objects):
        if o != obj:
            bpy.data.objects.remove(o, do_unlink=True)
    obj.name = f"v2fun_{item_id}"

    os.makedirs(OUT_DIR, exist_ok=True)
    bpy.ops.export_scene.gltf(
        filepath=dst,
        export_format="GLB",
        export_yup=True,
        export_materials="EXPORT",
        export_image_format="JPEG",
        export_jpeg_quality=78,
        export_texcoords=True,
        export_normals=True,
        export_cameras=False,
        export_lights=False,
    )
    final_tris = tri_count(obj.data)
    kb = os.path.getsize(dst) / 1024.0
    bmin2, bmax2 = world_bounds_blender(obj)
    # Report in glTF Y-up coordinates
    gsize = (bmax2.x - bmin2.x, bmax2.z - bmin2.z, bmax2.y - bmin2.y)
    print(f"OK {item_id:13s} | {orig_tris:7,} -> {final_tris:6,} tris | {kb:6.1f} KB | glTF size=({gsize[0]:.3f}, {gsize[1]:.3f}, {gsize[2]:.3f})")


def main():
    import sys
    argv = sys.argv[sys.argv.index("--") + 1 :] if "--" in sys.argv else []
    only = set(argv[0].split(",")) if argv else None
    for row in ITEMS:
        if only and row[0] not in only:
            continue
        process_item(*row)


if __name__ == "__main__":
    main()
