import assert from "node:assert/strict";
import {test} from "node:test";
const {createDivineSteward}=await import(new URL("../scripts/xr/divine-steward.js",import.meta.url).href);

const tool=(action:string)=>({type:"function",function:{name:"issue_order",arguments:JSON.stringify({action})}});
const reply=(message:unknown)=>new Response(JSON.stringify({choices:[{message}]}),{status:200});
function setup(fetchImpl?:typeof fetch,timeoutMs=5000){
  const orders:string[]=[];const state={trial:"wind",phase:"active",revision:1,secretFixture:"not part of a prompt"};
  const api=createDivineSteward({execute:(action:string)=>{
    orders.push(action);return {ok:action!=="undo",text:action==="undo"?"卷宗本来就是空的":"游戏已收到"+action};
  },context:()=>state,fetchImpl,timeoutMs});
  return {api,orders,state};
}

test("本机仆人能接自然中文口谕、轮换开案，并转述游戏实际回执",async()=>{
  const {api,orders}=setup();
  for(const input of ["劳驾，替我开一场新案","下一场","传钟楼上庭","继续","别罚了，饶了他","现在什么情况","撤销上一步"]){
    const r=await api.ask(input);assert.equal(r.source,"offline");
  }
  assert.deepEqual(orders,["wind","hearing","bell","advance","pardon","status","undo"]);
  const failed=await api.ask("撤回");assert.equal(failed.executed,false);assert.equal(failed.text,"卷宗本来就是空的");
  for(const input of ["你知道钟楼还债怎么玩吗？","不要再赦免他","今天心情不错",""]){
    const count=orders.length;assert.equal((await api.ask(input)).executed,false);assert.equal(count,orders.length);
  }
});

test("云端只接受单个已知游戏函数与枚举；用户界面使用游戏回执",async()=>{
  let incoming:Record<string,unknown>={tool_calls:[tool("pardon")]};let requests=0;
  const {api,orders}=setup(async(url,init)=>{
    requests++;assert.equal(url,"https://api.deepseek.com/chat/completions");
    assert.equal((init!.headers as Record<string,string>).Authorization,"Bearer unit-test-only");
    const body=String(init!.body);assert(!body.includes("secretFixture"));assert(!body.includes("not part of a prompt"));
    assert(!body.includes("unit-test-only"));return reply(incoming);
  });
  api.configure("unit-test-only");assert.equal((await api.ask("赦免这位居民")).text,"游戏已收到pardon");
  for(const calls of [[tool("not-a-game-action")],[tool("wind"),tool("hearing")],[{type:"function",function:{name:"issue_order",arguments:'{"action":"advance","id":1}'}}]]){
    incoming={tool_calls:calls};assert.equal((await api.ask("给我出个主意")).executed,false);
  }
  incoming={tool_calls:[tool("wind")]};assert.equal((await api.ask("不要起风")).executed,false);
  incoming={content:"我在呢，今天要听哪个案子？"};assert.equal((await api.ask("陪我聊两句")).text,incoming.content);
  assert.deepEqual(orders,["pardon"]);assert.equal(requests,6);
  api.configure("");await api.ask("继续");assert.equal(requests,6);
});

test("浮动菜单原文及三场开案和宽赦文句可以直接发令",async()=>{
  const {api,orders}=setup();
  for(const text of ["替我开一场新案","现在案情怎样？","替我宽赦","替我开案：逆风送信","替我开案：失重听证","替我开案：钟楼还债","赦免","免单","准予着陆"]){
    await api.ask(text);
  }
  assert.deepEqual(orders,["wind","status","pardon","wind","hearing","bell","pardon","pardon","pardon"]);
});

test("401、断线与超时走本机，取消与过期答复不能执行任务",async()=>{
  const failed=setup(async()=>new Response(null,{status:401}));
  failed.api.configure("invalid-fixture");const fallback=await failed.api.ask("起风");
  assert.equal(fallback.source,"fallback");assert.match(fallback.text,/密钥未获授权/);assert.deepEqual(failed.orders,["wind"]);
  const timeout=setup((_url,init)=>new Promise((_done,fail)=>init!.signal!.addEventListener("abort",()=>fail(Error("aborted")))),5);
  timeout.api.configure("fixture");assert.match((await timeout.api.ask("继续")).text,/超时/);
  const broken=setup(async()=>{throw TypeError("offline")});broken.api.configure("fixture");
  assert.equal((await broken.api.ask("继续")).source,"fallback");assert.deepEqual(broken.orders,["advance"]);
  let released!:(r:Response)=>void;
  const delayed=setup(()=>new Promise<Response>(done=>{released=done}));
  delayed.api.configure("fixture");const pending=delayed.api.ask("继续");delayed.state.revision++;
  released(reply({tool_calls:[tool("advance")]}));assert.equal((await pending).executed,false);
  const cancelled=delayed.api.ask("继续");delayed.api.cancel();released(reply({tool_calls:[tool("advance")]}));
  assert.equal((await cancelled).source,"cancelled");assert.deepEqual(delayed.orders,[]);
  delayed.api.dispose();delayed.api.configure("fixture");assert.equal(delayed.api.connected,false);
});

test("后发口谕取代前一条，重复或乱序的网络回复只执行最新任务",async()=>{
  const resolvers:Array<(r:Response)=>void>=[];
  const {api,orders}=setup(()=>new Promise<Response>(done=>resolvers.push(done)));
  api.configure("fixture");const first=api.ask("起风"),second=api.ask("开钟楼案");
  resolvers[1](reply({tool_calls:[tool("bell")]}));assert.equal((await second).executed,true);
  resolvers[0](reply({tool_calls:[tool("wind")]}));assert.equal((await first).source,"cancelled");
  assert.deepEqual(orders,["bell"]);
});
