package org.stillplayer.vr

import android.util.Log
import com.pico.spatial.core.math.Color4
import kotlin.math.*

// The island owns its sunset. Passthrough and system safety layers are untouched.
internal class IslandEvening(private val game:IslandGame){
    private val scene=game.scene
    private var daylight=0f
    private var automatic=true
    private var previous=-1
    var progress=.39f
        private set
    private var showTime=-1f
    private val shore=arrayOf(
        V(-20f,-.92f,-16f),V(32f,-.92f,16f),V(12f,-.92f,-32f),V(-32f,-.92f,16f),
        V(-16f,-.92f,44f),V(-6f,-.92f,46f),V(8f,-.92f,44f),V(18f,-.92f,42f))
    private val launch=floatArrayOf(0f,1.31f,2.55f,3.87f,.45f,2.01f,3.23f,4.67f)
    private val pop=IntArray(shore.size){-1}
    private val height=floatArrayOf(25f,20f,28f,23f,12f,14f,11f,13f)
    private var tinted=0
    fun restart(){
        showTime=-1f;daylight=0f;automatic=true
        progress=.39f;previous=-1;pop.fill(-1)
    }
    fun manual(night:Boolean){
        automatic=false;progress=if(night)1f else 0f
        showTime=if(night)0f else -1f
        pop.fill(-1)
    }
    fun update(){
        val driving=game.menu.mode=="rally"
        if(!driving&&automatic){
            daylight+=game.dt
            val u=((daylight-20f)/10f).coerceIn(0f,1f)
            progress=.39f+.61f*u*u*(3-2*u)
            if(u>=1f){
                automatic=false;showTime=0f
                Log.i("IslandMR","nightfall complete, harbour show started")
            }
        }
        // Quantise material writes. No per-frame material polling in steady light.
        val step=(progress*50).roundToInt()*2
        if(step!=previous){
            val a=step*.01f
            val amber=sin(a*3.1415927f)
            val color=Color4(1f-.867f*a+.18f*amber,1f-.795f*a-.11f*amber,1f-.544f*a-.32f*amber,1f)
            tinted=0
            for(piece in game.items)if(piece.tint(color))tinted++
            if(previous<0||step==42||step==100)Log.i("IslandMR","sunset step=$step tinted=$tinted")
            previous=step
        }
        if(showTime<0f||driving)return
        showTime+=game.dt
        // Three waves and a quiet interval between performances.
        val phase=showTime%59f
        val round=(showTime/59f).toInt()
        for(j in shore.indices){
            val elapsed=phase-launch[j]
            if(elapsed<0f)continue
            val wave=(elapsed/5.6f).toInt()
            if(wave>2)continue
            val age=elapsed-wave*5.6f
            if(age>3.46f)continue
            val origin=shore[j]
            val altitude=height[j]+1.8f*sin((j+wave*6).toFloat())
            val drift=V(1.66f*sin(j+wave*2.1f),0f,.85f*cos(wave+j*1.7f))
            val near=j>=4
            val rise=if(near).88f else 1.12f
            if(age<rise){
                val u=age/rise
                val p=origin+drift*u+up*(altitude*u*(1.51f-.51f*u))
                scene.fx("rocket$j",p,V(1f,min(2.85f,altitude*u),1f))
                scene.fx("reflection$j",origin,V(.38f,1f,1.46f))
                scene.fade("reflection$j",.55f)
                continue
            }
            if(pop[j]!=wave+round*3){
                pop[j]=wave+round*3
                if(j==0)Log.i("IslandMR","harbour wave=$wave round=$round sites=${shore.size}")
                game.audio.play("firework",if(near).15f else .18f,.89f+.065f*(j%4))
            }
            val t=age-rise
            val pos=origin+drift+up*(altitude-1.83f*t*t)+V(.65f*t)
            val radius=((if(near)3.95f else 7.3f)+1.4f*cos(j+wave*.9f))*(1f-exp(-t*3.65f))+.05f
            val fade=((3.46f-age)*.85f).coerceIn(.002f,1f)
            val glow=(1f-t*.91f).coerceAtLeast(.01f)
            scene.fx("bloom$j",pos,uniform(radius),yaw(j*1.41f+.09f*t))
            scene.fade("bloom$j",fade)
            scene.fx("twinkle$j",pos+up*(t*.4f),uniform(radius*.64f),yaw(t*.22f))
            scene.fade("twinkle$j",fade*(.79f+.17f*sin(t*7f)))
            val direction=(game.local(game.look.p)-pos).unit()
            if(t<1.05f){
                scene.fx("firelight$j",pos,uniform(glow*if(near)2.8f else 5.2f),yaw(atan2(direction.x,direction.z))*pitch(-asin(direction.y.coerceIn(-1f,1f))))
                scene.fade("firelight$j",glow)
            }
            scene.fx("reflection$j",origin,V(radius*.76f,1f,radius*1.17f))
            scene.fade("reflection$j",.55f*fade)
        }
    }
}
