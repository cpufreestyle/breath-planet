package org.stillplayer.vr

import android.util.Log
import kotlin.math.*

internal class IslandControlsMR(private val g:IslandGame){
    val focused=BooleanArray(2)
    var expanded=false
    var mode="city"
    val city get()=mode=="city"
    var destination:NativePlaces?=null
    private var picked:Piece?=null
    private var lastClick=-1f
    private var current=""
    private var trigger=false
    private var pointer=zero
    private var nearHit=false
    private var latch=false
    var requestTracking:(()->Unit)?=null
    private var accessSince=-1f
    private var scaleStep=0
    private var arcade=false
    val island get()=city||mode=="palm"||mode=="rally"
    private var lastSiren=-30f
    private var top=V(y=1.4f)
    private var heading=ident
    private var travel=0f

    private var motor=-1f
    private var wheel=0f
    private var driver:Piece?=null
    private var savedOrigin=zero
    private var savedHeading=ident
    private var savedScale=1f
    private var seat=zero
    private var ahead=ident
    private var speed=0f
    private var finishedUntil=-1f
    private fun exitDriver(){
        driver?.let{it.active=true;it.node.show(true)}
        driver=null
        g.origin=savedOrigin;g.rotation=savedHeading;g.scale=savedScale
        g.scene.hide("dash");g.scene.hide("wheel")
    }

    private var lastAction=""
    private var normal=zero

