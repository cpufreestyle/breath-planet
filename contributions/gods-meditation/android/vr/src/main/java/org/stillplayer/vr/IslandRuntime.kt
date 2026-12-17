package org.stillplayer.vr

import android.util.Log
import androidx.compose.runtime.*
import com.pico.spatial.core.ecs.Entity
import com.pico.spatial.core.ecs.ModelFormat
import com.pico.spatial.tracking.DataProvider
import com.pico.spatial.tracking.hand.*
import com.pico.spatial.tracking.eye.EyeTrackingProvider
import com.pico.spatial.tracking.controller.*
import com.pico.spatial.tracking.hand.HandJoint.Index.*
import com.pico.spatial.tracking.hmd.HMDTrackingProvider
import com.pico.spatial.ui.foundation.content.SpatialView
import kotlinx.coroutines.*
import org.json.JSONObject
import java.io.File
import kotlin.math.atan2

// Only keep the latest sample. Gesture dynamics and the city's animation clock
// are driven by display frames, including when neither hand is being tracked.
private class ControllerSampler:ControllerTrackingProvider.ControllerActionListener {
    private val provider=ControllerTrackingProvider()
    @Volatile private var buttons:ControllerActionData?=null
    private var poses:ControllerTrackingData?=null
    private var last=0L
    private var job:Job?=null
    override fun onControllerAction(data:ControllerActionData){buttons=data}
    private var status=""
    fun poll(scope:CoroutineScope){
        val support=provider.supportState
        if(support==DataProvider.SupportState.SUPPORTED&&job==null){
            provider.addControllerActionListener(this)
            try {
                provider.start()
                job=scope.launch{provider.dataFlow.collect{poses=it;last=System.nanoTime()}}
            }catch(e:Exception){
                provider.removeControllerActionListener(this)
                Log.w("IslandMR","controller unavailable",e)
            }
        }
        val next="$support/${provider.state}"
        if(next!=status){Log.i("IslandMR","controller $next");status=next}
    }
    fun hand(left:Boolean):Hand?{
        if(System.nanoTime()-last>140000000L)return null
        val pose=(if(left)poses?.left else poses?.right)?:return null
        val action=if(left)buttons?.left else buttons?.right
        val p=pose.position.vec()
        if(!p.len().isFinite()||p.len()<.05f)return null
        val q=pose.rotation.rot()
        val pressed=action?.triggerPressed==true||action?.gripPressed==true
        return Hand(p,q,pressed,action?.aButtonPressed==true||action?.xButtonPressed==true,Ray(p,q*forward))
    }
    fun stop(){if(job!=null){job?.cancel();provider.removeControllerActionListener(this);provider.stop()}}
}

// The outline is drawn in the local XZ plane. Its fingers point to -Z,
// its thumb to +X. Use the measured knuckles rather than a fixed wrist offset.
internal fun palmBasis(wrist:V,middle:V,index:V,little:V):Spin?{
    val fingers=middle-wrist
    if(!(fingers.len() in .025f.. .22f))return null
    val d=fingers.unit()
    val across=index-little
    val right=across-d*d.dot(across)
    if(!(right.len() in .015f.. .16f))return null
    val turn=if(d.z>.99999f)yaw(3.1415927f) else Spin(d.y,-d.x,0f,1-d.z).unit()
    val axis=turn.inv()*right
    return turn*roll(atan2(axis.y,axis.x))
}

// Measured fingertips win over a stale system pinch flag on a spread hand.
internal fun measuredPinch(open:Boolean,gap:Float?,was:Boolean,system:Boolean):Boolean{
    if(gap==null||!gap.isFinite())return system
    if(open)return gap<(if(was).032f else .022f)
    return gap<(if(was).036f else .023f)||(system&&gap<.048f)
}

