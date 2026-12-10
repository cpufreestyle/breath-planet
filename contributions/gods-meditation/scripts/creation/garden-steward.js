import {edit} from "./world.js";

/**
 * Interprets a natural Chinese instruction for the nursery rain garden.
 * Questions ("会发生什么") ONLY explain and never mutate world state;
 * explicit confirmation ("留下这次生长") commits through world.js `edit()`.
 */
export function interpretGardenInstruction(utterance,world,room="leaf"){
  const text=String(utterance??"").trim();
  const hasSeedling=Boolean(world?.scene?.rooms?.[room]?.style);
  const grown=Boolean(world?.scene?.garden);
  if(!text||/发生什么|会怎样|怎么变|看看|解释|说明|预览/.test(text)){
    if(!hasSeedling)return {action:"explain",commits:false,reply:"花槽里还没有幼苗。先创造一株幼苗，再推演一场雨。"};
    if(grown)return {action:"explain",commits:false,reply:"窗外的雨后花园已经留在了这座城里；出门回到街区温室旁就能看见成片花丛，也可以随时撤销。"};
    return {action:"explain",commits:false,reply:"这场细雨会沿花槽渗入温室外的泥土，窗外幼苗会抽出新叶并绽出与幼苗同色的花丛。当前仅作预演，不会改写世界；说「留下这次生长」或点击确认才会保存。"};
  }
  if(/撤销|恢复|还原|收回/.test(text)){
    if(!world?.past?.length)return {action:"noop",commits:false,reply:"当前没有可撤销的世界变更。"};
    return {action:"undo",commits:true,commandType:"undo",reply:"已撤销上一步改动，育苗间与街区花园状态已同步还原。"};
  }
  if(/留下|确认|保存|种下|让它长/.test(text)){
    if(!hasSeedling)return {action:"noop",commits:false,reply:"请先在育苗间种下幼苗，再确认雨后生长。"};
    if(grown)return {action:"noop",commits:false,reply:"这次雨后生长已经留在世界里了，无需重复提交。"};
    return {action:"commit",commits:true,commandType:"grow",reply:"已将这场雨后的生长写入这座城。出门回到温室街区，就能认出你的花园。"};
  }
  return {action:"explain",commits:false,reply:"我只负责讲解花槽与雨后花园的变化，或在您明确说「留下这次生长」时提交保存。"};
}

export function applyGardenSteward(utterance,world,room="leaf"){
  const intent=interpretGardenInstruction(utterance,world,room);
  if(!intent.commits)return {world,intent,committed:false};
  const next=edit(world,{
    id:crypto.randomUUID(),
    worldId:world.id,
    revision:world.revision,
    type:intent.commandType,
    room
  });
  return {world:next,intent,committed:true};
}
