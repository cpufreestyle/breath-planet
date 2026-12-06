"""Run creation gates in sequence. First failure exits nonzero; re-run after fixing the product."""
import hashlib
import json
import shutil
import subprocess
import sys
import tempfile
import wave
import zipfile
from pathlib import Path
from PIL import Image, ImageChops

root=Path(__file__).resolve().parents[2]
def run(*args):
    subprocess.run(args,cwd=root,check=True)
def digest(data):
    return hashlib.sha256(data).hexdigest()
def record(name):
    return json.loads((root/name).read_text("utf-8-sig"))
def main():
    npm=shutil.which("npm.cmd") or shutil.which("npm")
    run(npm,"test")
    run(npm,"run","build")
    run(sys.executable,"scripts/xr/build.py")
    apk=root/"android/vr/build/outputs/apk/debug/vr-debug.apk"
    if "--desktop-only" not in sys.argv: verify_package(apk)
    run(sys.executable,"scripts/creation/check_play.py","baseline","--baseline")
    run(sys.executable,"scripts/creation/check_play.py","final")
    run(sys.executable,"scripts/creation/check_bedroom.py")
    run(sys.executable,"scripts/creation/check_space.py")
    run(sys.executable,"scripts/creation/check_environment.py")
    run(sys.executable,"scripts/creation/check_ambience.py")
    run(sys.executable,"scripts/creation/check_seven_ambience.py")
    run(sys.executable,"scripts/xr/check.py")
    run(sys.executable,"scripts/xr/check_layout.py")
    verify_desktop_images()
    if "--pico" in sys.argv:
        verify_pico(apk)
    print("PASS: tested gates. Headset release acceptance is separate.",flush=True)

def verify_desktop_images():
    current=Path(tempfile.gettempdir())/"creation-quality"
    trace=json.loads((current/"final.json").read_text("utf8"))
    baseline=json.loads((current/"baseline.json").read_text("utf8"))
    assert baseline['baselineCommit'].startswith('c5cc0c5') and baseline['baselineFiles']
    assert trace["idleDrawCalls"]==0 and trace['idleScene']=='ordinary-room' and not trace["errors"], trace
    reference=Image.open(current/"baseline-room.png").convert("RGB")
    observed=Image.open(current/"final-room.png").convert("RGB")
    assert reference.size == observed.size and trace["roomSource"] == "baked"
    difference = ImageChops.difference(reference, observed).convert("L").histogram()
    changed = sum(difference[16:]) / sum(difference)
    assert changed > 0.05, "Room still resembles the legacy miniature"
    report = dict(baselineCommit=baseline["baselineCommit"], roomSource=trace["roomSource"],
                  referenceSha256=digest((current/"baseline-room.png").read_bytes()),
                  observedSha256=digest((current/"final-room.png").read_bytes()),
                  changedFraction=changed, scope="full-size Blender bedroom versus the legacy miniature")
    (root/"qa/creation-room-pixel-regression.json").write_text(json.dumps(report, indent=2), encoding="utf-8")

def verify_package(apk):
    with zipfile.ZipFile(apk) as archive:
        for path in ("creation/index.html","creation/app.js","creation/nature/seated-room.glb","bridge.js","creation/nature/evening-sky.jpg","creation/nature/water-detail.png"):
            bundled=archive.read("assets/xr/"+path)
            assert bundled==(root/"android/vr/src/main/assets/xr"/path).read_bytes(), "Rebuild APK: "+path
        for theme in ("shore","deep","stars","forest","spring","camp","waves","citynight","aurora","fireworks"):
            path=f"assets/xr/creation/nature/{theme}-atelier.glb"
            model=archive.read(path)
            assert model==(root/"android/vr/src/main"/path).read_bytes(),path
            assert model[:4]==b"glTF" and int.from_bytes(model[8:12],"little")==len(model)
            descriptor=json.loads(model[20:20+int.from_bytes(model[12:16],"little")])
            primitives=[p for mesh in descriptor["meshes"] for p in mesh["primitives"]]
            materials=descriptor["materials"]
            surface=next(m for m in materials if m.get("name")=="Glade_PropSurface")
            assert surface["normalTexture"] and surface["pbrMetallicRoughness"]["metallicRoughnessTexture"]
            external={image["uri"] for image in descriptor["images"] if "uri" in image}
            assert {"atelier-surface.jpg","atelier-normal.jpg","atelier-response.jpg"}<=external
            assert external<={"atelier-surface.jpg","atelier-normal.jpg","atelier-response.jpg",
                             "atelier-bark-diff.jpg","atelier-leaf-spray.png","atelier-spruce-spray.png"}
            for filename in external:
                atlas_path="assets/xr/creation/nature/"+filename
                assert archive.read(atlas_path)==(root/"android/vr/src/main"/atlas_path).read_bytes()
            if theme=="forest":
                names={descriptor["materials"][p["material"]]["name"] for p in primitives}
                assert {"Glade_Bark","Glade_Canopy","Glade_Litter","Glade_Water","Glade_Distance","Glade_Windfall"}<=names
                assert len(primitives)<=12 and len(model)<5*1024*1024
            else:
                assert len(primitives)<=4
                for p in primitives:
                    mat=materials[p["material"]]
                    if mat.get("name","").startswith("Grove bark"):
                        assert "TEXCOORD_0" in p["attributes"] and "baseColorTexture" in mat["pbrMetallicRoughness"]
                    else:
                        assert "COLOR_0" in p["attributes"]
            for p in primitives:
                if materials[p["material"]] is surface:assert "TEXCOORD_0" in p["attributes"]
            assert "EXT_meshopt_compression" in descriptor["extensionsRequired"]
        for name in ["library","workshop","greenhouse"]:
            entry=archive.getinfo("res/raw/"+name+".flac")
            assert entry.compress_type==zipfile.ZIP_STORED, "native playback needs a seekable asset"
            with wave.open(str(root/"audio/masters"/(name+".wav")),"rb") as source:
                original=source.readframes(source.getnframes())
            decoded=subprocess.run(["ffmpeg","-v","error","-i","pipe:0","-f","s16le","pipe:1"],
                input=archive.read(entry),capture_output=True,check=True).stdout
            assert decoded==original, name
        sound_dir='android/vr/src/main/assets/xr/creation/sound/'
        sound_files=set()
        for manifest in ['SOURCES.json','GENERATED_SOURCES.json']:
            for entry in record(sound_dir+manifest)['outputs']:
                filename=entry['file']
                encoded=archive.read('assets/xr/creation/sound/'+filename)
                assert encoded==(root/sound_dir/filename).read_bytes(),filename
                assert digest(encoded)==entry['sha256'],filename
                sound_files.add(filename)
        assert sound_files=={name+'.ogg' for name in
                             ('shore','deep','stars','forest','aurora','fireworks','citynight','waves','spring','camp')}

