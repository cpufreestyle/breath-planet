"""Validate native stage resources in the packaged APK without a headset."""

from pathlib import Path
import base64
import hashlib
import json
import struct
import sys
import zipfile

root = Path(__file__).resolve().parents[2]
package = Path(sys.argv[1]) if len(sys.argv) > 1 else root / "android/vr/build/outputs/apk/debug/vr-debug.apk"


def graph(blob):
    header, version, size, n, section = struct.unpack_from("<4s4I", blob)
    assert header == b"glTF" and version == 2 and size == len(blob) and section == 0x4E4F534A
    return json.loads(blob[20:20+n])


with zipfile.ZipFile(package) as apk:
    assert apk.testzip() is None

    def asset(path):
        return apk.read("assets/" + path)

    for resource in ["mr-city.glb", "mr-city.json"]:
        assert asset(resource) == (root / "android/vr/src/main/assets" / resource).read_bytes(), resource
    scene = graph(asset("mr-city.glb"))
    names = {n.get("name") for n in scene["nodes"]}
    meta = json.loads(asset("mr-city.json"))
    items = meta["items"]
    ids = {o["id"] for o in items}
    assert {"skySun","skyMoon"} <= names and "groundShade" not in names
    assert len(base64.b64decode(meta["receivers"],validate=True))==224*224
    assert all(12<=len(o["hull"])<=240 and len(o["hull"])%3==0
               for o in items if o["kind"] in ("building","portal"))
    assert len(ids) == len(items)
    assert sum(o["kind"]=="person" for o in items)>=36
    assert sum(o["kind"]=="car" for o in items)>=25
    coast=[o for o in items if o["id"].startswith("estuary-hillside-")]
    assert len(coast)==13 and all(o["h"][2]>1 for o in coast)
    trains=[o for o in items if o["id"].startswith("leisure-sky-monorail-")]
    assert len(trains)==6 and all(o["loop"] and len(o["path"])>700 for o in trains)
    assert {"sea_day","sea_night","fringe_day","fringe_night"}<=names
    assert all(key+str(j) in names for key in ("rocket","bloom","twinkle","firelight","reflection") for j in range(8))
    assert {"cloudBolt","ui_carolOff","ui_carolOn"} <= names and "holiday-fir" in ids
    assert all(f"flurry{i}" in names for i in range(8))
    assert all("storm"+o["node"][4:] in names for o in items if o["kind"]=="cloud")
    assert apk.getinfo("assets/xr/island-sound/carol.ogg").compress_type == zipfile.ZIP_STORED
    assert sum(o['kind']=='boat' for o in items)==5
    assert sum(o['id'].startswith('festoon-') for o in items)==10
    assert all(len(o['samples'])>300 for o in items if o['kind']=='rail')
    assert "sight" in names and "rail:monorail" in ids
    assert sum(o.get("windows",0) for o in items) > 2000
    assert sum(o["kind"]=="cloud" for o in items)==4
    for item in items:
        if item.get("lighting"):
            assert {"day"+item["node"][4:],"night"+item["node"][4:]} <= names
    assert {"blast_stem","blast_crown","blast_rim","front13","heat17","streetlight","reflections","blast_core","pressure","scorch","ash69"} <= names
    assert {"dash","wheel","heel0","heel1"} <= names
    assert all(f"digit{i}_{j}" in names for i in range(2) for j in range(5))
    route=meta["route"]
    assert len(route)>1000 and len(route)%2==0
    for i in range(0,len(route),2):
        assert .22**2 < (route[i]-route[i-2])**2+(route[i+1]-route[i-1])**2 < .27**2
    assert all("wake"+str(i) in names for i in range(5))
    assert {"yoga", "ink", "star", "candy", "car-0", "dispatch", "rail:coaster"} <= ids
    assert all(o["node"] in names for o in items)
    for obj in items:
        if obj["kind"] in ("portal", "building"):
            assert "lit" + obj["node"][4:] in names
        if "path" in obj:
            track = obj["path"]
            assert len(track) >= 14 and len(track) % 7 == 0
            if obj.get("loop"):
                assert track[:7] == track[-7:]
    assert len(meta["water"]) == 208 and all(len(row) == 208 for row in meta["water"])
    assert {"ui_access", "ui_more", "ui_palmMode", "palm0", "palm1", "ash0", "cloud15", "wind3"} <= names
    rooms = [x for x in apk.namelist() if x.startswith("assets/mr-places/") and x.endswith(".glb")]
    for path in rooms:
        model = graph(apk.read(path))
        assert model["nodes"], path
        if "inside-" in path:
            assert Path(path).stem[7:] in ids, path
        if Path(path).stem in ("lamp", "bell", "leaf"):
            assert any(node.get("name") == "craft" for node in model["nodes"]), path
    gallery = {f["key"] for f in json.loads(asset("mr-places/frames.json"))}
    assert {"room", "letter", "trail"} <= gallery
    stories = gallery - {"room", "letter", "trail"}
    assert len(stories) == 10
    for key in stories:
        assert "assets/mr-places/" + key + ".glb" in rooms, key
        assert {"ui_do_" + key, "ui_undo_" + key} <= names
        if key not in ("deep", "forest"):
            assert "story_" + key in names
    for i in range(4):
        assert f"assets/mr-places/ink-{i}.glb" in rooms
    for path in apk.namelist():
        if path.startswith("assets/xr/creation/sound/") and path.endswith(".ogg"):
            assert apk.getinfo(path).compress_type == zipfile.ZIP_STORED, path
    for cue in "touch sweep collapse charge motor siren water street light-rail thunder carol firework".split():
        assert asset("xr/island-sound/" + cue + ".ogg").startswith(b"OggS")
    for path, spec in json.loads(Path(__file__).with_name("release-assets-0.6.14.json").read_bytes()).items():
        assert hashlib.sha256(asset(path.split("/assets/", 1)[1])).hexdigest() == spec["sha256"]
    print("PASS", len(items), "pieces,", sum("path" in x for x in items), "tracks,",
          sum(bool(x.get("loop")) for x in items), "loops,", len(rooms), "scene files,", len(stories), "stories")
