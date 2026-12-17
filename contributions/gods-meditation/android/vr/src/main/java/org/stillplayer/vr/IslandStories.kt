package org.stillplayer.vr

import android.app.Application
import kotlin.math.*

// The meshes and verbs come from the same story-effects.js and scene-stories.js
// as the original gallery. Keep the live animation relative to the room origin.
internal class IslandStories(app:Application,private val g:IslandGame){
    private val prefs=app.getSharedPreferences("native-trail",0)
    val trail=listOf("shore","forest","stars")
    val next get()=trail.firstOrNull{!prefs.getBoolean(it,false)}
    val themes=setOf("shore","forest","stars","aurora","fireworks","citynight","deep","waves","spring","camp")
    var replay=false
    var scene=""
    var downstream=false
    var active=false
    private var start=0f
    private var amount=0f
    val follow get()=scene=="spring"&&active&&g.time-start>4.2f
    fun begin(key:String){
        active=false;scene=key;start=g.time;amount=0f;downstream=false
    }
    fun toggle(){
        if(scene !in themes)return
        active=!active
        if(active){
            start=g.time
            if(!replay&&scene in trail)prefs.edit().putBoolean(scene,true).apply()
        }
        g.audio.play(if(scene in listOf("shore","deep","waves","spring"))"water" else "sweep",.38f)
    }
    fun frame(anchor:V,rotation:Spin){
        val age=g.time-start
        if(downstream){
            g.fx("story_spring",anchor+rotation*V(.74f,.055f+.012f*sin(age),-4.73f),uniform(.8f),rotation*yaw(.68f))
        }
        amount=(amount+g.dt*(if(active)1.8f else -2.4f)).coerceIn(0f,1f)
        if(amount<=0f)return
        val u=amount*amount*(3-2*amount)
        val t=age
        fun show(p:V,q:Spin=ident,s:V=uniform(1f)){
            g.fx("story_$scene",anchor+rotation*p,s*min(1f,u*4),rotation*q)
        }
        when(scene){
            "shore"->show(V(1.58f+.28f*sin(t*.2f),.02f+.48f*(1-u)+.025f*sin(.9f*t),-4.55f+.9f*(1-u)),yaw(.28f+.14f*sin(.3f*t))*roll(.045f*cos(.78f*t)))
            "deep"->for(i in 0..12){
                val f=(t*.17f+i/13f)%1f
                g.fx("bubble$i",anchor+rotation*V(.21f+.22f*sin(i*2.4f+6*f)+.22f*f,.27f+2.2f*f,-3.5f+.18f*cos(i*2.4f)),uniform(max(.001f,(.055f+.02f*(i%4))*min(1f,min(f,1-f)*14)*u)))
            }
            "forest"->for(i in 0..25){
                val j=i*2.4f
                val pos=V(-.58f+sin(j+t*.36f)*(.24f+i*.026f)*(1+1.4f*(1-u)),1.36f+.32f*cos(2*j+.56f*t),-2.8f+.42f*cos(j+t*.31f))
                g.fx("spark$i",anchor+rotation*pos,uniform((.019f+.006f*sin(j+t*1.1f))*u))
            }
            "stars"->show(V(-.42f,3f,-8.5f),s=V(u,1f,1f))
            "aurora"->show(V(-.4f,2.9f,-10f),yaw(.06f*sin(t*.27f)),V(u,.9f+.1f*sin(t*.43f),1f))
            "fireworks"->show(V(2f,3.87f-1.15f*(1-u),-6.6f),yaw(.045f*sin(t*.38f)),uniform(.18f+.82f*u))
            "citynight"->show(V(1.75f,-.03f,-12.3f),s=V(1f,u,1f))
            "waves"->show(V(1.45f,-.04f+.42f*(1-u)+.041f*sin(1.23f*t),-4.45f),roll(.12f*sin(.81f*t)))
            "spring"->{
                val f=((t-.65f)/3.55f).coerceIn(0f,1f)
                val p=V(-.38f,-.027f,-2.18f).lerp(V(.23f,.055f,-3.38f),f*f*(3-2*f))
                show(p+V(.16f*sin(3.14f*f),.48f*(1-u)+.008f*sin(2*t)),yaw(.12f+.56f*f)*pitch(.32f*f))
                if(t in .65f..1.89f)g.fx("foam7",anchor+rotation*V(-.3f,.005f,-1.76f),uniform(.04f+.6f*(t-.65f)))
            }
            "camp"->show(V(.25f+.63f*(1-u),.17f+.6f*(1-u),-2.02f+.38f*(1-u)),roll(.48f*(1-u)))
        }
    }
}
