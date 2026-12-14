const orders=Object.freeze({
  wind:"开启逆风场次",hearing:"开启失重场次",bell:"开启钟楼场次",
  advance:"推进当前惩戒",pardon:"宽恕并收场",undo:"撤销上一步",status:"询问现场"
});
const ideas={
  wind:"想给街上添点乱子？说「起风」，再用手势改变这场风。",
  hearing:"失重时连证人都站不稳。说「开失重庭」就能开场。",
  bell:"钟楼欠了全城一个准点。说「传钟楼」就能请它出庭。"
};
const modes=["wind","hearing","bell"];
const commandTool={
  type:"function",function:{name:"issue_order",description:"为用户明确提出的本局操作传一道口谕；闲聊或询问玩法时直接用中文回答。",
    parameters:{type:"object",properties:{action:{type:"string",enum:Object.keys(orders)}},required:["action"],additionalProperties:false}}
};
const guidance="你是猫岛的执事阿簿，向玩家汇报并听令。用自然、幽默的中文短答，最多两句。玩家明确要求动作才传达一道 issue_order，玩法问题、否定句或玩笑只作答。不得声称已经执行；执行结果由游戏回报。只熟悉以下游戏动作："+JSON.stringify(orders);
const question=/怎么|如何|什么|为什么|为啥|区别|玩法|教我|介绍|解释|要诀|能做哪些/;
const deny=/不要|别再|先别|不许|不想|不可|不用|别(?:开|动|罚|判|赦|饶|撤|走|继续|推进)/;
const pardon=/宽恕|宽赦|赦免|免罚|免单|准予着陆|允许着陆|散庭|饶(?:过|了|他|它|她|这|一|命)|放(?:他|她|它|大家|居民).{0,4}(?:回|走)|放过/;
const subjects=[["wind",/逆风|风场|起风|风神|刮风|风罚/],["hearing",/失重|听证|开庭|飘浮|漂浮|浮空|升空/],["bell",/钟楼|还债|传钟|催债|催钟|敲钟/]];
const stateLabels={wind:"逆风",hearing:"失重",orbit:"失重",bell:"钟楼"};

function orderFor(text,last){
  const topic=subjects.find(([,regex])=>regex.test(text))?.[0];
  if(/(?:现在|眼下|当前|现场|这案|案子).{0,6}(?:进展|情况|案情|到哪|怎样|怎么样)|问案情|汇报/.test(text)&&!deny.test(text))return {action:"status"};
  if(question.test(text))return {text:ideas[topic]||"看向目标再捏合。三场戏可以听你号令推进，也可以中途宽恕；问「现在什么情况」可听现场回报。"};
  if(pardon.test(text)&&!/(?:别|不要|不能|不许|不想)(?:再)?(?:宽恕|宽赦|赦免|饶|放过|免罚|免单|准予|允许)/.test(text))return {action:"pardon"};
  if(deny.test(text))return {text:"收到，我先把令牌收着。"};
  if(/现状|进展|情况|到哪|到哪步|汇报|报幕|怎么样了/.test(text))return {action:"status"};
  if(/撤销|撤回|悔棋|反悔|回到上一步|还原|收回上一步/.test(text))return {action:"undo"};
  if(/[吗？?]/.test(text)&&!/(请|劳驾|帮我|能不能|可不可以)/.test(text))return {text:ideas[topic]||"我在，想问现场就说「汇报」，要动手就说「继续」。"};
  if(topic)return {action:topic};
  if(/再来一(?:场|遍|次)|再玩一回/.test(text)&&modes.includes(last))return {action:last};
  if(/换(?:个|一|种)|下一场|开.{0,4}新案/.test(text))return {action:modes[(modes.indexOf(last)+1)%modes.length]};
  if(/继续|下一步|推进|加码|执行|宣判|开罚|再罚/.test(text))return {action:"advance"};
  if(/在吗|你好|阿簿|仆人|执事|在不在/.test(text))return {text:"阿簿在。今天想传钟楼，开失重庭，还是让街坊吹一阵风？"};
  if(/谢谢|辛苦|干得好/.test(text))return {text:"领赏了。下一场开戏，还请您点个头。"};
  return {text:"这句我还没听出要办哪件事。您可以说「起风」「传钟楼」「继续」「宽恕」或「撤销」。"};
}

