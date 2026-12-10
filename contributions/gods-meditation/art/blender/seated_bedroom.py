"""Rebuild the seated bedroom in metres, then batch a copy for the 3.5x XR room."""
import argparse
import hashlib
import json
import math
import random
import shutil
import struct
import subprocess
import sys
import zlib
from pathlib import Path

import bpy
from mathutils import Matrix, Vector
from mathutils.bvhtree import BVHTree


ROOT = Path(__file__).resolve().parents[2]
ART = ROOT / "art/blender"
SURFACES = ART / "bedroom-surfaces"
ASSETS = ROOT / "android/vr/src/main/assets/xr/creation/nature"
QA = ROOT / "qa/bedroom"
GLB = ASSETS / "seated-room.glb"
EYE = (.12, -1.23, 1.48)
RUNTIME_SCALE = 3.5
rng = random.Random(106)
pi, sin, cos = math.pi, math.sin, math.cos
parser = argparse.ArgumentParser()
parser.add_argument("--preview", action="store_true")
parser.add_argument("--render", action="store_true")
options = parser.parse_args(sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else [])
bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene
sc.unit_settings.system = 'METRIC'
sc.unit_settings.scale_length = 1
sc.render.threads_mode = 'FIXED'
sc.render.threads = 2
bpy.context.preferences.filepaths.save_version = 0
QA.mkdir(exist_ok=True, parents=True)
images = {}
for key in ["walnut", "linen", "curtain", "plaster"]:
    file = SURFACES / (key + ".jpg")
    if file.exists():
        images[key] = bpy.data.images.load(str(file))
        images[key].pack()
    elif not options.preview:
        raise FileNotFoundError(file)


def linear_channel(c):
    c = int(c, 16) / 255
    return c / 12.92 if c <= .04045 else ((c + .055) / 1.055) ** 2.4


def material(name, color, tex="", rough=.78, metal=0, emission=0):
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    tint = tuple(linear_channel(color[i:i+2]) for i in (0,2,4))
    m.diffuse_color = (*tint, 1)
    m["surface"] = tex
    m["tint"] = list(tint)
    m["rough"] = rough
    m["metal"] = metal
    m["emit"] = emission
    bs = m.node_tree.nodes.get("Principled BSDF")
    bs.inputs["Base Color"].default_value = (*tint, 1)
    bs.inputs["Roughness"].default_value = rough
    bs.inputs["Metallic"].default_value = metal
    if emission:
        bs.inputs["Emission Color"].default_value = (*tint, 1)
        bs.inputs["Emission Strength"].default_value = emission
    if tex in images:
        nt = m.node_tree
        img = nt.nodes.new('ShaderNodeTexImage')
        img.image = images[tex]
        mix = nt.nodes.new('ShaderNodeMixRGB')
        mix.blend_type = 'MULTIPLY'
        mix.inputs[0].default_value = 1
        mix.inputs[2].default_value = (*tint, 1)
        nt.links.new(img.outputs['Color'],mix.inputs[1])
        nt.links.new(mix.outputs[0],bs.inputs["Base Color"])
        bump = nt.nodes.new('ShaderNodeBump')
        bump.inputs["Strength"].default_value = .13 if tex != 'plaster' else .07
        bump.inputs["Distance"].default_value = .0018
        nt.links.new(img.outputs['Color'], bump.inputs["Height"])
        nt.links.new(bump.outputs["Normal"], bs.inputs["Normal"])
    return m


plaster = material('Neutral grey limewash', 'e6f1ff', 'plaster')
recess = material('Cool shade inside niche', 'b4bcc1','plaster')
trim = material('Soft-edged cornice', 'dee7ed', 'plaster')
woods = [material('Oiled walnut '+str(i), c, 'walnut', .53) for i,c in enumerate(
    ['f2e5d5','f9f0e2','e6d7c5','fff9eb','f0d9bb'])]
endwood = material('Dark walnut endgrain','b69c7d','walnut',.54)
linen = material('Natural washed flax','eeeae2','linen')
pillowcloth = material('Ivory pillow linen','fffaf0','linen')
taupe = material('Weathered fawn linen','aca399','linen')
sage = material('Woven muted teal','7b9492','linen')
hem = material('Throw selvedge','617a79','linen')
rug = material('Charcoal wool rug','625c55','linen',.95)
curtain = material('Bronze unlined curtain','f1e2d3','curtain',.93)
sheer = material('Window voile','ffebc9','linen',.92,0,.19)
glow = material('Daylight glazing','fff1cf','',.72,0,1.6)
black = material('Patinated bronze','51483d','',.42,.55)
shade = material('Spun lamp shade','c5bca9','',.51,.27)
vases = [material('Earthenware '+str(i),c,'',r) for i,(c,r) in enumerate(
    [('c3a98c',.69),('ded8c8',.45),('8c8070',.79),('4f5350',.38),('74614e',.78)])]
twig = material('Winter twig','68543c','',.88)
olive = material('Olive leaf','74775a','',.86)


def group(name):
    global collection
    collection = bpy.data.collections.new(name)
    sc.collection.children.link(collection)


def adopt(o, name, mat):
    o.name = name
    if o.data.materials:
        o.data.materials.clear()
    o.data.materials.append(mat)
    for c in list(o.users_collection):
        c.objects.unlink(o)
    collection.objects.link(o)
    return o


def mesh(name, verts, faces, mat, smooth=False):
    data = bpy.data.meshes.new(name)
    data.from_pydata(verts, [], faces)
    data.update()
    o = bpy.data.objects.new(name,data)
    collection.objects.link(o)
    data.materials.append(mat)
    if smooth:
        for p in data.polygons:
            p.use_smooth = True
    return o


