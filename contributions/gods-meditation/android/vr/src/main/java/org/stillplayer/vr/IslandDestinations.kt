package org.stillplayer.vr

import android.app.Application
import android.util.Log
import com.pico.spatial.core.ecs.Entity
import com.pico.spatial.core.ecs.ModelFormat
import org.json.JSONArray
import kotlin.math.*

internal class NativePlaces(private val app:Application,private val g:IslandGame,private val root:Entity){
    private data class Photo(val id:String,val p:V,val w:Float,val h:Float)
    private val photos=JSONArray(app.assets.open("mr-places/frames.json").bufferedReader().use{it.readText()}).let{a->
        List(a.length()){i->val o=a.getJSONObject(i)
            Photo(o.getString("key"),o.getJSONArray("p").floats().v(),o.getDouble("w").toFloat(),o.getDouble("h").toFloat())}
    }
    private var wallFocus:Photo?=null
    private var dwellStart=0f
    private var dwellDone=false
    private var source=""
    private var touching=false
    private val wallOffset=V(.12f,1.48f,1.23f)
    private var place=""
    private var facing=ident
    private var craft:Node?=null
    var grown=false
    var turns=0
    var letter=false
    private var inkIndex=0
    val stories=IslandStories(app,g)
    private val interiors=app.assets.list("mr-places")?.toSet().orEmpty()
    private val workshops=setOf("lamp","bell","leaf")
    fun nextInk(){inkIndex=(inkIndex+1)%4;open("ink")}
    fun change(){
        turns=(turns+1)%8
        g.audio.play("touch",.45f,1.1f)
    }
    private var mount:Node?=null
    private var wheel:Node?=null
    private var carousel:Node?=null
    private var eye=zero
    private var anchor=zero
    private var started=0f
    private var board:MatchBoard?=null
    private val tokens=mutableMapOf<Int,Entity>()
    private val pieces=arrayOfNulls<Node>(25)
    private val models=IntArray(25){-1}
    private fun load(name:String)=app.assets.open(name).use{Entity.load(it,ModelFormat.GLTF)}
    fun hasInterior(id:String)="inside-$id.glb" in interiors
    fun close(){
        mount?.entity?.let{it.removeFromParent();it.destroy(true)}
        wallFocus=null;dwellDone=false;source="";touching=false
        mount=null;wheel=null;carousel=null;craft=null;grown=false;turns=0;letter=false
        for(n in pieces)n?.entity?.let{it.removeFromParent();it.destroy(true)}
        pieces.fill(null);models.fill(-1)
        tokens.values.forEach{it.destroy(true)};tokens.clear();board=null;place=""
    }
    fun open(key:String,building:String?=null):Boolean{
        val track=when(key){"ink"->"ink-$inkIndex";"inside"->"inside-$building";else->key}
        val path=when(track){
            "park"->"park-island.glb"
            "candy","star"->null
            else->"mr-places/$track.glb"
        }
        val entity=try{path?.let(::load)}catch(e:Exception){Log.e("IslandMR","load $key",e);return false}
        close()
        started=g.time;place=track;eye=g.look.p
        stories.begin(key)
        val dir=g.look.d.flat()
        facing=if(dir.len()<.15f)ident else yaw(atan2(-dir.x,-dir.z))
        g.menu.align()
        if(track=="room")facing*=yaw(1.25f)
        anchor=eye-facing*wallOffset
        if(entity!=null){
            root.addChild(entity);mount=Node(entity)
            if(track in workshops)craft=entity.findEntity("craft")?.let(::Node)
            if(track=="park"){
                wheel=entity.findEntity("leisure-ferris-rotor")?.let(::Node)
                carousel=entity.findEntity("leisure-carousel-rotor")?.let(::Node)
            }
        }else board=MatchBoard(track=="star")
        g.audio.soundscape(if(key=="ink")listOf("forest","waves","spring","stars")[inkIndex] else if(track in workshops||track.startsWith("inside-")||track in listOf("park","room","candy","star"))"citynight" else track)
        return true
    }
    // All hits use the room's *fixed* anchor, including after the player
    // leans forward. No live eye ray means head aim with explicit confirmation.
    private fun photoAt(p:V)=photos.firstOrNull{
        abs(p.y-it.p.y)<it.h*.5f&&abs(p.z-it.p.z)<it.w*.5f
    }
    private fun onWall(ray:Ray?):V?{
        if(ray==null)return null
        val d=facing.inv()*ray.d
        if(d.x<=.01f)return null
        val from=facing.inv()*(ray.p-anchor)
        val t=(photos.first().p.x-from.x)/d.x
        if(t<=0f)return null
        return (from+d*t).takeIf{photoAt(it)!=null}
    }
    private fun wall(enabled:Boolean){
        if(!enabled){wallFocus=null;touching=false;return}
        val plane=photos.first().p.x
        var contact:V?=null
        var aimed:V?=null
        var handClick:V?=null
        var otherClick=false
        for(i in 0..1){
            val h=g.touch[i]?:continue
            val tip=facing.inv()*(h.tip-anchor)
            if(abs(tip.x-plane)<.032f&&photoAt(tip)!=null)contact=tip.copy(x=plane)
            val hit=onWall(h.aim)
            if(g.down[i]){
                if(hit!=null)handClick=hit else otherClick=true
            }
            if(hit!=null&&aimed==null)aimed=hit
        }
        val tap=contact!=null&&!touching
        touching=contact!=null
        val eyeHit=onWall(g.gaze)
        val headHit=onWall(g.look)
        // A pinch selects its own ray, never the other idle hand's cursor.
        val hand=handClick?:if(otherClick)null else aimed
        val point=contact?:hand?:eyeHit?:headHit
        val found=point?.let{photoAt(it)}
        if(found==null){wallFocus=null;return}
        val input=when{contact!=null->"touch";hand!=null->"hand";eyeHit!=null->"eye";else->"head"}
        if(found!==wallFocus||input!=source){
            wallFocus=found;source=input;dwellStart=g.time;dwellDone=false
        }
        val dwell=if(input=="eye")((g.time-dwellStart)/2f).coerceIn(0f,1f) else 0f
        val at=anchor+facing*(point-V(.026f))
        val size=((g.look.p-at).len()*.0045f).coerceIn(.005f,.019f)
        g.fx("pointer1",at,uniform(size))
        val normal=facing*yaw(-1.5707963f)
        g.fx("sight",at,uniform(size*(2.1f-.7f*dwell)),normal)
        if(dwell>.05f&&!dwellDone)for(j in 0 until (24*dwell).toInt()){
            val a=j*.2617994f
            g.fx("spark$j",at+normal*V(sin(a),cos(a),0f)*(size*3f),uniform(size*.28f))
        }
        val pinch=handClick!=null||otherClick
        if(!tap&&!pinch&&(dwell<1f||dwellDone))return
        dwellDone=true
        g.consumeMenuPinch()
        Log.i("IslandMR","photo ${found.id} source=$input confirm=${if(tap)"touch" else if(pinch)"pinch" else "dwell"}")
        when(found.id){
            "room"->g.menu.action("back")
            "letter"->{letter=!letter;g.audio.play("touch")}
            else->{
                val id=if(found.id=="trail")stories.next?:"shore" else found.id
                if(open(id)){g.menu.mode=id;g.audio.play("sweep")}
            }
        }
    }
    fun frame(enabled:Boolean){
        val t=g.time-started
        val aim=g.touch.firstNotNullOfOrNull{if(it?.pinch==true)it.aim else null}?:g.touch.firstNotNullOfOrNull{it?.aim}?:g.look
        val ray=Ray(facing.inv()*(aim.p-eye),facing.inv()*aim.d)
        val orientation=g.rotation.inv()*facing
        val along={v:V->eye+facing*v}
        val select=enabled&&g.down.any{it}
        if(place.startsWith("inside-")){
            mount?.set(g.local(along(V(0f,-.25f,-1.48f))),orientation*yaw(.22f*sin(t*.35f)),uniform(.16f/g.scale))
            return
        }
        if(place in workshops){
            val base=along(V(0f,-.65f,-1.25f))
            mount?.set(g.local(base),orientation,uniform(1f/g.scale))
            if(select)change()
            craft?.set(V(-.12f,.35f,-.18f),yaw(turns*.7854f)*roll(if(place=="bell").06f*sin(4*t) else 0f),
                uniform(if(grown)1.2f else 1f))
            if(grown)for(i in 0..11){
                val f=(t*.6f+i*.21f)%1
                val seed=place=="leaf"
                g.fx(if(seed)"stream$i" else "spark$i",base+facing*V((i%6-2.5f)*.15f,.28f+(if(seed)1-f else f)*.35f,-.67f+.06f*sin(t+i)),
                    if(seed)V(.004f,.021f,.004f) else uniform(.009f+.007f*sin(i+t)),facing)
            }
            return
        }
        when(place){
            "room"->{
                mount?.set(g.local(anchor),orientation,uniform(1f/g.scale))
                wall(enabled)
            }
            "park"->{
                mount?.set(g.local(along(V(0f,-.46f,-1.35f))),orientation*yaw(t*.055f),uniform(.023f/g.scale))
                wheel?.set(V(-25.8f,6.9f,40.6f),roll(-t*.42f))
                carousel?.set(V(-33.4f,.42f,39.8f),yaw(t*.66f))
            }
            "star","candy"->displayBoard(ray,select,t)
            else->{
                mount?.set(g.local(anchor),orientation,uniform(1f/g.scale))
                if(g.menu.mode=="ink"){
                    // Original InkRidge rhythms: 4/4/4, 4/7/8, box breathing, free.
                    val cycle=when(inkIndex){0->12;1->19;else->16}
                    val hold=if(inkIndex==1)7 else 4
                    val exhale=if(inkIndex==1)8 else 4
                    val offset=t%cycle
                    val phase=when{
                        inkIndex==3->"free"
                        offset<4->"inhale"
                        offset<4+hold->"retain"
                        offset<4+hold+exhale->"exhale"
                        else->"retain"
                    }
                    val expansion=when{
                        inkIndex==3->.5f
                        offset<4->.5f-.5f*cos(3.14159f*offset/4)
                        offset<4+hold->1f
                        offset<4+hold+exhale->.5f+.5f*cos(3.14159f*(offset-4-hold)/exhale)
                        else->0f
                    }
                    g.fx("gold3",along(V(0f,-.08f,-1.55f)),uniform(.112f+.112f*expansion),facing*pitch(1.57f))
                    g.fx("ui_$phase",along(V(0f,-.08f,-1.54f)),V(.16f,.055f,.01f),facing)
                }
                if(select&&g.menu.mode!="ink")stories.toggle()
                stories.frame(anchor,facing)
                val stars=place=="ink-3"||place in listOf("fireworks","stars","aurora","citynight")
                for(i in 0..(if(place=="forest"&&stories.active)-1 else 21)){
                    val f=(t*.21f+i*.071f)%1f
                    val p=if(place=="fireworks")V(sin(i*3.4f),cos(i*3.4f),0f)*(t%2f)+V(0f,1.1f,-4f)
                      else V(sin(i*4.71f+t*.16f)*2f,(if(stars).25f else -.8f)+f*1.6f,-1.2f-(i%7)*.5f)
                    g.fx(if(stars)"dust$i" else "spark$i",along(p),uniform(.003f+.009f*sin(f*3.14f)))
                }
                if(place=="shore"||place=="waves")for(i in 0..5){
                    g.fx("foam$i",along(V(0f,-1.05f,-2.2f+sin(t*.74f+i)*.28f+i*.12f)),V(2.5f,.01f,.16f),facing)
                }
            }
        }
    }
    private fun token(value:Int):Entity=tokens.getOrPut(value){
        val path=if(place=="star"){
            val level=if(value==7)"8-rainbow" else (value+1).toString()
            "guest-games/starcore-ascension/assets/models/starcore/core-lv$level/final.glb"
        }else{
            val name=listOf("blue","green","orange","purple","red","yellow","special-striped-h","special-color-bomb")[value]
            "guest-games/candy-match3-mr/assets/web/candy-$name.glb"
        }
        load(path)
    }
    private fun displayBoard(ray:Ray,select:Boolean,t:Float){
        val grid=board?:return
        val origin=V(0f,-.36f,-1.05f)
        val pt=if(ray.d.z<-.01f)ray.p+ray.d*((origin.z-ray.p.z)/ray.d.z)-origin else V(10f)
        val x=(pt.x/.118f+2).roundToInt()
        val y=(-pt.y/.118f+2).roundToInt()
        val aim=if(x in 0..4&&y in 0..4)y*5+x else -1
        if(select&&aim>=0)g.audio.play(if(grid.tap(aim))"sweep" else "touch")
        for(i in 0..24){
            val value=grid.cells[i]
            if(models[i]!=value){
                val model=checkNotNull(token(value).clone(Entity.CloneOptions()))
                pieces[i]?.entity?.let{it.removeFromParent();it.destroy(true)}
                root.addChild(model);pieces[i]=Node(model);models[i]=value
            }
            val highlight=i==grid.selected||i==aim
            val p=eye+facing*(origin+V((i%5-2)*.118f,(2-i/5)*.118f,if(highlight).05f else 0f))
            pieces[i]?.set(g.local(p),g.rotation.inv()*facing*yaw(.36f*t+i*.45f),uniform((if(highlight).112f else .09f)/g.scale))
            if(i==grid.selected)g.fx("halo3",p,uniform(.061f),facing*pitch(1.57f))
        }
    }
}

