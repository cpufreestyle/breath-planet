#!/usr/bin/env python3
"""从 V2Fun 的 crystals.glb 里拆出几颗能单独摆进 MR 场景、且体积正常的尖晶模型。

为什么必须拆：crystals.glb 是一个 499,892 面的合并网格 + 一张 8192×8192 的图集（55MB）。
整簇复制 6 份给 6 颗星 = 300 万面 + 6 张 8K 图集，模拟器直接躺平，而且 6 颗星长得一模一样。
按面邻接拆成连通分量后发现单颗只有 9k~20k 面，本来就够轻，真正要挑的是形状：
剔除 1.0×0.02×1.08 的底板和矮碎石，只留「立着的尖晶」，取面数最大的几颗。

导出走 trimesh：MeshLab 这个构建能把 GLB 读进来减面，但 save 时报
「Image texture_0 cannot be saved」，带贴图的 GLB 一个字节都写不出来。
trimesh 这边手工抽子网格（顶点/面/UV 直接切片，材质对象共享不复制），
再 apply_translation/apply_scale 把每颗居中并归一化到目标尺寸，
运行时就不需要再记原生包围盒。

贴图不在这里压：拆出来的每颗仍然带着整张 8K 图集（导出 43MB），
紧接着用 scripts/shrink_glb.py 按用途重编码，降到几百 KB。

    python scripts/make_crystal_models.py <in.glb> <outdir> [--variants 3] [--size 0.34] [--faces 8000]
"""

import argparse
import os
import sys

import numpy as np
import trimesh


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("src")
    ap.add_argument("outdir")
    ap.add_argument("--variants", type=int, default=3)
    ap.add_argument("--size", type=float, default=0.34, help="归一化后的最长边（米）")
    ap.add_argument("--faces", type=int, default=8000, help="单颗超过这个面数才减面（0=不减）")
    ap.add_argument("--min-height", type=float, default=0.9, help="尖晶最短高度（米）")
    ap.add_argument("--max-footprint", type=float, default=0.8, help="水平投影上限，剔除底板和碎石堆")
    ap.add_argument("--min-faces", type=int, default=400)
    args = ap.parse_args()

    os.makedirs(args.outdir, exist_ok=True)
    scene = trimesh.load(args.src, process=False)
    mesh = list(scene.geometry.values())[0]
    material = mesh.visual.material
    print(f"载入 {args.src}：{len(mesh.faces)} 面 / 图集 {getattr(getattr(material,'baseColorTexture',None),'size','?')}")

    spikes = []
    for group in trimesh.graph.connected_components(mesh.face_adjacency, min_len=args.min_faces):
        faces = mesh.faces[group]
        box = mesh.vertices[np.unique(faces)]
        lo, hi = box.min(0), box.max(0)
        ext = hi - lo
        if ext[1] < args.min_height or max(ext[0], ext[2]) > args.max_footprint:
            continue  # 矮的、摊开的（底板/碎石堆）不当星星
        spikes.append((len(faces), faces))
    spikes.sort(key=lambda x: -x[0])
    print(f"立着的尖晶 {len(spikes)} 颗，取面数最大的 {min(args.variants, len(spikes))} 颗")

    for slot, (_, faces) in enumerate(spikes[: args.variants]):
        kept = np.unique(faces)
        remap = np.full(len(mesh.vertices), -1)
        remap[kept] = np.arange(len(kept))
        part = trimesh.Trimesh(
            vertices=mesh.vertices[kept],
            faces=remap[faces],
            process=False,
            visual=trimesh.visual.TextureVisuals(uv=mesh.visual.uv[kept], material=material),
        )
        if args.faces and len(part.faces) > args.faces:
            try:
                part = part.simplify_quadric_decimation(face_count=args.faces, aggression=4)
            except Exception as e:
                print(f"  减面跳过（{e}）", file=sys.stderr)
        center = (part.bounds[0] + part.bounds[1]) / 2.0
        scale = args.size / float(max(part.bounds[1] - part.bounds[0]))
        part.apply_translation(-center)
        part.apply_scale(scale)
        name = f"crystal_{slot}"
        for ext in (".glb",):
            out = os.path.join(args.outdir, name + ext)
            trimesh.Scene(part).export(out)
            print(
                f"{name}: {len(part.faces)} 面 / {len(part.vertices)} 顶点  "
                f"尺寸 ({part.bounds[1][0]-part.bounds[0][0]:.3f}, {part.bounds[1][1]-part.bounds[0][1]:.3f}, "
                f"{part.bounds[1][2]-part.bounds[0][2]:.3f})m  {os.path.getsize(out)/1e6:.1f}MB -> {out}"
            )


if __name__ == "__main__":
    sys.exit(main())
