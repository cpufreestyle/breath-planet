package org.stillplayer.vr

import android.util.Log
import com.pico.spatial.core.ecs.Entity
import com.pico.spatial.core.ecs.ModelComponent
import com.pico.spatial.core.ecs.resource.UnlitMaterial
import com.pico.spatial.core.math.Color4
import com.pico.spatial.core.ecs.TransformComponent
import com.pico.spatial.core.math.Vector3
import com.pico.spatial.core.math.Quat
import org.json.JSONArray
import org.json.JSONObject
import kotlin.math.*

internal data class V(val x:Float=0f,val y:Float=0f,val z:Float=0f) {
    operator fun plus(b:V)=V(x+b.x,y+b.y,z+b.z)
    operator fun minus(b:V)=V(x-b.x,y-b.y,z-b.z)
    operator fun times(k:Float)=V(x*k,y*k,z*k)
    operator fun div(k:Float)=times(1f/k)
    fun dot(b:V)=x*b.x+y*b.y+z*b.z
    fun cross(b:V)=V(y*b.z-z*b.y,z*b.x-x*b.z,x*b.y-y*b.x)
    fun len()=sqrt(dot(this))
    fun unit()=this/max(.000001f,len())
    fun lerp(b:V,t:Float)=this+(b-this)*t
    fun clamp(max:Float)=if(len()>max)unit()*max else this
    fun v3()=Vector3(x,y,z)
}
internal val zero=V()
internal val up=V(y=1f)
internal val forward=V(z=-1f)
internal fun uniform(n:Float)=V(n,n,n)
internal data class Spin(val x:Float=0f,val y:Float=0f,val z:Float=0f,val w:Float=1f) {
    fun inv()=Spin(-x,-y,-z,w)
    fun unit():Spin {
        val d=sqrt(x*x+y*y+z*z+w*w)
        return if(d>.0001f) Spin(x/d,y/d,z/d,w/d) else Spin()
    }
    operator fun times(a:Spin)=Spin(w*a.x+x*a.w+y*a.z-z*a.y,w*a.y+y*a.w+z*a.x-x*a.z,w*a.z+z*a.w+x*a.y-y*a.x,w*a.w-x*a.x-y*a.y-z*a.z)
    operator fun times(v:V):V {
        val a=V(x,y,z)
        val t=a.cross(v)*2f
        return v+t*w+a.cross(t)
    }
    fun blend(b:Spin,t:Float):Spin {
        val d=if(x*b.x+y*b.y+z*b.z+w*b.w<0)-t else t
        val s=1-t
        return Spin(x*s+b.x*d,y*s+b.y*d,z*s+b.z*d,w*s+b.w*d).unit()
    }
}
internal val ident=Spin()
internal fun yaw(a:Float)=Spin(y=sin(a*.5f),w=cos(a*.5f))
internal fun pitch(a:Float)=Spin(x=sin(a*.5f),w=cos(a*.5f))
internal fun roll(a:Float)=Spin(z=sin(a*.5f),w=cos(a*.5f))
internal fun Vector3.vec()=V(x,y,z)
internal fun Quat.rot()=Spin(x,y,z,w).unit()
internal fun JSONArray.floats()=FloatArray(length()){getDouble(it).toFloat()}
internal fun FloatArray.v(i:Int=0)=V(this[i],this[i+1],this[i+2])
internal fun FloatArray.rot(i:Int)=Spin(this[i],this[i+1],this[i+2],this[i+3])
internal fun V.flat()=V(x,0f,z)
internal data class Ray(val p:V,val d:V)
internal data class Hand(val p:V,val q:Spin,val pinch:Boolean,val open:Boolean,val aim:Ray?=null,val tip:V=p,val palm:V=p,val palmFrame:Spin?=null,val contour:HandContour?=null)
internal data class HandContour(val wrist:V,val bases:List<V>,val tips:List<V>,
    val bends:List<V?> = emptyList(),val distal:List<V?> = emptyList())