    fun align(){
        top=g.look.p
        val dir=g.look.d.flat()
        heading=if(dir.len()<.1f)ident else yaw(atan2(-dir.x,-dir.z))
    }
    private fun hit(ray:Ray,p:V,q:Spin,w:Float,h:Float):V?{
        val a=q.inv()*(ray.p-p);val d=q.inv()*ray.d
        if(d.z>-.001f)return null
        val t=-a.z/d.z
        if(t !in 0f..8f)return null
        val b=a+d*t
        return if(abs(b.x)<w*.52f&&abs(b.y)<h*.55f)ray.p+ray.d*t else null
    }
    private fun button(key:String,x:Float,y:Float,w:Float=.244f,h:Float=.076f,clickable:Boolean=true){
        val p=top+heading*V(x,y,-1.05f)
        val q=heading*yaw(-atan2(x,1.05f))*pitch(atan2(y,sqrt(1.05f*1.05f+x*x)))
        // Resolve the whole toolbar before drawing its highlight. Row order
        // must not let a stray hand ray steal a later eye-selected button.
        val eye=if(clickable)g.gaze?.let{hit(it,p,q,w,h)} else null
        var aim=eye?:if(clickable&&g.gaze==null)hit(g.look,p,q,w,h) else null
        var rank=if(eye!=null)3 else if(aim!=null)1 else 0
        var side=-1
        if(clickable)for(i in 0..1){
            val hand=g.touch[i]?:continue
            val v=q.inv()*(hand.tip-p)
            if(abs(v.x)<w*.5f&&abs(v.y)<h*.5f&&abs(v.z)<.024f){
                aim=hand.tip;rank=4;side=i;break
            }
            if(rank<2)hand.aim?.let{hit(it,p,q,w,h)}?.let{aim=it;rank=2;side=i}
        }
        if(rank>bestRank){
            bestRank=rank;current=key;pointer=checkNotNull(aim);normal=q*V(z=1f)
            nearHit=rank==4
            trigger=nearHit&&!latch
            for(i in 0..1){
                focused[i]=side<0||side==i
                if(focused[i]&&g.down[i])trigger=true
            }
        }
        val index=buttonCount++
        val slot=slots[index]
        slot.key=key;slot.p=p;slot.q=q;slot.w=w;slot.h=h
    }
    private class Slot {
        var key="";var p=zero;var q=ident;var w=0f;var h=0f
    }
    private val slots=Array(32){Slot()}
    private var buttonCount=0
    private var bestRank=0
    private fun draw(slot:Slot){
        val key=slot.key;val p=slot.p;val q=slot.q;val w=slot.w;val h=slot.h
        val hot=current==key
        val pressed=hot&&trigger||lastAction==key&&g.time-lastClick<.2f
        val zoom=if(pressed).93f else if(hot)1.055f else 1f
        g.fx("ui_$key",p+q*V(z=if(pressed)-.018f else 0f),V(w*zoom,h*zoom,.01f),q)
        if(hot)g.fx("tile",p+q*V(z=-.022f),V(w*zoom+.009f,h*zoom+.008f,.002f),q)
    }
    private fun row(keys:List<String>,y:Float){
        keys.forEachIndexed { i,key->button(key,(i-(keys.size-1)*.5f)*.27f,y) }
    }
    fun selectBuilding(a:Piece){
        if(g.time-lastClick<.33f)return
        if(a.kind=="portal"){action(a.id);return}
        picked=a;expanded=false
    }
    fun action(key:String){
        lastClick=g.time;lastAction=key
        Log.i("IslandMR","action=$key")
        g.audio.play("touch",.32f)
        val places=destination
        if(key.startsWith("do_")||key.startsWith("undo_")){places?.stories?.toggle();return}
        when(key){
            "more","close"->{picked=null;expanded=!expanded;arcade=false}
            "arcade"->{arcade=!arcade}
            "turn"->places?.change()
            "light","grow","undo"->places?.let{it.grown=!it.grown}
            "nextInk"->places?.nextInk()
            "follow","upstream"->{
                val next=if(key=="follow")"shore" else "spring"
                if(places?.open(next)==true){mode=next;places.stories.downstream=key=="follow"}
            }
            "home"->{g.recenter();align()}
            "size"->{scaleStep=(scaleStep+1)%3;g.scale=floatArrayOf(.031f,.041f,.021f)[scaleStep]}
            "reset"->{g.reset();picked=null;expanded=false;mode="city"}
            "mute","unmute"->g.audio.toggle()
            "access"->{accessSince=Float.POSITIVE_INFINITY;requestTracking?.invoke()}
            "exit"->g.leave()
            "palmMode"->{g.cancel();expanded=false;picked=null;mode="palm"}
            "carolOn","carolOff"->g.audio.toggleMusic()
            "weather"->g.cycleWeather()
            "night","day"->g.setNight(key=="night")
            "event","police"->{
                g.eventStart=g.time;g.eventCount++
                if(g.time-lastSiren>9){lastSiren=g.time;g.audio.play("siren",.3f)}
                if(key=="event")g.items.filter{it.kind=="building"}.let{
                    val a=it[(g.eventCount*17)%it.size];a.ruin=g.time;repeat(10){g.chip(a.p,a.half.x)}
                }
            }
            "demolish"->picked?.let{it.ruin=g.time;g.audio.play("collapse");repeat(8){_->g.chip(it.p,it.half.x)}}
            "upgrade"->picked?.let{it.restore();it.boost=1.32f;it.p+=up*(it.half.y*.32f)}
            "rebuild"->picked?.restore()
            "back","interior"->{
                arcade=false;align()
                if(mode=="rally")exitDriver()
                destination?.close();mode="city";picked=null;expanded=false
                g.items.forEach{it.active=true;it.node.show(true)}
                g.audio.soundscape("street");g.cancel()
            }
            "rally"->{
                if(mode=="rally")return
                g.cancel();travel=0f;wheel=0f;mode=key;speed=0f;finishedUntil=-1f
                savedOrigin=g.origin;savedHeading=g.rotation;savedScale=g.scale
                align();seat=g.look.p;ahead=heading
                driver=g.items.first{it.id=="car-0"}.apply{active=false;node.show(false)}
                Log.i("IslandMR","rally view=driver")
            }
            "leave","room","yoga","leaf","lamp","bell","park","candy","ink","star","inside","panorama","resetGame"->{
                val target=when(key){
                    "leave","yoga"->"room"
                    "resetGame"->mode
                    "panorama"->"stars"
                    else->key
                }
                if(destination?.open(target,picked?.id)==true){
                    arcade=false;expanded=false;picked=null
                    g.cancel();mode=target;g.items.forEach{it.active=false;it.node.show(false)}
                }
            }
        }
    }
    private fun rally(){
        val d=g.scene.route
        val n=d.size/2
        val l=g.touch[0];val r=g.touch[1]
        val steering=if(l!=null&&r!=null)((r.p.y-l.p.y)*5).coerceIn(-1f,1f) else 0f
        wheel+=(steering-wheel)*min(1f,g.dt*6)
        val fast=l?.pinch==true||r?.pinch==true
        if(g.time>motor){g.audio.play("motor",.32f,if(fast)1.4f else .94f);motor=g.time+.68f}
        // The route is sampled at 0.25 island units. Slow down before corners.
        fun point(index:Float):V{
            val i=floor(index).toInt()
            val a=(i%n+n)%n;val b=(a+1)%n
            val f=index-i
            return V(d[a*2]*(1-f)+d[b*2]*f,.89f,d[a*2+1]*(1-f)+d[b*2+1]*f)
        }
        fun tangent(at:Float)=(point(at+6)-point(at-6)).unit()
        val bend=1f-tangent(travel).dot(tangent(travel+13))
        val cruise=if(fast)9.2f else 5.1f
        val target=cruise/(1f+2.8f*bend.coerceAtLeast(0f))
        speed+=(target-speed)*(1-exp(-g.dt*if(speed>target)6f else 2.8f))
        travel+=g.dt*speed*4
        if(travel>=n){travel-=n;finishedUntil=g.time+1.6f}
        val dir=tangent(travel+2)
        val eye=point(travel)+dir.cross(up)*(wheel*.52f)
        val road=yaw(atan2(-dir.x,-dir.z))
        // Rotate and translate the city around a fixed seat. The HMD is still
        // free to lean and look sideways. Never feed head motion back into steering.
        g.scale=1.8f
        g.rotation=ahead*road.inv()
        g.origin=seat-g.rotation*((eye-g.center)*g.scale)
        g.fx("dash",seat,uniform(1f),ahead)
        g.fx("wheel",seat+ahead*V(0f,-.378f,-.48f),uniform(1f),ahead*pitch(-.3f)*roll(wheel*.89f))
        button("back",0f,.52f)
        if(g.time<finishedUntil)button("victory",0f,.38f,.46f,.079f,false)
        else button("drive",0f,.38f,.55f,.079f,false)
    }
    fun frame(){
        current="";trigger=false;nearHit=false;focused.fill(false)
        bestRank=0;buttonCount=0
        if(requestTracking!=null&&city){
            button("access",0f,.36f,.52f,.078f)
            if(current=="access"&&hit(g.look,top+heading*V(0f,.36f,-1.05f),heading*pitch(atan2(.36f,1.05f)),.52f,.078f)!=null){
                if(accessSince<0)accessSince=g.time
                if(g.time-accessSince>2f){
                    accessSince=Float.POSITIVE_INFINITY
                    requestTracking?.invoke()
                }
            }else accessSince=-1f
        }
        when{
            mode=="palm"->{
                row(listOf("reset","back"),.54f)
                button("hint",0f,.405f,.55f,.082f,false)
            }
            mode=="rally"->rally()
            !city->{
                val places=destination
                val story=places?.stories
                row(when(mode){
                    "candy","star"->listOf("resetGame","back")
                    "room","park","inside"->listOf("back")
                    "lamp","leaf"->listOf("turn",if(places?.grown==true)"undo" else if(mode=="lamp")"light" else "grow","back")
                    "bell"->listOf("turn","back")
                    "ink"->listOf("nextInk","back")
                    in (story?.themes?:emptySet())->listOfNotNull(if(story?.active==true)"undo_$mode" else "do_$mode",
                        if(story?.follow==true)"follow" else if(story?.downstream==true)"upstream" else null,"leave","back")
                    else->listOf("leave","back")
                },.52f)
                if(mode=="candy"||mode=="star")button(if(mode=="candy")"candyHint" else "starHint",0f,.395f,.59f,.082f,false)
                if(mode=="room"&&places?.letter==true)button(if(places.stories.next==null)"letter" else "trail",0f,.395f,.69f,.082f,false)
                if(mode=="ink")button("breath",0f,.395f,.55f,.082f,false)
            }
            picked!=null->row(if(destination?.hasInterior(picked!!.id)==true)
                listOf("upgrade","demolish","rebuild","inside","back")
                else listOf("upgrade","demolish","rebuild","back"),.51f)
            else->{
                row(listOf("rally","palmMode","room",if(expanded)"close" else "more"),.50f)
                if(expanded){
                    row(listOf("home","size","event",if(g.audio.enabled)"mute" else "unmute","exit"),.615f)
                    row(listOf("park","lamp","leaf","panorama"),.735f)
                    row(listOf("reset","weather",if(g.dark)"day" else "night","police","arcade"),.861f)
                    val music=if(g.audio.festive)"carolOff" else "carolOn"
                    row(if(arcade)listOf("ink","star","candy","bell",music)else listOf(music),1.005f)
                }
            }
        }
        for(i in 0 until buttonCount)draw(slots[i])
        latch=nearHit
        if(current.isNotEmpty())g.fx("pointer0",pointer+normal*.012f,uniform(.007f))
        if(trigger&&g.time-lastClick>.32f){
            Log.i("IslandMR","menu confirm=$current via="+when(bestRank){4->"touch";3->"eye";2->"hand";else->"head"})
            g.consumeMenuPinch();action(current)
        }
        if(mode=="rally"){
            g.down.fill(false)
        }else if(!city&&mode!="palm"){
            destination?.frame(current.isEmpty()&&g.time-lastClick>.32f)
        }
    }
}