function cleanContext(value){
  const trial=Object.hasOwn(stateLabels,value?.trial)?value.trial:"none";
  const phase=typeof value?.phase==="string"&&/^[a-zA-Z0-9_-]{1,32}$/.test(value.phase)?value.phase:"idle";
  return {trial,phase};
}
function requestTool(message){
  const calls=message?.tool_calls;
  if(calls===undefined||Array.isArray(calls)&&!calls.length)return null;
  if(!Array.isArray(calls)||calls.length!==1)return false;
  const fn=calls[0]?.function;
  if(calls[0].type!=="function"||fn?.name!=="issue_order"||typeof fn.arguments!=="string")return false;
  let args;try{args=JSON.parse(fn.arguments)}catch{return false}
  if(!args||Object.keys(args).length!==1||typeof args.action!=="string"||!Object.hasOwn(orders,args.action))return false;
  return args.action;
}
function tidy(value,max){return typeof value==="string"?value.replace(/[\u0000-\u001f\u007f]/g," ").trim().slice(0,max):""}

// Keep credentials in this page's closure. The only external destination is DeepSeek.
export function createDivineSteward({execute,context=()=>({}),fetchImpl=globalThis.fetch,timeoutMs=9000}){
  let key="",last="",version=0,inFlight=null,disposed=false;
  function cancel(){version++;inFlight?.abort();inFlight=null}
  function response(text,source,action=null,executed=false){return {text,source,action,executed}}
  function enact(action,source){
    let result;
    try{result=execute(action)}catch{return response("这道指令执行失败了，请再试一次。",source,action)}
    const ok=result?.ok===true;
    if(ok&&modes.includes(action))last=action;
    return response(tidy(result?.text,120)||(ok?"办妥了。":"眼下办不了这道指令。"),source,action,ok);
  }
  function local(text,source,reason=""){
    const intent=orderFor(text,last);
    const result=intent.action?enact(intent.action,source):response(intent.text,source);
    if(reason)result.text=reason+" "+result.text;
    return result;
  }
  async function ask(input){
    cancel();
    const id=version,text=tidy(input,320);
    if(disposed)return response("仆人已退场。","cancelled");
    if(!text)return response("阿簿听着，请说。","offline");
    if(!key)return local(text,"offline");
    const before=context()??{},snapshot=cleanContext(before),revision=before.revision;
    const controller=new AbortController();inFlight=controller;
    let expired=false;const timer=setTimeout(()=>{expired=true;controller.abort()},timeoutMs);
    function stillCurrent(){
      const now=context()??{};
      return JSON.stringify(snapshot)===JSON.stringify(cleanContext(now))&&revision===now.revision;
    }
    try{
      const res=await fetchImpl("https://api.deepseek.com/chat/completions",{
        method:"POST",credentials:"omit",redirect:"error",referrerPolicy:"no-referrer",cache:"no-store",signal:controller.signal,
        headers:{"Content-Type":"application/json",Authorization:"Bearer "+key},
        body:JSON.stringify({model:"deepseek-flash",thinking:{type:"disabled"},max_tokens:200,
          messages:[{role:"system",content:guidance},{role:"user",content:JSON.stringify({scene:snapshot,previousMode:last,utterance:text})}],
          tools:[commandTool],tool_choice:"auto",stream:false})
      });
      if(!res.ok)throw Error(String(res.status));
      const message=(await res.json())?.choices?.[0]?.message;
      if(id!==version)return response("上一道口谕已取消。","cancelled");
      if(expired)throw Error("timeout");
      if(!message||typeof message!=="object")throw Error("format");
      const action=requestTool(message);
      if(action===false)return response("云端口谕的格式无法识别，请换个说法。","deepseek");
      if(action){
        if(!stillCurrent())return response("现场已经变化，这道旧口谕已收回。","deepseek",action);
        if((question.test(text)||deny.test(text))&&!orderFor(text,last).action)return response(orderFor(text,last).text,"deepseek");
        return enact(action,"deepseek");
      }
      const answer=tidy(message.content,120);
      if(!answer)throw Error("format");
      if(/已(?:经)?(?:帮您|为您|为你|替您)?(?:执行|开启|开庭|施放|完成|发动|撤销|判罚|宽恕)/.test(answer)){
        return response("阿簿听见了，但这条回复没有附上游戏指令。","deepseek");
      }
      return response(answer,"deepseek");
    }catch(err){
      if(id!==version)return response("上一道口谕已取消。","cancelled");
      if(!stillCurrent())return response("现场已经变化，这道旧口谕已收回。","fallback");
      const reason=expired?"云端超时，改由本机接令。":err.message==="401"?"密钥未获授权，改由本机接令。":"云端暂不可用，改由本机接令。";
      return local(text,"fallback",reason);
    }finally{clearTimeout(timer);if(inFlight===controller)inFlight=null}
  }
  return {ask,cancel,get connected(){return !!key},
    configure(value){cancel();key=disposed?"":String(value??"").trim()},
    dispose(){cancel();disposed=true;key="";last=""}};
}
