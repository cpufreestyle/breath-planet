package org.stillplayer.vr

import android.util.Log
import kotlin.math.*

internal class IslandGame(val scene:IslandNodes,val audio:IslandAudio,val leave:()->Unit){
    val items=scene.items
    val center=V(z=14f)
    var origin=V(0f,.52f,-1.35f)
    var scale=.031f
    var rotation=ident
    var gaze:Ray?=null
    private val boats=items.filter{it.kind=="boat"}
    private val trains=items.filter{it.id.startsWith("leisure-sky-monorail-")}
    private val headings=FloatArray(boats.size)
    private var aimAt=0f
    var look=Ray(V(y=1.35f),forward)
    // The headset's right axis stays defined even while looking straight down.
    var headRight=V(1f)
        private set
    fun updateHeadRight(orientation:Spin){
        val horizontal=(orientation*V(1f)).flat()
        if(horizontal.len()>.25f)headRight=horizontal.unit()
    }
    var time=0f
    var dt=0f
    private var clock=0f
    private val powers=IslandPalm(this)
    val menu=IslandControlsMR(this)
    val touch=Array<Hand?>(2){null}
    val down=BooleanArray(2)
    private val wasDown=booleanArrayOf(true,true)
    private val blocked=BooleanArray(2)
    private var lastTracked=0f
    var held:Piece?=null
    private var owner=0
    private var beforeGrab=zero
    private var beforeRotation=ident
    private var beforePlaced=false
    private var beforeFlying=false
    private var beforeVelocity=zero
    private var offset=zero
    private var relative=ident
    private var lastPoint=zero
    private var handSpeed=zero
    private var pending:Piece?=null
    private var pendingAt=0f
    private var baseSpan=0f
    private var baseAngle=0f
    private var baseMid=zero
    private var baseOrigin=zero
    private var baseRot=ident
    private var baseScale=scale
    private var dual=false
    var focus:Piece?=null
    private var marquee:Piece?=null
    private var lastSignHit=-1f
    private var signSince=0f

    private fun enterCabinet(a:Piece,source:String){
        Log.i("IslandMR","arcade pinch=${a.id} via=$source mode=${menu.mode}")
        consumeMenuPinch()
        menu.action(a.id)
        scene.hide("sight")
        marquee=null
        Log.i("IslandMR","arcade destination=${menu.mode} requested=${a.id}")
    }
    private var signAt=zero
    private var signFrame=ident
    private var signWidth=0f

