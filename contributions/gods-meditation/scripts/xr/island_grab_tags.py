"""Tag exact vertex spans of grab targets inside the pinned Cat Island collectors."""

import re

def tag_island_grab(source):
    def replace(old, new, count=1):
        nonlocal source
        assert source.count(old) == count, f"Unexpected Cat Island grab signature: {old}"
        source = source.replace(old, new)

    # The author's merge preserves primitive order. Tags annotate the resulting
    # geometry without changing vertex data, draw calls or transforms.
    for result, part in (("l", "u"), ("u", "h")):
        old = f"build(){{let {result}=Kt(e,!1);for(let {part} of e){part}.dispose();"
        new = (f'mark(id){{this.grabId=id}},build(){{let {result}=Kt(e,!1);'
               'if(this.grabTags){const ranges=[];let start=0;for(let index=0;index<e.length;index++){'
               'const count=e[index].attributes.position.count,id=this.grabTags[index];'
               'if(id){const previous=ranges.at(-1);'
               'if(previous?.id===id&&previous.start+previous.count===start)previous.count+=count;'
               'else ranges.push({id,start,count})}start+=count}'
               f'{result}.userData.islandGrabRanges=ranges;this.grabTags=null}}'
               f'for(let {part} of e){part}.dispose();')
        replace(old, new, 4 if result == "l" else 1)

    # Record each tagged span against the collector's private primitive array.
    for name in ("Wf", "xm", "bs", "uu"):
        match = re.search(r"function " + name + r"\(t\)\{let e=\[\]", source)
        assert match, name
        start = match.start()
        end = source.index("mark(id){this.grabId=id}",start)
        fragment = source[start:end]
        assert "e.push(" in fragment, name
        # Each collector's helper writes primitives immediately to e; use the
        # mark method to install tags at the final original array indices.
        needle = "mark(id){this.grabId=id}"
        new_mark = ('mark(id){if(!this.grabTags)this.grabTags=[];'
                    'for(let i=this.grabCursor??0;i<e.length;i++)this.grabTags[i]=this.grabId;'
                    'this.grabCursor=e.length;this.grabId=id}')
        source = source[:end] + source[end:].replace(needle, new_mark, 1)
        build = source.index("build(){let ",end)
        source = source[:build] + source[build:].replace("build(){let ", "build(){this.mark(null);this.grabCursor=0;let ", 1)

    replace('for(let K of kM){let{id:H,shortName:q,x:U,z:C,roof:te}=K,W=s.get(H)||K.label;',
            'for(let K of kM){let{id:H,shortName:q,x:U,z:C,roof:te}=K,W=s.get(H)||K.label;o.mark(H);r.mark(H);')
    for marker, ident in [
        ('i.box(x,23.8+1.8,.65,-3.6,10.6,1.3,6.2)', 'skyline-twin-towers'),
        ('i.cyl(x,31.8,.55,-3.8,2.9,3.2,1.1,8)', 'skyline-spiral-tower'),
        ('i.box(x,16.4,.65,-10.2,5.4,1.3,5)', 'skyline-west-tower'),
        ('i.box(x,28.4-2.6,-.25,17.2,5.4,1.1,4.6)', 'skyline-harbor-tower'),
        ('i.box(x,-28+2.5,-.25,19.6,5.2,1.1,4.2)', 'skyline-bay-tower'),
    ]:
        boundary = source.index(marker)
        if source[boundary-1] == "}":
            marker = "}" + marker
            replace(marker, f'}}i.mark("{ident}");s.mark("{ident}");o.mark("{ident}");'+marker[1:])
        else:
            replace(marker, f'i.mark("{ident}");s.mark("{ident}");o.mark("{ident}");'+marker)

    replace('i.tube(P,q,38,.18,4,!0);', 'i.mark("rail:coaster"),s.mark("rail:coaster"),i.tube(P,q,38,.18,4,!0);')
    replace('i.cyl(w,xt.x,.35+kt*.5,xt.z,.09,.12,kt,5)}}', 'i.cyl(w,xt.x,.35+kt*.5,xt.z,.09,.12,kt,5)}i.mark(null);s.mark(null)}')
    replace('i.tube(w,U,50,.32,4,!0)', 'i.mark("rail:monorail"),s.mark("rail:monorail"),i.tube(w,U,50,.32,4,!0)')
    replace('i.cyl(p,we.x,Pe*.5,we.z,.24,.46,Pe,5)', 'i.mark("rail:cable"),s.mark("rail:cable"),i.cyl(p,we.x,Pe*.5,we.z,.24,.46,Pe,5)')
    # End the monorail range at the exact transition to cable geometry.
    replace('{for(let we of[C,te]){let Pe=we.y;', '{i.mark(null);s.mark(null);for(let we of[C,te]){let Pe=we.y;')
    replace('s.box(r,G,-.32,Me,7.6,1.15,4.8)', 's.mark("police-hq"),o.mark("police-hq"),s.box(r,G,-.32,Me,7.6,1.15,4.8)')
    replace('s.box(u,G+1.6,.25,48.75,1.9,.22,2.6)', 's.mark("black-reef-prison"),o.mark("black-reef-prison"),s.box(u,G+1.6,.25,48.75,1.9,.22,2.6)')
    for start, end, ident in [
        ('i.cyl(r,me,.68,je,1.65,1.75,.32,6)', 'k(-30.6-4.2,.38,29.5+2.6,"sakura",1.18)', 'leisure-garden-pavilion'),
        ('i.box(x,-27.2-.35,1.65,24.4-.3,3.2,2.55,2.8)', 'B(-27.2+1.65,.36,24.4+1.25,13134403,p)', 'leisure-cafe'),
        ('i.box(p,26.2+.2,1.58,24.5-.2,3.1,2.45,2.7)', 'B(26.2-1.45,.36,24.5+1.35,_,p)', 'leisure-observatory'),
        ('i.cyl(r,je,st+.12,pt,2.35,2.45,.24,12)', 'i.mark("rail:coaster")', 'leisure-carousel-pavilion'),
    ]:
        replace(start, f'i.mark("{ident}"),s.mark("{ident}"),'+start)
        replace(end, 'i.mark(null),s.mark(null),'+end)
    replace('for(let[$e,xt,kt,wt]of[[-29.8,42,P,p],[-29.8,44.3,g,b]]){',
            'for(let[$e,xt,kt,wt]of[[-29.8,42,P,p],[-29.8,44.3,g,b]]){i.mark("leisure-kiosk-"+xt);s.mark("leisure-kiosk-"+xt);')
    replace('i.cyl(P,-29.8,2.65,42.15,.43,.43,.16,12,Math.PI/2,0,0)',
            'i.mark("leisure-kiosk-42"),s.mark("leisure-kiosk-42"),i.cyl(P,-29.8,2.65,42.15,.43,.43,.16,12,Math.PI/2,0,0)')
    replace('i.box(g,-29.8,2.58,44.39,1.28,.57,.2)',
            'i.mark("leisure-kiosk-44.3"),s.mark("leisure-kiosk-44.3"),i.box(g,-29.8,2.58,44.39,1.28,.57,.2)')
    replace('let Ce=K.x,_e=K.y,me=K.z;', 'i.mark(null);s.mark(null);let Ce=K.x,_e=K.y,me=K.z;')
    return source
