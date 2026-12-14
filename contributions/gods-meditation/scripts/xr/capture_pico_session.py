"""Read-only PICO WebXR sample. No camera frames, storage tokens or raw joint poses are recorded."""
import argparse
import json
import os
import shutil
import subprocess
import time
from datetime import datetime, timezone
from pathlib import Path
from urllib.request import urlopen
from urllib.parse import urlsplit

from websocket import WebSocketException, create_connection


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--serial", required=True, help="Physical headset shown by adb devices")
    parser.add_argument("--seconds", type=int, default=20)
    parser.add_argument("--output", type=Path, required=True)
    args = parser.parse_args()
    if args.serial.startswith("emulator-") or args.seconds < 2:
        parser.error("Select a physical headset and at least two seconds")
    adb = shutil.which("adb") or str(Path(os.environ["LOCALAPPDATA"]) / "Android/Sdk/platform-tools/adb.exe")

    def run(*command):
        return subprocess.check_output([adb, "-s", args.serial, *command], text=True, timeout=15).strip()

    apk = run("shell", "pm", "path", "site.nieao.meditation").removeprefix("package:")
    sha = run("shell", "sha256sum", apk).split()[0]
    pid = run("shell", "pidof", "com.picoxr.browser").split()[0]
    socket = f"weblayer_devtools_remote_{pid}"
    port = run("forward", "tcp:0", "localabstract:" + socket)
    samples = []
    script = """(()=>{const s=window.meditationSpatial,e=window.meditationEnvironment?.(),h=s?.hands;
      return {visible:document.visibilityState==='visible',page:location.pathname,screen:document.body?.dataset.yoga,
      immersive:s?.mode||e?.mode||null,frames:s?.frames??null,drawCalls:s?.perf?.calls??e?.drawCalls??null,
      jsMs:s?.perf?.jsMs??null,theme:e?.theme??null,sceneReady:e?.modelReady??null,
      handMode:h?.mode??null,left:!!h?.left,right:!!h?.right,storyActive:e?.storyActive??null}})()"""
    try:
        start = time.monotonic()
        while time.monotonic() - start < args.seconds:
            candidates = []
            try:
                with urlopen(f"http://127.0.0.1:{port}/json/list", timeout=3) as response:
                    tabs = json.load(response)
                for tab in tabs:
                    url = urlsplit(tab.get("url", ""))
                    if url.netloc != "127.0.0.1:18743" or not url.path.startswith("/xr/"):
                        continue
                    ws = create_connection(tab["webSocketDebuggerUrl"], suppress_origin=True, timeout=3)
                    try:
                        ws.send(json.dumps({"id": 1, "method": "Runtime.evaluate", "params": {
                            "expression": script, "returnByValue": True}}))
                        while True:
                            packet = json.loads(ws.recv())
                            if packet.get("id") == 1:
                                value = packet.get("result", {}).get("result", {}).get("value")
                                if isinstance(value, dict):
                                    candidates.append(value)
                                break
                    finally:
                        ws.close()
            except (OSError, TimeoutError, ValueError, RuntimeError, WebSocketException):
                pass  # Navigation can replace the target while sampling.
            samples.append({"seconds": round(time.monotonic()-start, 2), "visibleTabs": [t for t in candidates if t["visible"]]})
            time.sleep(1)
    finally:
        run("forward", "--remove", "tcp:"+port)
    result = {"recordedUtc": datetime.now(timezone.utc).isoformat(), "apkSha256": sha, "samples": samples}
    args.output.parent.mkdir(parents=True, exist_ok=True)
    args.output.write_text(json.dumps(result, ensure_ascii=False, indent=2), encoding="utf8")
    return 0 if any(t["immersive"] for sample in samples for t in sample["visibleTabs"]) else 2


if __name__ == "__main__":
    raise SystemExit(main())
