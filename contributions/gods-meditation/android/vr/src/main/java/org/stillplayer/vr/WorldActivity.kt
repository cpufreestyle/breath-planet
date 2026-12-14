package org.stillplayer.vr

import android.annotation.SuppressLint
import android.app.Activity
import android.app.Application
import android.content.Intent
import android.net.Uri
import android.os.Bundle
import android.view.View
import android.webkit.*
import android.widget.*
import java.io.ByteArrayInputStream

internal enum class World(val folder: String, val title: String) {
    CITY("cat-city","猫岛"), PARK("starlight","幻想乐园");

    fun open(app: Application) {
        app.startActivity(Intent(app,WorldActivity::class.java)
            .putExtra("world",folder).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK))
    }
}

/** Runs the published game with its own HTTPS origin, offline assets and save storage. */
class WorldActivity : Activity() {
    private lateinit var web: WebView
    private lateinit var layout: LinearLayout
    private var full: View? = null
    private var endFull: WebChromeClient.CustomViewCallback? = null
    @SuppressLint("SetJavaScriptEnabled")
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        val world=World.entries.firstOrNull { it.folder==intent.getStringExtra("world") } ?: World.CITY
        val host=world.folder+".meditation.invalid"
        layout=LinearLayout(this).apply { orientation=LinearLayout.VERTICAL; setBackgroundColor(0xff162a2e.toInt()) }
        val back=Button(this).apply {
            text="‹  冥想空间"
            setOnClickListener {
                if(isTaskRoot) startActivity(Intent(this@WorldActivity, SpatialLaunch::class.java))
                finish()
            }
        }
        val bar=LinearLayout(this)
        bar.addView(back)
        for(vr in listOf(false,true)){
            bar.addView(Button(this).apply {
                text=if(vr) "VR 空间" else "MR 空间"
                setOnClickListener {
                    try {
                        if(!vr && world==World.CITY) SpatialWorldServer.openIsland(this@WorldActivity)
                        else SpatialWorldServer.open(this@WorldActivity,world,vr)
                    }
                    catch(e:Exception){ Toast.makeText(this@WorldActivity,"无法打开 PICO 空间浏览器："+e.localizedMessage,Toast.LENGTH_LONG).show() }
                }
            })
        }
        val scroll=HorizontalScrollView(this).apply { addView(bar) }
        layout.addView(scroll,LinearLayout.LayoutParams(-1,-2))
        web=WebView(this)
        layout.addView(web,LinearLayout.LayoutParams(-1,0,1f))
        setContentView(layout)
        title=world.title
        if(BuildConfig.DEBUG) WebView.setWebContentsDebuggingEnabled(true)
        web.settings.apply {
            javaScriptEnabled=true
            domStorageEnabled=true
            allowFileAccess=false
            allowContentAccess=false
            useWideViewPort=true
            loadWithOverviewMode=true
        }
        web.webViewClient=object: WebViewClient() {
            override fun shouldInterceptRequest(view: WebView, request: WebResourceRequest): WebResourceResponse? {
                val uri=request.url
                if(uri.scheme!="https" || uri.host!=host) return null
                val file=uri.path.orEmpty().removePrefix("/")
                if(!Regex("[a-zA-Z0-9._-]+").matches(file)) return missing()
                val type=when(file.substringAfterLast('.')) {
                    "html" -> "text/html"
                    "js" -> "application/javascript"
                    "mp3" -> "audio/mpeg"
                    else -> "application/octet-stream"
                }
                return try { WebResourceResponse(type, if(type.startsWith("text")||file.endsWith(".js")) "utf-8" else null,assets.open(world.folder+"/"+file)) }
                catch(e:java.io.IOException){ missing() }
            }
            override fun shouldOverrideUrlLoading(view: WebView, request: WebResourceRequest): Boolean {
                val url=request.url
                if(!request.isForMainFrame || url.host==host || url.scheme in listOf("blob","data","about")) return false
                if(url.scheme in listOf("https","http")) {
                    try { startActivity(Intent(Intent.ACTION_VIEW,url)) }
                    catch(e:android.content.ActivityNotFoundException){ Toast.makeText(this@WorldActivity,"没有可用浏览器",Toast.LENGTH_SHORT).show() }
                }
                return true
            }
        }
        web.webChromeClient=object: WebChromeClient(){
            override fun onShowCustomView(view: View, callback: CustomViewCallback){
                full=view; endFull=callback; layout.visibility=View.GONE; addContentView(view,android.view.ViewGroup.LayoutParams(-1,-1))
            }
            override fun onHideCustomView(){ exitFull() }
        }
        web.loadUrl("https://"+host+"/index.html")
    }
    private fun missing()=WebResourceResponse("text/plain","utf-8",404,"Not Found",emptyMap(),ByteArrayInputStream(byteArrayOf()))
    private fun exitFull(){
        full?.let { (it.parent as? android.view.ViewGroup)?.removeView(it) }
        full=null; layout.visibility=View.VISIBLE
        val callback=endFull; endFull=null; callback?.onCustomViewHidden()
    }
    @Deprecated("Android legacy back")
    override fun onBackPressed(){ if(full!=null) exitFull() else if(web.canGoBack()) web.goBack() else finish() }
    override fun onPause(){ web.onPause(); super.onPause() }
    override fun onResume(){ super.onResume(); if(::web.isInitialized) web.onResume() }
    override fun onDestroy(){ exitFull(); layout.removeView(web); web.destroy(); super.onDestroy() }
}
