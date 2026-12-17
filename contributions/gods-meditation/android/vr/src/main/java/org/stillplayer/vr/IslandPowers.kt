package org.stillplayer.vr

import android.util.Log
import kotlin.math.*

internal class IslandPalm(private val game:IslandGame){
    // Visual depth trim in stage metres. Leave tracked input and strike geometry untouched.
    private val palmInset=.015f
    private val palmLeft=.005f
    private class Charge {
        var start=-1f
        var anchor=zero
        var last=0f
        var sounding=false
        var reportAt=0f
        var locked=false
        var cool=0f
        var fired=-20f
        var target=zero
        var from=zero
        var orientation=ident
        var uncertain=-1f
        var source="none"
        var impacted=true
    }
    private val hands=Array(2){Charge()}
    private var blast=-20f
    private var center=zero
    private var dual=false
    private var pairedAt=-20f
    private val nodes=game.scene
    fun cancel(){
        for(i in 0..1)stop(i)
    }
    private fun stop(i:Int){
        val a=hands[i]
        if(a.sounding)game.audio.stopCharge(i)
        a.sounding=false
        a.reportAt=0f
        a.start=-1f;a.locked=false;a.uncertain=-1f
    }
    fun clear(){
        cancel();blast=-20f;dual=false;pairedAt=-20f
        hands.forEach { it.impacted=true;it.cool=0f;it.fired=-20f }
    }
    // A momentary pinch classification during a slap must not resize the city.
    // A sustained pinch still transfers control, and loss of tracking never fires.
    fun filter(i:Int,h:Hand?):Hand?{
        val a=hands[i]
        if(h==null||a.start<0f||game.time-a.last>.18f)return h
        // Preserve quick explicit button clicks while an open hand was hovering.
        if(h.pinch&&game.menu.focused[i])return h
        if(h.open&&!h.pinch){a.uncertain=-1f;return h}
        if(a.uncertain<0f)a.uncertain=game.time
        val grace=if(game.menu.mode=="palm").31f else .19f
        return if(game.time-a.uncertain<grace)h.copy(open=true,pinch=false) else h
    }

    // Resolve in island coordinates so recenter, scale and yaw affect the
    // visible sight and the strike identically. Never invent a hit in the sky.
    private fun aimedPoint():V?{
        val ray=game.local(game.gaze?:game.look)
        val hit=game.focus?.hit(ray)
        if(hit!=null&&hit.isFinite())return (ray.p+ray.d*hit).copy(y=.32f)
        if(ray.d.y>=-.001f)return null
        val distance=-ray.p.y/ray.d.y
        if(distance<=0f)return null
        val point=ray.p+ray.d*distance
        if(abs(point.x)>55f||abs(point.z-6f)>55f)return null
        return point.copy(y=.32f)
    }

