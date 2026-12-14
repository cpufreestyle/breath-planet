export const GUEST_GAMES = [
  {id:"ink",title:"墨岭",accent:"#a7dcaf",subtitle:"山水呼吸",description:"穿过竹林、瀑布、古亭与星空，跟随光圈完成一次呼吸。",author:"cpufreestyle / InkRidge",repo:"https://github.com/cpufreestyle/InkRidge"},
  {id:"star",title:"星核升维",accent:"#f0bd72",subtitle:"星核合成",description:"在空间棋盘上合成星核，看它从低阶形态逐步升维。",author:"cpufreestyle / StarCore Ascension",repo:"https://github.com/cpufreestyle/starcore-ascension",play:"https://cpufreestyle.github.io/starcore-ascension/webxr/",alternate:"https://3yjvevrl.qwenwork.host/"},
  {id:"candy",title:"糖果消消乐",accent:"#f5a8bb",subtitle:"空间三消",description:"点选相邻的两颗糖果交换位置。三颗成行即可消除，四连和五连会生成特殊糖果。",author:"cpufreestyle / Candy Match 3 MR",repo:"https://github.com/cpufreestyle/candy-match3-mr",play:"https://cpufreestyle.github.io/candy-match3-mr/webxr/candy.html"}
];

export function guestGameURL(game, previous = new URL(location.href)) {
  const local = game.id === "star" ? "starcore-ascension/webxr/index.html" :
    game.id === "candy" ? "candy-match3-mr/webxr/candy.html" : null;
  const next = new URL(local ? "/guest-games/"+local : "/xr/arcade/index.html",previous.origin);
  if(local && previous.hostname==="127.0.0.1" && previous.port==="18743")next.hostname="localhost";
  if(!local)next.searchParams.set("game",game.id);
  next.searchParams.set("island","1");
  for(const [key,value] of [["villa","1"],["from","creation"]]){
    if(previous.searchParams.get(key)===value)next.searchParams.set(key,value);
  }
  return next;
}