def box(name, xyz, sizes, mat, bevel=0):
    bpy.ops.mesh.primitive_cube_add(size=1, location=xyz)
    o = adopt(bpy.context.object,name,mat)
    o.data.transform(Matrix.Diagonal((*sizes,1)))
    if bevel:
        mod = o.modifiers.new('Hand eased edges','BEVEL')
        mod.width = bevel
        mod.segments = 2
        mod = o.modifiers.new('Planar face normals','WEIGHTED_NORMAL')
    return o


def grid(name, nx, ny, point, mat, smooth=True):
    verts = [point(ix/nx,iy/ny) for iy in range(ny+1) for ix in range(nx+1)]
    stride = nx+1
    faces = [(i,i+1,i+stride+1,i+stride) for j in range(ny)
             for i in range(j*stride,j*stride+nx)]
    return mesh(name,verts,faces,mat,smooth)


def tube(name, points, radii, mat, sides=8):
    verts, faces = [], []
    for i, xyz in enumerate(points):
        p = Vector(xyz)
        tangent = (Vector(points[min(i+1,len(points)-1)])-Vector(points[max(i-1,0)])).normalized()
        base = tangent.cross(Vector((0,1,0)) if abs(tangent.y)<.9 else Vector((1,0,0))).normalized()
        perp = tangent.cross(base)
        radius = radii if isinstance(radii,(int,float)) else radii[i]
        for s in range(sides):
            a=2*pi*s/sides
            verts.append(p+radius*(cos(a)*base+sin(a)*perp))
            if i:
                j=(i-1)*sides+s
                k=(i-1)*sides+(s+1)%sides
                faces.append((j,k,k+sides,j+sides))
    faces.extend([tuple(reversed(range(sides))),tuple(range(len(verts)-sides,len(verts)))])
    return mesh(name,verts,faces,mat,True)


def lathe(name, xyz, profile, mat, sides=32):
    x,y,z = xyz
    verts,faces = [],[]
    for i,(r,h) in enumerate(profile):
        for j in range(sides):
            a = 2*pi*j/sides
            verts.append((x+r*cos(a),y+r*sin(a),z+h))
            if i:
                b=(i-1)*sides+j
                c=(i-1)*sides+(j+1)%sides
                faces.append((b,c,c+sides,b+sides))
    faces.extend([tuple(reversed(range(sides))), tuple(range(len(verts)-sides,len(verts)))])
    return mesh(name,verts,faces,mat,True)


def rounded_rect(x0,x1,y0,y1,r):
    result=[]
    for x,y,start in [(x1-r,y1-r,0),(x0+r,y1-r,90),(x0+r,y0+r,180),(x1-r,y0+r,270)]:
        for i in range(13):
            a=math.radians(start+90*i/12)
            result.append((x+r*cos(a),y+r*sin(a)))
    return result


group('01 · Enclosure and stepped cove')
cx, rad, spring, front, back, height = 2.59,.65,1.96,3.46,3.89,2.80
x0,x1=cx-rad,cx+rad
box('Headwall, left of alcove', ((-1.79+x0)/2,front+.07,height/2),
    (x0+1.79,.14,height),plaster,.009)
box('Headwall, right pier', ((x1+3.73)/2,front+.07,height/2),
    (3.73-x1,.14,height),plaster,.008)
arc = [(cx+rad*cos(pi-pi*i/36),spring+rad*sin(pi-pi*i/36)) for i in range(37)]
for label,at_y in [('Plastered spandrel',front),('Deep spandrel',back)]:
    verts=[(x,at_y,k) for x,h in arc for k in (h,height)]
    mesh(label,verts,[(2*i,2*i+2,2*i+3,2*i+1) for i in range(36)],plaster)
edge=[(x0,.02)]+arc+[(x1,.02)]
verts=[(x,at_y,z) for x,z in edge for at_y in (front,back)]
mesh('Curved continuous alcove reveal',verts,[(2*i,2*i+1,2*i+3,2*i+2) for i in range(len(edge)-1)],recess,True)
box('Alcove back, in shadow',(cx,back+.035,1.31),(rad*2+.02,.07,2.62),recess,.015)
box('Right wall',(3.74,.05,height/2),(.14,7.7,height),plaster)
box('Wall behind seat',(0,-3.67,height/2),(7.6,.15,height),plaster)
box('Window surround left',(-3.68,-1.93,height/2),(.13,3.40,height),plaster)
box('Ceiling slab',(0,.10,2.95),(7.66,7.81,.12),plaster,.018)
for i,(inset,z,thick,radius) in enumerate([(.0,2.69,.10,.67),(.135,2.755,.083,.74),(.265,2.832,.065,.83)]):
    outer=rounded_rect(-3.73+inset,3.74-inset,-3.68+inset,3.97-inset,radius)
    inner=rounded_rect(-3.73+inset+.17,3.74-inset-.17,-3.68+inset+.17,3.97-inset-.17,radius+.06)
    vs=[(x,y,zz) for a,zz in [(outer,z),(inner,z),(inner,z+thick),(outer,z+thick)] for x,y in a]
    n=len(inner)
    fs=[(j*n+k,j*n+(k+1)%n,((j+1)%4)*n+(k+1)%n,((j+1)%4)*n+k) for j in range(4) for k in range(n)]
    mesh('Stepped cove '+str(i+1),vs,fs,trim)