def verify_pico(apk):
        import os
        adb=Path(os.environ["LOCALAPPDATA"])/"Android/Sdk/platform-tools/adb.exe"
        def device(*args):
            return subprocess.check_output([str(adb),"-s","emulator-5554","shell",*args],text=True).strip()
        package=device("pm","path","site.nieao.meditation").removeprefix("package:")
        assert device("sha256sum",package).split()[0]==digest(apk.read_bytes()), "Installed APK differs from build"
        run(sys.executable,"scripts/xr/check_cache.py")
        environment=record("qa/环境PICO结果.json")
        assert environment["complete"] and environment["catalogUnchangedAfterSeatAndReload"] and environment["otherWorldsUnchanged"]
        assert environment["installedSha256"]==environment["apkSha256"]==digest(apk.read_bytes())
        assert environment["legacyBefore"]==environment["legacyAfter"]
        for mode,blend in (("mr","alpha-blend"),("vr","opaque")):
            case=environment["cases"][mode]
            assert case["blend"]==blend and not case["pageErrors"]
            assert {v["at"] for v in case["interruptions"]}=={2,6,12}
            assert all(not v["state"]["inside"] for v in case["interruptions"])
            for theme in ("deep","stars"):
                assert case[theme]["state"]["theme"]==theme and case[theme]["state"]["modelReady"]
            audio=case["sessionEnd"]["audio"]
            assert all(media["paused"] for media in audio["media"]) and all(context["state"]=="closed" for context in audio["contexts"])
        release_hash=digest(apk.read_bytes())
        matrix=record(f"qa/环境新主题-PICO-{release_hash[:8]}.json")
        assert matrix["apkSha256"]==release_hash and matrix["complete"]
        assert matrix["legacyUnchanged"] and matrix["otherWorldsUnchanged"]
        for mode,blend in (("mr","alpha-blend"),("vr","opaque")):
            case=matrix["modes"][mode]
            assert case["blend"]==blend and not case["errors"]
            assert set(case["themes"])=={"shore","deep","stars","forest","aurora","fireworks","citynight","waves","spring","camp"}
            assert all(entry["state"]["theme"]==theme and entry["state"]["modelReady"] for theme,entry in case["themes"].items())
        report=record("qa/creation-pico-final.json")
        assert report.get("hostPersistence") is True and report.get("legacyUnchanged") is True
        assert report["apkSha256"].lower()==digest(apk.read_bytes()), "Needs matching device test"
        assert set(report["hostFailures"])=={403,409}
        for name,blend in (("mr","alpha-blend"),("vr","opaque")):
            case=report[name]
            assert case["exit"] and case["blend"]==blend and case["frames"]>5 and case["selects"]>0, name
        assert report["mr"]["visualLockedRoom"] and report["syntheticXrLock"]
        before,after=report["mr"]["before"],report["mr"]["locked"]
        assert before["lampPixels"]>1000 and abs(after["lampPixels"]/before["lampPixels"]-1)<.02
        assert max(abs(a-b) for a,b in zip(before["centroid"],after["centroid"]))<2
if __name__=="__main__":
    main()
