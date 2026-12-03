#!/usr/bin/env python3
"""把 GLB 里的贴图按用途重编码，输出一个可以直接塞进 APK 的新 GLB。

用途：《清空》的整间家具房导出有 144MB，其中贴图 121.8MB、几何只有 15.3MB，
208 张全是 512~2K 的 RGBA PNG（哪怕根本没有透明）。Android 资源和 GitHub 单文件都吃不下，
所以只动贴图：几何、材质、节点、动画全部原样保留。

按用途分策略（实测平均值，见 README 已知问题）：
  baseColor   JPEG q75，透明剪影贴图才保留 PNG
  normal      JPEG q80（法线对块状量化最敏感，量化 PNG 反而更糊）
  metallicRoughness / occlusion  256 色量化 PNG（这是数据图，不能压出彩色噪点）

做法：解析 GLB 的 JSON 块，从 materials/textures 反查每张 image 的用途和 alphaMode，
交给 Pillow 重编码，然后按 bufferView 顺序重建整个 BIN 块（4 字节对齐），同步改写 offset/length/mimeType。

    python scripts/shrink_glb.py <in.glb> <out.glb> [--max 512] [--quality 75] [--linear-quality 80] [--report]
"""

import argparse
import io
import json
import struct
import sys
from collections import defaultdict

from PIL import Image

GLB_MAGIC = 0x46546C67  # "glTF"
JSON_CHUNK = 0x4E4F534A
BIN_CHUNK = 0x004E4942
ALIGN = 4

# 贴图用途 -> 编码策略
DATA_MAPS = {"mr", "occ"}  # 数据图：量化 PNG，避免 JPEG 在通道里塞彩色噪点
ALPHA_MAPS = {"base", "emis"}  # 可能带真实透明


def parse(data: bytes):
    magic, version, length = struct.unpack("<III", data[:12])
    if magic != GLB_MAGIC:
        raise SystemExit(f"不是 GLB：magic={magic:#x}")
    offset = 12
    json_chunk = None
    bin_chunk = b""
    while offset + 8 <= len(data):
        size, kind = struct.unpack("<II", data[offset : offset + 8])
        payload = data[offset + 8 : offset + 8 + size]
        if kind == JSON_CHUNK:
            json_chunk = json.loads(payload.rstrip(b"\x00"))
        elif kind == BIN_CHUNK:
            bin_chunk = payload
        offset += 8 + size
    if json_chunk is None:
        raise SystemExit("GLB 里没有 JSON 块")
    return json_chunk, bin_chunk


def pack(data: bytes) -> bytes:
    return data + b"\x00" * ((-len(data)) % ALIGN)


def image_roles(gltf):
    """image 序号 -> 用途集合；顺带记录哪些图被非 OPAQUE 材质用到（透明必须保住）。"""
    roles = defaultdict(set)
    needs_alpha = set()
    textures = gltf.get("textures", [])
    for mat in gltf.get("materials", []):
        pbr = mat.get("pbrMetallicRoughness") or {}
        alpha_mode = mat.get("alphaMode", "OPAQUE")
        slots = [
            (pbr.get("baseColorTexture"), "base"),
            (pbr.get("metallicRoughnessTexture"), "mr"),
            (mat.get("normalTexture"), "normal"),
            (mat.get("occlusionTexture"), "occ"),
            (mat.get("emissiveTexture"), "emis"),
        ]
        for slot, role in slots:
            if not slot:
                continue
            src = textures[slot["index"]].get("source")
            if src is None:
                continue
            roles[src].add(role)
            if alpha_mode != "OPAQUE" and role in ALPHA_MAPS:
                needs_alpha.add(src)
    return roles, needs_alpha


