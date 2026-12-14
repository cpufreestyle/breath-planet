"""The exact cacheable server routes; documentation/source assets are private."""
import re
from pathlib import Path

ROOT=Path(__file__).resolve().parents[2]
def cache_entries():
    source=(ROOT/'android/vr/src/main/java/org/stillplayer/vr/SpatialWorldServer.kt').read_text('utf-8')
    paths=[]
    for name in ('files','natureFiles'):
        match=re.search(r'private val '+name+r'\s*=\s*setOf\((.*?)\)',source,re.S)
        assert match, name
        paths.extend(re.findall(r'"([^"]+)"',match[1]))
    entries={}
    for path in paths:
        if path.endswith('.flac') or path=='creation/park-island.glb': continue
        entries['xr/'+path]='assets/'+(path if path.endswith(('.bin','.mp3')) else 'xr/'+path)
    assert {'xr/creation/app.js','xr/creation/sound/shore.ogg','xr/creation/sound/deep.ogg','xr/creation/sound/stars.ogg'}<=entries.keys()
    return entries
