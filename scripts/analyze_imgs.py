import json, struct, sys, hashlib, io
from collections import Counter, defaultdict
p=sys.argv[1]; d=open(p,'rb').read()
hl,=struct.unpack('<I',d[4:8]); jl,=struct.unpack('<I',d[12:16])
g=json.loads(d[20:20+jl].decode())
off=20+jl; off+= (0 - off) % 4
bl,=struct.unpack('<I',d[off:off+4]); bin_=d[off+8:off+8+bl]
def data(bv): bv=g['bufferViews'][bv]; return bin_[bv['byteOffset']:bv['byteOffset']+bv['byteLength']]
# role of each image via materials
role=defaultdict(set)
for m in g.get('materials',[]):
    for k,sub in (('baseColorTexture','base'),('metallicRoughnessTexture','mr'),('normalTexture','normal'),('occlusionTexture','occ'),('emissiveTexture','emis'),('clearcoatNormalTexture','ccn')):
        st=m.get('pbrMetallicRoughness') if k=='baseColorTexture' else m
        t=(st or {}).get(k) if k!='baseColorTexture' else (m.get('pbrMetallicRoughness') or {}).get(k)
        if t: role[g['textures'][t['index']]['source']].add(sub)
h=Counter(); sizes=Counter(); roles=Counter(); mime=Counter()
dupes=0
for i,im in enumerate(g['images']):
    b=data(im['bufferView']); k=hashlib.md5(b).hexdigest()
    h[k]+=1; mime[im.get('mimeType')]+=1
    try:
        from PIL import Image
        img=Image.open(io.BytesIO(b)); sizes['%dx%d'%(img.width//256*256, img.height//256*256)]+=1
        if img.mode not in ('RGB','L'): sizes['alpha']+=1
    except Exception: pass
    r=','.join(sorted(role.get(i,{'?'}))); roles[r]+=1
    if h[k]>1: dupes+=1
seen=set(); uq=0
for im in g['images']:
    b=data(im['bufferView']); k=hashlib.md5(b).hexdigest()
    if k in seen: continue
    seen.add(k); uq+=len(b)
print('images=%d uniq=%d  uniq_bytes=%.1fMB total=%.1fMB' % (len(g['images']), len(seen), uq/1048576, sum(len(data(im['bufferView'])) for im in g['images'])/1048576))
print('mime',dict(mime)); print('roles',dict(roles))
print('sizes',sizes.most_common(10))