box('Lime skirting',(.075,front-.018,.058),(3.73,.038,.116),trim,.005)
box('Skirting, right',(3.647,-.1,.061),(.035,7.2,.122),trim,.006)

group('02 · Walnut boards and floating platform')
for row in range(36):
    y=-3.66+row*.213
    x=-3.66
    while x<3.66-.005:
        length=min(rng.uniform(1.2,2.12) if x>-3.65 else rng.uniform(.35,1.9),3.66-x)
        box('Staggered oak board', (x+length/2,y+.106,-.033),(length-.0025,.211,.063),rng.choice(woods))
        x+=length
box('Charcoal rug',(.13,1.31,.009),(3.4,3.79,.016),rug,.008)
box('Recessed platform plinth',(.12,1.74,.08),(2.65,2.83,.15),endwood,.025)
for j in range(14):
    y=.11+j*.236
    box('Platform bookmatched plank',(.12,y+.118,.154),(2.88,.234,.097),rng.choice(woods),.004)

group('03 · Glazed corner and weighted drapes')
box('Window light, front',(-2.73,3.98,1.49),(1.86,.04,2.96),glow)
box('Window light, side',(-3.73,1.87,1.49),(.04,4.23,2.96),glow)
for y in [.0,.93,1.86,2.79,3.72]:
    box('Narrow mullion',(-3.66,y,1.46),(.045,.032,2.88),shade)
def drapery(u,v,width,seed,rail,hem):
    # Unequally spaced pinches open into broad, skewed valleys. Extra drop
    # folds out on the sill/floor and settles against it at a wavy hem.
    t=1-v
    warp=.15*sin(2*pi*u+seed)+.06*sin(5*pi*u+.4*seed)
    phase=2*pi*(width/.197)*(u+.22*warp)+seed
    phase+=t*(1.2*sin(3.2*u+seed)+.57*sin(5.4*u-seed))
    wave=cos(phase)+.24*cos(2*phase+.48*sin(2*pi*u))
    lip=t**8
    depth=(.050+.030*t+.022*sin(3.7*pi*u+seed))*wave
    depth-=lip*(.18+.065*sin(phase*.55+seed))+.04*sin(pi*t)
    x=width*u+t*(.055*sin(phase*.40+seed)+.058*(u-.5))+.022*lip*sin(phase)
    z=hem+(rail-hem)*(v**1.22)+lip*(.018+.017*cos(phase)+.020*sin(2*pi*u+seed)**2)
    return x,depth,z

for i,(start,width,phase) in enumerate([(-3.66,.79,.64),(-2.85,1.08,2.75)]):
    def front_drape(u,v):
        dx,dy,z=drapery(u,v,width,phase,2.755,.515)
        settle=(1-v)**9
        # The heavy hem lies on the bench; the last few centimetres of
        # cloth turn towards the room instead of hanging above the glazing.
        z=z*(1-settle)+(.5125+.002*sin(12*u+phase))*settle
        return start+dx,3.63+dy-.125*settle,z
    grid('Pinch pleats resting on walnut sill '+str(i+1),int(70*width),19,front_drape,curtain)
for j,(ystart,length,mt) in enumerate([(-.21,.98,curtain),(.78,1.43,sheer),(2.22,1.57,curtain)]):
    def side_drape(u,v):
        along,depth,z=drapery(u,v,length,.91+j*2.05,2.75,.012)
        return -3.56-depth,ystart+along,z
    grid('Pooled window return '+str(j),int(length*58),19,side_drape,mt)
box('Built-in window seat',(-2.65,3.05,.244),(1.79,.96,.47),woods[2],.025)
box('Window seat top',(-2.65,3.05,.48),(1.82,.94,.061),woods[1],.025)
box('Bench cushion',(-3.18,3.18,.56),(.48,.68,.10),taupe,.046)
box('Deep window sill behind curtain',(-2.73,3.745,.247),(1.92,.48,.496),woods[2],.004)


def spow(x,p):
    return math.copysign(abs(x)**p,x)


group('04 · Bed, sewn bedding and folded coverlet')
box('Walnut inner bed base',(.12,2.13,.265),(1.83,2.13,.127),endwood,.046)
box('Mattress on platform',(.12,2.13,.38),(1.85,2.13,.24),linen,.10)
box('Linen headboard',(.12,3.17,.565),(1.99,.12,.64),taupe,.065)


def bed_surface(u,v):
    # Polar radius across the top, across the rolled piping and down the hanging sides.
    side=int(u*4)%4
    t=2*((u*4)%1)-1
    xx,yy=[(1,t),(-t,1),(-1,-t),(t,-1)][side]
    norm=(abs(xx)**7+abs(yy)**7)**(1/7)
    nx,ny=xx/norm,yy/norm
    a=math.atan2(ny,nx)
    if v<.77:
        s=max(.0001,v/.77)
        w,d,h=.944*s,1.004*s,.571-.025*s*s
    else:
        b=(v-.77)/.23*pi*.88
        w,d,h=.944+.082*sin(b),1.004+.080*sin(b),.546-.176*(1-cos(b))
    # The duvet widens towards the nearer corners while its head stays at
    # the narrow upholstered headboard. Only change the silhouette in X.
    foot=(1-ny)*.5
    x=.12+w*nx*(1+.165*foot)
    y=2.09+d*ny
    ridge=(.008*sin(15*x+2.6*sin(2.3*y))+.005*sin(19*y-4*x)+.005*cos(9*x+5*y))
    gather=.011*sin(19*a+1.3*sin(7*a))*(.35+.65*cos(4*a+1)**2)
    fall=max(0,(v-.65)/.35)
    return (x+nx*gather*fall,y+ny*gather*fall,h+ridge+gather*.52*fall)