internal class MatchBoard(private val star:Boolean){
    val cells=IntArray(25){if(star)(it/2+it/5)%3 else (it*7+it/5*2)%5}
    var selected=-1
    private var seed=1
    private fun next():Int{seed=(seed*1103515245+12345)and Int.MAX_VALUE;return (seed ushr 9)%(if(star)3 else 6)}
    init{if(!star){cells[0]=1;cells[1]=2;cells[2]=1;cells[6]=1}}
    fun tap(b:Int):Boolean{
        val a=selected
        if(a<0||abs(a/5-b/5)+abs(a%5-b%5)!=1){selected=if(a==b)-1 else b;return false}
        selected=-1
        if(star){
            if(cells[a]!=cells[b]||cells[b]==7)return false
            cells[b]++;cells[a]=next();return true
        }
        val old=cells.copyOf()
        cells[a]=old[b];cells[b]=old[a]
        repeat(20){round->
            val remove=mutableSetOf<Int>()
            var special=-1
            if(round==0&&max(old[a],old[b])>=6){
                val power=if(old[a]>=6)b else a
                val other=if(power==a)b else a
                remove.add(power)
                for(i in cells.indices)if(if(cells[power]==7)cells[i]==cells[other] else i/5==power/5)remove.add(i)
            }
            for(d in listOf(1,5))for(i in cells.indices){
                val run=mutableListOf(i)
                var j=i+d
                while(j<25&&(d==5||i/5==j/5)&&cells[j]==cells[i]){run.add(j);j+=d}
                if(run.size>=3)remove.addAll(run)
                if(run.size>=4)special=max(special,if(run.size==5)7 else 6)
            }
            if(remove.isEmpty()){
                if(round==0)old.copyInto(cells)
                return round>0
            }
            if(special>=0){val k=if(b in remove)b else remove.first();cells[k]=special;remove.remove(k)}
            for(col in 0..4){
                var write=20+col
                for(i in 20+col downTo col step 5)if(i !in remove){cells[write]=cells[i];write-=5}
                while(write>=col){cells[write]=next();write-=5}
            }
        }
        return true
    }
}
