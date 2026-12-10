"""Serve the Android creation assets for a local browser playthrough."""

from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

ASSETS = Path(__file__).resolve().parents[1] / "android/vr/src/main/assets"
PORT = 18764


class Preview(SimpleHTTPRequestHandler):
    def do_GET(self):
        if self.path in ("/", "/index.html"):
            self.send_response(302)
            self.send_header("Location", "/xr/cat-city/index.html")
            self.end_headers()
            return
        super().do_GET()

    def translate_path(self, path):
        asset = Path(super().translate_path(path))
        if not asset.exists() and asset.parent == ASSETS / "xr/cat-city":
            candidate = ASSETS / "cat-city" / asset.name
            if candidate.exists():
                return str(candidate)
        if asset.name == "park-island.glb":
            return str(ASSETS / asset.name)
        if asset.suffix == ".flac":
            return str(ASSETS.parent / "res/raw" / asset.name)
        return str(asset)


if __name__ == "__main__":
    handler = partial(Preview, directory=str(ASSETS))
    with ThreadingHTTPServer(("127.0.0.1", PORT), handler) as server:
        print(f"http://127.0.0.1:{PORT}/xr/cat-city/index.html", flush=True)
        server.serve_forever()
