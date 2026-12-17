package org.stillplayer.vr

import android.content.Context
import android.content.Intent
import android.net.Uri
import java.io.BufferedReader
import java.io.OutputStream
import java.net.InetAddress
import java.net.ServerSocket
import java.net.Socket
import java.security.DigestInputStream
import java.security.MessageDigest
import java.util.concurrent.Executors
import kotlin.concurrent.thread

/** WebXR requires a browser secure context. Loopback is a trustworthy origin on the headset. */
internal object SpatialWorldServer {
    private const val PORT=18743
    private const val MAX_REQUESTS=32
    private var server: ServerSocket?=null
    private val etags=java.util.concurrent.ConcurrentHashMap<String,String>()
    private val workers=Executors.newFixedThreadPool(4)
    private val files=setOf("arcade/index.html","arcade/launcher.js","arcade/ink-ridge.js","island-sound/touch.ogg","island-sound/sweep.ogg","island-sound/collapse.ogg","creation/cat-island-arcade.glb","creation/entry.html","creation/index.html","creation/app.js","creation/room-decoder.js","creation/park-island.glb","creation/library.flac","creation/workshop.flac","creation/greenhouse.flac","bridge.js","cat-city/index.html","starlight/index.html",
        "cat-city/cat-street-e05c76a37e768578.js","cat-city/cat-street-6300645e90d6aacd.bin",
        "cat-city/cat-voice-bcb3a451f008c7b5.mp3")
    private val natureFiles=setOf(
        "creation/nature/atelier-surface.jpg","creation/nature/atelier-normal.jpg","creation/nature/atelier-response.jpg",
        "creation/nature/atelier-bark-diff.jpg","creation/nature/atelier-spruce-spray.png","creation/nature/atelier-leaf-spray.png",
        "creation/nature/forest-atelier.glb",
        "creation/nature/camp-atelier.glb",
        "creation/nature/spring-atelier.glb",
        "creation/nature/waves-atelier.glb",
        "creation/nature/aurora-atelier.glb",
        "creation/nature/fireworks-atelier.glb",
        "creation/nature/citynight-atelier.glb",
        "creation/nature/stars-atelier.glb",
        "creation/nature/shore-atelier.glb",
        "creation/nature/deep-atelier.glb",
        "creation/nature/emperor_angelfish.glb","creation/nature/coast_land_rocks_03_lod2.glb",
        "creation/nature/yoga-wall.jpg","creation/nature/seated-room.glb","creation/nature/water-detail.png","creation/nature/evening-sky.jpg","creation/sound/shore.ogg","creation/sound/deep.ogg","creation/sound/stars.ogg",
        "creation/sound/forest.ogg","creation/sound/spring.ogg","creation/sound/camp.ogg","creation/sound/waves.ogg",
        "creation/sound/aurora.ogg","creation/sound/fireworks.ogg","creation/sound/citynight.ogg")
    @Synchronized private fun start(context: Context) {
        if(server!=null)return
        val listener=ServerSocket(PORT,16,InetAddress.getByName("127.0.0.1"))
        server=listener
        thread(isDaemon=true,name="meditation-xr"){
            while(!listener.isClosed){
                val client=listener.accept()
                workers.execute { runCatching { client.use { serve(context,it) } } }
            }
        }
    }
    private fun serve(context: Context,socket: Socket){
        socket.soTimeout=5000
        val reader=socket.getInputStream().bufferedReader(Charsets.US_ASCII)
        val out=socket.getOutputStream()
        repeat(MAX_REQUESTS){ index ->
            if(!serveRequest(context,reader,out,index<MAX_REQUESTS-1))return
        }
    }
    private fun serveRequest(context: Context,reader: BufferedReader,out: OutputStream,canReuse: Boolean): Boolean {
        val line=reader.readLine()?.split(' ') ?: return false
        var host=""
        var cached=""
        var auth="";var origin="";var length: Int?=null
        var keepAlive=canReuse && line.size==3 && line[2]=="HTTP/1.1"
        for(i in 0..81){
            val h=reader.readLine() ?: return false
            if(h.isEmpty())break
            // Stop before ambiguous framing or incomplete headers can become another request.
            val name=h.substringBefore(':',"")
            if(i==81 || name.isEmpty() || name.any { it.isWhitespace() } || name.equals("Transfer-Encoding",true))return false
            if(h.startsWith("If-None-Match:",true))cached=h.substringAfter(':').trim()
            if(h.startsWith("X-World-Session:",true))auth=h.substringAfter(':').trim()
            if(h.startsWith("Origin:",true))origin=h.substringAfter(':').trim()
            if(h.startsWith("Content-Length:",true)){
                val value=h.substringAfter(':').trim()
                if(length!=null || value.any { it !in '0'..'9' })return false
                length=value.toIntOrNull() ?: return false
            }
            if(h.startsWith("Connection:",true) && h.substringAfter(':').split(',').any { it.trim().equals("close",true) })keepAlive=false
            if(h.startsWith("Host:",true))host=h.substringAfter(':').trim()
        }
        val path=line.getOrNull(1).orEmpty().substringBefore('?').removePrefix("/xr/")
        val bodyLength=length ?: 0
        // Keep the imported games on a separate browser origin from creation storage.
        if(host=="localhost:"+PORT){
            val asset=line.getOrNull(1).orEmpty().substringBefore('?').removePrefix("/")
            if(line.firstOrNull()=="GET" && bodyLength==0 &&
                asset.startsWith("guest-games/") && asset.split('/').all { it.matches(Regex("[A-Za-z0-9_-]+(?:[.][A-Za-z0-9_-]+)*")) }){
                val stream=try {context.assets.open(asset)} catch(_:java.io.FileNotFoundException){null}
                if(stream!=null){
                    val mime=when(asset.substringAfterLast('.')){
                        "html"->"text/html; charset=utf-8";"js"->"application/javascript";"json"->"application/json"
                        "css"->"text/css; charset=utf-8"
                        "glb"->"model/gltf-binary";"png"->"image/png";else->"application/octet-stream"
                    }
                    stream.use {
                        out.write("HTTP/1.1 200 OK\r\nContent-Type: $mime\r\nConnection: close\r\nReferrer-Policy: no-referrer\r\nX-Content-Type-Options: nosniff\r\n\r\n".toByteArray())
                        it.copyTo(out)
                    }
                    return false
                }
            }
            out.write("HTTP/1.1 404 Not Found\r\nContent-Length: 0\r\nConnection: close\r\n\r\n".toByteArray())
            return false
        }
        if(path=="creation/state" && host=="127.0.0.1:"+PORT){
            return CreationStore.serve(context,line.first(),auth,origin,bodyLength,reader,out,
                keepAlive && (bodyLength==0 || line.first()=="POST"))
        }
        // Only CreationStore consumes request bodies.
        if(bodyLength!=0)keepAlive=false
        val connection=if(keepAlive)"keep-alive" else "close"
        if(host=="127.0.0.1:"+PORT && line.firstOrNull()=="GET" && path.matches(Regex("island-phase/[A-Za-z-]{1,48}"))){
            if((context.applicationInfo.flags and android.content.pm.ApplicationInfo.FLAG_DEBUGGABLE)!=0)
                android.util.Log.i("IslandXR",path.substringAfter('/'))
            out.write("HTTP/1.1 204 No Content\r\nCache-Control: no-store\r\nConnection: $connection\r\n\r\n".toByteArray());return keepAlive
        }
        if(path=="creation/cinema" && host=="127.0.0.1:"+PORT && line.first()=="POST" && auth==CreationStore.token && origin=="http://127.0.0.1:"+PORT){
            (context.applicationContext as SpatialPlayerApplication).showCreationCinema()
            out.write("HTTP/1.1 204 No Content\r\nCache-Control: no-store\r\nConnection: $connection\r\n\r\n".toByteArray());return keepAlive
        }
        if(line.firstOrNull()!="GET" || host!="127.0.0.1:"+PORT || (path !in files && path !in natureFiles)){
            out.write("HTTP/1.1 404 Not Found\r\nContent-Length: 0\r\nConnection: close\r\n\r\n".toByteArray());return false
        }
        if(path.endsWith(".flac") || path=="creation/park-island.glb"){
            val track=mapOf("creation/library.flac" to R.raw.library,"creation/workshop.flac" to R.raw.workshop,"creation/greenhouse.flac" to R.raw.greenhouse)[path]
            val stream=if(track!=null)context.resources.openRawResource(track) else context.assets.open("park-island.glb")
            val bytes=stream.use { it.readBytes() }
            val mime=if(track!=null)"audio/flac" else "model/gltf-binary"
            out.write("HTTP/1.1 200 OK\r\nContent-Type: $mime\r\nContent-Length: ${bytes.size}\r\nConnection: $connection\r\n\r\n".toByteArray())
            out.write(bytes)
            return keepAlive
        }
        val asset=if(path.endsWith(".bin")||path.endsWith(".mp3"))path else "xr/"+path
        val mime=when(path.substringAfterLast('.')){
            "html"->"text/html; charset=utf-8"; "js"->"application/javascript"; "mp3"->"audio/mpeg"; "jpg"->"image/jpeg"; "png"->"image/png"; "ogg"->"audio/ogg"; "glb"->"model/gltf-binary";else->"application/octet-stream"
        }
        var coldBytes: ByteArray?=null
        val tag=etags.computeIfAbsent(asset){
            val digest=MessageDigest.getInstance("SHA-256")
            coldBytes=DigestInputStream(context.assets.open(asset),digest).use { it.readBytes() }
            "\"" + digest.digest().joinToString(""){"%02x".format(it)} + "\""
        }
        if(cached==tag){
            out.write("HTTP/1.1 304 Not Modified\r\nETag: $tag\r\nCache-Control: no-cache\r\nConnection: $connection\r\n\r\n".toByteArray())
            return keepAlive
        }
        val bytes=coldBytes ?: context.assets.open(asset).use { it.readBytes() }
        out.write("HTTP/1.1 200 OK\r\nContent-Type: $mime\r\nETag: $tag\r\nContent-Length: ${bytes.size}\r\nCache-Control: no-cache\r\nConnection: $connection\r\n\r\n".toByteArray())
        out.write(bytes)
        return keepAlive
    }
    fun warm(context: Context) { thread(isDaemon=true) { runCatching { start(context.applicationContext) } } }
    fun open(context: Context,world: World,vr:Boolean) {
        openUrl(context,world.folder,vr)
    }
    fun openCreation(context: Context,vr:Boolean=false,room:String="") { openUrl(context,"creation",vr,room) }
    fun openIsland(context: Context) { openUrl(context,"creation",false,island=true) }
    fun openCityTour(context: Context) {
        launchPage(context, "creation/index.html?visit=tour&mode=vr#" + CreationStore.token)
    }
    private fun openUrl(context: Context,folder:String,vr:Boolean,room:String="",island:Boolean=false){
        val page=if(island)"entry.html" else "index.html"
        val path=folder+"/"+page+"?mode="+(if(vr)"vr" else "mr")+(if(room in setOf("lamp","film","leaf","bell"))"&room="+room else "")+(if(folder=="creation")"#"+CreationStore.token else "")
        launchPage(context,path)
    }
    private fun launchPage(context:Context,path:String) {
        start(context.applicationContext)
        val url="http://127.0.0.1:"+PORT+"/xr/"+path
        val intent=Intent(Intent.ACTION_VIEW,Uri.parse(url)).setPackage("com.picoxr.browser")
        if(context !is android.app.Activity) intent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
        context.startActivity(intent)
    }
}
