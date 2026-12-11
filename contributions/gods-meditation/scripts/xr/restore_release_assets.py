"""Restore pinned release assets on checkouts that lack vendored copies."""
import hashlib
import json
from pathlib import Path
from urllib.request import urlopen


def restore_release_assets():
    manifest = Path(__file__).with_name("release-assets-0.6.14.json")
    if not manifest.exists():
        return
    root = manifest.resolve().parents[2]
    for name, asset in json.loads(manifest.read_text("utf8")).items():
        path = root / name
        if path.is_file() and hashlib.sha256(path.read_bytes()).hexdigest() == asset["sha256"]:
            continue
        with urlopen(asset["url"], timeout=45) as response:
            data = response.read()
        if hashlib.sha256(data).hexdigest() != asset["sha256"]:
            raise ValueError(f"Release asset checksum mismatch: {name}")
        path.parent.mkdir(parents=True, exist_ok=True)
        temporary = path.with_name(path.name + ".download")
        temporary.write_bytes(data)
        temporary.replace(path)
