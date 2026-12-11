"""Exercise the release APK's coastal gallery for 30 continuous minutes in desktop Chrome."""
import argparse
import hashlib
import json
import os
import tempfile
import threading
import time
from datetime import datetime, timezone
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from zipfile import ZipFile

from playwright.sync_api import expect, sync_playwright


class StaticHandler(SimpleHTTPRequestHandler):
    def log_message(self, *_):
        pass


def clock():
    return datetime.now(timezone.utc).isoformat()


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--apk", type=Path, default=Path("android/vr/build/outputs/apk/debug/vr-debug.apk"))
    parser.add_argument("--output", type=Path, default=Path("qa/scoring/coastal-soak.json"))
    args = parser.parse_args()
    args.output.parent.mkdir(parents=True, exist_ok=True)
    cycles, errors = [], []
    report = dict(status="preparing", platform="Desktop Chrome / Windows / software WebGL, no headset",
                  scope="APK-packaged gallery -> scene -> story -> saved stamp -> return",
                  cycles=cycles, errors=errors, requiredSeconds=1800, startedUtc=None)
    start = None

    def persist():
        report["updatedUtc"] = clock()
        report["elapsedSeconds"] = round(time.monotonic() - start, 2) if start else 0
        tmp = args.output.with_suffix(".tmp")
        tmp.write_text(json.dumps(report, ensure_ascii=False, indent=2), "utf8")
        os.replace(tmp, args.output)

    try:
        with tempfile.TemporaryDirectory(prefix="coastal-soak-") as tmpdir, args.apk.open("rb") as apk:
            report["apkSha256"] = hashlib.file_digest(apk, "sha256").hexdigest()
            apk.seek(0)
            with ZipFile(apk) as archive:
                for name in archive.namelist():
                    if name.startswith("assets/xr/creation/"):
                        archive.extract(name, tmpdir)
                # SpatialWorldServer exposes these APK assets through the creation route.
                creation = Path(tmpdir) / "assets/xr/creation"
                (creation / "park-island.glb").write_bytes(archive.read("assets/park-island.glb"))
                for track in ("library", "workshop", "greenhouse"):
                    (creation / f"{track}.flac").write_bytes(archive.read(f"res/raw/{track}.flac"))
            handler = partial(StaticHandler, directory=str(Path(tmpdir) / "assets"))
            with ThreadingHTTPServer(("127.0.0.1", 0), handler) as server, sync_playwright() as pw:
                threading.Thread(target=server.serve_forever, daemon=True).start()
                browser = pw.chromium.launch(channel="chrome", args=["--enable-unsafe-swiftshader", "--use-angle=swiftshader"])
                page = browser.new_page(viewport={"width": 960, "height": 540})
                page.on("pageerror", lambda e: errors.append(str(e)))
                page.on("crash", lambda *_: errors.append("page crash"))
                page.on("response", lambda r: errors.append(f"HTTP {r.status} {r.url}") if r.status >= 400 else None)
                page.goto(f"http://127.0.0.1:{server.server_port}/xr/creation/index.html?visit=yoga")
                expect(page.locator("body")).to_have_attribute("data-yoga", "gallery")
                start = time.monotonic()
                report.update(status="running", browser=browser.version, startedUtc=clock())
                persist()
                scenes = [("shore", 691, 256), ("forest", 360, 245), ("stars", 1045, 202)]
                stamps = set()
                while time.monotonic() - start < 1800:
                    key, x, y = scenes[len(cycles) % len(scenes)]
                    height = 5.75 / (960 / 540)
                    page.mouse.click(480 + (x - 750) * .004 * 540 / height,
                                     270 - ((325 - y) * .004 + .04) * 540 / height)
                    expect(page.locator("body")).to_have_attribute("data-yoga", "quiet")
                    action = page.locator('[data-key="story"]')
                    action.wait_for(timeout=90000)
                    env = page.evaluate("meditationEnvironment()")
                    assert env["theme"] == key and env["modelReady"], env
                    action.click()
                    page.wait_for_function("meditationEnvironment().storyActive === true", timeout=10000)
                    stamps.add(key)
                    saved = page.evaluate("JSON.parse(localStorage.getItem('yoga.letters'))")
                    assert stamps.issubset(saved), (stamps, saved)
                    page.locator('[data-key="gallery"]').click()
                    expect(page.locator("body")).to_have_attribute("data-yoga", "gallery")
                    assert not errors, errors
                    cycles.append(dict(scene=key, stamp=saved, returnedUtc=clock(),
                                       elapsedSeconds=round(time.monotonic() - start, 2)))
                    persist()
                page.reload()
                expect(page.locator("body")).to_have_attribute("data-yoga", "gallery")
                assert stamps == set(page.evaluate("JSON.parse(localStorage.getItem('yoga.letters'))"))
                assert not errors, errors
                report.update(status="passed", reloadRetainedStamps=sorted(stamps))
                persist()
                browser.close()
                server.shutdown()
    except BaseException as error:
        report["status"] = "failed"
        errors.append(repr(error))
        persist()
        raise


if __name__ == "__main__":
    main()
