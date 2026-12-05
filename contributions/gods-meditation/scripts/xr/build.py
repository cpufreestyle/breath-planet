"""Build XR variants of the pinned releases. Leave the published snapshots byte-identical."""
from pathlib import Path
import base64,gzip,re,subprocess,os
assets=Path("android/vr/src/main/assets")
xr=assets/"xr"
xr.mkdir(exist_ok=True)
subprocess.run([str(Path("node_modules/.bin/esbuild.cmd").resolve()),"scripts/xr/spatial.js","--bundle","--minify","--outfile="+str(xr/"bridge.js")],check=True)
subprocess.run([str(Path("node_modules/.bin/esbuild.cmd").resolve()),"scripts/creation/app.js","--bundle","--minify","--outfile="+str(xr/"creation/app.js")],check=True)
def hook(s):
    pattern=r"(this\.render=function\(([$\w]+),([$\w]+)\)\{)(?=if\(\3!==void 0&&\3\.isCamera)"
    out,n=re.subn(pattern,lambda m:m[1]+"if(window.meditationCapture?.(this,"+m[2]+"))return;",s)
    assert n==1,n
    out=re.sub(r"(?<![\w$.])requestAnimationFrame\(", "window.worldRAF(",out)
    return re.sub(r"(?<![\w$.])cancelAnimationFrame\(", "window.worldCancel(",out)
def add_bridge(s):
    return s.replace("<head>",'<head><script src="/xr/bridge.js"></script>',1)
for name in ("cat-city","starlight"):
    raw=assets/name
    out=xr/name
    out.mkdir(exist_ok=True)
    html=(raw/"index.html").read_text("utf8")
    if name=="cat-city":
        marker="],linkedBattle=featuredBattles.find("
        assert html.count(marker)==1
        html=html.replace(marker,"],spatialCatalogue=(window.catIslandCatalogue={events:featuredBattles,buildings:BUILDING_LABELS,interiors:[...INTERIOR_ROLES]}),linkedBattle=featuredBattles.find(")
        js=next(raw.glob("*.js"))
        city_js=js.read_text("utf8")
        # Expose the same actors and building meshes used by the original game.
        # Assert the pinned signatures before generating the XR-specific copy.
        for original,extended in [
            ("findTargetById:ke,applyBuildingAction:Ae",
             'xrTargets:()=>[...ae(),...Array.from(X.values(),b=>({kind:"building",id:b.id,object:b.mesh}))],findTargetById:ke,applyBuildingAction:Ae'),
            ("godHandState(){return{hoveredEntity:", "xrTargets:()=>ie.xrTargets(),godHandState(){return{hoveredEntity:"),
            ("U.parts.forEach(({tint:te},W)=>C.setColorAt(W,f.setHex(te)))",
             'U.parts.forEach(({tint:te,object:part},W)=>{C.setColorAt(W,f.setHex(te));Object.defineProperty(part.userData,"xrInstance",{configurable:true,value:{mesh:C,index:W}})})')
        ]:
            assert city_js.count(original)==1, "Unexpected Cat Island interaction API"
            city_js=city_js.replace(original,extended)
        (out/js.name).write_text(hook(city_js)+"\n;{const load=window.createCatStreet;window.createCatStreet=async(...args)=>{const api=await load(...args);window.meditationCity=api;window.dispatchEvent(new Event('meditation-city-ready'));return api}};","utf8")
    else:
        pat=r'window.starlightLoading.append\("([^"]+)",(\d+)\)'
        chunks=re.findall(pat,html)
        js=gzip.decompress(base64.b64decode("".join(x[0] for x in chunks))).decode()
        # Identify the original animated characters for tabletop inspection, without
        # changing their meshes, update functions, route timing or spatial sound.
        for before,after in [
            ('return $==="zombie"&&K.push(', 'return et.userData.parkActor=$,$==="zombie"&&K.push('),
            ('lt=function(z){let W=new Yt;z.add(W),W.position.set(.43,2.1,-.18)',
             'lt=function(z){let W=new Yt;W.userData.parkActor="roof-zombie";z.add(W),W.position.set(.43,2.1,-.18)')
        ]:
            assert js.count(before)==1, "Unexpected original park actor layout"
            js=js.replace(before,after)
        enc=base64.b64encode(gzip.compress(hook(js).encode(),mtime=0)).decode()
        count=len(chunks); parts=iter(enc[i*len(enc)//count:(i+1)*len(enc)//count] for i in range(count))
        html=re.sub(pat,lambda _:f'window.starlightLoading.append("{next(parts)}",{len(enc)})',html)
    (out/"index.html").write_text(add_bridge(html),"utf8")
