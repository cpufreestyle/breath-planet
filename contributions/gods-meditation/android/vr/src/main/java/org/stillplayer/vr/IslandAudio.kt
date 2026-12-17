package org.stillplayer.vr

import android.app.Application
import android.media.AudioAttributes
import android.media.MediaPlayer
import android.media.SoundPool
import java.io.File

internal class IslandAudio(private val app:Application){
    private val pool=SoundPool.Builder().setMaxStreams(9).setAudioAttributes(
        AudioAttributes.Builder().setUsage(AudioAttributes.USAGE_GAME).build()).build()
    private val sounds=mutableMapOf<String,Int>()
    private val loops=IntArray(2)
    private var ambience:MediaPlayer?=null
    private var music:MediaPlayer?=null
    var festive=true
        private set
    fun toggleMusic(){festive=!festive;syncMusic()}
    private fun syncMusic(){
        if(!active||!enabled||!festive||track!="street"){
            music?.release();music=null
            return
        }
        if(music!=null)return
        val player=MediaPlayer()
        runCatching{
            player.setAudioAttributes(AudioAttributes.Builder().setUsage(AudioAttributes.USAGE_GAME).build())
            app.assets.openFd("xr/island-sound/carol.ogg").use{player.setDataSource(it.fileDescriptor,it.startOffset,it.length)}
            player.isLooping=true;player.setVolume(.24f,.24f)
            player.setOnPreparedListener{if(it===music&&active&&enabled&&festive){
                it.start();android.util.Log.i("IslandMR","carol playing=${it.isPlaying}")
            }}
            player.setOnErrorListener{source,what,extra->
                android.util.Log.w("IslandMR","music error $what $extra")
                if(source===music)music=null
                source.release();true
            }
            music=player;player.prepareAsync()
        }.onFailure{player.release();music=null;android.util.Log.w("IslandMR","carol",it)}
    }
    var enabled=true
        private set
    private var track="street"
    private var trainStream=0
    private var trainTime=-20f
    private var lastRailUpdate=-20f
    private var ride:Piece?=null
    fun isStreetPlaying()=track=="street"&&runCatching{ambience?.isPlaying==true}.getOrDefault(false)
    private var active=false
    init{
        for(name in listOf("touch","sweep","collapse","charge","water","siren","motor","light-rail","thunder","firework")){
            val file=File(app.cacheDir,"mr-$name.ogg")
            app.assets.open("xr/island-sound/$name.ogg").use{input->file.outputStream().use{input.copyTo(it)}}
            sounds[name]=pool.load(file.absolutePath,1)
        }
    }
    fun play(name:String,vol:Float=.55f,rate:Float=1f,loop:Int=0):Int{
        if(!enabled||!active)return 0
        return pool.play(sounds[name]?:return 0,vol,vol,1,loop,rate)
    }
    fun charge(side:Int){stopCharge(side);loops[side]=play("charge",.28f)}
    fun stopCharge(side:Int){pool.stop(loops[side]);loops[side]=0}
    fun toggle(){enabled=!enabled;foreground(active)}
    // Follow the closest operating train. SoundPool handles the short pass-by,
    // the constant street bed has its own MediaPlayer and never uses an FX slot.
    fun trains(g:IslandGame,trains:List<Piece>){
        if(!active||!enabled||track!="street"||g.time-lastRailUpdate<.06f)return
        lastRailUpdate=g.time
        val current=ride
        if(current!=null&&(current.placed||!current.active))stopTrain()
        if(g.time-trainTime>11f){
            val train=trains.filter{it.active&&!it.placed}.minByOrNull{(g.world(it.p)-g.look.p).len()}?:return
            if(train.p.z<31f&&g.time-trainTime<16f)return
            trainStream=play("light-rail",.24f)
            if(trainStream!=0){
                ride=train;trainTime=g.time
                android.util.Log.i("IslandMR","rail audio started")
            }
        }
        val car=ride?:return
        if(g.time-trainTime>=4){ride=null;trainStream=0;return}
        val delta=g.world(car.p)-g.look.p
        val pan=g.look.d.cross(up).unit().dot(delta.unit()).coerceIn(-.9f,.9f)
        val gain=(.64f/(.55f+delta.len())).coerceIn(.14f,.58f)
        pool.setVolume(trainStream,gain*(1-pan),gain*(1+pan))
    }
    private fun stopTrain(){if(trainStream!=0)pool.stop(trainStream);trainStream=0;ride=null}
    fun soundscape(id:String){
        if(track==id&&ambience!=null)return
        stopTrain()
        track=id;syncMusic()
        ambience?.release();ambience=null
        if(!enabled||!active)return
        val player=MediaPlayer()
        runCatching{
            player.setAudioAttributes(AudioAttributes.Builder().setUsage(AudioAttributes.USAGE_GAME).build())
            val path=if(id=="street")"xr/island-sound/street.ogg" else "xr/creation/sound/$id.ogg"
            app.assets.openFd(path).use{player.setDataSource(it.fileDescriptor,it.startOffset,it.length)}
            player.isLooping=true
            val gain=if(id=="street").69f else .31f
            player.setVolume(gain,gain)
            player.setOnPreparedListener{if(active&&enabled&&it===ambience){
                it.start()
                android.util.Log.i("IslandMR","ambience $id playing=${it.isPlaying}")
            }}
            player.setOnErrorListener{source,what,extra->
                android.util.Log.w("IslandMR","audio error $id code=$what extra=$extra")
                if(source===ambience)ambience=null
                source.release();true
            }
            ambience=player;player.prepareAsync()
        }.onFailure{player.release();ambience=null;android.util.Log.w("IslandMR","audio $id",it)}
    }
    fun foreground(on:Boolean){
        active=on
        if(active&&enabled)soundscape(track)
        else{syncMusic();stopTrain();pool.autoPause();ambience?.release();ambience=null}
    }
    fun close(){foreground(false);pool.release()}
}