grid('Hand-draped linen duvet',136,32,bed_surface,linen)
tube('Soft rolled duvet edge',[bed_surface(i/136,1) for i in range(137)],.005,linen,6)


def pillow(name,x,y,z,w,d,tilt,twist,mat):
    vs,fs=[],[]
    angles=76
    rings=9
    for side in (-1,1):
        for k in range(rings+1):
            r=max(.0006,k/rings)
            for j in range(angles):
                a=j/angles*2*pi
                px=w*.5*r*spow(cos(a),.42)
                py=d*.5*r*spow(sin(a),.42)
                # Seamed edge tightens at the corners; compressed stripes fade into the fill.
                edge=r**6
                wrinkles=.016*sin(33*a+3*sin(a*5))*(.4+.6*sin(a*2)**4)*edge
                h=side*(.011+.104*(1-r**3)**.72)+wrinkles
                lift=py*cos(tilt)-h*sin(tilt)
                zz=py*sin(tilt)+h*cos(tilt)
                vs.append((x+px*cos(twist)-lift*sin(twist),y+px*sin(twist)+lift*cos(twist),z+zz))
                if k:
                    c=len(vs)-1
                    j1=c-j+(j+1)%angles
                    face=(c-angles,j1-angles,j1,c)
                    fs.append(face if side<0 else tuple(reversed(face)))
        ring0=len(vs)-(rings+1)*angles
        fs.append(tuple(ring0+i for i in (range(angles) if side<0 else reversed(range(angles)))))
    row=(rings+1)*angles
    edge0=rings*angles
    for j in range(angles):
        l=(j+1)%angles
        fs.append((edge0+j,edge0+l,row+edge0+l,row+edge0+j))
    o=mesh(name,vs,fs,mat,True)
    tube(name+' sewn welt',[vs[row+edge0+j%angles] for j in range(angles+1)],.0055,mat,6)
    return o


for x,delta in [(-.36,-.04),(.60,.035)]:
    pillow('Backrest cushion',x,2.962,.704,.96,.57,.85,delta,taupe)
    pillow('Feather pillow',x,2.82,.694,.81,.51,.67,-delta*.7,pillowcloth)


def throw_point(u,v):
    f=u*2-1
    spill=max(0,(abs(f)-.88)/.12)
    x=.12+.935*(f/.88 if abs(f)<.88 else math.copysign(1,f))
    x+=math.copysign(.105*sin(spill*pi/2),f)
    y=1.52+.405*v+.016*sin(3.2*f+.6)+.009*sin(8*f+v*3)
    z=.611+.007*sin(9*f+3*v)+.004*sin(22*f-v)-.101*spill**1.9+.012*math.exp(-((v-.91)/.085)**2)
    return (.12+(x-.12)*(1+.165*(3.09-y)/2.0),y,z)

grid('Loose sage throw',68,18,throw_point,sage)
for v in [.026,.047,.947]:
    grid('Woven edge stripe',68,2,lambda u,t:tuple(Vector(throw_point(u,v+t*.007))+Vector((0,0,.0015))),hem)
for i in range(52):
    p=Vector(throw_point(i/51,0))
    tube('Short throw fringe',[p,p+Vector((.001,-.014,-.001)),p+Vector((.004*sin(i),-.027,-.003))],.0017,sage,4)

group('05 · Warm grey relief over headboard')
frame = material('Graphite wood frame','534c43','walnut',.58)
canvas = material('Raw umber artist linen','958b7d','linen',.93)
reliefs=[material('Gesso relief '+str(i),c,'plaster') for i,c in enumerate(['8b8377','827b71','898174'])]
artx,artz=.13,1.39
box('Shadow gap art frame',(artx,3.396,artz),(1.91,.071,.671),frame,.012)
box('Woven art ground',(artx,3.350,artz),(1.873,.028,.635),canvas,.007)
for j,(offset,rx,rz) in enumerate([(-.40,.32,.298),(.206,.375,.31),(.623,.23,.294)]):
    relief_depth=3.329-j*.004
    vs=[(artx+offset,relief_depth,artz)]
    for k in range(85):
        a=2*pi*k/84
        vs.append((artx+offset+rx*cos(a),relief_depth,artz+rz*sin(a)))
    mesh('Overlapping gesso form '+str(j),vs,[(0,k,k+1) for k in range(1,85)],reliefs[j])

group('06 · Curved bronze reading light and bud vase')
lx,ly=-1.80,2.43
lathe('Weighted reading lamp foot',(lx,ly,.004),[(.12,0),(.154,.017),(.155,.035),(.119,.054),(.022,.063)],black)
tube('Bent gooseneck',[(lx,ly,.055),(lx+.007,ly,.72),(lx+.029,ly,1.19),(lx+.046,ly,1.32),
    (lx+.072,ly,1.40),(lx+.11,ly,1.46),(lx+.17,ly,1.50),(lx+.24,ly,1.514),
    (lx+.30,ly,1.50),(lx+.35,ly,1.47),(lx+.36,ly,1.425)],.012,black,12)
lathe('Spun reading shade',(lx+.36,ly,1.333),[(.174,0),(.18,.013),(.16,.057),(.11,.096),(.05,.11),(.023,.113)],shade)
lathe('Reading bulb rim',(lx+.36,ly,1.33),[(.158,0),(.16,.005)],pillowcloth)


