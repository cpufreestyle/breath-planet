export const rooms = {
  lamp:{name:"借光室",house:"借光馆",track:"library",object:"纸灯",surface:"窗边桌",image:"灯罩纹样"},
  film:{name:"窗边室",house:"借光馆",track:"library",object:"挂画",surface:"画框",image:"黄昏画面"},
  bell:{name:"铜作间",house:"修理铺",track:"workshop",object:"风铃",surface:"铜架",image:"铜片纹理"},
  leaf:{name:"育苗间",house:"温室",track:"greenhouse",object:"幼苗",surface:"花槽",image:"叶面纹理"}
};
export const seeds=["雨夜暖窗","海湾晨光","秋日铜声"];
export function createWorld(seed,legacy=0){
  if(!seeds.includes(seed))throw Error("未知的城市种子");
  const interiors=Object.fromEntries(Object.keys(rooms).map(id=>[id,{style:0,image:"",music:"",turn:0}]));
  interiors.lamp.style=[1,2].includes(legacy)?legacy:0;
  return {id:crypto.randomUUID(),seed,revision:0,lastRoom:"lamp",past:[],future:[],receipts:[],retired:[],
    scene:{rooms:interiors,street:false,garden:false,buildings:{library:1,workshop:1,greenhouse:1}}};
}
export function edit(world,command){
  if(command.worldId!==world.id||typeof command.id!=="string"||!/^[a-f0-9-]{36}$/i.test(command.id))throw Error("命令身份不匹配");
  if(!Number.isSafeInteger(world.revision)||world.revision<0||world.revision>=Number.MAX_SAFE_INTEGER)throw Error("世界版本异常");
  if(!Object.hasOwn(rooms,command.room))throw Error("房间不存在");
  const signature=JSON.stringify([command.type,command.room,command.value??null]);
  const prior=world.receipts.find(receipt=>receipt.id===command.id);
  if(prior){if(prior.signature!==signature)throw Error("命令内容不一致");return world}
  if(world.retired.includes(command.id))throw Error("该操作已经执行");
  if(command.revision!==world.revision)throw Error("世界已变化，请重新预览");
  const next=structuredClone(world),scene=next.scene,room=scene.rooms[command.room];
  const {type,value}=command;
  if(type==="undo"||type==="redo"){
    const [from,to]=type==="undo"?[next.past,next.future]:[next.future,next.past];
    if(!from.length)throw Error("没有更多记录");
    to.push(next.scene);next.scene=from.pop();
  }else if(type==="visit"){
    if(!room||!scene.buildings[rooms[command.room].track])throw Error("房间不存在");
    next.lastRoom=command.room;
  }else{
    if(!room)throw Error("房间不存在");
    const track=rooms[command.room].track;
    if(type!=="building"&&!scene.buildings[track])throw Error("建筑尚未建成");
    if(type==="create"||type==="renew"||type==="remove"){
      if((type==="create")===Boolean(room.style))throw Error("物件状态已经改变");
      room.style=type==="remove"?0:type==="create"?1:room.style%3+1;
      if(!room.style){Object.assign(room,{image:"",music:"",turn:0});if(command.room==="lamp")scene.street=false;if(command.room==="leaf")scene.garden=false}
    }else if(type==="rotate"&&room.style){room.turn=(room.turn+1)%8}
    else if(type==="grow"&&room.style&&["lamp","leaf"].includes(command.room)){
      const key=command.room==="lamp"?"street":"garden";if(scene[key])throw Error("这里已经生长过了");scene[key]=true;
    }else if(["image","music"].includes(type)&&room.style&&typeof value==="string"&&/^(builtin:[0-2]|asset:[a-f0-9]{64})$/.test(value)){room[type]=value}
    else if(type==="building"&&Number.isInteger(value)&&value>=0&&value<=3){
      scene.buildings[track]=value;
      if(value===0){
        for(const [id,meta] of Object.entries(rooms))if(meta.track===track)Object.assign(scene.rooms[id],{style:0,image:"",music:"",turn:0});
        if(track==="library")scene.street=false;
        if(track==="greenhouse")scene.garden=false;
      }
    }
    else throw Error("操作与当前物件不匹配");
    next.past.push(structuredClone(world.scene));next.past=next.past.slice(-24);next.future=[];
  }
  next.revision++;if(next.receipts.length===48){next.retired.push(next.receipts.shift().id);if(next.retired.length>256)next.retired=next.retired.slice(-256)}next.receipts.push({id:command.id,signature});return next;
}