    // Looking up from a cabinet to read its own illuminated sign keeps it selectable.
    private fun onSign(ray:Ray):Boolean{
        val inv=signFrame.inv()
        val p=inv*(ray.p-signAt)
        val d=inv*ray.d
        if(d.z>=-.001f||p.z<=0f)return false
        val hit=p-d*(p.z/d.z)
        return abs(hit.x)<=signWidth*.5f&&abs(hit.y)<=signWidth*.14f
    }
    private fun showSign(a:Piece){
        val top=world(a.p+up*(a.half.y*(2f*a.size.y-1f)))
        val eye=look.p-top
        val dir=eye.unit()
        signFrame=yaw(atan2(dir.x,dir.z))*pitch(-asin(dir.y.coerceIn(-1f,1f)))
        // Keep the sign in front of the elevated railway, with the same apparent
        // size and bearing. Avoid pulling an already close panel into the eyes.
        val distance=eye.len()
        val width=(scale*6.6f).coerceIn(distance*.27f,distance*.42f)
        val pull=((distance-.55f)/distance.coerceAtLeast(.01f)).coerceIn(0f,.26f)
        signWidth=width*(1f-pull)
        signAt=(top+signFrame*up*(width*.18f)).lerp(look.p,pull)
        val phase=(time*9f).toInt()%4
        fx("sign_${a.id}_$phase",signAt,V(signWidth,signWidth*.25f,.001f),signFrame)
    }
    var hovered:Piece?=null
    var resizing=false
    private var aimed:Piece?=null
    private var aimingSide=0
    var eventStart=-100f
    var weather=0
        private set
    private var autoWeather=true
    private var storms=0
    private var snowAt=Float.POSITIVE_INFINITY
    fun restoreEvening(){
        autoWeather=true;weather=0;overcast=null
        storms=0;snowAt=Float.POSITIVE_INFINITY;evening.restart()
    }
    fun cycleWeather(){
        autoWeather=false;overcast=null;weather=(weather+1)%3
    }
    fun setNight(night:Boolean){
        evening.manual(night)
        overcast=null;storms=0;snowAt=Float.POSITIVE_INFINITY
        if(autoWeather)weather=0
    }
    private val clouds=items.filter{it.kind=="cloud"}
    private var cloudBase=Float.NaN
    private var overcast:Piece?=null
    private var stormAt=-20f
    private var nextStormCheck=16f
    private var thunderPlayed=false
    internal fun passingStorm(cloud:Piece){
        overcast=cloud;stormAt=time;nextStormCheck=time+55f;thunderPlayed=false
    }
    private fun winter(){
        val driving=menu.mode=="rally"
        val high=if(driving)31f else max(27f,local(look.p).y+.30f/scale)
        cloudBase=if(cloudBase.isNaN()||driving)high else cloudBase+(high-cloudBase)*(1-exp(-dt*2.4f))
        // Only completed lightning/thunder pairs advance the winter sequence.
        // If a cloud is picked up, resume on a free bank after release.
        if(autoWeather&&evening.progress==1f&&!driving&&weather==0){
            if(storms<3&&overcast==null){
                val free=clouds.filter{it.active&&!it.flying&&it!==held}
                if(free.isNotEmpty())passingStorm(free[storms%free.size])
            }
            if(storms==3&&time>=snowAt){
                weather=2
                Log.i("IslandMR","snow started after $storms thunder cues")
            }
        }else if(time>=nextStormCheck&&!driving&&weather==2){
            nextStormCheck=time+11f
            if(kotlin.random.Random.nextFloat()<.085f){
                val c=clouds.random()
                if(!c.placed&&!c.flying&&c.active&&c!==held)passingStorm(c)
            }
        }
        val age=time-stormAt
        overcast?.let{c->
            if(age>=6f||c.flying||c===held||driving)overcast=null
        }
        val snowOrigin=if(driving)local(look.p).flat() else V(z=9f)
        val layerScale=if(driving).13f else 1f
        if(weather==2)for(i in 0..7){
            val phase=i*3.718f+time*(.37f+.03f*(i%3))
            val h=38.4f-((i*4.8f+time*2.17f)%38.4f)-4.8f
            scene.fx("flurry$i",snowOrigin+V(2*sin(phase),h,.92f*cos(phase))*layerScale,uniform(layerScale),yaw(.038f*sin(phase*.55f)))
        }
    }
    val evening=IslandEvening(this)
    var shadows:IslandShadows?=null
        private set
    fun initShadows(){
        shadows=runCatching{IslandShadows(scene)}.onFailure{Log.e("IslandMR","shadow setup",it)}.getOrNull()
    }
    private fun sky(){
        var top=cloudBase
        for(c in clouds)if(c.active){
            val extent=abs((c.q*V(c.half.x)).y)+abs((c.q*V(y=c.half.y)).y)+abs((c.q*V(z=c.half.z)).y)
            top=max(top,c.p.y+extent*c.size.x)
        }
        val p=evening.progress
        val u=((p-.56f)/.31f).coerceIn(0f,1f)
        val moonWeight=u*u*(3-2*u)
        val sun=V(32f-13f*p,top+13f+12f*(1-p),-31f)
        val moon=V(-28f+8f*p,top+13f+7f*p,-26f)
        val eye=local(look.p)
        fun disk(name:String,at:V,radius:Float,opacity:Float){
            if(opacity<.001f)return
            val d=(eye-at).unit()
            scene.fx(name,at,uniform(radius),yaw(atan2(d.x,d.z))*pitch(-asin(d.y.coerceIn(-1f,1f))))
            scene.fade(name,opacity)
        }
        disk("skySun",sun,10f,1f-moonWeight)
        disk("skyMoon",moon,8.8f,moonWeight)
        val light=sun.lerp(moon,moonWeight)
        val direction=(center-light).flat()/light.y
        try{
            shadows?.update(direction,.34f-.15f*moonWeight)
        }catch(e:Exception){
            Log.e("IslandMR","shadow update",e)
            shadows?.show(false);shadows?.close();shadows=null
        }
    }
    val dark get()=evening.progress>=.65f
    var eventCount=0
    private var nextChip=0f
    private var nextRipple=0f
    private val ripples=Array(10){Pulse()}
    private val chips=Array(16){Pulse()}
    private var chipIndex=0
    private var waveIndex=0
    private var nextWake=0f
    private class Pulse(var at:Float=-10f,var p:V=zero,var v:V=zero)
    fun world(p:V)=origin+rotation*((p-center)*scale)
    fun local(p:V)=center+rotation.inv()*(p-origin)/scale
    fun local(ray:Ray)=Ray(local(ray.p),rotation.inv()*ray.d)
    fun fx(id:String,p:V,s:V,r:Spin=ident)=scene.fx(id,local(p),s/scale,rotation.inv()*r)
    fun recenter(){
        scale=.031f
        val dir=look.d.flat().unit().let{if(it.len()<.9f) forward else it}
        rotation=yaw(atan2(-dir.x,-dir.z))
        origin=look.p.flat()+dir*1.35f+up*.52f
        Log.i("IslandMR","center height=${origin.y}")
    }
    fun consumeMenuPinch(){
        for(i in 0..1)if(touch[i]?.pinch==true)blocked[i]=true
        down.fill(false);pending=null;aimed=null
        baseSpan=0f;resizing=false;dual=false
    }
    fun nearest(hand:V):Piece?{
        val at=local(hand)
        var best=.17f/scale
        var target:Piece?=null
        var wall:Piece?=null
        var near=.055f/scale
        for(a in items){
            if(!a.active||a.kind=="ground"||a.ruin>=0f)continue
            val d=a.distance(at)
            if(a.building&&d<near){near=d;wall=a}
            if(d<best||(d==best&&a.kind!="rail"&&
                (target?.kind=="rail"||a.half.len()<(target?.half?.len()?:0f)))){
                best=d;target=a
            }
        }
        // A fingertip actually inside a small item wins over a nearby facade.
        val transport=target?.kind=="boat"||target?.kind=="rail"||target?.kind=="aircraft"
        return if(target?.building==false&&best*scale<(if(transport).042f else .012f))target else wall?:target
    }
    fun pointed(ray:Ray,all:Boolean=false):Piece?{
        val aim=local(ray)
        var d=Float.POSITIVE_INFINITY
        var result:Piece?=null
        for(a in items)if(a.active&&a.kind!="ground"&&(all||a.building)&&a.ruin<0f){
            val hit=if(a.kind=="rail")a.railHit(aim) else a.hit(aim)
            if(hit<d){result=a;d=hit}
        }
        return result
    }
    fun reset(){
        cancel()
        items.forEach{it.restore()}
        powers.clear();overcast=null;nextStormCheck=time+16f
        eventStart=-100f
        for(a in chips+ripples)a.at=-10f
    }
    fun cancel(){
        marquee=null;lastSignHit=-1f
        release(false);baseSpan=0f;resizing=false;dual=false;pending=null;aimed=null
        wasDown.fill(true);blocked.fill(true)
        powers.cancel()
    }
    private fun resize(a:V,b:V){
        val gap=b-a
        val span=max(.06f,gap.len())
        val mid=(a+b)*.5f
        val angle=atan2(gap.z,gap.x)
        if(baseSpan==0f){
            baseSpan=span;baseMid=mid;baseAngle=angle
            baseScale=scale;baseOrigin=origin;baseRot=rotation
            Log.i("IslandMR","dual start")
        }
        val turn=if(gap.flat().len()>.06f)yaw(baseAngle-angle)else rotation*baseRot.inv()
        scale+=((baseScale*span/baseSpan).coerceIn(.010f,.072f)-scale)*(1-exp(-20*dt))
        val next=mid+turn*((baseOrigin-baseMid)*(scale/baseScale))
        origin=next.copy(y=next.y.coerceIn(.15f,1.85f))
        rotation=turn*baseRot
        val d=gap.unit()
        fx("beam",mid,V(.003f,span,.003f),if(d.y<-.999f)pitch(3.14159f)else Spin(d.z,0f,-d.x,1f+d.y).unit())
    }
    private fun start(a:Piece,h:Hand){
        aimed=null
        held=a;pending=null;lastTracked=time
        beforeGrab=a.p;beforeRotation=a.q;beforePlaced=a.placed
        beforeFlying=a.flying;beforeVelocity=a.velocity
        val q=rotation.inv()*h.q
        offset=a.p-local(h.p);relative=q.inv()*a.q
        lastPoint=h.p;handSpeed=zero
        a.placed=true;a.flying=false
        audio.play("touch")
        Log.i("IslandMR","grab ${a.id}")
    }
    private fun release(toss:Boolean){
        val a=held?:return
        if(toss)a.velocity=rotation.inv()*handSpeed.clamp(2.7f)/scale else a.velocity=zero
        a.flying=true;held=null
        if(toss)audio.play("sweep",.3f)
    }
    private fun hold(h:Hand){
        val a=held?:return
        val q=rotation.inv()*h.q
        handSpeed=handSpeed.lerp((h.p-lastPoint)/max(.006f,time-lastTracked),.42f)
        lastPoint=h.p;lastTracked=time
        // Preserve the world-space grab offset. Only the object's orientation
        // follows wrist rotation, so turning a distant tower cannot swing it.
        a.p=local(h.p)+offset
        a.q=q*relative
        if(a.actor)a.q=a.q*roll(.24f*sin(time*22))*pitch(.14f*sin(time*16))
        if(a.building&&time>nextChip){nextChip=time+.11f;chip(a.p,a.half.x)}
    }
    fun chip(p:V,width:Float){
        val n=chipIndex++%chips.size
        val pulse=chips[n];pulse.at=time
        val dir=V(cos(n*2.4f),0f,sin(n*2.4f))
        pulse.p=p+dir*width
        pulse.v=dir*3f+up*(2f+n%5)
    }
    private fun input(){
        val l=touch[0];val r=touch[1]
        if(l?.pinch!=true&&r?.pinch!=true)dual=false
        if(l?.pinch==true&&r?.pinch==true&&!blocked[0]&&!blocked[1]){
            if(!dual){
                // If the first pinch started grabbing, restore its original state as
                // soon as the second hand takes over the whole island.
                held?.let{a->
                    a.p=beforeGrab;a.q=beforeRotation;a.placed=beforePlaced
                    a.flying=beforeFlying;a.velocity=beforeVelocity
                }
                held=null;pending=null;aimed=null;powers.cancel();dual=true
            }
            resizing=true;resize(l.p,r.p)
            return
        }
        resizing=false;baseSpan=0f
        if(dual){powers.cancel();return}
        if(held!=null){
            val h=touch[owner]
            when{
                h==null -> if(time-lastTracked>.18f)release(false)
                !h.pinch -> release(true)
                else -> hold(h)
            }
        }
        // Only commit a distant selection on release. A second pinch can still take over.
        val target=aimed
        if(target!=null&&touch[aimingSide]?.pinch!=true){
            aimed=null
            if(touch[aimingSide]!=null&&held==null&&target.building){
                if(target.cabinet){
                    if(target.active&&target.ruin<0f&&!blocked[aimingSide])enterCabinet(target,"short-$aimingSide")
                }else menu.selectBuilding(target)
            }
            if(!menu.island)return
        }
        // If gaze settles on the same machine during a hand pinch, commit it
        // before the long-hold timer. A second hand can still take over above.
        if(target!=null&&target.cabinet&&aimed===target&&target===focus&&!blocked[aimingSide]){
            enterCabinet(target,"refocus-$aimingSide")
            return
        }
        val holdTime=when{
            target?.cabinet==true -> .72f
            target?.building==true -> .32f
            else -> .13f
        }
        if(target!=null&&aimed!=null&&time-aimAt>=holdTime&&held==null&&!blocked[aimingSide]){
            val h=touch[aimingSide]
            if(h!=null&&h.pinch&&target.ruin<0f){
                owner=aimingSide;start(target,h)
            }
        }
        hovered=null
        for(i in 0..1){
            val h=touch[i]?:continue
            if(marquee!=null||held!=null||blocked[i]||!menu.city||menu.focused[i])continue
            if((pending!=null&&owner!=i)||(aimed!=null&&aimingSide!=i))continue
            val near=nearest(h.p)
            // Contact beats pointing. Beyond 5.5 cm an explicit hand ray wins
            // over an incidental object in the outer 17 cm proximity zone.
            val contact=near?.let{it.distance(local(h.p))*scale<=.055f}==true
            var ray=h.aim
            val direct=if(!contact&&ray!=null)pointed(ray,true) else null
            val close=if(direct==null||direct===near)near else null
            val candidate=pending?:aimed?:close?:direct?:run{
                ray=gaze?:look
                pointed(gaze?:look,true)?:focus
            }?:continue
            hovered=candidate
            if(candidate.kind=="rail"){
                val r=ray?.let{local(it)}
                val hit=if(r!=null&&close!==candidate)candidate.railHit(r) else Float.POSITIVE_INFINITY
                val at=if(r!=null&&hit.isFinite())r.p+r.d*hit else local(h.p)
                scene.fx("halo$i",candidate.railPoint(at),uniform(.024f/scale))
            }else{
                val radius=(candidate.half.flat().len()+.15f).coerceIn(.45f,6f)
                scene.fx("halo$i",candidate.p-up*candidate.half.y+up*.07f,uniform(radius))
            }
            if(down[i]&&pending==null&&aimed==null){
                // A cabinet near the fingers used to turn into a grab after 75 ms.
                // Route both close and ray pinches through tap vs deliberate hold.
                if(close!=null&&!candidate.cabinet){pending=close;owner=i;pendingAt=time}
                else{
                    aimed=candidate;aimingSide=i;aimAt=time
                    if(candidate.cabinet)Log.i("IslandMR","arcade pending=${candidate.id} near=${close!=null} side=$i")
                }
            }
        }
        val candidate=pending
        if(candidate!=null){
            val h=touch[owner]
            if(h?.pinch!=true||blocked[owner])pending=null
            else if(time-pendingAt>=.075f)start(candidate,h)
        }
        for(i in 0..1){
            val h=touch[i]
            val eligible=if(blocked[i]||held!=null||pending!=null||(menu.focused[i]&&h?.open!=true))null else h
            powers.update(i,eligible)
            if(eligible!=null&&!eligible.pinch){
                val v=local(eligible.tip)
                if(abs(v.y+1)*scale<.048f&&v.flat().len()<63&&time>nextRipple&&water(v)){
                    wave(v);nextRipple=time+.1f
                    audio.play("water",.2f)
                }
            }
        }
    }
    fun wave(p:V){
        val w=ripples[waveIndex++%ripples.size]
        w.at=time;w.p=p.copy(y=-.91f)
    }
    private fun water(p:V)=scene.wet(p)
    private fun fall(a:Piece){
        val ground=if(water(a.p))-.96f else max(.08f,a.home.y-a.half.y).coerceAtMost(.45f)
        a.velocity-=up*(9.8f*dt/scale)
        a.p+=a.velocity*dt
        val flat=(a.p-center).flat()
        val limit=max(50f,(a.home-center).flat().len()+1f)
        if(flat.len()>limit){
            a.p=center+flat.clamp(limit)+up*a.p.y
            a.velocity=up*a.velocity.y
        }
        a.q=a.q*roll(dt*min(7f,a.velocity.len()*.17f))
        if(a.p.y<=ground+a.half.y){
            a.p=a.p.copy(y=ground+a.half.y)
            val v=a.velocity
            if(abs(v.y)*scale>.46f){
                if(water(a.p)){wave(a.p);audio.play("water")}else audio.play("touch",.45f)
                if(a.building)repeat(4){chip(a.p,a.half.x)}
                a.velocity=V(v.x*.55f,-v.y*.29f,v.z*.55f)
            }else{a.flying=false;a.velocity=zero}
        }
    }
    private fun animate(){
        clock+=dt
        evening.update()
        winter()
        val driverEye=if(menu.mode=="rally")local(look.p) else null
        val wakes=time>nextWake
        if(wakes)nextWake=time+.44f
        for(a in items){
            if(!a.active)continue
            val ruined=a.ruin>=0f
            if(ruined){
                val u=((time-a.ruin)/.84f).coerceIn(0f,1f)
                a.size=V(1f+.15f*u,max(.025f,1-u*u),1f)
                a.p=a.p.copy(y=(a.home.y-a.half.y)+a.half.y*a.size.y)
                a.q=roll(.38f*sin(u*3.14f)*sin(a.home.x+1))*pitch(.16f*sin(3.14f*u))
                if(u>=1f){a.node.show(false);continue}
            }else{
                if(a.flying)fall(a)
                else if(!a.placed&&a.kind=="cloud"){
                    val drift=clock*(.12f+.035f*(a.home.y-18f))
                    a.p=V(a.home.x+8.5f*sin(drift*.45f),cloudBase+(a.home.y-19f)*.53f+.56f*sin(clock*.24f+a.home.x),a.home.z+2.7f*cos(.28f*drift))
                    a.q=yaw(.14f*sin(.2f*drift))
                }
                else if(!a.placed&&a.path!=null){
                    val previous=a.p
                    a.move(clock)
                    if(a.kind=="boat"){
                        val index=boats.indexOf(a)
                        val delta=(a.p-previous).flat()
                        if(delta.len()>.00001f&&delta.len()<3f)headings[index]=atan2(-delta.x,-delta.z)
                        val phase=2.3f*time+index*1.7f
                        a.p+=up*(.066f*sin(phase))
                        a.q=a.q*roll(.048f*sin(phase*.8f))*pitch(.042f*cos(phase))
                        val dir=V(sin(headings[index]),0f,cos(headings[index]))
                        val length=max(a.half.x,a.half.z)
                        val stern=a.p+dir*(length*.82f)
                        scene.fx("wake$index",stern.copy(y=-.906f),V(.6f+length*.54f,.8f,1.4f+length*.65f+.21f*sin(phase)),yaw(headings[index]))
                        if(wakes)wave(stern)
                    }
                }
                else if(a.placed&&a!=held)a.q=a.q.blend(ident,min(1f,dt*8))

                val highlighted=if(a.cabinet)a===marquee else a===focus
                val lit=if(highlighted&&a!==held)1f else 0f
                a.flash+=(lit-a.flash)*min(1f,dt*14)
                if(abs(a.flash-lit)<.01f)a.flash=lit
                val pulse=if(a.cabinet&&a.flash>0f).035f+.023f*sin(time*4f) else .028f
                val s=if(a===held)1.06f else 1f+a.flash*pulse
                a.size=V(s,s*a.boost,s)
            }
            if(a===overcast){
                val age=time-stormAt
                if(age in 2.5f..3.08f){
                    val v=sin((age-2.5f)*5.4165f).coerceAtLeast(.002f)
                    scene.fx("cloudBolt",a.p-up*.82f,V(v,.45f+.55f*v,v))
                }
                if(age>=3.38f&&!thunderPlayed){
                    audio.play("thunder",.22f,.74f+.045f*(storms%3));thunderPlayed=true
                    if(autoWeather&&evening.progress==1f&&weather==0&&storms<3){
                        storms++
                        if(storms==3)snowAt=time+1.45f
                    }
                    Log.i("IslandMR","cloud thunder count=$storms")
                }
            }
            a.lighting(a.lightAt(evening.progress),ruined,a===overcast)
            a.illuminate(!a.cabinet&&a===focus&&!ruined&&a!==held)
            if(driverEye!=null&&(a.kind=="car"||a.actor)&&(a.p-driverEye).flat().len()<1.35f){
                a.node.show(false)
            }else if(a.cabinet&&!ruined&&a!==held){
                // Grow from the plinth. Never change the real grab or collision pose.
                a.node.set(a.p+up*(a.half.y*(a.size.y-1f)),a.q,a.size)
                if(a===marquee)showSign(a)
            }else a.node.set(a.p,a.q,a.size)
        }
        audio.trains(this,trains)
        for(i in 0..3){
            val phase=time*.9f+i*1.57f
            scene.fx("wind$i",V(.39f*sin(phase),.018f*cos(phase),.14f*cos(phase)),uniform(1f))
        }
        for((i,w) in ripples.withIndex()){
            val t=time-w.at
            if(t<1.1f)scene.fx("foam$i",w.p, V(.3f+3*t,.5f,.3f+3*t))
        }
        for((i,a) in chips.withIndex()){
            val t=time-a.at
            if(t>1.4f)continue
            val p=a.p+a.v*t-up*(14*t*t)
            if(t<1.4f&&p.y>-.9f)scene.fx("chip$i",p,uniform(.12f+i%3*.06f),pitch(t*11))
        }
        sky()
        if(dark){
            if(trains.any{it.ruin<0})scene.fx("streetlight",zero,uniform(1f))
            scene.fx("reflections",V(.23f*sin(time*1.2f),0f,.19f*cos(time)),uniform(1f))
        }
        if(dark)for(i in 0..11){
            val a=items[(i*7)%items.size]
            if(a.ruin<0)scene.fx("stream$i",a.p+up*(a.half.y+.2f),uniform(.12f+.06f*sin(time*3+i)))
        }
        if(weather==1)for(i in 0..21){
            val h=20-((time*32f+i*5.13f)%20)
            scene.fx("dust$i",V(-24+i*14.3f%48+sin(i+time),h,i*17.1f%36),V(.065f,.68f,.065f))
        }
        if(time-eventStart<12){
            val t=time-eventStart
            val a=items.firstOrNull{it.id=="justice-police-cruisers-1"}
            if(a!=null)scene.fx("gold2",a.p+up,uniform(1f+(t*4%1)*2))
        }
        powers.render()
    }
    fun tick(elapsed:Float,left:Hand?,right:Hand?){
        dt=elapsed.coerceIn(.001f,.065f);time+=dt
        val aim=gaze?:look
        focus=if(menu.city||menu.mode=="palm")pointed(aim) else null
        val canEnter=menu.city&&!dual&&!resizing&&held==null&&pending==null&&aimed==null
        val previous=marquee
        val prior=previous?.takeIf{canEnter&&it.active&&it.ruin<0f&&!it.flying}
        if(prior!=null&&focus?.cabinet!=true&&onSign(aim))focus=prior
        // A brief miss near the silhouette is allowed; looking away or at
        // another machine immediately cancels the previous target.
        marquee=focus?.takeIf{canEnter&&it.cabinet&&!it.flying}
        if(marquee!=null){
            if(previous!==marquee)signSince=time
            lastSignHit=time
        }
        else if(prior!=null&&focus==null&&time-lastSignHit<=.26f&&prior.hit(local(aim),1.15f).isFinite())
            marquee=prior
        if(previous!==marquee&&marquee!=null)
            Log.i("IslandMR","arcade focus=${marquee?.id} source=${if(gaze!=null)"eye" else "head"}")
        // A real pinch over the highlighted game must not be filtered as a slap.
        touch[0]=if(marquee!=null)left else powers.filter(0,left)
        touch[1]=if(marquee!=null)right else powers.filter(1,right)
        for(i in 0..1){
            val h=touch[i]
            if(h!=null&&!h.pinch)blocked[i]=false
            down[i]=h?.pinch==true&&!wasDown[i]&&!blocked[i]
            wasDown[i]=h?.pinch!=false
        }
        focus?.takeIf{it!==held}?.let{building->
            val ray=local(aim)
            val dist=building.hit(ray)*scale
            if(dist.isFinite()&&dist>.06f){
                val normal=aim.d*(-1f)
                val q=if(normal.z<-.999f)yaw(3.14159f) else Spin(-normal.y,normal.x,0f,1+normal.z).unit()
                fx("sight",aim.p+aim.d*(dist-.018f),uniform((dist*.009f).coerceIn(.005f,.017f)),q)
            }
        }
        menu.frame()
        for(i in 0..1)if(menu.focused[i]&&down[i])blocked[i]=true
        val game=marquee
        if(game!=null&&menu.city&&((down[0]&&!blocked[0])||(down[1]&&!blocked[1]))){
            val via=if(game!==focus)"grace" else if(gaze!=null)"eye" else "head"
            // During a saccade a single pinch used to launch the next
            // cabinet after just 44 ms. Never replay the pinch on release.
            if(gaze!=null&&time-signSince<.10f){
                Log.i("IslandMR","arcade skip unstable=${game.id} ageMs=${((time-signSince)*1000).toInt()}")
                consumeMenuPinch()
            }else enterCabinet(game,"$via left=${down[0]} right=${down[1]}")
        }
        if(!menu.city)marquee=null
        if(menu.island){
            if(menu.mode!="rally")input()
            if(menu.island)animate()
        }
        shadows?.show(menu.island)
        scene.rootNode.set(origin-rotation*(center*scale),rotation,uniform(scale))
        scene.end()
    }
}