def vessel(name,x,y,z,r,h,shape,mat):
    styles=[
        [(0,.56),(.04,.72),(.18,.87),(.47,1),(.70,.90),(.87,.53),(.96,.35),(1,.37)],
        [(0,.53),(.08,.65),(.32,.86),(.54,.87),(.68,.61),(.76,.35),(.99,.31),(1,.35)],
        [(0,.41),(.08,.57),(.22,.87),(.47,1),(.78,.95),(.98,.82),(1,.84)],
        [(0,.52),(.18,.61),(.71,.59),(.78,.39),(.96,.39),(1,.43)]]
    p=styles[shape]
    out=[(rr*r,zz*h) for zz,rr in p]+[(p[-1][1]*r-.005,h),(p[-1][1]*r-.006,h*.82),(.003,.65*h)]
    return lathe(name,(x,y,z),out,mat)


vx,vy=-1.12,2.93
vessel('Hand thrown tall bud vase',vx,vy,.205,.117,.34,1,vases[0])
for j in range(8):
    ang=rng.uniform(0,2*pi)
    reach=rng.uniform(.12,.36)
    ht=rng.uniform(.34,.72)
    pts=[]
    for k in range(7):
        t=k/6
        pts.append((vx+cos(ang)*reach*t**1.35+.014*sin(7*t+j)*t,vy+sin(ang)*reach*.49*t,
                    .48+ht*t-.075*t*t))
    tube('Bare flowering stem',pts,[.0065,.0056,.0047,.0039,.0031,.0023,.0012],twig,6)
    for k in [3,4,5]:
        p=Vector(pts[k])
        off=Vector((rng.uniform(-.098,.091),rng.uniform(-.055,.055),rng.uniform(.044,.091)))
        tube('Side twig',[p,p+off*.6,p+off], [.003,.0019,.001],twig,5)
        if j%3==0:
            lathe('Unopened bud',p+off,[(.002,0),(.006,.005),(.004,.013),(.001,.017)],vases[0],8)

group('07 · Recessed walnut display and studio pottery')
box('Cabinet carcass',(cx,3.65,.26),(1.30,.50,.51),endwood,.013)
for x in [cx-.322,cx+.322]:
    box('Flush cabinet door',(x,3.388,.25),(.635,.041,.472),woods[2],.008)
for i,z in enumerate([.53,1.04,1.54,2.0]):
    box('Dark shelf with eased edge',(cx,3.63,z),(2*rad-.024,.48,.047),woods[i],.009)
    box('Shelf underside',(cx,3.61,z-.024),(2*rad-.041,.45,.007),endwood,.003)
for i,(x,z,r,h,shape,m) in enumerate([
    (2.11,2.024,.077,.105,2,0),(2.29,2.024,.067,.158,1,1),(2.87,2.024,.051,.101,0,1),
    (3.00,2.024,.042,.147,1,2),(2.32,1.564,.105,.147,0,2),(2.63,1.564,.079,.115,2,1),
    (2.93,1.564,.105,.105,0,4),(3.09,1.564,.052,.09,3,2),(2.10,1.064,.067,.113,2,0),
    (2.26,1.064,.049,.229,3,3),(2.64,1.064,.088,.226,1,3),(2.98,1.064,.067,.154,0,1),
    (3.10,1.064,.052,.168,1,1)]):
    vessel('Wheel-thrown vessel '+str(i+1),x,3.62+rng.uniform(-.05,.04),z,r,h,shape,vases[m])
for x,z,w,h in [(2.18,.555,.24,.265),(2.50,.555,.165,.30),(2.88,.555,.30,.345)]:
    box('Leaning framed study',(x,3.579,z+h*.5),(w,.031,h),black,.007).rotation_euler.x=-.10
    box('Study paper',(x,3.552,z+h*.51),(w*.78,.012,h*.78),canvas,.003).rotation_euler.x=-.10
    for j in range(4):
        pts=[(x-w*.29+k*w*.096,3.538,z+h*(.3+j*.06)+h*.058*sin(k*.9+j)) for k in range(7)]
        tube('Charcoal landscape in miniature',pts,.0035,reliefs[j%3],5)
vessel('Shelf herb pot',2.085,3.61,1.565,.065,.075,2,vases[4])
for j in range(15):
    a=2*pi*j/15
    p=Vector((2.085,3.61,1.62))
    tip=p+Vector((.091*cos(a),.064*sin(a),.065+.035*sin(j)))
    side=Vector((-.012*sin(a),.012*cos(a),.006))
    mesh('Olive sprig',[p,p.lerp(tip,.48)+side,tip,p.lerp(tip,.5)-side],[(0,1,2,3)],olive)

group('08 · Quiet side walls')
box('Rear wall oak rail',(.82,-3.55,1.03),(2.81,.055,.075),woods[2],.012)
box('Right return base cabinet',(3.38,-1.12,.34),(.51,1.71,.67),woods[3],.018)
box('Right return cabinet top',(3.37,-1.12,.69),(.55,1.75,.04),trim,.013)
vessel('Return cabinet pitcher',3.37,-1.42,.71,.10,.205,1,vases[1])

# A pair of feathered window slits projects continuously over each receiving
# surface. The runtime uses this one alpha-blended batch without a shadow map.
group('09 · Sun from the corner window')
sunwash=material('Transmitted late morning light','ffe4b7','',.93,0,.36)
sunwash['surface']='sunwash'
def sun_opacity(p):
    x,y,z=p
    # A single interrupted shaft. Its projection follows the same direction
    # on sill, apron and floor. Reflected illumination spreads up the wall.
    if abs(y-3.453)<.001:
        return .24*math.exp(-((x+1.72)/1.15)**2-((z-1.34)/1.09)**2)
    axis=2.15+.36*(x+2.78)+.77*z
    across=y-axis
    shadow=.48+.52*min(1,abs((across-.135)/.031))
    shaft=.62*math.exp(-abs((across+.012)/.153)**3)*shadow
    fringe=.10*math.exp(-((across+.22)/.125)**2)
    reach=min(1,max(0,(-.98-x)/.55))
    return (shaft+fringe)*reach