    fun update(i:Int,h:Hand?){
        val a=hands[i]
        val t=game.time
        if(h==null||!h.open||h.pinch||t<a.cool||!a.impacted){
            if(h!=null||t-a.last>.18f)stop(i)
            return
        }
        val p=h.palm
        if(!a.locked&&(p.y<game.origin.y-.09f||(p-game.look.p).len()>1.65f)){stop(i);return}
        if(t-a.last>.18f||(!a.locked&&(p-a.anchor).len()>.135f))stop(i)
        a.last=t
        if(a.start<0){
            a.start=t;a.anchor=p
        }
        if(!a.locked&&!a.sounding&&t-a.start>=.14f){
            a.sounding=true
            game.audio.charge(i)
            Log.i("IslandMR","palm $i gathering")
        }
        val u=((t-a.start)/3f).coerceAtMost(1f)
        if(u>=1f&&!a.locked&&a.uncertain<0f){
            a.locked=true;a.anchor=p
            game.audio.stopCharge(i);a.sounding=false;game.audio.play("touch")
            Log.i("IslandMR","palm $i armed")
        }
        val aim=aimedPoint()
        // The press reference is independent of the visible palm position.
        val frame=h.palmFrame?:if(i==0)ident else roll(3.1415927f)
        // Aiming at the head centre used to pull each hand sideways by a
        // different amount. Use shared horizontal headset axes for both.
        val right=game.headRight
        val trim=min(1f,(p-game.look.p).flat().len()/.10f)
        val inset=(right.cross(up)*palmInset-right*palmLeft)*trim
        val visual=p+inset
        if(a.locked){
            if(aim==null||p.y>a.anchor.y)a.anchor=p
            if(aim!=null&&a.uncertain<0f&&a.anchor.y-p.y>=.055f){
                a.fired=t;a.from=game.local(visual);a.target=aim
                a.orientation=game.rotation.inv()*frame
                a.source=if(game.gaze!=null)"eye" else "head"
                a.cool=t+1.3f;a.impacted=false
                stop(i);game.audio.play("sweep")
                Log.i("IslandMR","palm $i release source=${a.source} surface=${if(game.focus!=null)"building" else "ground"}")
                return
            }
        }
        if(aim!=null){
            val r=if(a.locked)1.26f else .52f+.64f*u
            nodes.fx("wave0",aim,uniform(r+.09f*sin(t*8f)))
        }
        val tracked=h.contour
        val fitted=tracked!=null&&fitHand(i,tracked,frame,u,inset)
        if(t>=a.reportAt){
            Log.i("IslandMR","palm $i contour=$fitted charge=${(u*100).toInt()} frame=stage insetMm=${(trim*palmInset*1000).roundToInt()} leftMm=${(trim*palmLeft*1000).roundToInt()} bones=${tracked?.bends?.count{it!=null}?:0}")
            a.reportAt=t+1f
        }
        // With missing joints show just the measured centre, never a second guessed hand.
        nodes.fx("gold$i",visual,uniform(.016f+.018f*u+.002f*sin(7*t)),frame)
        for(j in 0..15){
            val k=(t*.77f+j*.618f)%1
            val angle=j*2.4f+t*3+k*2
            val ring=V(cos(angle),.36f*sin(j*3.7f+t),sin(angle))
            game.fx("spark${i*16+j}",visual+(frame*ring)*((1-k)*(.24f+u*.14f)),uniform(.002f+u*.004f))
        }
        if(a.locked&&aim!=null)game.fx("ui_ready",visual+up*.13f,V(.28f,.047f,.01f))
    }
    private fun fitHand(i:Int,c:HandContour,frame:Spin,u:Float,inset:V):Boolean{
        val knuckle=(c.bases[1]+c.bases[4])*.5f
        val width=(c.bases[1]-c.bases[4]).len()
        val length=(knuckle-c.wrist).len()
        if(width !in .025f.. .14f||length !in .035f.. .19f)return false
        for(j in 0..4)if((c.tips[j]-c.bases[j]).len() !in .016f.. .165f)return false
        val thickness=.75f+.3f*u
        val half=width*.66f
        val axis=palmBasis(c.wrist,knuckle,c.bases[1],c.bases[4])?:frame
        nodes.fx("heel$i",(c.wrist+knuckle)*.5f+inset,V(half,half*thickness,length*.5f),axis)
        for(j in 0..4){
            val base=c.bases[j]
            val tip=c.tips[j]
            val r=(width*.16f).coerceIn(.007f,.013f)*(if(j==0)1.12f else if(j==4).85f else 1f)
            var from=base
            fun segment(name:String,to:V){
                val d=to-from
                val len=d.len()
                val local=frame.inv()*(d/len)
                val aim=if(local.z>.9999f)yaw(3.1415927f) else Spin(local.y,-local.x,0f,1-local.z).unit()
                nodes.fx("$name${i}_$j",from+inset,V(r,r*thickness,len),frame*aim)
                from=to
            }
            // Missing or degenerate joints fall back to a longer valid segment.
            val bend=c.bends.getOrNull(j)
            if(bend!=null&&(bend-base).len() in .005f.. .09f&&(tip-bend).len() in .005f.. .10f){
                segment("shaft",bend)
                val end=c.distal.getOrNull(j)
                if(j>0&&end!=null&&(end-bend).len() in .004f.. .06f&&(tip-end).len() in .004f.. .06f)
                    segment("joint",end)
            }
            segment("digit",tip)
        }
        return true
    }
    private fun impact(i:Int,a:Charge){
        a.impacted=true
        val other=hands[1-i]
        // An in-flight pair shares one impact at the second palm's target.
        // Never match the previous impact's side against a new pair of timestamps.
        val pair=abs(a.fired-other.fired)<.55f && min(a.fired,other.fired)>pairedAt
        if(pair&&!other.impacted&&(a.fired<other.fired||(a.fired==other.fired&&i==0)))return
        dual=pair
        if(dual)pairedAt=max(a.fired,other.fired)
        center=a.target
        blast=game.time
        val range=if(dual)Float.POSITIVE_INFINITY else 15f
        var count=0
        for(b in game.items){
            if(b.kind=="ground"||b.kind=="cloud"||!b.active||b===game.held)continue
            val d=(b.p-center).flat()
            if(d.len()>range+b.half.flat().len().coerceAtMost(4f))continue
            if(b.building||b.kind=="rail"||b.kind=="rotor"){
                b.ruin=blast+d.len()*.013f;b.flying=false;b.placed=true
                game.chip(b.p,b.half.x);count++
            }else{
                b.placed=true;b.flying=true;b.velocity=d.unit()*6f+up*(11f+b.half.y)
            }
        }
        game.audio.play(if(dual)"thunder" else "collapse",if(dual).82f else .68f)
        game.wave(center)
        Log.i("IslandMR","palm impact dual=$dual ruins=$count")
    }
    private fun mist(id:String,p:V,scale:V,spin:Float){
        val dir=(game.local(game.look.p)-p).unit()
        val q=yaw(atan2(dir.x,dir.z))*pitch(-asin(dir.y.coerceIn(-1f,1f)))
        nodes.fx(id,p,scale,q*roll(spin))
    }
    fun render(){
        val t=game.time
        for(i in hands.indices){
            val a=hands[i]
            if(a.impacted)continue
            val u=((t-a.fired)/.24f).coerceIn(0f,1f)
            val end=if(i==0)ident else roll(3.1415927f)
            nodes.fx("palm$i",a.from.lerp(a.target,u*u),uniform(.124f/game.scale+u*4),a.orientation.blend(end,u*u))
            if(u>=1f)impact(i,a)
        }
        val age=t-blast
        if(age in 0f..11f)renderBlast(age)
        var j=0
        for(b in game.items){
            if(b.ruin<0||t-b.ruin<.25f||!b.building)continue
            val u=((t-b.ruin-.25f)/.64f).coerceIn(.01f,1f)
            val at=b.p.copy(y=max(.075f,b.home.y-b.half.y))
            val size=(b.half.y*.42f).coerceIn(.7f,3.5f)
            nodes.fx("ash$j",at,V(b.half.x+.15f,size*u,b.half.z+.18f),yaw(.13f*sin(j*1.79f)))
            if(age>=3.4f&&j<14){
                val f=(t*.19f+j*.32f)%1
                val r=.26f+1.4f*sin(3.14f*f)
                mist("front$j",at+V(3*f*f,size+9*f,.4f*sin(t+j)),V(r*1.75f,r*2.15f,r),.44f*sin(t*.34f+j))
            }
            if(++j>=72)break
        }
    }

