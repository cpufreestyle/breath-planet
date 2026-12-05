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
        js=next(raw.glob("*.js"))
        (out/js.name).write_text(hook(js.read_text("utf8"))+"\n;{const load=window.createCatStreet;window.createCatStreet=async(...args)=>{const api=await load(...args);window.meditationCity=api;return api}};","utf8")
    else:
        pat=r'window.starlightLoading.append\("([^"]+)",(\d+)\)'
        chunks=re.findall(pat,html)
        js=gzip.decompress(base64.b64decode("".join(x[0] for x in chunks))).decode()
        enc=base64.b64encode(gzip.compress(hook(js).encode(),mtime=0)).decode()
        count=len(chunks); parts=iter(enc[i*len(enc)//count:(i+1)*len(enc)//count] for i in range(count))
        html=re.sub(pat,lambda _:f'window.starlightLoading.append("{next(parts)}",{len(enc)})',html)
    (out/"index.html").write_text(add_bridge(html),"utf8")