def sun_decal(name,us,vs,point):
    o=grid(name,us,vs,point,sunwash,False)
    col=o.data.color_attributes.new(name='Window transmittance',type='BYTE_COLOR',domain='POINT')
    for i,v in enumerate(o.data.vertices):
        col.data[i].color=(*sun_color(v.co),sun_opacity(v.co))
    o.visible_shadow=False
def sun_color(p):
    return (.95,.96,1.) if abs(p.y-3.453)<.001 else (1.,.85,.64)
sun_decal('Window shafts across floor',40,36,lambda u,v:(-3.64+2.39*u,1.55+1.65*v,.001))
sun_decal('Window shafts on bench seat',48,9,lambda u,v:(-3.55+1.80*u,2.59+.91*v,.5113))
sun_decal('Window shafts on bench apron',48,8,lambda u,v:(-3.54+1.78*u,2.568,.012+.490*v))
sun_decal('Window shaft touching platform',28,23,lambda u,v:(-1.31+.62*u,.14+3.17*v,.2031))
sun_decal('Sill bounce on headwall',16,13,lambda u,v:(-1.775+2.90*u,3.453,.127+2.55*v))
sn=sunwash.node_tree
glass_light=sn.nodes.new('ShaderNodeVertexColor')
glass_light.layer_name='Window transmittance'
sn.links.new(glass_light.outputs['Alpha'],sn.nodes.get('Principled BSDF').inputs['Alpha'])
sn.links.new(glass_light.outputs['Color'],sn.nodes.get('Principled BSDF').inputs['Base Color'])


def physical_uv(o):
    geo=o.data
    uv=geo.uv_layers.active or geo.uv_layers.new(name='Surface in metres')
    mat=geo.materials[0]
    typ=mat["surface"]
    scale={'linen':(.43,.43),'plaster':(1.76,1.76),'walnut':(1.68,.56),'curtain':(.57,.6)}.get(typ,(1.,1.))
    m=o.matrix_world
    shift=(.34,.16) if o.name=='Deep window sill behind curtain' else (rng.uniform(0,1),rng.uniform(0,1))
    for poly in geo.polygons:
        normal=m.to_3x3() @ poly.normal
        a=max(range(3),key=lambda i:abs(normal[i]))
        axes=[(1,2),(0,2),(0,1)][a]
        for idx in poly.loop_indices:
            v=m @ geo.vertices[geo.loops[idx].vertex_index].co
            uv.data[idx].uv=(v[axes[0]]/scale[0]+shift[0],v[axes[1]]/scale[1]+shift[1])


bpy.context.view_layer.update()
objects=[o for o in sc.objects if o.type=='MESH']
for o in objects:
    physical_uv(o)

group('10 · Photographer and practical illumination')
camdata=bpy.data.cameras.new('Seated reference photograph')
camera=bpy.data.objects.new('Seated reference photograph',camdata)
collection.objects.link(camera)
camera.location=EYE
camera.rotation_euler=(pi/2,0,0)
camdata.lens=25.5
camdata.sensor_width=36
camdata.shift_y=.045
sc.camera=camera


def area(name, pos, target, energy, size, color):
    data=bpy.data.lights.new(name,'AREA')
    data.energy=energy
    data.shape='DISK'
    data.size=size
    data.color=color
    o=bpy.data.objects.new(name,data)
    collection.objects.link(o)
    o.location=pos
    o.rotation_euler=(Vector(target)-Vector(pos)).to_track_quat('-Z','Y').to_euler()


area('Warm west window',(-3.4,1.15,2.1),(.2,2.8,.9),355,2.35,(1,.91,.81))
area('Soft daylight through sheer',(-2.73,3.38,2.0),(-.3,1.7,.5),78,1.42,(1,.88,.73))
area('Bounce from open entry',(.0,-2.76,1.86),(.3,3.15,1.30),114,4.0,(.91,.95,1))
area('Diffused sunlight on floor',(-3.28,1.13,1.76),(-1.88,.94,.0),58,.52,(1,.83,.65))
sc.world=bpy.data.worlds.new('Daylight exterior')
sc.world.use_nodes=True
sc.world.node_tree.nodes['Background'].inputs[0].default_value=(.49,.56,.66,1)
sc.world.node_tree.nodes['Background'].inputs[1].default_value=.27
sc.render.engine='CYCLES'
sc.cycles.device='CPU'
sc.cycles.samples=16
sc.cycles.use_denoising=True
sc.cycles.max_bounces=4
sc.render.resolution_x=sc.render.resolution_y=640
sc.render.resolution_percentage=100
sc.render.image_settings.file_format='PNG'
sc.render.filepath=str(QA/('blockout.png' if options.preview else 'blender-reference.png'))
sc.view_settings.view_transform='AgX'
sc.view_settings.exposure=.5
for screen in bpy.data.screens:
    for ar in screen.areas:
        if ar.type=='VIEW_3D':
            ar.spaces.active.region_3d.view_perspective='CAMERA'
if not options.preview:
    bpy.ops.wm.save_as_mainfile(filepath=str(ART/'Seated-bedroom.blend'),compress=True)
if options.preview or options.render:
    bpy.ops.render.render(write_still=True)
