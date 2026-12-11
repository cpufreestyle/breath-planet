package org.stillplayer.vr

import androidx.compose.foundation.Canvas
import androidx.compose.runtime.Composable
import androidx.compose.ui.Modifier
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.Path
import kotlin.math.min

@Composable
internal fun WorldArt(house: House, room: Int, lamp: Int, cityLamp: Int, modifier: Modifier) {
    Canvas(modifier) {
        drawRect(Brush.verticalGradient(listOf(Color(0xff30444c),Color(0xff122229))))
        val scale=min(size.width/550f,size.height/290f)
        fun project(x:Float,y:Float,z:Float) = Offset(size.width*.5f+(x-z)*scale,size.height*.54f+((x+z)*.44f-y)*scale)
        fun solid(x:Int,z:Int,y:Int,w:Int,d:Int,h:Int,color:Color) {
            fun p(dx:Int,dz:Int,dy:Int)=project((x+dx).toFloat(),(y+dy).toFloat(),(z+dz).toFloat())
            fun face(c:Color,a:Offset,b:Offset,d:Offset,e:Offset) {
                val v=listOf(a,b,d,e)
                val path=Path().apply { moveTo(v[0].x,v[0].y); for(i in 1 until v.size) lineTo(v[i].x,v[i].y); close() }
                drawPath(path,c)
            }
            face(color,p(w,0,0),p(w,d,0),p(w,d,h),p(w,0,h))
            face(color.copy(red=color.red*.75f,green=color.green*.75f,blue=color.blue*.75f),p(0,d,0),p(w,d,0),p(w,d,h),p(0,d,h))
            face(color.copy(red=color.red*.75f+.22f,green=color.green*.75f+.22f,blue=color.blue*.75f+.22f),p(0,0,h),p(w,0,h),p(w,d,h),p(0,d,h))
        }
        val wood=Color(0xffa07755); val brick=Color(0xffa85e4d); val glass=Color(0xff59968a)
        val warm=Color(0xffffd58b); val blue=Color(0xff91e3d3)
        val colors=listOf(wood,brick,glass)
        if(room<0) {
            solid(-119,-91,-13,238,182,10,Color(0xff526866))
            solid(-118,12,-3,236,13,2,Color(0xffa99c87))
            for(i in 0..2) {
                val x=-100+i*71; val h=listOf(62,40,48)[i]
                solid(x,-45,0,54,47,h,colors[i])
                solid(x-3,-48,h,60,53,4,colors[i])
                if(i==1) solid(x+35,-39,h+4,9,10,19,brick)
                if(i==2) solid(x+6,-39,h+4,42,34,8,glass)
                for(j in 0..3) {
                    val lit=if(i==0 && j==1) listOf(Color(0xff394a50),warm,blue)[cityLamp] else if((j+i)%3==0) warm else Color(0xff465b60)
                    solid(x+4+j*12,2,14,7,1,13,lit)
                }
                if(i==house.ordinal) solid(x+12,9,0,30,4,2,warm)
            }
        } else {
            val tone=colors[house.ordinal]
            solid(-72,-51,0,144,102,5,tone)
            solid(-72,-51,5,144,3,75,tone)
            solid(-72,-51,5,3,102,75,tone)
            solid(-48,-47,26,62,2,41,Color(0xff65878c))
            solid(-18,-44,26,2,2,41,wood)
            solid(-48,-44,45,62,2,2,wood)
            for(x in listOf(-20,24)) for(z in listOf(-1,19)) solid(x,z,5,3,3,17,wood)
            solid(-23,-4,22,54,28,4,wood)
            if(lamp>0) {
                solid(0,5,26,9,9,3,wood)
                solid(-3,2,29,15,15,18,if(lamp==1) warm else blue)
                solid(-2,3,47,13,13,2,wood)
            }
            if(house==House.GREENHOUSE) for(i in 0..3) { solid(40,-26+i*15,5,10,10,9,brick); solid(39,-27+i*15,14,12,12,11+i*2,glass) }
            if(house==House.WORKSHOP) solid(38,-38,5,18,28,40,brick)
            if(room==1) solid(23,-45,24,40,2,32,Color(0xff25353c))
        }
    }
}

