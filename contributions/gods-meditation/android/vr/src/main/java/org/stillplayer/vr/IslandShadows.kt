package org.stillplayer.vr

import android.graphics.Bitmap
import android.util.Log
import com.pico.spatial.core.ecs.BoundingBox
import com.pico.spatial.core.ecs.Entity
import com.pico.spatial.core.ecs.ModelComponent
import com.pico.spatial.core.ecs.resource.*
import com.pico.spatial.core.math.Vector3
import java.nio.ByteBuffer
import java.nio.ByteOrder
import kotlin.math.*
import kotlinx.coroutines.*

// A directional projection of each building onto the island's receiver heights.
// One dynamic mesh and one soft-edge texture for the entire city.
internal class IslandShadows(private val scene:IslandNodes):AutoCloseable {
    private companion object {
        const val SIDES=16
        const val STRIDE=5 // xyz, uv
        const val VERTICES=1+2*SIDES
        const val INDICES=9*SIDES
        val dx=FloatArray(SIDES){cos(it*2*PI/SIDES).toFloat()}
        val dz=FloatArray(SIDES){sin(it*2*PI/SIDES).toFloat()}
    }
    private class Caster(val part:Piece){
        val hull=checkNotNull(part.hull)
        var position:V?=null
        var rotation=ident
        var size=zero
        var visible=false
        var center=zero
    }
    private val casters=scene.items.filter{it.building}.map(::Caster)
    private val data=FloatArray(casters.size*VERTICES*STRIDE)
    private val px=FloatArray(SIDES)
    private val pz=FloatArray(SIDES)
    private val best=FloatArray(SIDES)
    // The PICO runtime can take up to 500 ms to release a GPU slot when
    // suspended. Never wait on the tracking/render thread or queue old poses.
    private val snapshot=FloatArray(data.size)
    private val vertices=object:RawMeshBufferWriter {
        override fun write(buffer:ByteBuffer):Boolean{
            buffer.order(ByteOrder.nativeOrder()).asFloatBuffer().put(snapshot)
            return true
        }
    }
    private val indices=object:RawMeshBufferWriter {
        override fun write(buffer:ByteBuffer):Boolean{
            val b=buffer.order(ByteOrder.nativeOrder()).asShortBuffer()
            for(i in casters.indices){
                val base=i*VERTICES
                for(j in 0 until SIDES){
                    val a=base+1+j*2
                    val c=base+1+((j+1)%SIDES)*2
                    for(k in intArrayOf(base,c,a,a,c,c+1,a,c+1,a+1))b.put(k.toShort())
                }
            }
            return true
        }
    }
    private fun mesh():MeshResource{
        val count=casters.size*INDICES
        return RawMeshDescriptorBuilder().use{builder->
            builder.streamLayout(RawMeshStreamLayout(0,0,STRIDE*4))
                .streamAttribute(RawMeshStreamAttribute(MeshVertexAttribute.POSITION,MeshVertexAttributeType.FLOAT3,false,0,0))
                .streamAttribute(RawMeshStreamAttribute(MeshVertexAttribute.UV0,MeshVertexAttributeType.FLOAT2,false,12,0))
                .vertexCount(casters.size*VERTICES).indexCount(count)
                .indexType(MeshIndexSizeType.UNSIGNED_SHORT).isDynamic(true)
                .boundingBox(BoundingBox(Vector3(0f,0f,6f),Vector3(58f,2f,58f)))
                .addSubMesh(0,count,0,"island-shade",PrimitiveType.TRIANGLES)
                .build().use{desc->
                    RawMesh.create(desc).use{raw->
                        check(raw.populateVertexBuffer(0,vertices)&&raw.populateIndicesBuffer(indices))
                        MeshResource.createWithRawMesh(raw,"island-shadow-field")
                    }
                }
        }
    }
    private val mesh=mesh()
    private val texture=TextureResource(Bitmap.createBitmap(64,2,Bitmap.Config.ARGB_8888).apply{
        for(x in 0..63){
            val t=(x/63f).coerceIn(0f,1f)
            val a=(255*(1-t*t*(3-2*t))).roundToInt()
            for(y in 0..1)setPixel(x,y,(a shl 24) or 0x10152e)
        }
    })
    private val material=UnlitMaterial.create(BlendingMode.TRANSPARENT).apply{
        setDepthWrite(false);setCullingMode(MaterialCullingMode.NONE)
        setApplyToneMapping(false);setBaseColorTexture(texture)
    }
    private val layer=Entity().apply{
        setName("cityShade")
        components.set(ModelComponent(mesh,material))
        check(this@IslandShadows.scene.rootNode.entity.addChild(this))
    }
    private var enabled=true
    fun show(value:Boolean){
        if(value!=enabled){layer.enabled=value;enabled=value}
    }
    private val worker=CoroutineScope(SupervisorJob()+Dispatchers.Default)
    private var pending:Job?=null
    var revision=0
        private set
    @Volatile private var delivered=0
    @Volatile var uploads=0
        private set
    fun center(piece:Piece)=casters.first{it.part===piece}.center
    val count get()=casters.count{it.visible}
    private var slope=zero
    private var opacity=-1f
    private fun vertex(index:Int,x:Float,z:Float,u:Float){
        val offset=index*STRIDE
        val edge=max(abs(x),abs(z-6f))
        val xx=x.coerceIn(-54f,54f)
        val zz=z.coerceIn(-48f,60f)
        data[offset]=xx;data[offset+1]=scene.receiver(xx,zz)+.038f;data[offset+2]=zz
        data[offset+3]=max(u,((edge-46f)/8f).coerceIn(.01f,.99f));data[offset+4]=.5f
    }
    private fun project(c:Caster,base:Int){
        val part=c.part
        val center=part.p
        val ground=scene.receiver(center.x,center.z)
        val sx=part.q*V(part.size.x)
        val sy=part.q*V(y=part.size.y)
        val sz=part.q*V(z=part.size.z)
        best.fill(Float.NEGATIVE_INFINITY)
        val hull=c.hull
        for(i in hull.indices step 3){
            val a=hull[i];val b=hull[i+1];val d=hull[i+2]
            val height=max(0f,center.y+sx.y*a+sy.y*b+sz.y*d-ground)
            val x=center.x+sx.x*a+sy.x*b+sz.x*d+height*slope.x
            val z=center.z+sx.z*a+sy.z*b+sz.z*d+height*slope.z
            for(j in 0 until SIDES){
                val score=x*dx[j]+z*dz[j]
                if(score>best[j]){best[j]=score;px[j]=x;pz[j]=z}
            }
        }
        val x=px.sum()/SIDES;val z=pz.sum()/SIDES
        c.center=V(x,ground,z)
        vertex(base,x,z,.01f)
        val blur=(.18f+.024f*part.half.y+.075f*max(0f,center.y-part.half.y)).coerceAtMost(1.4f)
        for(j in 0 until SIDES){
            val k=base+1+j*2
            vertex(k,px[j],pz[j],.01f)
            vertex(k+1,px[j]+dx[j]*blur,pz[j]+dz[j]*blur,.99f)
        }
    }
    fun update(direction:V,alpha:Float){
        val moved=(direction-slope).len()>.003f
        if(moved)slope=direction
        if(abs(opacity-alpha)>.003f){material.setOpacity(alpha);opacity=alpha}
        var dirty=false
        for(i in casters.indices){
            val c=casters[i];val part=c.part
            val visible=part.active&&(part.ruin<0f||part.size.y>.026f)
            if(!visible&&!c.visible)continue
            if(!moved&&visible==c.visible&&c.position==part.p&&c.size==part.size&&c.rotation==part.q)continue
            val base=i*VERTICES
            if(visible)project(c,base) else data.fill(0f,base*STRIDE,(base+VERTICES)*STRIDE)
            c.visible=visible;c.position=part.p;c.size=part.size;c.rotation=part.q
            dirty=true
        }
        if(dirty)revision++
    }
    fun submit(){
        if(revision==delivered||pending?.isCompleted==false||!enabled)return
        data.copyInto(snapshot)
        val current=revision
        val active=count
        pending=worker.launch{
            try{
                if(mesh.updateRawMeshVertexBuffer(0,vertices)){
                    delivered=current
                    if(uploads++==0)Log.i("IslandMR","dynamic shadows casters=$active triangles=${mesh.getTriangleCount()} mesh=${mesh.isDynamic()}")
                }else Log.w("IslandMR","shadow buffer busy, retry latest revision")
            }catch(e:Exception){
                Log.e("IslandMR","shadow transfer",e)
            }
        }
    }
    suspend fun verifyUpload(){
        submit()
        pending?.join()
        check(delivered==revision&&uploads>0){"shadow GPU transfer not confirmed"}
    }
    override fun close(){
        val job=worker.coroutineContext.job
        job.invokeOnCompletion{mesh.close();material.close();texture.close()}
        worker.cancel()
    }
}