if options.preview:
    sys.exit(0)

# The artist file retains separate pieces and physically lit materials. For XR, merge
# by texture/response; the corner color holds each piece's tint and coarse indirect light.
def indirect(pos,normal):
    x,y,z=pos
    upper=max(0,normal.z)
    left=max(0,-normal.x)
    light=.84+.09*left+.07*upper+.18*math.exp(-((x+2.45)/1.65)**2)
    if x>1.91 and y>3.36:
        light*=.72+.19*max(0,min(1,(3.84-y)/.48))
    if z<.22 and -.97<x<1.21 and .81<y<3.13:
        light*=.72
    return light


def hemisphere_visibility(pos,n):
    origin=pos+n*.008
    tang=n.cross(Vector((0,0,1)) if abs(n.z)<.90 else Vector((0,1,0))).normalized()
    bit=n.cross(tang)
    blocked=0.
    for i in range(8):
        az=i*2.39996
        h=.22+.72*((i*5)%8)/7
        rr=math.sqrt(1-h*h)
        d=tang*(rr*cos(az))+bit*(rr*sin(az))+n*h
        hit=tree.ray_cast(origin,d,1.05)
        if hit[0] is not None:
            blocked+=(1-hit[3]/1.05)**1.5
    return 1-.68*blocked/8


# Integrate the finite left window over its four quadrants. BVH rays keep
# the surrounding furniture, cove and shelf reveals in the lighting bake.
window_samples=[Vector((-3.35,y,z)) for y in (.52,2.13) for z in (1.03,2.44)]
def window_irradiance(pos,n):
    total=0.
    origin=pos+n*.013
    for window in window_samples:
        ray=window-origin
        distance=ray.length
        inner=ray/distance
        projected=max(0.,n.dot(inner))*max(0.,-inner.x)
        if projected and tree.ray_cast(origin,inner,distance-.035)[0] is None:
            total+=projected/(distance*distance+.8)
    return min(1.2,3.1*total)


def export_corners(geometry, coords, ns, subdivide):
    tex=geometry.uv_layers.active
    for p in geometry.polygons:
        ids=list(p.loop_indices)
        indices=[geometry.loops[j].vertex_index for j in ids]
        points=[coords[i] for i in indices]
        normals=[(ns @ geometry.corner_normals[j].vector).normalized() for j in ids]
        uv=[Vector(tex.data[j].uv) if tex else Vector((0.,0.)) for j in ids]
        if subdivide and len(points)==4:
            a,b,c,d=points
            nx=max(1,math.ceil((b-a).length/.205))
            ny=max(1,math.ceil((d-a).length/.205))
            if nx*ny>1:
                for row in range(ny):
                    for col in range(nx):
                        result=[]
                        for xx,yy in [(col,row),(col+1,row),(col+1,row+1),(col,row+1)]:
                            u,v=xx/nx,yy/ny
                            def sample(q):
                                return q[0].lerp(q[1],u).lerp(q[3].lerp(q[2],u),v)
                            result.append((sample(points),sample(normals).normalized(),sample(uv)))
                        yield result
                continue
        yield list(zip(points,normals,uv))


groups={}
dg=bpy.context.evaluated_depsgraph_get()
ray_verts=[]
ray_faces=[]
for o in objects:
    if o.data.materials[0]["surface"]=='sunwash':
        continue
    offset=len(ray_verts)
    evaluated=o.evaluated_get(dg)
    geo=evaluated.data
    ray_verts.extend(o.matrix_world @ v.co for v in geo.vertices)
    ray_faces.extend([offset+i for i in p.vertices] for p in geo.polygons)
tree=BVHTree.FromPolygons(ray_verts,ray_faces)
ao_cache={}
for o in objects:
    evaluated=o.evaluated_get(dg)
    me=bpy.data.meshes.new_from_object(evaluated,depsgraph=dg)
    mat=o.data.materials[0]
    key=mat["surface"] or ('glazing' if mat["emit"] else 'metal' if mat["metal"] else 'ceramic')
    # Preserve the planter, lamp and architectural tones without extra draw calls.
    b=groups.setdefault(key,{'verts':[],'faces':[],'normals':[],'uv':[],'color':[]})
    m=o.matrix_world
    ns=m.to_3x3().inverted().transposed()
    coords=[m @ v.co for v in me.vertices]
    subdivide=o.name.startswith(('Headwall','Staggered oak board','Platform bookmatched plank',
        'Charcoal rug','Right wall','Ceiling slab','Built-in window seat','Window seat top','Alcove back'))
    for corners in export_corners(me,coords,ns,subdivide):
        if len({tuple(c[0]) for c in corners})!=len(corners):
            continue
        face=[]
        for pos,n,uv in corners:
            face.append(len(b['verts']))
            b['verts'].append(tuple(pos/RUNTIME_SCALE))
            b['normals'].append(n)
            b['uv'].append(tuple(uv))
            if key=='sunwash':
                b['color'].append((*sun_color(pos),sun_opacity(pos)))
                continue
            sample=tuple(round(c*22) for c in pos)+tuple(round(c*8) for c in n)
            if sample not in ao_cache:
                ao_cache[sample]=(hemisphere_visibility(pos,n),window_irradiance(pos,n))
            ao,window=ao_cache[sample]
            if key=='linen':
                ao=.50+.50*ao
            if o.name.startswith(('Overlapping gesso','Woven art ground')):
                ao=1.
            val=indirect(pos,n)*ao
            if key=='plaster':
                # Keep the window shoulder light and the depth of the room
                # neutral grey. The sill bounce is shared with the floor pass.
                val*=.67+.87*window
            elif key=='curtain':
                val*=.91+.10*window+.12*max(0,-n.y)
            else:
                val*=.92+.28*window
            b['color'].append(tuple(min(1.,c*val) for c in mat["tint"])+(1.,))
        b['faces'].append(face)
    bpy.data.meshes.remove(me)

