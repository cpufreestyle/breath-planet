// Bind floating controls to the original simulation. Source/project readers
// and account screens are intentionally absent from the spatial menus.
export function cityProgram(game,catalogue){
 const group=(title,items)=>[title,null,items];
 const battle=game.battle;
 const events=catalogue.events.map(({id,name,domain,heroAId,heroBId})=>
   [name,()=>battle.start({villainId:id,domain,heroAId,heroBId})]);
 let season="summer",weather="clear",night=false;
 function climate(s,w,n){season=s;weather=w;night=n;game.climate(s,w,n)}
 function building(id){
   const entries=[];
   if(game.hasInterior(id))entries.push(["进入室内",()=>game.enterInterior(id)],["返回街上",()=>game.exitInterior()]);
   for(const [key,title] of [["upgrade","翻新"],["demolish","拆除"],["rebuild","重建"]]){
     entries.push([title,()=>game.applyGodAction(id,key)]);
   }
   return entries;
 }
 return [
   ...events,["随机大事件",()=>battle.start({})],
   group("更多战役",()=>battle.getState().villains.map(v=>[v.name,()=>battle.start({villainId:v.id})])),
   ["下一幕",()=>battle.advanceAct()],["结束事件",()=>battle.stop()],["复原建筑",()=>battle.restoreCity()],
   ["随机事件开关",()=>battle.setAutoRandom(!battle.getState().autoRandom)],
   group("城市警务",()=>[["发生新案",()=>game.justice.triggerCase()],["推进案件",()=>game.justice.advanceStage()]]),
   group("建筑与室内",()=>Object.keys(game.godHandState().buildingStates).map(id=>
     group(catalogue.buildings[id]||id,()=>building(id)))),
   ["回到街区",()=>game.exitInterior()],
   group("天候",()=>[
     ...Object.entries({clear:"晴天",rain:"雨天",snow:"下雪"}).map(([w,title])=>[title,()=>climate(season,w,night)]),
     ...Object.entries({spring:"春季",summer:"夏季",autumn:"秋季",winter:"冬季"}).map(([s,title])=>[title,()=>climate(s,weather,night)]),
     ["昼夜切换",()=>climate(season,weather,!night)]
   ]),
   ["街区音效开关",()=>game.sfx.setEnabled(!game.sfx.isEnabled())]
 ];
}
