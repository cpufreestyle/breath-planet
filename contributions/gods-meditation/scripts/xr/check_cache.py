"""Check the installed headset server against the exact APK built for this run."""
import hashlib
import json
import os
import subprocess
import zipfile
from pathlib import Path

import requests
from cache_contract import cache_entries

apk = Path("android/vr/build/outputs/apk/debug/vr-debug.apk")
report = Path("qa/package-cache.json")
forward = [os.environ["LOCALAPPDATA"] + "/Android/Sdk/platform-tools/adb.exe",
           "-s", "emulator-5554", "forward"]
port = subprocess.check_output(forward + ["tcp:0", "tcp:18743"], text=True).strip()
resources = []
try:
    with zipfile.ZipFile(apk) as archive:
        expected_entries=cache_entries()
        for path,entry in sorted(expected_entries.items()):
            assert entry in archive.namelist(),entry
            url = f"http://127.0.0.1:{port}/{path}"
            headers = {"Host": "127.0.0.1:18743"}
            cold = requests.get(url, headers=headers, timeout=10)
            expected = archive.read(entry)
            digest = hashlib.sha256(expected).hexdigest()
            assert cold.status_code == 200 and cold.content == expected, path
            assert cold.headers["ETag"] == f'"{digest}"', path
            headers["If-None-Match"] = cold.headers["ETag"]
            warm = requests.get(url, headers=headers, timeout=10)
            assert warm.status_code == 304 and not warm.content, path
            resources.append(dict(path=path, length=len(expected), sha256=digest, cold=200, warm=304))
    assert {r['path'] for r in resources} == set(expected_entries), resources
    result = dict(apkSha256=hashlib.sha256(apk.read_bytes()).hexdigest(), resources=resources)
    report.write_text(json.dumps(result, indent=2), "utf8")
    print(result["apkSha256"], len(resources))
finally:
    subprocess.run(forward + ["--remove", "tcp:" + port], check=True)