private class Sampler {
    var left:Hand?=null
    var right:Hand?=null
    var seen=0L
    var samples=0
    private fun read(pose:HandPose?,pinch:HandPinch?,aim:HandAim?,was:Boolean):Hand? {
        val joints=pose?.handJoints
        fun at(key:HandJoint.Index)=joints?.firstOrNull{it.index==key}
        val tip=at(INDEX_TIP)?.position?.vec()
        val thumb=at(THUMB_TIP)?.position?.vec()
        val palm=at(PALM)
        val finger=if(tip!=null&&thumb!=null)(tip+thumb)*.5f else null
        val p=finger?:pinch?.takeIf{it.isReady}?.pinchPose?.position?.vec()?:return null
        if(!p.len().isFinite()||p.len()<.05f)return null
        val q=palm?.rotation?.rot()?:pinch?.pinchPose?.rotation?.rot()?:ident
        val closed=pinch?.let{it.isReady&&it.pinchValue>(if(was).60f else .84f)}==true
        val wrist=at(WRIST)?.position?.vec()
        val open=if(wrist!=null){
            var stretched=0
            fun check(end:HandJoint.Index,mid:HandJoint.Index){
                val a=at(end)?.position?.vec()?:return
                val b=at(mid)?.position?.vec()?:return
                if((a-wrist).len()>(b-wrist).len()+.014f)stretched++
            }
            check(INDEX_TIP,INDEX_PROXIMAL);check(MIDDLE_TIP,MIDDLE_PROXIMAL)
            check(RING_TIP,RING_PROXIMAL);check(LITTLE_TIP,LITTLE_PROXIMAL)
            stretched>=3
        }else false
        val ray=aim?.takeIf{it.isReady}?.aimPose?.let{Ray(it.position.vec(),it.rotation.rot()*forward)}
        val middle=at(MIDDLE_PROXIMAL)?.position?.vec()
        val index=at(INDEX_PROXIMAL)?.position?.vec()
        val little=at(LITTLE_PROXIMAL)?.position?.vec()
        val basis=if(wrist!=null&&middle!=null&&index!=null&&little!=null)
            palmBasis(wrist,middle,index,little) else null
        val center=palm?.position?.vec()?.takeIf{it.len().isFinite()&&it.len()>.05f}
            ?:if(basis!=null)(wrist!!+middle!!)*.5f else p
        val baseThumb=at(THUMB_PROXIMAL)?.position?.vec()
        val ring=at(RING_PROXIMAL)?.position?.vec()
        val endMiddle=at(MIDDLE_TIP)?.position?.vec()
        val endRing=at(RING_TIP)?.position?.vec()
        val endLittle=at(LITTLE_TIP)?.position?.vec()
        val shape=if(basis!=null&&wrist!=null&&baseThumb!=null&&thumb!=null&&index!=null&&tip!=null&&
            middle!=null&&endMiddle!=null&&ring!=null&&endRing!=null&&little!=null&&endLittle!=null)
            HandContour(wrist,listOf(baseThumb,index,middle,ring,little),listOf(thumb,tip,endMiddle,endRing,endLittle),
                listOf(at(THUMB_DISTAL),at(INDEX_INTERMEDIATE),at(MIDDLE_INTERMEDIATE),at(RING_INTERMEDIATE),at(LITTLE_INTERMEDIATE)).map{it?.position?.vec()},
                listOf(null,at(INDEX_DISTAL),at(MIDDLE_DISTAL),at(RING_DISTAL),at(LITTLE_DISTAL)).map{it?.position?.vec()})
        else null
        // Ignore a system pinch bit when measured extended fingers are far apart.
        val pinched=measuredPinch(open,if(tip!=null&&thumb!=null)(tip-thumb).len() else null,was,closed)
        return Hand(p,q,pinched,!pinched&&open,ray,tip?:p,center,basis,shape)
    }
    fun update(data:HandTrackingData){
        left=read(data.left,data.leftPinch,data.leftAim,left?.pinch==true)
        right=read(data.right,data.rightPinch,data.rightAim,right?.pinch==true)
        seen=System.nanoTime()
        if((left!=null||right!=null)&&samples++%600==0)Log.i("IslandMR","live hands left=${left!=null} right=${right!=null} fit=${left?.contour!=null}/${right?.contour!=null}")
    }
}

