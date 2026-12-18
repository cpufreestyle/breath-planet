package org.stillplayer.vr

import android.util.Log

// Explicit debug-only, one-shot regression replay. Never substitutes for real tracking.
internal suspend fun nativeProbe(g:IslandGame){
    fun tick(l:Hand?=null,r:Hand?=null,steps:Int=1){repeat(steps){g.tick(.03334f,l,r)}}
    fun pinch(p:V,closed:Boolean=true)=Hand(p,ident,closed,false)
    val a=V(-.15f,.95f,-.35f)
    val b=V(.15f,.95f,-.35f)
    try{
        tick(pinch(a,false),pinch(b,false))
        tick(pinch(a),pinch(b))
        tick(pinch(a.copy(x=-.18f)),pinch(b.copy(x=.20f,z=-.46f)),6)
        check(g.resizing&&g.scale>.036f&&g.rotation!=ident)
        val result=g.scale
        tick(pinch(a,false),pinch(b),2)
        check(!g.resizing&&result==g.scale&&g.held==null)
        g.recenter();tick()
        Log.i("IslandMR","PROBE dual passed scale=$result")
        check(g.items.count{it.id.startsWith("festoon-")}==10&&!g.scene.showing("flurry7"))
        check(!measuredPinch(true,.040f,false,true)&&measuredPinch(true,.018f,false,false))
        check(measuredPinch(false,null,false,true))
        g.menu.action("carolOff");check(!g.audio.festive)
        g.menu.action("carolOn");check(g.audio.festive)
        val cloud=g.items.first{it.kind=="cloud"}
        tick(steps=36);check(g.world(cloud.p).y>g.look.p.y)
        val cloudStart=cloud.p
        val shadows=checkNotNull(g.shadows){"shadow mesh missing"}
        val tower=g.items.first{it.id=="skyline-twin-towers"}
        val casts=g.items.count{it.building}
        shadows.verifyUpload()
        check(shadows.count==casts&&shadows.uploads>0)
        fun aboveClouds(key:String){
            val ceiling=g.items.filter{it.kind=="cloud"}.maxOf{it.p.y+it.half.y}
            check(g.scene.showing(key)&&checkNotNull(g.scene.position(key)).y>ceiling+5f)
        }
        aboveClouds("skySun")
        check(!g.scene.showing("skyMoon")&&shadows.center(tower).x<tower.p.x)
        val beforeShadow=shadows.center(tower)
        val cached=shadows.revision
        tick(steps=3);check(shadows.revision==cached)
        tower.placed=true;tower.q=yaw(.62f);tower.p+=up*6f;tick()
        check((shadows.center(tower)-beforeShadow).len()>1f)
        shadows.verifyUpload()
        check(shadows.uploads>=2)
        cloud.placed=true;cloud.p+=up*23f;cloud.q=roll(1.1f);tick()
        aboveClouds("skySun")
        check(checkNotNull(g.scene.position("skySun")).y>cloud.p.y+cloud.half.x)
        tower.restore();cloud.restore();tick()
        Log.i("IslandMR","PROBE sun clearance, stable shadow cache, tower lift and rotation PASS")
        g.evening.restart()
        repeat(307){g.tick(.065f,null,null)}
        check(g.evening.progress==.39f&&!g.scene.showing("rocket0")&&g.weather==0)
        repeat(78){g.tick(.065f,null,null)}
        check(g.evening.progress in .67f.. .72f)
        repeat(81){g.tick(.065f,null,null)}
        check(g.evening.progress==1f&&g.scene.showing("rocket0"))
        aboveClouds("skyMoon")
        check(!g.scene.showing("skySun")&&shadows.center(tower).x>tower.p.x)
        Log.i("IslandMR","PROBE moon clearance, cast direction reversal PASS")
        var flashes=0;var lit=false
        val bursts=mutableSetOf<Int>()
        repeat(285){
            g.tick(.065f,null,null)
            for(j in 0..7)if(g.scene.showing("bloom$j")){
                bursts.add(j)
                check(g.scene.wet(checkNotNull(g.scene.position("reflection$j"))))
            }
            val now=g.scene.showing("cloudBolt")
            if(now&&!lit)flashes++
            lit=now
            if(flashes<3)check(g.weather==0)
        }
        check(bursts.size==8&&flashes==3&&g.scene.showing("flurry7"))
        check((cloud.p-cloudStart).len()>.05f)
        val snow=g.scene.position("flurry2")
        tick(steps=4);check(g.scene.position("flurry2")!=snow)
        g.menu.action("day");tick()
        check(!g.dark&&!g.scene.showing("bloom0")&&g.weather==0)
        g.menu.action("weather");tick();check(g.scene.showing("dust0"))
        g.menu.action("weather");tick();check(g.scene.showing("flurry0"))
        g.menu.action("weather");tick();check(!g.scene.showing("flurry0"))
        Log.i("IslandMR","PROBE dusk to night, eight water sites, three flashes then snow, overrides PASS")
        val look=g.look
        val probe=g.items.first{it.id=="dispatch"}
        g.gaze=Ray(g.world(probe.p)+up*1.8f,up*(-1f))
        tick()
        // The SDK applies enabled changes on the spatial render thread.
        for(attempt in 0..24){
            tick();kotlinx.coroutines.delay(42)
            if(probe.lit()&&g.items.count{it.lit()}==1)break
        }
        val count=g.items.count{it.lit()}
        Log.i("IslandMR","PROBE focus=${g.focus?.id} parts=${g.items.count{it.hasLight()}} enabled=$count parent=${probe.node.entity.selfEnabled} city=${g.scene.rootNode.entity.selfEnabled}")
        check(g.focus===probe&&count==1&&g.scene.showing("sight"))
        g.gaze=null
        check((0..4).all{g.scene.showing("wake$it")})
        val train=g.items.first{it.id=="leisure-sky-monorail-1"}
        val before=train.p
        tick(steps=5)
        check((train.p-before).len()>.2f)
        Log.i("IslandMR","PROBE eye over head, train motion, five wakes PASS")
        g.look=look
        val water=g.world(g.items.first{it.kind=="boat"&&g.scene.wet(it.home)}.home.copy(y=-.97f))
        tick(pinch(water,false))
        check((0..9).any{g.scene.showing("foam$it")})
        Log.i("IslandMR","PROBE single building focus and water PASS")
        val block=g.items.first{it.building&&g.nearest(g.world(it.p))===it}
        val near=pinch(g.world(block.p))
        val start=block.p
        tick(near.copy(pinch=false),pinch(b,false))
        tick(near,pinch(b,false),5)
        check(g.held===block)
        val priorShade=shadows.center(block)
        tick(near.copy(p=near.p+up*.12f),pinch(b,false),3)
        check(shadows.count==casts&&(shadows.center(block)-priorShade).len()>.5f)
        tick(near,pinch(b))
        check(g.resizing&&block.p==start&&!block.placed&&!block.flying)
        tick();g.recenter()
        Log.i("IslandMR","PROBE grab to zoom rollback PASS")
        for(kind in listOf("building","car","person","rail","aircraft","boat","portal","rotor","cat","dog","prop","cloud")){
            val obj=g.items.firstOrNull{it.kind==kind&&g.nearest(g.world(it.p))===it}
            val point=if(kind=="rail"){
                val rail=g.items.first{it.id=="rail:coaster"}
                var hit:V?=null
                for(j in 0..80){
                    val at=g.world(rail.p+V(7f*kotlin.math.sin(j*.1f),1f,4f*kotlin.math.cos(j*.1f)))
                    if(g.nearest(at)?.kind=="rail"){hit=at;break}
                }
                checkNotNull(hit)
            }else g.world(checkNotNull(obj){kind}.p)
            tick(pinch(point,false))
            tick(pinch(point),steps=if(obj?.cabinet==true)25 else 5)
            val held=checkNotNull(g.held){"no $kind"}
            check(held.kind==kind){"wanted $kind got ${held.id}"}
            val high=point+up*.18f
            tick(Hand(high,yaw(.6f),true,false),steps=2)
            check(held.q!=ident)
            tick(pinch(high,false))
            check(g.held==null&&held.flying)
            tick(steps=40)
            check(!held.flying)
            Log.i("IslandMR","PROBE lift throw settle ${held.id}")
        }
        g.reset()
        // Pinch every watercraft and the actual spans of all three railways.
        for(obj in g.items.filter{it.kind=="rail"||it.kind=="boat"}){
            tick()
            val point=if(obj.kind=="rail") (0..90).map{j->
                g.world(obj.railPoint(obj.p+V(30f*kotlin.math.sin(j*.22f),8f,18f*kotlin.math.cos(j*.22f))))
            }.first{g.nearest(it)===obj} else g.world(obj.p)
            tick(pinch(point,false));tick(pinch(point),steps=5)
            check(g.held===obj){"missed ${obj.id}, got ${g.held?.id}"}
            val at=g.world(obj.p)
            tick(Hand(point+up*.105f,yaw(.7f),true,false))
            check((g.world(obj.p)-at-up*.105f).len()<.001f)
            tick(pinch(point,false));g.reset()
            Log.i("IslandMR","PROBE span / boat ${obj.id} PASS")
        }
        val boat=g.items.first{it.id=="Passenger ferry"}
        val mislead=g.items.first{it.id=="holiday-fir"}
        // Isolate the outer 17 cm zone from the cable and passing train.
        mislead.placed=true;mislead.p=V(-40f,14f,-4f)
        tick()
        val handPoint=g.world(mislead.p+up*mislead.half.y)+up*.085f
        check(g.nearest(handPoint)===mislead){"unexpected neighbour ${g.nearest(handPoint)?.id}"}
        val ray=Ray(g.world(boat.p)+up*.6f,up*(-1f))
        val distant=pinch(handPoint).copy(aim=ray)
        tick(distant.copy(pinch=false))
        check(g.hovered===boat)
        tick(distant,steps=6);check(g.held===boat)
        tick(distant.copy(pinch=false));g.reset();tick()
        Log.i("IslandMR","PROBE far ferry beats fringe near tree PASS")
        val far=pinch(a).copy(aim=Ray(g.world(probe.p)+up*1.8f,up*(-1f)))
        tick(far.copy(pinch=false));tick(far,steps=15)
        check(g.held===probe)
        val where=g.world(probe.p)
        tick(far.copy(q=yaw(.7f)),steps=4);check(probe.q!=ident)
        check((where-g.world(probe.p)).len()<.001f)
        tick(far.copy(p=far.p+up*.13f,q=yaw(.8f)))
        check((where+up*.13f-g.world(probe.p)).len()<.001f)
        tick(far.copy(pinch=false));g.reset();tick()
        Log.i("IslandMR","PROBE distant offset and 13cm lift plus rotation PASS")
        g.menu.action("night");tick()
        kotlinx.coroutines.delay(150)
        check(probe.nightLit()&&g.items.count{it.kind=="cloud"&&it.nightLit()}==4)
        g.menu.action("day");tick()
        Log.i("IslandMR","PROBE day night and floating clouds PASS")
        val left=Hand(V(-.19f,1f,-.81f),ident,false,true)
        val right=left.copy(p=V(.19f,1f,-.81f),palm=V(.19f,1f,-.81f))
        val handFrame=checkNotNull(palmBasis(zero,forward*.09f,V(.03f,0f,-.08f),V(-.03f,0f,-.08f)))
        check((handFrame*forward-forward).len()<.001f)
        val turned=checkNotNull(palmBasis(zero,V(.09f),V(.08f,0f,.03f),V(.08f,0f,-.03f)))
        check((turned*forward-V(1f)).len()<.001f)
        g.menu.action("palmMode")
        g.gaze=Ray(g.world(probe.p)+up*1.8f,up*(-1f))
        val bases=listOf(V(.047f,0f,-.01f),V(.03f,0f,-.04f),V(.01f,0f,-.045f),V(-.01f,0f,-.04f),V(-.03f,0f,-.038f))
        fun fitted(h:Hand,q:Spin):Hand{
            val roots=bases.map{h.palm+q*it}
            val tips=roots.mapIndexed{j,p->p+q*V(if(j==0).045f else 0f,0f,if(j==0)-.03f else -.075f)}
            return h.copy(palmFrame=q,contour=HandContour(h.palm+q*V(z=.04f),roots,tips,
                roots.mapIndexed{j,v->v.lerp(tips[j],.47f)+q*V(y=.012f)},
                roots.mapIndexed{j,v->v.lerp(tips[j],.78f)+q*V(y=.008f)}))
        }
        val tracked=fitted(left,handFrame)
        tick(tracked,right)
        check(g.scene.showing("digit0_2")&&g.scene.showing("heel0"))
        tick(tracked,right,35)
        tick(tracked.copy(open=false,pinch=true),right.copy(open=false,pinch=true),2)
        check(!g.resizing&&g.scene.showing("digit0_0"))
        tick(tracked,right,56)
        check(g.scene.showing("heel0")&&g.scene.showing("gold1")&&!g.scene.showing("palm1")&&g.scene.showing("spark4"))
        check(g.items.none{it.ruin>=0})
        check(g.focus===probe&&g.scene.showing("wave0"))
        val shifted=fitted(left.copy(palm=left.palm+V(-.16f)),turned)
        tick(shifted,right,2)
        fun atJoint(key:String,expected:V){
            val node=checkNotNull(g.scene.handStage.findEntity(key))
            val transform=checkNotNull(node.components[com.pico.spatial.core.ecs.TransformComponent::class.java])
            check(g.scene.showing(key)&&(transform.position.vec()-expected).len()<.0001f){key}
        }
        val correction=V(-.005f,0f,.015f)
        atJoint("gold0",shifted.palm+correction)
        atJoint("gold1",right.palm+correction)
        // A hand only 5 cm out from the body gets half the visual correction.
        // The vertical press reference and physical palm height stay unchanged.
        val nearBody=fitted(right.copy(palm=g.look.p.flat()+up*right.palm.y+forward*.05f),handFrame)
        tick(shifted,nearBody)
        atJoint("gold1",nearBody.palm+correction*.5f)
        val oldOrigin=g.origin;val heading=g.rotation;val zoom=g.scale
        g.origin+=V(.21f,0f,-.32f);g.rotation=yaw(.63f);g.scale=.021f
        val other=fitted(right,handFrame)
        tick(shifted,other)
        for((i,h) in listOf(shifted,other).withIndex()){
            val offset=correction
            atJoint("gold$i",h.palm+offset)
            val c=checkNotNull(h.contour)
            for(j in 0..4){
                atJoint("shaft${i}_$j",c.bases[j]+offset)
                if(j>0)atJoint("joint${i}_$j",c.bends[j]!!+offset)
                atJoint("digit${i}_$j",offset+(if(j>0)c.distal[j]!! else c.bends[j]!!))
            }
        }
        // Small movements previously triggered the prediction clamp even when
        // the fingers had already stopped. Check the actual transform this frame.
        val tiny=fitted(shifted.copy(palm=shifted.palm+V(.003f)),turned)
        g.tick(.011f,tiny,other)
        atJoint("gold0",tiny.palm+correction)
        // Both hands retain the same trim while spread apart, turning the head
        // 90 degrees and looking down. The measured stage height never changes.
        g.updateHeadRight(yaw(1.5707963f)*pitch(-1.5707963f))
        g.tick(.011f,tiny,other)
        val sideways=V(.015f,0f,.005f)
        atJoint("gold0",tiny.palm+sideways)
        atJoint("gold1",other.palm+sideways)
        atJoint("shaft0_2",tiny.contour!!.bases[2]+sideways)
        atJoint("shaft1_2",other.contour!!.bases[2]+sideways)
        g.updateHeadRight(ident)
        Log.i("IslandMR","PROBE both hands fixed 5mm left and 15mm depth with yaw and vertical look PASS")
        g.origin=oldOrigin;g.rotation=heading;g.scale=zoom
        tick(shifted,right)
        check(!g.scene.showing("digit1_1"))
        Log.i("IslandMR","PROBE stage hands 15mm inward and 7.5mm close range, both palms and 28 bone origins after zoom yaw translation and wrist turn PASS")
        // Reproduce the transient double pinch just before the real slap.
        tick(shifted.copy(open=false,pinch=true),right.copy(open=false,pinch=true),2)
        check(!g.resizing&&g.held==null)
        tick(shifted.copy(palm=shifted.palm-up*.09f),right)
        tick(null,right.copy(palm=right.palm-up*.09f))
        g.gaze=null
        tick(steps=12)
        check(g.items.filter{it.building}.all{it.ruin>=0})
        check(g.scene.showing("blast_core")&&g.scene.showing("pressure"))
        check((checkNotNull(g.scene.position("pressure"))-probe.p).flat().len()<.01f)
        Log.i("IslandMR","PROBE follow palm, pinch noise, gaze-centered dual in palm mode PASS")
        tick(steps=45)
        // Collapse propagates outwards. Distant buildings may still be standing.
        check(shadows.count==g.items.count{it.building&&it.size.y>.026f})
        check(shadows.count<casts)
        check(g.scene.showing("blast_stem")&&g.scene.showing("blast_crown")&&g.scene.showing("blast_rim"))
        check(g.scene.showing("heat17")&&g.scene.showing("cloud15")&&g.scene.showing("front13"))
        tick(steps=170)
        check(shadows.count==0)
        check(!g.scene.showing("blast_rim")&&!g.scene.showing("heat0")&&g.scene.showing("cloud0"))
        tick(steps=170)
        check(g.scene.showing("ash0")&&g.scene.showing("front0")&&!g.scene.showing("cloud0"))
        g.reset();tick()
        check(g.items.none{it.ruin>=0}&&!g.scene.showing("ash0")&&!g.scene.showing("front0"))
        check(shadows.count==casts)
        Log.i("IslandMR","PROBE shadows follow grab, destruction and reset PASS")
        Log.i("IslandMR","PROBE dual palm and reset passed")
        g.menu.action("back")
        g.scale=.024f;g.rotation=yaw(.68f);g.origin+=V(.04f,.08f)
        val savedOrigin=g.origin;val savedRotation=g.rotation
        val head=g.look
        g.menu.action("rally");tick(steps=4)
        check(g.scene.showing("wheel")&&g.scene.showing("dash")&&g.scale==1.8f)
        val seat=g.local(head.p)
        check(kotlin.math.abs(seat.y-.89f)<.001f)
        check((g.world(checkNotNull(g.scene.position("dash")))-head.p).len()<.001f)
        g.look=Ray(head.p+V(.09f),yaw(.6f)*head.d)
        tick(pinch(a),pinch(b+up*.08f),steps=22)
        check((g.local(head.p)-seat).len()>1f&&!g.resizing)
        check((g.world(checkNotNull(g.scene.position("dash")))-head.p).len()<.001f)
        g.look=head;g.menu.action("back");tick()
        check(g.origin==savedOrigin&&g.rotation==savedRotation&&g.scale==.024f)
        check(!g.scene.showing("wheel")&&!g.scene.showing("dash"))
        Log.i("IslandMR","PROBE first-person seat, head turn, pinch throttle, restore MR transform PASS")
        g.recenter()
        val candy=MatchBoard(false);candy.tap(1);check(candy.tap(6))
        val star=MatchBoard(true);star.tap(0);check(star.tap(1))
        // Moving through the charge radius or losing input must not generate a strike.
        repeat(112){tick(left.copy(palm=left.palm+V((it%5)*.06f)))}
        tick(left.copy(palm=left.palm-up*.13f));tick(steps=12)
        check(g.items.none{it.ruin>=0f})
        g.rotation=yaw(.52f);g.scale=.023f
        g.gaze=Ray(g.look.p,up)
        tick(left,steps=94);tick(left.copy(palm=left.palm-up*.09f));tick(left,steps=12)
        check(!g.scene.showing("pressure")&&!g.scene.showing("wave0"))
        g.gaze=Ray(g.world(probe.p)+up*1.8f,up*(-1f))
        tick(left,steps=3)
        check(g.focus===probe)
        tick(left.copy(palm=left.palm-up*.09f))
        g.gaze=Ray(g.look.p,up);tick(steps=12)
        check(g.items.count{it.ruin>=0f} in 1..60&&probe.ruin>=0f)
        check((checkNotNull(g.scene.position("pressure"))-probe.home).flat().len()<.01f)
        g.gaze=null;g.reset();g.recenter()
        val plainLook=g.look
        val openSea=V(44f,0f,46f)
        g.look=Ray(plainLook.p,(g.world(openSea)-plainLook.p).unit())
        tick(left,steps=94);tick(left.copy(palm=left.palm-up*.09f));tick(steps=12)
        check(g.scene.showing("pressure")&&(checkNotNull(g.scene.position("pressure"))-openSea).flat().len()<.01f)
        g.look=plainLook
        Log.i("IslandMR","PROBE rotated scaled gaze lock, sky rejection, head fallback PASS")
        g.reset()
        val normal=g.look
        g.look=Ray(normal.p,V(.405f,.50f,-1.05f).unit())
        tick(pinch(a,false),pinch(b,false));tick(pinch(a),pinch(b))
        check(g.menu.expanded&&!g.resizing)
        tick(pinch(a),pinch(b),15);check(g.menu.expanded&&!g.resizing)
        Log.i("IslandMR","PROBE dual menu click without zoom PASS")
        tick(pinch(a,false));tick(pinch(a));check(!g.menu.expanded)
        g.look=normal
        var requests=0
        g.menu.requestTracking={requests++}
        g.look=Ray(normal.p,V(0f,.36f,-1.05f).unit())
        tick(steps=35);check(requests==0)
        tick(steps=100);check(requests==1)
        g.menu.requestTracking=null
        g.look=normal
        Log.i("IslandMR","PROBE permission gaze dwell once PASS")
        Log.i("IslandMR","PROBE single palm, motion cancel, menu debounce PASS")
        Log.i("IslandMR","PROBE PASS")
    }finally{
        g.updateHeadRight(ident);g.gaze=null;g.menu.action("back");g.reset();g.recenter();g.restoreEvening();tick()
    }
}
// Triggered only through a private debug marker. Yield between GPU uploads.
internal suspend fun testPlaces(g:IslandGame){
    val places=checkNotNull(g.menu.destination)
    places.stories.replay=true
    try{
        val priorLook=g.look
        val free=Hand(priorLook.p+forward*.35f,ident,false,true)
        val pinch=free.copy(pinch=true,open=false)
        val cabinets=g.items.filter{it.cabinet}
        check(cabinets.size==3)
        // Replay the 0.6.39 trace: Ink -> Star, then right pinch 44 ms later.
        for(id in listOf("ink","star")){
            val a=cabinets.single{it.id==id}
            g.gaze=Ray(priorLook.p,(g.world(a.p)-priorLook.p).unit())
            repeat(if(id=="ink")5 else 4){g.tick(.011f,free,free)}
        }
        g.tick(.011f,free,pinch)
        repeat(12){g.tick(.011f,free,pinch)}
        g.tick(.011f,free,free)
        check(g.menu.city&&g.held==null){"saccade launched a game"}
        Log.i("IslandMR","PROBE ink to star 44ms pinch suppressed PASS")
        g.gaze=null
        g.tick(.033f,free,free)
        fun lights()=cabinets.flatMap{a->(0..3).map{"sign_${a.id}_$it"}}.filter{g.scene.showing(it)}
        for((i,a) in cabinets.withIndex()){
            val ray=Ray(priorLook.p,(g.world(a.p)-priorLook.p).unit())
            g.gaze=ray
            repeat(8){g.tick(.033f,free,free)}
            val sign=lights().single()
            check(sign.startsWith("sign_${a.id}_")&&g.menu.city&&!a.lit()&&a.size.x>1f)
            val size=a.size.x
            repeat(5){g.tick(.033f,free,free)}
            check(lights().single()!=sign&&size!=a.size.x)
            g.gaze=Ray(priorLook.p,up)
            g.tick(.033f,free,free)
            check(lights().isEmpty())
            g.gaze=ray
            repeat(7){g.tick(.033f,free,free)}
            val signPos=g.world(checkNotNull(g.scene.position(lights().single())))
            if(i==1)g.gaze=Ray(priorLook.p,(signPos-priorLook.p).unit())
            repeat(2){g.tick(.033f,if(i==1)free else pinch,if(i==0)free else pinch)}
            check(g.menu.mode==a.id&&!g.resizing&&g.held==null&&lights().isEmpty()){a.id}
            kotlinx.coroutines.delay(90)
            g.gaze=null;g.menu.action("back")
            g.tick(.033f,pinch,pinch)
            check(g.menu.city&&!g.resizing)
            Log.i("IslandMR","PROBE arcade ${a.id} chase pulse pinch return PASS")
        }
        // Replay the failed real-world near pinch on Ink: no eye target or
        // hand ray, keep pinching well beyond the old grab threshold.
        val ink=cabinets.first{it.id=="ink"}
        val contact=Hand(g.world(ink.p),ident,false,false)
        val squeeze=contact.copy(pinch=true)
        g.gaze=Ray(priorLook.p,up)
        g.tick(.033f,contact,null)
        check(g.nearest(contact.p)===ink)
        repeat(15){g.tick(.033f,squeeze,null)}
        check(g.menu.city&&g.held==null&&ink.p==ink.home)
        g.tick(.033f,contact,null)
        check(g.menu.mode=="ink"&&!ink.flying)
        kotlinx.coroutines.delay(90)
        g.menu.action("back")
        Log.i("IslandMR","PROBE near ink pinch 495ms entered without lifting PASS")
        g.tick(.033f,contact,null)
        repeat(25){g.tick(.033f,squeeze,null)}
        check(g.held===ink&&g.menu.city)
        g.tick(.033f,contact,null)
        g.reset()
        Log.i("IslandMR","PROBE off-gaze deliberate cabinet hold still grabs PASS")
        val above=g.world(ink.home)+up*.8f
        val edge=Ray(above-g.rotation*V((ink.half.x+.5f)*g.scale),up*(-1f))
        g.gaze=Ray(above,up*(-1f))
        g.tick(.033f,free,null)
        check(lights().single().startsWith("sign_ink_"))
        g.gaze=edge
        repeat(3){g.tick(.033f,free,null)}
        check(g.focus==null&&lights().single().startsWith("sign_ink_"))
        repeat(7){g.tick(.033f,free,null)}
        check(lights().isEmpty())
        g.gaze=Ray(above,up*(-1f))
        g.tick(.033f,free,null)
        g.gaze=edge
        repeat(4){g.tick(.033f,free,null)}
        g.tick(.033f,pinch,null)
        check(g.menu.mode=="ink"&&g.held==null)
        kotlinx.coroutines.delay(90)
        g.gaze=null;g.menu.action("back")
        Log.i("IslandMR","PROBE gaze edge grace pinch and expiry PASS")
        // Head points at the car, hand points at palm, eyes select More.
        val centre=priorLook.p
        val head=Ray(centre,V(-.405f,.50f,-1.05f).unit())
        val stray=free.copy(open=false,aim=Ray(centre,V(-.135f,.50f,-1.05f).unit()))
        g.look=head
        g.gaze=Ray(centre,V(.405f,.50f,-1.05f).unit())
        repeat(15){g.tick(.033f,stray,null)}
        g.tick(.033f,stray.copy(pinch=true),null)
        check(g.menu.city&&g.menu.expanded){"menu ignored eye target"}
        g.gaze=Ray(centre,V(-.405f,.735f,-1.05f).unit())
        repeat(15){g.tick(.033f,stray,null)}
        g.tick(.033f,stray.copy(pinch=true),null)
        check(g.menu.mode=="park"){"ferry entry: ${g.menu.mode}"}
        Log.i("IslandMR","PROBE eye over head and hand, menu to park PASS")
        g.gaze=null;g.look=priorLook;g.menu.action("back")
        g.look=Ray(priorLook.p,V(.135f,.50f,-1.05f).unit())
        val menuHand=Hand(priorLook.p,ident,false,false)
        repeat(14){g.tick(.033f,menuHand,null)}
        check(!g.menu.expanded&&g.scene.showing("ui_room"))
        g.look=priorLook
        g.tick(.033f,menuHand.copy(pinch=true,aim=Ray(priorLook.p,V(.135f,.50f,-1.05f).unit())),null)
        check(g.menu.mode=="room")
        Log.i("IslandMR","PROBE direct yoga button from closed toolbar PASS")
        val roomFacing=yaw(1.25f)
        val target=roomFacing*(V(3.6092f,1.6879f,-.4743f)-V(.12f,1.48f,1.23f))
        g.look=Ray(priorLook.p,target.unit())
        val hand=Hand(priorLook.p,ident,false,false)
        repeat(15){g.tick(.033f,hand,null)}
        g.tick(.033f,hand.copy(pinch=true),null)
        check(g.menu.mode=="shore"){"gallery to shore: ${g.menu.mode}"}
        g.menu.action("back");g.look=priorLook;g.menu.align()
        Log.i("IslandMR","PROBE photo wall to shore PASS")
        val shore=Ray(priorLook.p,target.unit())
        val forest=Ray(priorLook.p,(roomFacing*(V(3.6092f,1.6923f,-1.2069f)-V(.12f,1.48f,1.23f))).unit())
        suspend fun enter(){
            g.look=priorLook;g.menu.action("room")
            repeat(13){g.tick(.033f,hand,null)}
            kotlinx.coroutines.delay(60)
        }
        enter();g.gaze=shore
        repeat(48){g.tick(.033f,null,null)}
        check(g.menu.mode=="room"&&g.scene.showing("sight"))
        g.gaze=forest;repeat(20){g.tick(.033f,null,null)}
        check(g.menu.mode=="room")
        repeat(45){g.tick(.033f,null,null)}
        check(g.menu.mode=="forest")
        enter();g.gaze=shore
        g.tick(.033f,hand.copy(pinch=true),null)
        check(g.menu.mode=="shore")
        enter();g.gaze=forest
        val pointed=hand.copy(aim=shore)
        g.tick(.033f,hand.copy(aim=forest),pointed)
        g.tick(.033f,hand.copy(aim=forest),pointed.copy(pinch=true))
        check(g.menu.mode=="shore")
        g.gaze=null;enter()
        g.tick(.033f,hand.copy(tip=priorLook.p+target),null)
        check(g.menu.mode=="shore")
        Log.i("IslandMR","PROBE photo gaze dwell and reset, eye pinch, right ray over left and gaze, fingertip PASS")
        g.menu.action("back");g.look=priorLook;g.menu.align()
        for(key in listOf("room","shore","deep","stars","forest","aurora","fireworks","citynight","waves","spring","camp","park","ink","star","candy","lamp","leaf","bell","inside")){
            check(places.open(key,"dispatch")){key}
            g.menu.mode=key
            g.items.forEach{it.active=false;it.node.show(false)}
            if(key in places.stories.themes){
                g.menu.action("do_$key")
                check(places.stories.active)
            }
            repeat(6){
                g.tick(.016f,null,null)
                kotlinx.coroutines.delay(32)
            }
            if(key=="ink")repeat(3){
                g.menu.action("nextInk")
                g.tick(.016f,null,null)
                kotlinx.coroutines.delay(40)
            }
            if(key=="lamp"||key=="leaf"||key=="bell"){
                g.menu.action("turn");check(places.turns==1)
                if(key!="bell"){
                    g.menu.action(if(key=="lamp")"light" else "grow");check(places.grown)
                    g.tick(.016f,null,null)
                    g.menu.action("undo");check(!places.grown)
                }
            }
            if(key in places.stories.themes){
                g.menu.action("undo_$key");check(!places.stories.active)
            }
            g.menu.action("back")
            Log.i("IslandMR","PROBE place $key PASS")
            kotlinx.coroutines.delay(80)
        }
        val ids=g.items.filter{places.hasInterior(it.id)}
        for(item in ids){
            check(places.open("inside",item.id))
            g.menu.mode="inside"
            g.tick(.016f,null,null);kotlinx.coroutines.delay(50)
            g.menu.action("back")
        }
        check(ids.size==10){"interior coverage ${ids.map{it.id}}"}
        Log.i("IslandMR","PROBE places PASS including ${ids.size} interiors")
    }finally{g.gaze=null;places.stories.replay=false;g.menu.action("back")}
}