internal class Node(val entity:Entity){
    private val transform=checkNotNull(entity.components[TransformComponent::class.java])
    var pos:V?=null
        private set
    private var rot:Spin?=null
    private var size:V?=null
    private var visible=true
    private val surface by lazy {
        runCatching{entity.components[ModelComponent::class.java]?.materials?.firstOrNull() as? UnlitMaterial}.getOrNull()
    }
    fun fade(value:Float){surface?.setOpacity(value.coerceIn(0f,1f))}
    fun tint(color:Color4):Boolean{
        val mat=surface?:return false
        mat.setBaseColor(color)
        return true
    }
    fun show(on:Boolean){
        if(on!=visible){entity.enabled=on;visible=on}
    }
    fun set(p:V,r:Spin=ident,s:V=uniform(1f)){
        if(p!=pos){transform.setPosition(p.v3());pos=p}
        if(r!=rot){transform.setQuaternion(Quat(r.x,r.y,r.z,r.w));rot=r}
        if(s!=size){transform.setScaleVector(s.v3());size=s}
        show(true)
    }
}

internal class Piece(json:JSONObject, val node:Node){
    val id=json.getString("id")
    val kind=json.getString("kind")
    val home=json.getJSONArray("p").floats().v()
    val half=json.getJSONArray("h").floats().v()
    val hull=json.optJSONArray("hull")?.floats()
    private val loop=json.optBoolean("loop")
    val path=json.optJSONArray("path")?.floats()
    private val samples=json.optJSONArray("samples")?.floats()
    private val modes=if(json.optBoolean("lighting"))node.entity.getChildren().associateBy{it.getName()} else emptyMap()
    private val index=json.getString("node").drop(4)
    private val day=modes["day$index"]?.let(::Node)
    private val night=modes["night$index"]?.let{Node(it).apply{show(false)}}
    private val storm=modes["storm$index"]?.let{Node(it).apply{show(false)}}
    private val shore=if(kind=="ground")day?.entity?.getChildren()?.map{Node(it)} else null
    private val sunsetAt=.68f+(index.toInt()*17%31)*.01f
    fun lightAt(progress:Float)=progress>=if(kind=="building")sunsetAt else .99f
    fun tint(color:Color4):Boolean{
        if(kind=="ground")shore?.forEach{it.tint(color)}
        return day?.tint(color)==true
    }
    fun lighting(dark:Boolean,ruined:Boolean,overcast:Boolean=false){
        day?.show(!overcast&&(!dark||ruined))
        night?.show(!overcast&&dark&&!ruined)
        storm?.show(overcast)
    }
    fun nightLit()=night?.entity?.selfEnabled==true&&day?.entity?.selfEnabled==false
    private val illumination=if(kind=="building"||kind=="portal")
        node.entity.getChildren().firstOrNull{it.getName()=="lit"+json.getString("node").drop(4)}?.let{Node(it).apply{show(false)}} else null
    fun illuminate(on:Boolean){illumination?.show(on)}
    fun hasLight()=illumination!=null
    fun lit()=illumination?.entity?.selfEnabled==true
    val cabinet=kind=="portal"&&(id=="ink"||id=="star"||id=="candy")
    val actor=kind in setOf("person","dog","cat")
    val building=kind=="building"||kind=="portal"
    var p=home
    var q=ident
    var velocity=zero
    var placed=false
    var flying=false
    var boost=1f
    var ruin=-1f
    var flash=0f
    var size=uniform(1f)
    var active=true
    fun restore(){
        p=home;q=ident;placed=false;flying=false;velocity=zero;ruin=-1f;boost=1f;flash=0f;size=uniform(1f)
    }
    fun distance(at:V):Float {
        val d=q.inv()*(at-p)
        val x=max(abs(d.x)-half.x,0f)
        val y=max(abs(d.y)-half.y*boost,0f)
        val z=max(abs(d.z)-half.z,0f)
        val box=sqrt(x*x+y*y+z*z)
        if(samples==null||box>17f)return box
        return (railPoint(at)-at).len()
    }
    fun railPoint(at:V):V{
        val cloud=samples?:return p
        val d=q.inv()*(at-p)
        var best=Float.MAX_VALUE;var index=0
        for(i in cloud.indices step 3){
            val x=cloud[i]-d.x;val y=cloud[i+1]-d.y;val z=cloud[i+2]-d.z
            val r=x*x+y*y+z*z
            if(r<best){best=r;index=i}
        }
        return p+q*cloud.v(index)
    }
    fun railHit(ray:Ray):Float{
        if(!hit(ray,.6f).isFinite())return Float.POSITIVE_INFINITY
        val cloud=samples?:return Float.POSITIVE_INFINITY
        val origin=q.inv()*(ray.p-p)
        val dir=q.inv()*ray.d
        var closest=Float.POSITIVE_INFINITY
        for(i in cloud.indices step 3){
            val x=cloud[i]-origin.x;val y=cloud[i+1]-origin.y;val z=cloud[i+2]-origin.z
            val t=x*dir.x+y*dir.y+z*dir.z
            if(t>0f&&t<closest&&x*x+y*y+z*z-t*t<.36f)closest=t
        }
        return closest
    }
    // Slab intersection in the same local axes used for holding and throwing.
    fun hit(ray:Ray,pad:Float=0f):Float{
        val o=q.inv()*(ray.p-p);val d=q.inv()*ray.d
        var lo=0f;var hi=10000f
        fun axis(p:Float,s:Float,h:Float):Boolean{
            if(abs(s)<.00001f)return abs(p)<=h
            val a=(-h-p)/s;val b=(h-p)/s
            lo=max(lo,min(a,b));hi=min(hi,max(a,b))
            return hi>=lo
        }
        return if(axis(o.x,d.x,half.x+pad)&&axis(o.y,d.y,half.y*boost+pad)&&axis(o.z,d.z,half.z+pad))lo else Float.POSITIVE_INFINITY
    }
    fun move(t:Float){
        val track=path?:return
        val last=track.size/7-1
        val phase=(t*10)%(2*last)
        val f=if(loop)phase%last else last-abs(last-phase)
        val i=min(f.toInt(),last-1)
        val a=i*7;val b=a+7
        val start=track.v(a);val end=track.v(b)
        // Never interpolate across a road wrap or a simulation teleport.
        val k=if((start-end).len()>6f)0f else f-i
        p=start.lerp(end,k)
        q=track.rot(a+3).blend(track.rot(b+3),k)
    }
}

