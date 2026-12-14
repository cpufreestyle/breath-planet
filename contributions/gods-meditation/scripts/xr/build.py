"""Build XR variants of the pinned releases. Leave the published snapshots byte-identical."""
from pathlib import Path
import base64,gzip,re,subprocess,os,shutil
from island_grab_tags import tag_island_grab
from restore_release_assets import restore_release_assets

restore_release_assets()
assets=Path("android/vr/src/main/assets")
xr=assets/"xr"
xr.mkdir(exist_ok=True)
shutil.copyfile("art/arcade-sanctuary/cat-island-arcade.glb",xr/"creation/cat-island-arcade.glb")
esbuild=str(Path("node_modules/.bin/"+("esbuild.cmd" if os.name=="nt" else "esbuild")).resolve())
subprocess.run([esbuild,"scripts/xr/spatial.js","--bundle","--minify","--outfile="+str(xr/"bridge.js")],check=True)
subprocess.run([esbuild,"scripts/creation/app.js","--bundle","--minify","--outfile="+str(xr/"creation/app.js")],check=True)
subprocess.run([esbuild,"scripts/creation/room-decoder-worker.js","--bundle","--minify","--outfile="+str(xr/"creation/room-decoder.js")],check=True)
arcade=xr/"arcade"
arcade.mkdir(exist_ok=True)
shutil.copyfile("scripts/xr/guest-launcher.html",arcade/"index.html")
subprocess.run([esbuild,"scripts/xr/guest-launcher.js","--bundle","--minify","--format=esm","--external:./ink-ridge.js","--outfile="+str(arcade/"launcher.js")],check=True)
subprocess.run([esbuild,"scripts/xr/ink-ridge.js","--bundle","--minify","--format=esm","--outfile="+str(arcade/"ink-ridge.js")],check=True)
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
        # PICO's pre-immersive browser can pause window RAF while the page
        # remains visible. A startup yield must not gate creation of the XR session.
        for callback in ("y","i"):
            wait=f"await new Promise({callback}=>requestAnimationFrame({callback}))"
            assert html.count(wait)==1
            html=html.replace(wait,f"await new Promise({callback}=>window.islandBootFrame({callback}))")
        js=next(raw.glob("*.js"))
        city_js=js.read_text("utf8")
        # Keep the release snapshot untouched. Connect its authored street soundscape
        # to the XR session and shorten the siren at the original audio source.
        ambient = "const e=soundWanted&&street3visible&&!document.hidden;"
        setter = "streetSound.onclick=()=>"
        assert html.count(ambient)==1 and html.count(setter)==1
        html=html.replace(ambient, "const e=soundWanted&&(window.islandAudioVisible?.()??(street3visible&&!document.hidden));")
        html=html.replace(setter, "window.setIslandStreetSound=value=>{soundWanted=value;syncSound()};"+setter)
        for original, replacement in [
            ('ne.force?40:ee==="siren"?1400:', 'ee==="siren"?9000:ne.force?40:'),
            ('fe-(v.get(ee)||0)<Q', 'fe-(v.get(ee)??-Infinity)<Q'),
            ('function re(ee){if(m||f===!!ee)return;', 'function re(ee){if(m)return;if(f===!!ee){if(f&&e?.state==="suspended")e.resume().catch(()=>{});return}'),
            ('setEnabled:re,playSfx:Le', 'setEnabled:re,streetAudioState:()=>({enabled:f,context:e?.state??"unopened"}),playSfx:Le'),
            ('audio:G.setEnabled,refresh:', 'audio:G.setEnabled,streetAudioState:G.streetAudioState,refresh:'),
        ]:
            assert city_js.count(original)==1,original
            city_js=city_js.replace(original,replacement)
        start=city_js.index('if(ee==="siren"){')
        end=city_js.index('if(ee==="alarm"){',start)
        assert "We<3" in city_js[start:end]
        city_js=city_js[:start]+'''if(ee==="siren"){
          const filter=R(E,"lowpass",820,.7),tone=w(E,"sine",390,filter);
          filter.connect(le.input);tone.frequency.setValueAtTime(390,J);tone.frequency.linearRampToValueAtTime(550,J+.23);
          tone.frequency.linearRampToValueAtTime(395,J+.57);
          le.gain.setValueAtTime(.0001,J);le.gain.linearRampToValueAtTime(.14*ae,J+.09);
          le.gain.exponentialRampToValueAtTime(.001,J+.62);
          tone.start(J);tone.stop(J+.64);tone.onended=E.stop;return true;
        }'''+city_js[end:]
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
        (out/js.name).write_text(hook(tag_island_grab(city_js))+"\n;{const load=window.createCatStreet;window.createCatStreet=async(...args)=>{const api=await load(...args);window.meditationCity=api;window.dispatchEvent(new Event('meditation-city-ready'));return api}};","utf8")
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
        # Forward the original ignition, reset and simulation step to the tabletop host.
        for before, after in [
            ("function S(tt){let{x:st", "function S(tt){window.parkFireworks?.burst(tt);let{x:st"),
            ("function F(tt){s=0,o=0,r=0,a=11632162", "function F(tt){window.parkFireworks?.clear();s=0,o=0,r=0,a=11632162"),
            ("Q(st,rt,nt);let ot=null,Z=0", "window.parkFireworks?.step(J);Q(st,rt,nt);let ot=null,Z=0"),
        ]:
            assert js.count(before) == 1, "Unexpected original park firework layout"
            js = js.replace(before, after)
        enc=base64.b64encode(gzip.compress(hook(js).encode(),mtime=0)).decode()
        count=len(chunks); parts=iter(enc[i*len(enc)//count:(i+1)*len(enc)//count] for i in range(count))
        html=re.sub(pat,lambda _:f'window.starlightLoading.append("{next(parts)}",{len(enc)})',html)
    if name=="cat-city":
        # Let the island's first instructions paint while its renderer downloads.
        # Keep the bridge ahead of all original game scripts and RAF hooks.
        head='''<head><link rel="preload" as="script" href="/xr/bridge.js">
<script>if(new URLSearchParams(location.search).get("entry")==="island")document.documentElement.dataset.islandBoot=""</script>
<style>#island-lesson{display:none}html[data-island-boot],html[data-island-boot] body{background:transparent!important}
html[data-island-boot] body>:not(script):not(#island-lesson):not(#enter-spatial):not(#island-tap-curtain){visibility:hidden}
html[data-island-boot] #island-lesson:not([hidden]){display:block;visibility:visible!important;position:fixed;z-index:2147483645;inset:auto 5% auto;top:28%;margin:0;text-align:center;color:#ffefd3;font:600 clamp(18px,3vmin,28px)/1.55 system-ui,sans-serif;text-shadow:0 1px 5px #10262a,0 1px 2px #10262a;pointer-events:none}</style>'''
        lesson='<p id="island-lesson" role="status">猫岛正在展开 · 即将无框进入空间</p>'
        html=html.replace("<head>",head,1).replace("<body>","<body>"+lesson+'<script src="/xr/bridge.js"></script>',1)
    else:
        html=add_bridge(html)
    (out/"index.html").write_text(html,"utf8")
