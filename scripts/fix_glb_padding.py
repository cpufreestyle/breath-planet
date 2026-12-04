"""
修复 GLB 的 JSON chunk 填充：规范要求用空格 (0x20)，有些导出器写成了 0x00。

GLB 规范（glTF 2.0, §4.4.1）：
  "JSON chunk MUST be padded with trailing Space characters (0x20)"
用 0x00 填充时，Blender / gltf-transform / assimp 等严格解析器会报
  Bad glTF: json error: Extra data
而宽松解析器（如 PICO Spatial SDK）能读，所以问题容易被忽略，直到
你想用 Blender 减面或用 gltf-transform 压缩时才炸出来。

用法：
  python scripts/fix_glb_padding.py <file.glb> [--inplace]
默认写 <name>.fixed.glb，不覆盖原文件。
"""

from __future__ import annotations

import json
import struct
import sys
from pathlib import Path

GLB_MAGIC = 0x46546C67
CHUNK_JSON = 0x4E4F534A
CHUNK_BIN = 0x004E4942


def inspect(path: Path) -> tuple[bool, int]:
    """返回 (是否合规, 需要修补的字节数)。"""
    data = path.read_bytes()
    if len(data) < 12:
        raise ValueError("文件太短，不是合法 GLB")
    magic, version, total = struct.unpack_from("<III", data, 0)
    if magic != GLB_MAGIC:
        raise ValueError(f"不是 GLB（magic={magic:#x}）")
    if total != len(data):
        raise ValueError(f"头部声明长度 {total} 与实际 {len(data)} 不符")

    off = 12
    while off < len(data):
        length, ctype = struct.unpack_from("<II", data, off)
        body = data[off + 8 : off + 8 + length]
        if ctype == CHUNK_JSON:
            # 真实 JSON 长度
            text = body.decode("utf-8", "ignore")
            consumed = len(json.dumps(json.JSONDecoder().raw_decode(text)[0], separators=(",", ":")))
            pad = body[consumed:]
            bad = sum(1 for b in pad if b != 0x20)
            return bad == 0, bad
        off += 8 + length
    return True, 0


def fix(path: Path, out: Path) -> None:
    data = bytearray(path.read_bytes())
    off = 12
    patched = 0
    while off < len(data):
        length, ctype = struct.unpack_from("<II", data, off)
        if ctype == CHUNK_JSON:
            body = data[off + 8 : off + 8 + length]
            text = body.decode("utf-8", "ignore")
            consumed = len(json.dumps(json.JSONDecoder().raw_decode(text)[0], separators=(",", ":")))
            for i in range(consumed, length):
                if data[off + 8 + i] != 0x20:
                    data[off + 8 + i] = 0x20
                    patched += 1
        off += 8 + length
    out.write_bytes(bytes(data))
    print(f"{path.name}: 修补 {patched} 字节 → {out.name} ({out.stat().st_size/1024/1024:.2f} MB)")


def main() -> None:
    if len(sys.argv) < 2:
        print(__doc__)
        sys.exit(1)
    src = Path(sys.argv[1])
    inplace = "--inplace" in sys.argv
    ok, bad = inspect(src)
    print(f"{src.name}: 合规={ok} 非法填充字节={bad}")
    if ok:
        print("无需修补")
        return
    dst = src if inplace else src.with_suffix(".fixed.glb")
    fix(src, dst)


if __name__ == "__main__":
    main()