def reencode(raw, roles, allow_alpha, max_side, quality, linear_quality):
    """返回 (bytes, mime)。roles 为空集合表示没有材质引用它，按最省的方式压。"""
    im = Image.open(io.BytesIO(raw))
    im.load()
    w, h = im.size
    scale = min(1.0, max_side / float(max(w, h)))
    size = (max(1, int(w * scale)), max(1, int(h * scale)))
    if size != (w, h):
        im = im.resize(size, Image.LANCZOS)
    im = im.convert("RGBA") if im.mode != "RGB" else im
    real_alpha = im.mode == "RGBA" and min(im.getchannel("A").resize((32, 32)).getdata()) < 250
    buf = io.BytesIO()
    if real_alpha and (allow_alpha or roles & DATA_MAPS):
        if not allow_alpha and roles & DATA_MAPS:
            # 数据图的 alpha 没意义，丢掉换 JPEG 反而更小更清晰
            im.convert("RGB").save(buf, "JPEG", quality=linear_quality, optimize=True)
            return buf.getvalue(), "image/jpeg", (w, h), size, "jpeg-data"
        im.quantize(256, method=Image.Quantize.FASTOCTREE).save(buf, "PNG", optimize=True)
        return buf.getvalue(), "image/png", (w, h), size, "png-alpha"
    if roles & DATA_MAPS or "normal" in roles:
        im.convert("RGB").save(buf, "JPEG", quality=linear_quality, optimize=True)
        return buf.getvalue(), "image/jpeg", (w, h), size, "jpeg-linear"
    im.convert("RGB").save(buf, "JPEG", quality=quality, optimize=True)
    return buf.getvalue(), "image/jpeg", (w, h), size, "jpeg-base"


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("src")
    ap.add_argument("dst")
    ap.add_argument("--max", type=int, default=512, help="贴图最长边上限")
    ap.add_argument("--quality", type=int, default=75, help="baseColor JPEG 质量")
    ap.add_argument("--linear-quality", type=int, default=80, help="法线 JPEG 质量")
    ap.add_argument("--keep", default="", help="这些贴图序号不动（留空=全压）")
    ap.add_argument(
        "--fade-material",
        default="",
        help="把这些材质序号调成全透明（用于《清空》那个罩满全屋的暖色雾光盒，MR 里它只会糊成一团白）",
    )
    ap.add_argument("--report", action="store_true", help="打印最大的 10 张贴图")
    args = ap.parse_args()

    keep = {int(x) for x in args.keep.split(",") if x.strip()}
    data = open(args.src, "rb").read()
    gltf, bin_chunk = parse(data)
    views = gltf.get("bufferViews", [])
    images = gltf.get("images", [])
    if not views or not images:
        raise SystemExit("没有 bufferViews/images，无需处理")

    roles, needs_alpha = image_roles(gltf)

    # 全屋雾光盒：《清空》用一个罩满 x±2.71/y0.14~2.73/z±2.25 的 BLEND 盒子当丁达尔光，
    # 在 MR 里没有体积光配合，只会把整个画面糊成一层暖白，直接调成全透明关掉。
    faded = []
    for raw in args.fade_material.split(","):
        if not raw.strip():
            continue
        mi = int(raw)
        mat = gltf["materials"][mi]
        mat.setdefault("pbrMetallicRoughness", {}).setdefault("baseColorFactor", [1, 1, 1, 1])[3] = 0.0
        mat["emissiveFactor"] = [0.0, 0.0, 0.0]
        mat["alphaMode"] = "BLEND"
        faded.append(mi)
    if faded:
        print(f"淡出材质 {faded}")

    def view_bytes(vi):
        v = views[vi]
        start = v.get("byteOffset", 0)
        return bin_chunk[start : start + v["byteLength"]]

    # 一张贴图独占的 bufferView 才能替换；和顶点数据共用的直接跳过，避免改坏几何
    used = defaultdict(list)
    for ii, img in enumerate(images):
        if img.get("bufferView") is not None:
            used[img["bufferView"]].append(ii)
    accessor_views = set()
    for acc in gltf.get("accessors", []):
        if acc.get("bufferView") is not None:
            accessor_views.add(acc["bufferView"])
        sp = (acc.get("sparse") or {}).get("indices") or {}
        if sp.get("bufferView") is not None:
            accessor_views.add(sp["bufferView"])
        sv = (acc.get("sparse") or {}).get("values") or {}
        if sv.get("bufferView") is not None:
            accessor_views.add(sv["bufferView"])

    new_image_bytes = {}
    stats = defaultdict(int)
    report = []
    for ii, img in enumerate(images):
        vi = img.get("bufferView")
        if vi is None or ii in keep or len(used[vi]) > 1 or vi in accessor_views:
            continue
        raw = view_bytes(vi)
        try:
            out, mime, (w, h), size, kind = reencode(
                raw,
                roles.get(ii, set()),
                ii in needs_alpha,
                args.max,
                args.quality,
                args.linear_quality,
            )
        except Exception as e:  # 不是常规贴图（如 KTX/外部 uri），原样保留
            print(f"  image {ii}: 跳过（{e}）", file=sys.stderr)
            continue
        if len(out) >= len(raw):
            out, mime, kind = raw, img.get("mimeType", "image/png"), "keep"
        new_image_bytes[ii] = (out, mime)
        stats[kind] += 1
        report.append((len(out), ii, ",".join(sorted(roles.get(ii) or {"-"})), f"{w}x{h}->{size[0]}x{size[1]}", mime))

    blobs = [
        bin_chunk[v.get("byteOffset", 0) : v.get("byteOffset", 0) + v["byteLength"]] for v in views
    ]
    for ii, (payload, _mime) in new_image_bytes.items():
        blobs[images[ii]["bufferView"]] = payload

    bin_out = bytearray()
    for vi, v in enumerate(views):
        bin_out += b"\x00" * ((-len(bin_out)) % ALIGN)
        v["byteOffset"] = len(bin_out)
        v["buffer"] = 0
        v["byteLength"] = len(blobs[vi])
        bin_out += blobs[vi]

    for ii, (_payload, mime) in new_image_bytes.items():
        images[ii]["mimeType"] = mime
        images[ii].pop("uri", None)
    gltf.setdefault("buffers", [{}])[0]["byteLength"] = len(bin_out)

    json_blob = pack(json.dumps(gltf, separators=(",", ":")).encode("utf-8"))
    bin_blob = pack(bytes(bin_out))
    total = 12 + 8 + len(json_blob) + 8 + len(bin_blob)
    with open(args.dst, "wb") as f:
        f.write(struct.pack("<III", GLB_MAGIC, 2, total))
        f.write(struct.pack("<II", len(json_blob), JSON_CHUNK))
        f.write(json_blob)
        f.write(struct.pack("<II", len(bin_blob), BIN_CHUNK))
        f.write(bin_blob)

    print(
        f"{args.src} -> {args.dst}  {len(data)/1e6:.1f}MB -> {total/1e6:.1f}MB  "
        f"贴图 {len(new_image_bytes)}/{len(images)} 张  策略 {dict(stats)}"
    )
    if args.report:
        for n, ii, role, dims, mime in sorted(report, reverse=True)[:10]:
            print(f"  {n/1024:6.0f}KB  #{ii:<4} {role:<12} {dims:<14} {mime}")


if __name__ == "__main__":
    main()
