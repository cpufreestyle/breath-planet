"""Compare immutable Git blobs with an APK and check the committed submission documents.

Example: python scripts/verify_submission.py --commit <sha> --apk <file.apk>
For a team checkout add --prefix contributions/gods-meditation.
Use --rebuilt-apk with an independent clean build of the same tree to compare
native DEX, Android resources and every other packaged entry as well.
"""

import argparse
import hashlib
import json
import re
import subprocess
import sys
import zipfile
from collections import Counter
from pathlib import Path, PurePosixPath


ASSETS = "android/vr/src/main/assets"
RAW = "android/vr/src/main/res/raw"
REQUIRED = (
    "assets/xr/bridge.js",
    "assets/xr/cat-city/index.html",
    "assets/xr/creation/index.html",
    "assets/xr/creation/app.js",
    "assets/xr/creation/nature/yoga-wall.jpg",
    "assets/xr/creation/nature/seated-room.glb",
)


def git(repo, *args):
    return subprocess.run(
        ["git", "-C", str(repo), *args], check=True, capture_output=True
    ).stdout


def repo_path(value):
    parts = PurePosixPath(value).parts
    if not value or "\\" in value or value.startswith(("/", "-")) or ".." in parts or ":" in value:
        raise ValueError("expected a repository-relative path: " + value)
    return str(PurePosixPath(value))


def ls_tree(repo, commit, root):
    data = git(repo, "ls-tree", "-rz", commit, "--", root)
    entries = {}
    for record in filter(None, data.split(b"\0")):
        meta, path = record.split(b"\t", 1)
        mode, kind, oid = meta.decode().split()
        path = path.decode("utf-8")
        if kind != "blob" or mode not in ("100644", "100755"):
            raise ValueError(f"unsupported Git entry {mode} {path}")
        entries[path] = oid
    return entries


def sha256_file(path):
    with path.open("rb") as handle:
        return hashlib.file_digest(handle, "sha256").hexdigest()


def git_blob_digest(archive, entry, algorithm):
    digest = hashlib.new(algorithm)
    digest.update(f"blob {entry.file_size}\0".encode("ascii"))
    with archive.open(entry) as handle:
        for chunk in iter(lambda: handle.read(1 << 20), b""):
            digest.update(chunk)
    return digest.hexdigest()


def verify(args, result):
    if not re.fullmatch(r"[a-fA-F0-9]{7,64}", args.commit):
        raise ValueError("--commit must be a Git commit ID")
    repo = args.repo.resolve()
    commit = git(repo, "rev-parse", "--verify", args.commit + "^{commit}").decode().strip()
    prefix = repo_path(args.prefix).rstrip("/") + "/" if args.prefix else ""
    algorithm = git(repo, "rev-parse", "--show-object-format").decode().strip()
    errors = result["errors"]
    result.update(commit=commit, repository_prefix=prefix, apk_sha256=sha256_file(args.apk))
    documents = result["documents"] = {}
    combined = repo_path(args.intro) == repo_path(args.instructions)
    for label, name in (("introduction", args.intro), ("instructions", args.instructions)):
        path = prefix + repo_path(name)
        tree = ls_tree(repo, commit, path)
        oid = tree.get(path)
        if not oid:
            errors.append("missing document in commit: " + path)
            continue
        body = git(repo, "cat-file", "blob", oid).decode("utf-8-sig").strip()
        if not body:
            errors.append("empty document: " + path)
        elif combined:
            heading = "作品介绍" if label == "introduction" else "操作说明"
            section = re.search(
                rf"^## {heading}[ \t]*\r?\n(.*?)(?=^## |\Z)", body,
                re.MULTILINE | re.DOTALL,
            )
            if not section or not section.group(1).strip():
                errors.append("missing or empty section " + heading + " in " + path)
        documents[label] = {"path": path, "git_blob": oid}
    expected = {}
    for root, destination in ((ASSETS, "assets"), (RAW, "res/raw")):
        root = prefix + root
        for path, oid in ls_tree(repo, commit, root).items():
            expected[destination + path[len(root):]] = oid
    with zipfile.ZipFile(args.apk) as archive:
        entries = [entry for entry in archive.infolist() if not entry.is_dir()]
        names = Counter(entry.filename for entry in entries)
        if "AndroidManifest.xml" not in names or "classes.dex" not in names:
            errors.append("missing APK manifest or primary DEX")
        for name, copies in names.items():
            if copies > 1:
                errors.append("duplicate APK entry: " + name)
        actual = {e.filename: e for e in entries if e.filename.startswith(("assets/", "res/raw/"))}
        result["matched_blobs"] = 0
        for name in sorted(expected.keys() & actual.keys()):
            if git_blob_digest(archive, actual[name], algorithm) == expected[name]:
                result["matched_blobs"] += 1
            else:
                errors.append("APK bytes differ from committed blob: " + name)
        for name in sorted(expected.keys() - actual.keys()):
            errors.append("missing from APK: " + name)
        for name in sorted(actual.keys() - expected.keys()):
            errors.append("missing from commit: " + name)
        for name in REQUIRED:
            if name not in expected and name not in actual:
                errors.append("required scene asset absent from both APK and commit: " + name)
        result.update(committed_blobs=len(expected), packaged_blobs=len(actual))
    if args.rebuilt_apk:
        compare_rebuild(args.apk, args.rebuilt_apk, result)


def compare_rebuild(candidate, rebuilt, result):
    if candidate.samefile(rebuilt):
        raise ValueError("the independent rebuild must be a separate APK file")
    result["rebuilt_apk_sha256"] = sha256_file(rebuilt)
    with zipfile.ZipFile(candidate) as left, zipfile.ZipFile(rebuilt) as right:
        names = sorted(set(left.namelist()) | set(right.namelist()))
        result["rebuild_entries"] = len(names)
        if len(right.namelist()) != len(set(right.namelist())):
            result["errors"].append("duplicate entries in independent rebuild")
        for name in names:
            if name not in left.NameToInfo or name not in right.NameToInfo:
                result["errors"].append("rebuild entry inventory differs: " + name)
                continue
            with left.open(name) as first, right.open(name) as second:
                if hashlib.file_digest(first, "sha256").digest() != hashlib.file_digest(second, "sha256").digest():
                    result["errors"].append("rebuild entry bytes differ: " + name)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--commit", required=True)
    parser.add_argument("--apk", required=True, type=Path)
    parser.add_argument("--rebuilt-apk", type=Path, help="independent build from the selected commit")
    parser.add_argument("--repo", type=Path, default=Path.cwd())
    parser.add_argument("--prefix", default="")
    parser.add_argument("--intro", default="docs/猫岛参赛与路演.md")
    parser.add_argument("--instructions", default="docs/猫岛参赛与路演.md")
    parser.add_argument("--json", type=Path, help="also write the UTF-8 report to this path")
    args = parser.parse_args()
    result = {"scope": "APK assets and raw resources against Git blobs; committed documents present", "errors": []}
    try:
        verify(args, result)
    except (OSError, ValueError, zipfile.BadZipFile, subprocess.CalledProcessError) as exc:
        result["errors"].append(str(exc))
    result["passed"] = not result["errors"]
    payload = json.dumps(result, ensure_ascii=False, indent=2)
    if args.json:
        args.json.write_text(payload + "\n", encoding="utf-8")
    print(payload)
    return 0 if result["passed"] else 1


if __name__ == "__main__":
    sys.exit(main())