    private fun renderBlast(age:Float){
        val span=if(dual)40f else 11f
        val rise=1-exp(-age*1.45f)
        val radius=span*(.045f+.955f*rise)
        val height=span*(.96f*rise+age*.036f)
        val fade=((11f-age)/4).coerceIn(.002f,1f)
        val drift=V(age*age*span*.0023f,0f,0f)
        val top=center+up*height+drift
        val ground=center.copy(y=.185f)
        nodes.fx("scorch",ground,uniform(span*.69f*rise+.01f))
        if(age<1.28f){
            val r=.12f+span*1.64f*(1-exp(-age*2.6f))
            nodes.fx("pressure",ground+up*(.21f+.66f*age),uniform(r))
        }
        if(age<3.4f){
            val r=span*(.06f+1.24f*(1-exp(-age*1.42f)))
            val h=span*(.09f+.32f*rise)*(1f-age/3.41f)
            for(j in 0..13){
                val angle=j*.4488f
                val p=center+V(cos(angle)*r*.78f,h*.18f,sin(angle)*r*.78f)
                mist("front$j",p,V(.32f*r,h*.78f,1f),.17f*sin(age*2+j))
            }
        }
        if(age<2.4f){
            val k=span*(.025f+.65f*(1-exp(-age*5)))*(1-age/2.41f)
            nodes.fx("blast_core",center+up*height*.73f,V(k,1.16f*k,k),yaw(age*.81f))
        }
        val width=radius*fade
        // Recede inside the translucent eddies before they separate.
        val inner=((6f-age)/2.4f).coerceIn(0f,1f)
        if(inner>0f){
            val coreWidth=width*inner
            val column=coreWidth*(.14f+.035f*sin(age*2.6f))
            nodes.fx("blast_stem",center+drift*.46f+up*(height*(1-inner)),V(column,height*inner+.02f,column),yaw(age*.31f))
            nodes.fx("blast_crown",top+up*radius*.105f,V(coreWidth*.61f,coreWidth*.25f,coreWidth*.61f),yaw(-age*.12f))
            nodes.fx("blast_rim",top,uniform(coreWidth*.64f),yaw(age*.17f))
        }
        for(j in 0..15){
            val angle=j*2.39996f+.09f*age
            val phase=j*5.1f+age*1.37f
            val side=V(cos(angle),0f,sin(angle))
            val p=top+side*(radius*(.64f+.14f*cos(phase)))+up*radius*(-.01f+.145f*sin(phase))
            val k=radius*(.19f+.034f*(j%4))*fade
            mist("cloud$j",p+up*radius*.18f,V(k*2.1f,k*1.9f,1f),.54f*sin(phase))
        }
        if(age<6.5f)for(j in 0..17){
            val a=j*2.39996f-age*.13f
            val f=(j%6)/6f
            val p=if(j<12){
                val r=radius*(.76f+.09f*sin(4*a+age*2))
                top+V(cos(a)*r,radius*(-.21f+.13f*sin(age*2.3f+j)),sin(a)*r)
            }else center+V(.095f*radius*cos(a),height*(f+.07f),.095f*radius*sin(a))
            val k=radius*(if(j<12).43f else .34f)*min(1f,(6.5f-age)/2.5f)
            mist("heat$j",p,V(k,if(j<12)k*.84f else k*1.15f,1f),.29f*cos(a*4-age))
        }
        for(j in 0..23){
            val t=age-j%5*.04f
            if(t<=0f||t>2.6f)continue
            val angle=j*2.39996f
            val h=1.22f+.4f*sin(j*17f)
            val reach=.39f+.13f*(j%4)
            val p=center+V(cos(angle)*reach*t,h*t-.84f*t*t,sin(angle)*reach*t)*span
            if(p.y>.2f)nodes.fx("ember$j",p,V(.004f,.089f,.004f)*span,yaw(1.57f-angle)*pitch(atan2(reach,h-1.68f*t)))
        }
    }
}
