import {trailKeys,islandGuideAvailable} from "./yoga-gallery.js";
import {CanvasTexture,TextureLoader,SRGBColorSpace} from "three";
import {createWorld,edit,rooms,seeds} from "./world.js";
import {createAmbience} from "./ambience.js";
import {createView} from "./view.js";
import {loadCatalog,saveCatalog,generateMedia,readMedia} from "./storage.js";
import {landscapes,familiar,further} from "./landscapes.js";
import {STORIES} from "./scene-stories.js";
import {interpretGardenInstruction} from "./garden-steward.js";
const visit=new URLSearchParams(location.search).get("visit");
const tourVisit=visit==="tour";
const bedroomVisit=visit==="bedroom",yogaVisit=tourVisit||bedroomVisit||visit==="yoga";
async function toIsland(){
 if(view.mode)await view.end();
 location.assign("../cat-city/index.html?entry=island&mode=mr");
}
const stamps=new Set();
if(yogaVisit){try{for(const key of JSON.parse(localStorage.getItem("yoga.letters")||"[]"))if(Object.hasOwn(landscapes,key))stamps.add(key)}catch{}}
function visitPrint(key){
 if(key==="shore"&&view.letterFlipped){view.flipLetter();return}
 if(key==="room"){quiet=false;go("room")}
 else {chosenLandscape=key;quiet=true;go("quiet");chooseLandscape(key)}
}
let moreScenery=false,chosenLandscape="shore",leafPreview=false,fromIslandDoor=false,priorWorld;
function chooseLandscape(key){
 chosenLandscape=key;view.chooseTheme(key);
 refreshStory();
}
const $=id=>document.getElementById(id);
let db,world,screen="home",room="lamp",house="library",seed=0,preview,previewCommand=null,growthPreview=null,draftPreview=null,kind="image",candidate="builtin:0",base=0;
let busy=false,quiet=false,muted=true,actions=[],texture,epoch=0,job,mediaUrl="",musicKey="",previewType="",soundEpoch=0;
const sample=new Audio();sample.loop=true;
const draft=()=>createWorld(seeds[seed],Object.keys(db?.catalog||{}).length?0:db?.legacy);
const houses={library:["lamp","film"],workshop:["bell"],greenhouse:["leaf"]};
const names={library:"借光馆",workshop:"修理铺",greenhouse:"温室"};
const ambience=createAmbience();
const view=createView(document.querySelector("canvas"),pick,()=>{muted=true;++soundEpoch;sample.pause();ambience.stop();musicKey="";notify("");draw()},(theme,level,enabled)=>{
 sample.volume=quiet?.32*(1-level):.50;ambience.update(theme,level,enabled&&!document.hidden);
},refreshStory);
window.meditationEnvironment=()=>view.environment();
const note=(id,v)=>$(id).textContent=v;
function notify(text){note("status",text)}
function item(key,title,fn){return {key,title,fn}}
function storyLine(state){
 if(state.leafHand?.phase==="offered")return "用拇指和食指捏住眼前的叶子。";
 if(state.leafHand?.phase==="held")return "松开手，让叶子落进泉水。";
 if(state.journeyError)return "风景暂未就绪，可以再试一次。";
 if(state.journeyAction==="return")return STORIES.spring.atSea;
 if(state.journeyAction==="follow")return STORIES.spring.atOutlet;
 const entry=STORIES[state.theme];return state.storyActive?entry.changed:entry.opening;
}
function renderActions(){
 const focused=$("actions").contains(document.activeElement)?document.activeElement.dataset.key:null;
 const bar=$("actions");bar.replaceChildren(...actions.map(a=>{
   const b=document.createElement("button");b.textContent=a.title;b.dataset.key=a.key;b.disabled=busy;b.onclick=()=>pick(a.key);
   if(a.key==="story"){b.dataset.storyAction="";b.setAttribute("aria-pressed",String(view.environment().storyActive))}
   return b;
 }));
 if(focused)queueMicrotask(()=>{if(document.activeElement===document.body)
   bar.querySelector('[data-key="'+CSS.escape(focused)+'"]')?.focus({preventScroll:true})});
}
function refreshStory(){
 if(!db||screen!=="quiet")return;
 const state=view.environment();
 if(yogaVisit&&state.storyActive&&Object.hasOwn(landscapes,state.theme)&&!stamps.has(state.theme)){
   stamps.add(state.theme);view.stamp(state.theme);
   try{localStorage.setItem("yoga.letters",JSON.stringify([...stamps]))}catch{}
 }
 const text=state.storyReady?storyLine(state):"";
 const destination=state.journeyDestination||chosenLandscape;
 const waiting=leafPreview?"坐稳后环顾四周，"+landscapes[destination]+"正在展开。":
   destination==="room"?"留在房间里，随时可以再选一处风景。":"目的地 · "+landscapes[destination]+"。坐稳后环顾四周。";
 note("hint",text||waiting);
 actions=mainActions();renderActions();view.storyMenu(actions,text);
}
function go(s){
 if(s!=="preview"){previewType="";previewCommand=null}
 if(s!=="media")job?.abort();
 screen=s;preview=null;growthPreview=null;
 if(s==="draft"||s==="place")draftPreview??=draft();else draftPreview=null;
 if(s==="growth"&&world&&!world.scene[room==="lamp"?"street":"garden"]&&world.scene.rooms[room].style){
   growthPreview=edit(world,{type:"grow",id:crypto.randomUUID(),worldId:world.id,revision:world.revision,room});
 }
 notify("");draw();
}
function leaveSeat(to){
 quiet=false;
 if(leafPreview){
   world=priorWorld;priorWorld=null;leafPreview=false;muted=true;
   const url=new URL(location.href);url.searchParams.delete("journey");history.replaceState(null,"",url);
   go("home");return;
 }
 go(to);
}
function listWorlds(){return Object.values(db.catalog)}
function remember(){try{localStorage.setItem("creation.last",world.id)}catch{}}
async function save(w){
 const next=await saveCatalog(db,{...db.catalog,[w.id]:w});db=next;world=w;remember()
}
async function command(type,value){await save(edit(world,{id:crypto.randomUUID(),worldId:world.id,revision:world.revision,type,room,value}))}
async function enter(id){
 room=id;house=rooms[id].track;await command("visit");go("room")
}
async function cinema(){
 const wasInXR=!!view.mode;if(wasInXR)await view.end();
 if(!location.hash){notify("请从 PICO 应用打开静映银幕");return}
 sample.pause();musicKey="";
 const res=await fetch("cinema",{method:"POST",headers:{"X-World-Session":location.hash.slice(1)}});
 if(!res.ok)throw Error("静映银幕暂时无法打开");
}
function chooseHouse(h){house=h;room=houses[h][0];go("door")}
function currentScene(){
 if(screen==="draft"||screen==="place"||!world)return draftPreview??(draftPreview=draft());
 if(screen==="preview"&&preview)return preview;
 if(screen==="growth"&&growthPreview)return growthPreview;
 return world;
}
const inRoom=()=>["room","edit","preview","media","quiet","themes"].includes(screen)&&previewType!=="building"||(screen==="growth"&&room==="leaf")||screen==="room"||screen==="quiet";
function propose(type,value){
 previewType=type;const cmd={id:crypto.randomUUID(),worldId:world.id,revision:world.revision,room,type,value};
 preview=edit(world,cmd);previewCommand=cmd;screen="preview";notify("");draw();
}
function mainActions(){
 if(tourVisit){
   const move=(to,title)=>item(to,title,()=>{quiet=false;go(to)});
   const destinations=Object.entries(landscapes).filter(([key])=>screen!=="quiet"||key!==chosenLandscape).map(([key,title])=>item("wall-"+key,title,()=>visitPrint(key)));
   const state=view.environment();
   return [
     ...(screen==="room"?[item("sit","坐在床边",()=>{quiet=true;go("quiet");chooseLandscape("room")})]:[move("room",screen==="city"?"进入窗边卧室":chosenLandscape==="room"?"从床边起身":"回窗边卧室")]),
     ...(screen==="city"?[]:[move("city","回猫岛城市")]),
     ...(screen==="quiet"&&state.storyReady?[item("story",STORIES[state.theme][state.storyActive?"undo":"action"],()=>view.toggleStory())]:[]),
     ...(screen==="quiet"&&state.journeyAction?[item("leaf-"+state.journeyAction,STORIES.spring[state.journeyAction],()=>view.travelLeaf())]:[]),
     item("sound",muted?"开启声音":"关闭声音",toggle),...destinations];
 }
 const back=(s,label="返回")=>item("back",label,()=>go(s));
 const w=world,r=w?.scene.rooms[room],theme=rooms[room];
 if(yogaVisit&&screen==="gallery")return [
   ...Object.entries({room:"窗边卧室",...landscapes}).map(([key,title])=>item("wall-"+key,title,()=>{
     visitPrint(key);
   })),
   ...(islandGuideAvailable()?[item("guide","游览手记",()=>{
     const link=document.createElement("a");link.href="cat-island://guide";link.click();
   })]:[]),
   item("letter","海岸来信",()=>{const next=trailKeys.find(key=>!stamps.has(key));if(next)visitPrint(next);else view.flipLetter()}),
   item("trail","拾光手记",()=>{if(view.letterFlipped)view.flipLetter();visitPrint(trailKeys.find(key=>!stamps.has(key))||"shore")}),
   item("island","回猫岛",toIsland)
 ];
 if(yogaVisit&&screen==="room")return [item("sit","坐在床边",()=>{quiet=true;chosenLandscape="room";go("quiet");chooseLandscape("room")}),back("gallery","走到摄影展墙"),item("island","托起猫岛",toIsland)];
 if(screen==="home")return [item("new","创造世界",()=>go("draft")),...(w?[item("continue","继续这座城",()=>go("city")),...(w.scene.buildings[rooms[w.lastRoom].track]?[item("resume","回上次房间",()=>enter(w.lastRoom))]:[]),item("worlds","我的世界",()=>go("worlds"))]:[])];
 if(screen==="worlds")return [...listWorlds().map((v,i)=>item(v.id,v.seed+" · "+(i+1),()=>{world=v;remember();go("city")})),back("home")];
 if(screen==="draft")return [item("seed","换一个傍晚",()=>{seed=(seed+1)%seeds.length;draftPreview=draft();draw()}),item("place","准备放置",()=>{go("place");view.reposition?.()}),back("home","取消")];
 if(screen==="place")return [item("confirm","确认落点",async()=>{if(view.mode&&!view.locked){notify("请指向落点后确认");return}const created=draftPreview??draft();draftPreview=null;await save(created);go("city")}),back("draft","取消")];
 if(screen==="city")return [...Object.keys(names).map(h=>item("house:"+h,(w.scene.buildings[h]?"":"地块 · ")+names[h],()=>chooseHouse(h))),...(w.past.length?[item("undo","撤销",async()=>{await command("undo");draw()})]:[]),item("port","海湾码头",()=>go("port")),item("worlds","我的世界",()=>go("worlds")),back("home","离开城市")];
 if(screen==="port")return [item("cat","游玩猫岛城市",()=>travel("cat-city")),item("park","进入幻想乐园",()=>travel("starlight")),back("city","回到街上")];
 if(screen==="door"){const b=w.scene.buildings[house];return [...(b?houses[house].map(id=>item(id,"进入"+rooms[id].name,()=>enter(id))):[]),item("building",b?"翻新整栋楼":"在地块建楼",()=>propose("building",b%3+1)),...(b?[item("demolish","拆除建筑",()=>propose("building",0))]:[]),...(w.past.length?[item("undo","撤销",async()=>{await command("undo");draw()})]:[]),back("city","回到街上")]}
 if(screen==="room")return [item("object","编辑"+theme.object,()=>go("edit")),item("sit","坐下冥想",()=>{moreScenery=false;chosenLandscape="shore";quiet=true;go("quiet")}),...(["lamp","leaf"].includes(room)&&r.style&&!w.scene[room==="lamp"?"street":"garden"]?[item("grow",room==="leaf"?"推演一场雨":"推演一个傍晚",()=>go("growth"))]:[]),...(room==="film"?[item("cinema","打开静映银幕",cinema)]:[]),...(r.style?[item("themes","图案与声音",()=>go("themes"))]:[]),item("sound",muted?"开启配乐":"静音",toggle),...(w.past.length?[item("undo","撤销",async()=>{await command("undo");draw()})]:[]),...(fromIslandDoor?[item("island","回猫岛",()=>travel("cat-city",true))]:[]),back("door","出门")];
 if(screen==="edit")return [...(r.style?[item("renew","翻新"+theme.object,()=>propose("renew")),item("rotate","转动"+theme.object,()=>propose("rotate")),item("remove","毁灭"+theme.object,()=>propose("remove"))]:[item("create","创造"+theme.object,()=>propose("create"))]),...(w.past.length?[item("undo","撤销",async()=>{await command("undo");draw()})]:[]),...(w.future.length?[item("redo","重做",async()=>{await command("redo");draw()})]:[]),back("room")];
 if(screen==="preview"){const cmd=previewCommand,dest=cmd?.type==="building"?"door":"room";return [item("confirm","确认改变",async()=>{await save(edit(world,cmd));previewType="";previewCommand=null;go(dest)}),item("cancel","取消",()=>{previewType="";previewCommand=null;go(dest)})]}
 if(screen==="growth"){const done=w.scene[room==="lamp"?"street":"garden"];return [...(done?[]:[item("keep","留下这次生长",async()=>{await command("grow");go("room")})]),...(room==="leaf"?[item("explain","问执事：会发生什么",()=>{notify(interpretGardenInstruction("会发生什么",w,"leaf").reply)})]:[]),back("room",done?"回房间":"放弃推演")]}
 if(screen==="quiet"){
   const state=view.environment();
   const sound=item("sound",muted?"听建筑配乐":"关闭配乐",toggle);
   const storyButtons=[];
   if(state.storyReady&&state.journeyAction!=="return"&&state.leafHand?.phase!=="held")
     storyButtons.push(item("story",STORIES[state.theme][state.storyActive?"undo":"action"],()=>view.toggleStory()));
   if(state.journeyAction)
     storyButtons.push(item("leaf-"+state.journeyAction,STORIES.spring[state.journeyAction],()=>view.travelLeaf()));
   const leave=item("leave",leafPreview?"结束试玩":"保存离开",()=>{muted=true;leaveSeat("home")});
   if(yogaVisit)return [...storyButtons,sound,item("gallery",chosenLandscape==="room"?"从床边起身":"回摄影展墙",()=>{quiet=false;go(chosenLandscape==="room"?"room":"gallery")})];
   if(leafPreview)return [...storyButtons,sound,leave];
   return [sound,
   ...(moreScenery?further:familiar).map(key=>item(key,landscapes[key],()=>chooseLandscape(key))),
   item("scenery-page",moreScenery?"返回常用风景":"更多风景",()=>{moreScenery=!moreScenery;refreshStory()}),
   item("room","留在房间",()=>chooseLandscape("room")),item("rise","起身",()=>leaveSeat("room")),
   leave,...storyButtons];
 }
 if(screen==="themes")return [item("image",theme.image,()=>media("image")),item("music","创作循环配乐",()=>media("music")),back("room")];
 if(screen==="media")return [item("switch","换内置候选",()=>{job?.abort();const nextIndex=candidate.startsWith("builtin:")?(Number(candidate.slice(8))+1)%3:0;candidate="builtin:"+nextIndex;draw()}),item("apply","采用候选",async()=>{if(world.revision!==base)throw Error("房间已变化，请重新预览");await command(kind,candidate);go("room")}),item("generate","外部生成",startGeneration),item("settings","生成设置",()=>{if(view.mode){notify("请退出空间，在窗口填写服务设置");return}document.querySelector("dialog").showModal()}),back("room","取消")];
 return [];
}
function media(k){kind=k;candidate="builtin:0";base=world.revision;go("media");if(k==="music"){muted=false;draw()}}
function toggle(){muted=!muted;draw()}
async function startGeneration(){
 const endpoint=$("endpoint").value.trim();
 if(!endpoint){notify("请先配置服务地址，或采用当前内置候选");return}
 job?.abort();const task=new AbortController();job=task;const savedRoom=room,rev=base;const timeout=setTimeout(()=>task.abort(),90000);
 notify("正在生成，可继续试听或取消");
 generateMedia(endpoint,$("secret").value,{jobId:crypto.randomUUID(),worldId:world.id,roomId:room,baseRevision:rev,kind,prompt:$("prompt").value||rooms[room].name,seed:world.seed,constraints:kind==="music"?{loop:true,seconds:24}:{tile:true,maxSize:2048}},task.signal)
 .then(id=>{if(job===task&&screen==="media"&&room===savedRoom&&base===rev){candidate=id;draw();notify("生成完成，请预览后采用")}})
 .catch(()=>{if(job===task&&screen==="media")notify("生成未完成，可继续采用内置候选")}).finally(()=>clearTimeout(timeout))
}
async function textureFor(id,ticket){
 if(!id)return;
 let tex;
 if(id.startsWith("asset:")){
   const blob=await readMedia(id);if(!blob)return;const url=URL.createObjectURL(blob);
   try{tex=await new TextureLoader().loadAsync(url)}finally{URL.revokeObjectURL(url)}
 }else{
   const c=document.createElement("canvas");c.width=c.height=128;const ctx=c.getContext("2d");const n=Number(id.at(-1));ctx.fillStyle=["#f8cd89","#97c7b0","#d69886"][n];ctx.fillRect(0,0,128,128);ctx.strokeStyle="#586e5c";ctx.lineWidth=2;
   for(let i=-5;i<10;i++){ctx.beginPath();ctx.moveTo(i*22,0);ctx.bezierCurveTo(i*22+35,56,i*22-12,80,i*22+20,128);ctx.stroke()}tex=new CanvasTexture(c)
 }
 if(ticket!==epoch){tex.dispose();return}texture=tex;tex.colorSpace=SRGBColorSpace;view.texture(tex);
}
async function audio(scene,id){
 const asset=screen==="media"&&kind==="music"?candidate:scene.rooms[id].music;
 const key=(muted||document.hidden||!inRoom())?"":rooms[id].track+"|"+asset;
 if(key===musicKey)return;musicKey=key;const ticket=++soundEpoch;sample.pause();
 if(mediaUrl){URL.revokeObjectURL(mediaUrl);mediaUrl=""}if(!key)return;
 let url=rooms[id].track+".flac";
 if(asset.startsWith("asset:")){const blob=await readMedia(asset);if(ticket!==soundEpoch)return;if(blob){mediaUrl=URL.createObjectURL(blob);url=mediaUrl}}
 sample.src=url;sample.playbackRate=asset.startsWith("builtin:")?[1,.94,1.06][Number(asset.at(-1))]:1;sample.volume=quiet?.32:.50;await sample.play().catch(()=>{if(ticket===soundEpoch){musicKey="";if(!tourVisit)notify("请点击配乐按钮开启声音")}});
}
function travel(folder,asIsland=false){sessionStorage.setItem("creation.voyage",world.id);const link=()=>location.assign("../"+folder+"/index.html?mode="+(view.mode==="immersive-vr"?"vr":"mr")+"&from=creation"+(asIsland?"&entry=island":""));if(view.mode)view.end().then(link);else link()}
function draw(){
 if(!db)return;
 if(yogaVisit)document.body.dataset.yoga=screen;
 if(tourVisit)document.body.dataset.tour=view.mode?"immersive":"preview";
 actions=mainActions();
 const titles={gallery:"海边瑜伽冥想屋",home:"创世海湾",worlds:"我的世界",draft:seeds[seed],place:"把城放在这里",city:world?.seed,port:"海湾码头",door:names[house],room:rooms[room].name,edit:rooms[room].surface,preview:"预览改变",growth:room==="leaf"?"雨后的花槽":"亮窗旁的街角",quiet:"在窗边坐一会儿",themes:"图案与声音",media:kind==="music"?"试听配乐":"试挂纹样"};
 const hints={gallery:"指向墙上的画再捏合，或直接点击一幅画进入。",home:"为雨里的城市留一盏灯。",worlds:"选一座城，回到上次留下的街区。",draft:"先看街区，再决定在哪里落下它。",place:"窗口内确认即可建城，空间模式下朝向落点并按扳机。",city:"点一栋楼，或从码头出发。拖动可绕城观察。",door:"从门牌选房间；建筑改动可撤销。",room:"拖动环顾卧室，点窗榻编辑物件，或在床边坐下。",edit:"先预览，确认后世界才会改变。",growth:"从窗前望过去，居民停在亮起的街角。",quiet:chosenLandscape==="room"?"留在房间里，随时可以再选一处风景。":"目的地 · "+landscapes[chosenLandscape]+"。坐稳后环顾四周，或选择另一处风景。",preview:previewCommand?.type==="remove"?"移除物件会同步移除关联的街灯或植株。":"确认将保存当前预览；取消可还原。",media:candidate.startsWith("builtin:")?"正在预览随包候选。":"正在预览外部生成素材。",port:"原版世界保留游乐设施、事件与音效；返回可继续创世。"};
 if(screen==="growth"&&room==="leaf")hints.growth="窗外细雨落下，花槽泛起水纹，花园幼苗正在抽出新叶。放弃可还原，点「留下这次生长」才会写入这座城。";
 note("path",yogaVisit?"猫岛 · 海边瑜伽冥想屋":leafPreview?"":world?world.seed+" / "+(inRoom()?names[house]:"海湾街区"):"猫岛 · 梦幻海湾");
 if(yogaVisit&&screen==="room"){titles.room="窗边卧室";hints.room="在床边坐下，或从床头去摄影展墙和猫岛。"}
 note("title",leafPreview?"一片叶子的下游":titles[screen]||"");note("hint",hints[screen]||"");
 renderActions();
 const showing=currentScene();const inside=inRoom()?room:null;
 view.show(showing,inside,screen==="growth"?room:null,actions,quiet,screen==="gallery");view.sound(!muted);
 if(quiet)refreshStory();
 const ticket=++epoch;texture?.dispose();texture=null;
 if(inside)textureFor(screen==="media"&&kind==="image"?candidate:showing.scene.rooms[room].image,ticket).catch(()=>notify("纹理无法读取，已显示基础材质"));
 audio(showing.scene,room).catch(()=>notify("音频暂时不可用"));
}
async function pick(key){
 if(!db||busy)return;
 if(key==="@placed"){if(screen!=="place")return;key="confirm"}
 if(tourVisit&&screen==="city"&&key==="house:library")key="room";
 if(tourVisit&&screen==="room"){
   if(key==="wall-room")key="sit";
   if(key==="trail"||key==="letter")key="wall-"+(trailKeys.find(theme=>!stamps.has(theme))||"shore");
 }
 const a=actions.find(v=>v.key===key);if(!a)return;
 busy=true;view.busy(true);document.body.setAttribute("aria-busy","true");for(const b of $("actions").children)b.disabled=true;
 const crossing=yogaVisit&&(key.startsWith("wall-")||["back","sit","gallery","island","trail","letter","room","city"].includes(key));
 try{if(tourVisit&&crossing&&!muted)ambience.cue();if(crossing)await view.cross(a.fn);else await a.fn()}catch(e){notify(e.message);if(e.message.includes("重新载入")){try{const oldId=world?.id;db=await loadCatalog();world=db.catalog[oldId]||listWorlds().at(-1);screen=world?"city":"home";previewType="";previewCommand=null;quiet=false;draw();notify("存档已刷新，请重新选择操作")}catch{notify("存档刷新失败，请重试")}}}
 finally{busy=false;view.busy(false);document.body.removeAttribute("aria-busy");for(const b of $("actions").children)b.disabled=false}
}
for(const [id,mode] of [["mr","immersive-ar"],["vr","immersive-vr"]])$(id).onclick=async()=>{try{await view.start(mode,leafPreview?"spring":yogaVisit&&quiet?chosenLandscape:null);draw()}catch(e){notify(e.message)}};
document.addEventListener("visibilitychange",()=>{if(document.hidden){sample.pause();musicKey=""}else if(db)draw()});
window.addEventListener("pageshow",e=>{if(e.persisted)location.reload()});
(async()=>{try{
 if(yogaVisit){
   db={catalog:{},legacy:0,version:0};world=createWorld(seeds[0],0);if(tourVisit)muted=false;go(tourVisit?"city":bedroomVisit?"room":"gallery");
   if(tourVisit)$("vr").textContent="切换到 VR";
   for(const key of stamps)view.stamp(key);
   document.querySelector("canvas").setAttribute("aria-label",tourVisit?"猫岛城市。抬头选择目的地。":bedroomVisit?"窗边卧室。环顾房间，在床边坐下、走到展墙或托起猫岛。":"摄影展墙。左右拖动看展，点击照片进入。");
   for(const [id,type] of [["mr","immersive-ar"],["vr","immersive-vr"]]){
     $(id).hidden=true;
     if(tourVisit&&id==="mr")continue;
     navigator.xr?.isSessionSupported(type).then(ok=>{$(id).hidden=!ok}).catch(()=>{});
   }
   const mode=new URLSearchParams(location.search).get("mode")||"vr";
   const startImmersive=async()=>{
     try{await view.start(mode==="vr"||tourVisit?"immersive-vr":"immersive-ar");draw()}
     catch{
       if(!tourVisit&&!$("vr").hidden)notify(bedroomVisit?"点「VR 沉浸」进入卧室。":"点「VR 沉浸」走进摄影展。");
     }
   };
   if(navigator.xr){
     if(tourVisit&&document.hidden){
       const startWhenVisible=()=>{
         if(document.hidden)return;
         document.removeEventListener("visibilitychange",startWhenVisible);
         void startImmersive();
       };
       document.addEventListener("visibilitychange",startWhenVisible);
     }else await startImmersive();
   }
   return;
 }
 db=await loadCatalog();world=db.catalog[localStorage.getItem("creation.last")]||listWorlds().at(-1);
 const params=new URLSearchParams(location.search);
 if(params.get("journey")==="leaf"){
   leafPreview=true;priorWorld=world;world=createWorld(seeds[0],0);
   quiet=true;go("quiet");chooseLandscape("spring");return;
 }
 const returnRoom=sessionStorage.getItem("creation.returnRoom")||params.get("room");sessionStorage.removeItem("creation.returnRoom");
 if(params.get("door")==="island"&&Object.hasOwn(rooms,returnRoom)){
   fromIslandDoor=true;house=rooms[returnRoom].track;room=returnRoom;
   if(!world?.scene.buildings[house]){
     const next=createWorld(seeds[0],world?0:db.legacy);next.lastRoom=room;await save(next);
   }
   go("room");
   try{await view.start("immersive-ar");draw()}
   catch{
     const entrance=document.createElement("button");
     entrance.textContent="进入房间 · MR 透视";entrance.id="room-spatial-launch";
     document.body.classList.add("room-launch");document.body.append(entrance);entrance.focus();
     entrance.onclick=async()=>{
       try{await view.start("immersive-ar");entrance.remove();document.body.classList.remove("room-launch");draw()}
       catch{entrance.textContent="重新进入房间 · MR 透视"}
     };
   }
 }
 else if(world&&Object.hasOwn(rooms,returnRoom)&&world.scene.buildings[rooms[returnRoom].track])await enter(returnRoom);
 else{if(world&&sessionStorage.getItem("creation.voyage")===world.id)screen="port";draw()}
 sessionStorage.removeItem("creation.voyage")}catch(e){notify(e.message);note("title","无法打开世界存档")}})();

window.addEventListener("pagehide",()=>{ambience.stop();sample.pause()});
