package org.stillplayer.vr

import android.app.Activity
import android.os.Bundle
import android.widget.Toast
import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.verticalScroll
import androidx.compose.runtime.*
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.pico.spatial.ui.design.Text
import com.pico.spatial.ui.platform.containers.LocalSpatialNavigator
import com.pico.spatial.ui.platform.containers.openWindowContainer

internal const val GUIDE_WINDOW = "CatIslandGuide"
private val stops = listOf(
    "海边" to "从猫岛海岸点选瑜伽冥想屋。指向灯塔的大幅横照，捏合或按扳机进入。坐稳等潮水展开，选「放下纸船」。",
    "森林" to "回到冥想屋，在灯塔左边找到森林照片。进入后选「唤来流萤」，看萤火在林间聚起。",
    "星空" to "回到展墙，在灯塔右上方找到夜空。选「连起三星」。三景体验完成后，回墙边点「拆阅海岸来信」。"
)

/** A user-activated deep link from our browser experience opens the same SDK window as Home. */
class GuideLinkActivity : Activity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        try {
            if (intent.dataString == "cat-island://guide") openWindowContainer(GUIDE_WINDOW)
        } catch (_: IllegalStateException) {
            Toast.makeText(this, "手记未能打开，请回到共享空间再试。", Toast.LENGTH_LONG).show()
        } finally {
            finish()
        }
    }
}

@Composable
internal fun IslandGuide() {
    var current by rememberSaveable { mutableIntStateOf(0) }
    val navigator = LocalSpatialNavigator.current
    Column(Modifier.fillMaxSize().background(Color(0xfff0e6d6))
        .verticalScroll(rememberScrollState()).padding(28.dp),
        verticalArrangement = Arrangement.spacedBy(18.dp)) {
        Text("海岸游览手记", fontSize = 30.sp, fontWeight = FontWeight.Bold, color = Color(0xff413c33))
        Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
            stops.forEachIndexed { index, (name, _) ->
                Text(name, modifier = Modifier.background(if (current == index) Color(0xff39564d) else Color(0xffdfcfbb))
                    .clickable { current = index }.padding(horizontal = 13.dp, vertical = 12.dp),
                    fontSize = 18.sp, color = if (current == index) Color.White else Color(0xff403629))
            }
        }
        Text(stops[current].second, fontSize = 21.sp, lineHeight = 31.sp, color = Color(0xff353e37))
        Text("合上手记", modifier = Modifier.clickable { navigator.closeWindowContainer() }
            .padding(vertical = 14.dp), fontSize = 18.sp, color = Color(0xff6e4937))
    }
}
