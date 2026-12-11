package org.stillplayer.vr

import android.content.Context
import org.json.JSONObject
import java.util.UUID
import java.io.BufferedReader
import java.io.OutputStream

/** One writer for the private world catalogue. A stale browser tab cannot overwrite a newer save. */
internal object CreationStore {
    val token = UUID.randomUUID().toString()
    fun serve(ctx: Context, method: String, auth: String, origin: String,
                            length: Int, reader: BufferedReader, output: OutputStream, keepAlive: Boolean): Boolean {
        fun reply(status: String, data: String = "{}"): Boolean {
            val bytes=data.toByteArray(Charsets.UTF_8)
            val reuse=keepAlive && status=="200 OK"
            val connection=if(reuse)"keep-alive" else "close"
            output.write("HTTP/1.1 $status\r\nContent-Type: application/json\r\nCache-Control: no-store\r\nConnection: $connection\r\nContent-Length: ${bytes.size}\r\n\r\n".toByteArray())
            output.write(bytes)
            return reuse
        }
        if(auth!=token)return reply("403 Forbidden")
        val prefs=ctx.getSharedPreferences("creation_worlds_v1",0)

        if(method=="GET"){ synchronized(this){
            val revision=prefs.getLong("revision",0)
            val existing=runCatching {JSONObject(prefs.getString("catalog","{}")!!)}.getOrNull()
            if(existing==null)return reply("500 Invalid Save")
            val legacy=ctx.getSharedPreferences("rooms_v1",0).getString("room.LIBRARY.0",null)
            val lamp=runCatching { JSONObject(legacy ?: "{}").optInt("lamp") }.getOrDefault(0)
            return reply("200 OK",JSONObject().put("version",revision).put("legacy",lamp)
                .put("catalog",existing).toString())}
        }
        if(method!="POST"||origin!="http://127.0.0.1:18743"||length !in 1..2_000_000)return reply("400 Bad Request")
        val chars=CharArray(length)
        var n=0
        while(n<length){val count=reader.read(chars,n,length-n);if(count<=0)return false;n+=count}
        val body=runCatching { JSONObject(String(chars)) }.getOrNull()
        if(body==null||!body.has("version")||body.optJSONObject("catalog")==null)return reply("400 Bad Request")
        val ver=body.get("version")
        if(ver !is Int && ver !is Long)return reply("400 Bad Request")
        return synchronized(this){
        val revision=prefs.getLong("revision",0)
            if(revision<0||revision>=9007199254740991L)return reply("500 Invalid Revision")
            if((ver as Number).toLong()!=revision)return reply("409 Conflict")
        val catalog=body.getJSONObject("catalog")
            if(catalog.length()>64)return reply("413 Content Too Large")
        for(id in catalog.keys()){
            val w=catalog.optJSONObject(id)
            if(runCatching { UUID.fromString(id).toString()==id }.getOrDefault(false).not()||w==null||w.optString("id")!=id||w.optJSONObject("scene")?.optJSONObject("rooms")==null||w.optJSONArray("past")==null)return reply("400 Bad World")
        }
        val saved=prefs.edit().putLong("revision",revision+1).putString("catalog",catalog.toString()).commit()
        if(saved)reply("200 OK",JSONObject().put("version",revision+1).toString()) else reply("507 Insufficient Storage")
        }
    }
}