@Composable
internal fun NativeCatIsland(app:SpatialPlayerApplication){
    var runtime by remember { mutableStateOf<IslandGame?>(null) }
    SpatialView(initial={scene,_->
        // A sleeping headset can delay native model loading. Keep focus and
        // lifecycle events responsive while the spatial runtime becomes ready.
        val (city,meta)=withContext(Dispatchers.IO){
            val info=JSONObject(app.assets.open("mr-city.json").bufferedReader().use{it.readText()})
            app.assets.open("mr-city.glb").use{Entity.load(it,ModelFormat.GLTF)} to info
        }
        val nodes=IslandNodes(city,meta)
        val game=IslandGame(nodes,IslandAudio(app)){app.islandActivity?.finish()}
        game.menu.destination=NativePlaces(app,game,city)
        game.recenter();game.menu.align()
        nodes.rootNode.set(game.world(zero),ident,uniform(game.scale))
        scene.addEntity(city)
        scene.addEntity(nodes.handStage)
        runtime=game
        Log.i("IslandMR","Native stage ready")
    })
    var testing by remember { mutableStateOf(BuildConfig.DEBUG) }
    LaunchedEffect(runtime){
        val game=runtime?:return@LaunchedEffect
        yield()
        game.initShadows()
        if(BuildConfig.DEBUG)try {
            if(File(app.filesDir,"mr-probe").delete()){
                runCatching{nativeProbe(game)}.onFailure{Log.e("IslandMR","PROBE FAILED",it)}
            }
            if(File(app.filesDir,"mr-places-probe").delete()){
                runCatching{testPlaces(game)}.onFailure{Log.e("IslandMR","places FAILED",it)}
            }
        }finally{testing=false}
    }
    val active=app.islandActive&&!testing
    LaunchedEffect(runtime,active){
        val game=runtime?:return@LaunchedEffect
        if(!active)return@LaunchedEffect
        val head=HMDTrackingProvider()
        val hands=HandTrackingProvider()
        val eyes=EyeTrackingProvider()
        var eyeJob:Job?=null
        var lastEye=0L
        var eyeSamples=0
        var eyeRay:Ray?=null
        var focusedFrames=0
        val sampler=Sampler()
        val pads=ControllerSampler()
        var tracking=false
        var aligned=false
        var first=0L
        var last=0L
        var frames=0
        var report=0L
        var windowStart=0L
        var updates=0
        var peakMs=0f
        var nextCheck=0L
        var headJob:Job?=null
        var handJob:Job?=null
        var headPose:Ray?=null
        try{
            var nextController=0L
            head.start()
            headJob=launch{head.dataFlow.collect{sample->
                val h=sample.hmdPose
                if(h.position.y in .6f..2.6f){
                    val rotation=h.rotation.rot()
                    game.updateHeadRight(rotation)
                    headPose=Ray(h.position.vec(),rotation*forward)
                }
            }}
            game.audio.foreground(true)
            while(isActive){
                withFrameNanos {now->
                    if(first==0L){first=now;report=now}
                    val elapsed=if(last==0L).016f else (now-last)/1e9f
                    last=now
                    val pose=headPose
                    if(pose!=null){
                        game.look=pose
                        if(!aligned&&now-first>320000000L){
                            if(game.menu.city&&!game.resizing&&game.held==null&&!app.stagePlaced){
                                game.recenter();app.stagePlaced=true
                            }
                            game.menu.align();aligned=true
                        }
                    }
                    if(now>nextController){
                        nextController=now+2000000000L
                        runCatching{pads.poll(this)}.onFailure{Log.w("IslandMR","controller state",it)}
                    }
                    if(now-first>350000000L&&now>nextCheck){
                        nextCheck=now+1200000000L
                        val missing=app.missingTracking()
                        game.menu.requestTracking=if(missing.isEmpty())null else ({app.requestTracking(true)})
                        if(!tracking&&HAND_PERMISSION !in missing){
                            val started=runCatching{hands.start()}
                            Log.i("IslandMR","hand provider $started support=${hands.supportState}")
                            if(started.isSuccess){
                                tracking=true
                                handJob=launch{hands.dataFlow.collect{sampler.update(it)}}
                            }
                        }
                        if(eyeJob==null&&EYE_PERMISSION !in missing){
                            val started=runCatching{eyes.start()}
                            Log.i("IslandMR","eye provider $started support=${eyes.supportState}")
                            if(started.isSuccess)eyeJob=launch{
                                eyes.dataFlow.collect{sample->
                                    val eye=sample.eyePose
                                    val p=eye.position.vec()
                                    val d=eye.rotation.rot()*forward
                                    // Both poses are in the stage's world coordinates. Smooth saccade
                                    // noise, but don't blend across tracking interruptions.
                                    val stamp=System.nanoTime()
                                    if(p.y in .35f..3.2f&&d.len().isFinite()){
                                        val old=eyeRay
                                        eyeRay=Ray(p,if(old!=null&&stamp-lastEye<80000000L)
                                            old.d.lerp(d,.42f).unit() else d)
                                        lastEye=stamp
                                        eyeSamples++
                                    }
                                }
                            }
                        }
                        if(missing.isNotEmpty())app.requestTracking()
                    }
                    game.gaze=eyeRay?.takeIf{System.nanoTime()-lastEye<120000000L}
                    val fresh=System.nanoTime()-sampler.seen<55000000L
                    game.tick(elapsed,sampler.left?.takeIf{fresh}?:pads.hand(true),sampler.right?.takeIf{fresh}?:pads.hand(false))
                    game.shadows?.submit()
                    if(game.focus!=null)focusedFrames++
                    if(BuildConfig.DEBUG){
                        if(windowStart==0L)windowStart=now else{
                            updates++
                            peakMs=maxOf(peakMs,elapsed*1000f)
                            if(now-windowStart>=1000000000L){
                                Log.i("IslandMR","cadence hz=${updates*1000000000L/(now-windowStart)} maxIntervalMs=$peakMs light=${game.evening.progress} weather=${game.weather}")
                                windowStart=now;updates=0;peakMs=0f
                            }
                        }
                    }
                    frames++
                    if(now-report>=5000000000L){
                        Log.i("IslandMR","active mode=${game.menu.mode} hz=${frames*1000000000L/(now-report)} hmd=$aligned hands=${sampler.samples} eyes=$eyeSamples gaze=${game.gaze!=null} focusFrames=$focusedFrames street=${game.audio.isStreetPlaying()} height=${game.origin.y}")
                        frames=0;focusedFrames=0;report=now
                    }
                }
            }
        }finally{
            game.cancel();game.audio.foreground(false)
            headJob?.cancel();handJob?.cancel();eyeJob?.cancel()
            game.gaze=null
            if(eyeJob!=null)runCatching{eyes.stop()}
            runCatching{pads.stop()}
            if(tracking)hands.stop()
            head.stop()
        }
    }
    DisposableEffect(Unit){onDispose{
        runtime?.let{g->g.audio.close();g.menu.destination?.close();g.scene.handStage.destroy(true);g.scene.rootNode.entity.destroy(true);g.shadows?.close()}
        app.stagePlaced=false
    }}
}