bpy.ops.object.select_all(action='DESELECT')
batch=[]
for key,b in groups.items():
    m=material('Bedroom '+key,'ffffff',key,.47 if key in ('walnut','ceramic','metal') else .86,
               .43 if key=='metal' else 0,1. if key=='glazing' else 0)
    if key in images:
        bs=m.node_tree.nodes.get('Principled BSDF')
        nt=m.node_tree
        nt.links.new(next(n for n in nt.nodes if n.type=='TEX_IMAGE').outputs['Color'],bs.inputs['Base Color'])
        bs.inputs['Normal'].links and nt.links.remove(bs.inputs['Normal'].links[0])
    if key=='sunwash':
        bs=m.node_tree.nodes.get('Principled BSDF')
        bs.inputs['Base Color'].default_value=(1,.81,.50,1)
        bs.inputs['Emission Color'].default_value=(1,.81,.50,1)
        bs.inputs['Emission Strength'].default_value=.36
        m.surface_render_method='BLENDED'
    o=mesh('Bedroom '+key,b['verts'],b['faces'],m)
    o.data.normals_split_custom_set(b['normals'])
    for p in o.data.polygons:p.use_smooth=True
    uv=o.data.uv_layers.new(name='UVMap')
    uv.data.foreach_set('uv',[v for pair in b['uv'] for v in pair])
    cols=o.data.color_attributes.new(name='Tint and sky bounce',type='BYTE_COLOR',domain='CORNER')
    cols.data.foreach_set('color',[v for col in b['color'] for v in col])
    o.data.color_attributes.active_color=cols
    if key=='sunwash':
        nt=m.node_tree
        vert=nt.nodes.new('ShaderNodeVertexColor')
        vert.layer_name=cols.name
        nt.links.new(vert.outputs['Color'],nt.nodes.get('Principled BSDF').inputs['Base Color'])
        nt.links.new(vert.outputs['Alpha'],nt.nodes.get('Principled BSDF').inputs['Alpha'])
    o.select_set(True)
    batch.append(o)
tmp=GLB.with_suffix('.staging.glb')
unpacked=QA/'seated-room.unpacked.glb'
bpy.ops.export_scene.gltf(filepath=str(unpacked),export_format='GLB',use_selection=True,
    export_yup=True,export_animations=False,export_cameras=False,export_lights=False,
    export_vertex_color='ACTIVE',export_attributes=False,export_extras=False,export_image_format='AUTO')
packer=shutil.which('gltfpack')
pack_command=[packer] if packer else [shutil.which('npm.cmd') or 'npm','exec','--yes','--package=gltfpack@1.3.0','--','gltfpack']
subprocess.run(pack_command+['-i',str(unpacked),'-o',str(tmp),'-cc','-ce','ext','-km','-si','0.48',
                             '-se','0.0035','-vp','15','-vt','13','-vc','7'],check=True)
raw=tmp.read_bytes()
doc=json.loads(raw[20:20+struct.unpack_from('<I',raw,12)[0]])
prims=[p for m in doc['meshes'] for p in m['primitives']]
assert len(prims)==len(batch) and all('COLOR_0' in p['attributes'] for p in prims)
assert len(doc['images'])==4 and all('bufferView' in i for i in doc['images'])
tris=sum(doc['accessors'][p['indices']]['count']//3 for p in prims)
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.gltf(filepath=str(tmp))
rt=sum(sum(len(p.vertices)-2 for p in o.data.polygons) for o in bpy.context.scene.objects if o.type=='MESH')
assert tris==rt
sunmesh=next(o.data for o in bpy.context.scene.objects if o.type=='MESH'
             and any(m and m.name.startswith('Bedroom sunwash') for m in o.data.materials))
layer=sunmesh.color_attributes[0]
alphas=[]
for poly in sunmesh.polygons:
    if sunmesh.materials[poly.material_index].name.startswith('Bedroom sunwash'):
        for i in poly.loop_indices:
            alphas.append(layer.data[i if layer.domain=='CORNER' else sunmesh.loops[i].vertex_index].color[3])
assert min(alphas)==0 and .42<max(alphas)<.75 and len(set(round(a*255) for a in alphas))>35
deflate_bytes=len(zlib.compress(raw,6))-6
assert len(raw)<=878312 and deflate_bytes<=726573, (len(raw),deflate_bytes)
tmp.replace(GLB)
unpacked.unlink()
manifest={'source':'art/blender/Seated-bedroom.blend','gltf':'xr/creation/nature/seated-room.glb',
    'runtimeParentScale':RUNTIME_SCALE,'eyeMetersThree':[.12,1.48,1.23],
    'sourceMeshObjects':len(objects),'triangleCount':tris,'reimportedTriangleCount':rt,
    'materialBatches':len(prims),'embeddedImages':len(doc['images']),
    'sunwashAlphaRange':[min(alphas),max(alphas)],'extensionsRequired':doc.get('extensionsRequired',[]),
    'bytes':len(raw),'deflate6Bytes':deflate_bytes,'sha256':hashlib.sha256(raw).hexdigest()}
(QA/'asset.json').write_text(json.dumps(manifest,indent=2)+'\n',encoding='utf-8')
print(json.dumps(manifest))
