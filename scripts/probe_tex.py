import json, struct, sys, io, statistics
from collections import defaultdict
from PIL import Image
p=sys.argv[1]; d=open(p,'rb').read()
jl,=struct.unpack('<I',d[12:16]); g=json.loads(d[20:20+jl].decode())
off=20+jl; off+=(-off)%4
bl,=struct.unpack('<I',d[off:off+4]); bin_=d[off+8:off+8+bl]
def data(i): bv=g['bufferViews'][i]; return bin_[bv['byteOffset']:bv['byteOffset']+bv['byteLength']]
role=defaultdict(set)
for m in g.get('materials',[]):
    pm=m.get('pbrMetallicRoughness') or {}
    for src,key in ((pm.get('baseColorTexture'),'base'),(pm.get('metallicRoughnessTexture'),'mr'),
                    (m.get('normalTexture'),'normal'),(m.get('occlusionTexture'),'occ'),(m.get('emissiveTexture'),'emis')):
        if src: role[g['textures'][src['index']]['source']].add(key)
rows=[]
for i,im in enumerate(g['images']):
    b=data(im['bufferView']); img=Image.open(io.BytesIO(b)).convert('RGBA')
    a=img.getchannel('A')
    amin,amax=a.getextrema()
    frac=(sum(1 for v in a.resize((64,64)).getdata() if v<250)/4096)
    r=','.join(sorted(role.get(i,{'unused'})))
    rows.append((i,r,img,amin,amax,frac,len(b)))
def enc(img,maxs,mode,q=60):
    w,h=img.size
    if max(w,h)>maxs: img=img.resize((maxs,maxs),Image.LANCZOS)
    out=io.BytesIO()
    if mode=='jpg': img.convert('RGB').save(out,'JPEG',quality=q,optimize=True,progressive=False)
    else:
        if img.mode=='RGBA':
            try: img=img.quantize(256,method=Image.Quantize.FASTOCTREE)
            except Exception: pass
        img.save(out,'PNG',optimize=True)
    return out.getvalue()
stat=defaultdict(list)
for (i,r,img,amin,amax,frac,n) in rows:
    stat[r+('|opaque' if frac<0.01 else '|alpha')].append(n)
    for ms,md in ((512,'jpg'),(512,'png512'),(256,'png256')):
        e=len(enc(img,ms,'jpg' if md=='jpg' else 'png',60))
        stat['ENC '+md+'@%d '%ms+r+('|opaque' if frac<0.01 else '|alpha')].append(e)
for k in sorted(stat):
    v=stat[k]; print('%-32s n=%3d  avg %6.0fKB  sum %5.1fMB  min %4.0f max %5.0f'%(k,len(v),statistics.mean(v)/1024,sum(v)/1048576,min(v)/1024,max(v)/1024))