internal class IslandNodes(root:Entity,meta:JSONObject){
    val rootNode=Node(root)
    // Stage-space meshes use tracking metres. Never inherit the miniature city's
    // root translation, yaw, recenter or zoom, even on the frame of a change.
    val handStage=Entity()
    private val effects=mutableMapOf<String,Node>()
    val items:List<Piece>
    private val water=meta.getJSONArray("water").let{rows->Array(rows.length()){rows.getString(it)}}
    fun wet(p:V):Boolean{
        val col=floor((p.x+52)*2).toInt()
        val row=floor((p.z+38)*2).toInt()
        return water.getOrNull(row)?.getOrNull(col)=='1'
    }
    private val heights=android.util.Base64.decode(meta.getString("receivers"),android.util.Base64.DEFAULT)
    fun receiver(x:Float,z:Float):Float{
        val col=floor(2*x+112).toInt().coerceIn(0,223)
        val row=floor(2*(z-6f)+112).toInt().coerceIn(0,223)
        val cm=heights[row*224+col].toInt() and 255
        return max(-.965f,(cm-110)*.01f)
    }
    val route=meta.getJSONArray("route").floats()
    private var shown=HashSet<Node>()
    private var next=HashSet<Node>()
    init {
        val parts=meta.getJSONArray("items")
        items=List(parts.length()){i->
            val obj=parts.getJSONObject(i)
            Piece(obj,Node(checkNotNull(root.findEntity(obj.getString("node")))))
        }
        for(e in root.getChildren().toList()){
            val key=e.getName()
            if(key=="gold0"||key=="gold1"||key.startsWith("heel")||key.startsWith("digit")||
                key.startsWith("shaft")||key.startsWith("joint")){
                e.removeFromParent()
                check(handStage.addChild(e))
            }
            if(!key.startsWith("part"))effects[key]=Node(e).apply{show(false)}
        }
        Log.i("IslandMR","pieces=${items.size} tracks=${items.count{it.path!=null}} effects=${effects.size}")
    }
    fun fx(name:String,p:V,s:V,r:Spin=ident){
        val n=effects[name]?:return
        n.set(p,r,s)
        next.add(n)
    }
    fun fade(key:String,value:Float){effects[key]?.fade(value)}
    fun hide(key:String){effects[key]?.let{next.remove(it);it.show(false)}}
    fun position(key:String)=effects[key]?.pos
    fun showing(key:String)=effects[key]?.let{it in shown}==true
    fun end(){
        for(node in shown)if(node !in next)node.show(false)
        val old=shown;shown=next;next=old;next.clear()
    }
}
