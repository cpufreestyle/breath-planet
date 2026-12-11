const styles=`
:host{color-scheme:dark;font:16px/1.5 system-ui,"Microsoft YaHei",sans-serif}
dialog{box-sizing:border-box;width:min(510px,calc(100dvw - 24px));max-height:calc(100dvh - 24px);overflow:auto;overscroll-behavior:contain;
 margin:auto;padding:clamp(16px,4vw,28px);border:1px solid #597672;border-radius:18px;color:#edfaef;background:#152f30;box-shadow:0 12px 60px #08161780}
dialog::backdrop{background:#061b1ecc}
form{display:grid;gap:13px}h2,p{margin:0}h2{color:#fff1ce;font-size:1.4rem}
label{display:grid;gap:4px;font-weight:650}small,p{font-size:.88rem;color:#bed4ce;font-weight:400}
textarea,input,button{box-sizing:border-box;font:inherit}textarea,input{width:100%;padding:9px 11px;border:1px solid #728f86;border-radius:8px;color:#edf9ef;background:#0d2424}
textarea{resize:vertical;min-height:64px}button{min-height:44px;padding:7px 15px;border:1px solid #758e87;background:transparent;color:#ecf7ee;border-radius:22px}
button[type=submit]{border-color:#e5cea0;background:#e5cea0;color:#18322e;font-weight:650}
button:focus-visible,input:focus-visible,textarea:focus-visible{outline:3px solid #fff1ce;outline-offset:2px}
footer{display:flex;align-items:center;gap:8px;flex-wrap:wrap}#offline{margin-inline-end:auto}
@media(max-height:460px){dialog{padding:12px 18px}form{gap:7px}textarea{min-height:48px}h2{font-size:1.1rem}}
`;
let current=null;
export function openStewardSetup(steward,{initialDraft="",onDraft=()=>{},onClose=()=>{}}={}){
  if(current){current.focus();return current.close}
  const previous=document.activeElement;
  const host=document.createElement("div");
  host.id="steward-settings";host.style.setProperty("visibility","visible","important");
  const shadow=host.attachShadow({mode:"closed"});
  const style=document.createElement("style");style.textContent=styles;shadow.append(style);
  const dialog=document.createElement("dialog");shadow.append(dialog);
  dialog.setAttribute("aria-label","仆人口谕与联网设置");
  dialog.innerHTML=`<form>
    <h2>给阿簿写口谕</h2>
    <label>口谕<textarea maxlength="320" rows="2" placeholder="比如：传钟楼上庭"></textarea></label>
    <small>回到岛上，点「交给仆人」才发令。</small>
    <label>DeepSeek API Key（可选）<input type="password" autocomplete="off" autocapitalize="none" spellcheck="false" maxlength="240"></label>
    <p class="state"></p><small>联网时，当前口谕、案名和进度会发送给 DeepSeek。密钥仅在此次打开的猫岛页面内使用。</small>
    <footer><button type="button" id="offline">切换离线</button><button type="button" id="back">取消</button><button type="submit">保存并返回</button></footer>
  </form>`;
  const form=dialog.querySelector("form"),draft=form.querySelector("textarea"),secret=form.querySelector("input");
  const state=form.querySelector(".state"),offline=form.querySelector("#offline");
  function display(){
    state.textContent=steward.connected?"已启用联网，留空沿用当前密钥。":"当前由本机阿簿接令。";
    offline.hidden=!steward.connected;
  }
  draft.value=String(initialDraft??"").slice(0,320);
  let closed=false;
  function close(){
    if(closed)return;
    closed=true;secret.value="";host.remove();current=null;
    if(previous?.isConnected)previous.focus?.();
    onClose();
  }
  form.onsubmit=e=>{
    e.preventDefault();
    if(secret.value.trim())steward.configure(secret.value);
    onDraft(draft.value.trim());close();
  };
  offline.onclick=()=>{steward.configure("");secret.value="";display()};
  form.querySelector("#back").onclick=close;
  dialog.addEventListener("cancel",e=>{e.preventDefault();close()});
  document.body.append(host);
  current={focus:()=>draft.focus(),close};
  display();dialog.showModal();return close;
}
