const HTML_HEAD = `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no,viewport-fit=cover">
<meta name="color-scheme" content="light dark">
<meta id="tm" name="theme-color" content="#F1F1F1">
<meta name="apple-mobile-web-app-title" content="订阅管理">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-status-bar-style" content="default">
<link rel="apple-touch-icon" href="https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/97/7b/73/977b73aa-4a34-260e-b742-a73718e530a4/AppIcon-0-0-1x_U007ephone-0-1-85-220.png/512x512bb.png">
<link rel="icon" href="https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/97/7b/73/977b73aa-4a34-260e-b742-a73718e530a4/AppIcon-0-0-1x_U007ephone-0-1-85-220.png/512x512bb.png">
<title>订阅管理</title>
`;

const HTML_STYLE = `<style>
:root{--bg:#F1F1F1;--card:#FFF;--shadow:0 0 14px rgba(0,0,0,.032);--text:#1c1c1e;--sub:#6e6e73;--muted:#8e8e93;--div:rgba(0,0,0,.07);--ibg:#F3F3F6;--bdr:rgba(0,0,0,.08);--acc:#7C4DFF;--acc2:#6532F8;--asoft:rgba(124,77,255,.12);--abdr:rgba(124,77,255,.26);--afoc:rgba(124,77,255,.18);--aink:#FFF;--blue:#007AFF;--bsoft:rgba(0,122,255,.12);--bbdr:rgba(0,122,255,.26);--del:#FF3B30;--dsoft:rgba(255,59,48,.12);--dbdr:rgba(255,59,48,.28)}
@media(prefers-color-scheme:dark){:root{--bg:#121215;--card:#25252A;--shadow:0 0 18px rgba(0,0,0,.24);--text:#f5f5f7;--sub:#a1a1aa;--muted:#8e8e96;--div:rgba(255,255,255,.09);--ibg:#33333A;--bdr:rgba(255,255,255,.12);--acc:#A67BFF;--acc2:#BE9CFF;--asoft:rgba(166,123,255,.18);--abdr:rgba(166,123,255,.32);--afoc:rgba(166,123,255,.22);--blue:#0A84FF;--bsoft:rgba(10,132,255,.16);--bbdr:rgba(10,132,255,.30);--del:#FF453A;--dsoft:rgba(255,69,58,.18);--dbdr:rgba(255,69,58,.32)}}
html,body{min-height:100%;margin:0;touch-action:pan-y;scrollbar-width:none;-ms-overflow-style:none}
body{min-height:100vh;width:100%;background:var(--bg);color:var(--text);font-family:-apple-system,BlinkMacSystemFont,"SF Pro Text","PingFang SC",sans-serif;-webkit-tap-highlight-color:transparent}
html::-webkit-scrollbar,body::-webkit-scrollbar{display:none}
.page{position:relative;min-height:100vh;width:100%;box-sizing:border-box;padding:calc(env(safe-area-inset-top) + 18px) 18px calc(env(safe-area-inset-bottom) + 32px);transition:transform .24s cubic-bezier(.22,.8,.3,1);will-change:transform}
.page.is-dragging{transition:none}.page[hidden]{display:none}
.header-row{display:flex;align-items:center;justify-content:space-between;padding-bottom:12px;border-bottom:1px solid var(--div);user-select:none;-webkit-user-select:none}
.page-title{margin:0;font-size:24px;line-height:1.2;font-weight:700;letter-spacing:-.02em}
.add-btn{width:44px;height:44px;border:0;padding:0;background:0 0;border-radius:12px;color:var(--acc);display:inline-flex;align-items:center;justify-content:center;cursor:pointer;flex:0 0 44px;touch-action:manipulation;transition:transform .24s cubic-bezier(.22,.8,.3,1),color .18s ease}
.add-btn svg{width:25px;height:25px;fill:none;stroke:currentColor;stroke-width:2.3;stroke-linecap:round;stroke-linejoin:round}
.add-btn.is-pressed{color:var(--acc2);transform:scale(1.06);transition:transform .12s cubic-bezier(.2,.8,.4,1),color .16s ease}
.sub-content{min-height:calc(100vh - 102px);width:100%;padding-top:20px;box-sizing:border-box;display:flex;flex-direction:column;gap:12px;user-select:none;-webkit-user-select:none}
.sub-empty{margin:24px 0;text-align:center;font-size:13px;color:var(--muted)}
.sub-card{background:var(--card);border:0;box-shadow:var(--shadow);border-radius:15px;min-height:84px;padding:12px 14px;display:flex;flex-direction:column;justify-content:space-between;gap:8px;box-sizing:border-box;transition:transform .18s cubic-bezier(.22,.8,.3,1),box-shadow .18s ease,opacity .18s ease;will-change:transform}
.sub-card.is-drag-ready{transform:scale(1.02);box-shadow:0 10px 26px rgba(0,0,0,.16);z-index:10;position:relative;touch-action:none}
.sub-card.is-dragging{transition:none!important;transform:translateY(var(--dy,0px)) scale(1.03);box-shadow:0 14px 30px rgba(0,0,0,.22);z-index:20;position:relative;touch-action:none}
.sub-card.is-shifted{transform:translateY(var(--sy,0px))}
.sub-top{display:flex;align-items:center;justify-content:space-between;gap:10px;min-height:34px}
.sub-name{min-width:0;flex:1 1 auto;font-size:15px;font-weight:600;line-height:34px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.sub-acts{display:flex;align-items:center;gap:6px;flex:0 0 auto}
.sub-bottom{display:flex;justify-content:flex-start;min-height:15px}
.sub-meta,.sub-err{font-size:11px;line-height:1.25;text-align:left;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.sub-meta{color:var(--muted);white-space:pre}.sub-err{color:var(--del)}
.ibtn{width:34px;height:34px;border:1px solid var(--bdr);padding:0;border-radius:9px;background:var(--ibg);color:var(--text);display:inline-flex;align-items:center;justify-content:center;cursor:pointer;touch-action:manipulation;transition:transform .2s cubic-bezier(.22,.8,.3,1),color .16s ease,background .16s ease}
.ibtn svg{width:16px;height:16px;fill:none;stroke:currentColor;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round}
.ibtn--copy{color:var(--blue);background:var(--bsoft);border-color:var(--bbdr)}
.ibtn--del{color:var(--del);background:var(--dsoft);border-color:var(--dbdr)}
.ibtn--edit{color:var(--acc);background:var(--asoft);border-color:var(--abdr)}
.ibtn.is-pressed{transform:scale(1.06)}
.card{background:var(--card);border:1px solid var(--bdr);border-radius:15px;padding:14px;box-sizing:border-box}
.rule-tabs{display:flex;flex-wrap:nowrap;justify-content:flex-start;align-items:center;gap:8px;width:100%}
.rtab{width:36px;height:36px;flex:0 0 36px;padding:0;border-radius:9px;border:1px solid var(--bdr);background:var(--ibg);color:var(--sub);display:inline-flex;align-items:center;justify-content:center;cursor:pointer;touch-action:manipulation;transition:transform .18s cubic-bezier(.22,.8,.3,1),background .16s ease,color .16s ease,border-color .16s ease}
.rtab svg{width:17px;height:17px;fill:none;stroke:currentColor;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round}
.rtab.is-pressed{transform:scale(.95)}
.rtab.is-active{background:var(--asoft);border-color:var(--abdr);color:var(--acc)}
.rule-panels{margin-top:12px}.rule-panels:empty{margin-top:0}
.fg{display:flex;flex-direction:column;gap:5px}.fg + .fg{margin-top:11px}.fl{font-size:12px;line-height:1.25;font-weight:600;color:var(--sub)}
.rs{display:flex;flex-direction:column;gap:8px}.rr{display:flex;align-items:center;gap:8px;width:100%}
.fi{flex:1 1 auto;min-width:0;width:100%;height:36px;box-sizing:border-box;border:1px solid var(--bdr);border-radius:9px;padding:0 10px;background:var(--ibg);color:var(--text);font-size:14px;font-family:inherit;outline:none;transition:border-color .16s ease,box-shadow .16s ease}
.fi:focus{border-color:var(--acc);box-shadow:0 0 0 2.5px var(--afoc)}
.dr{flex:1 1 auto;min-width:0;display:flex;align-items:center;gap:8px}.dr .fi{flex:1 1 0;min-width:0}
.bb{width:36px;height:36px;flex:0 0 36px;box-sizing:border-box;border:1px solid var(--bdr);padding:0;border-radius:9px;display:inline-flex;align-items:center;justify-content:center;cursor:pointer;touch-action:manipulation;transition:transform .2s cubic-bezier(.22,.8,.3,1),background .16s ease,color .16s ease}
.bb svg{width:17px;height:17px;fill:none;stroke:currentColor;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round}
.bb--add{background:var(--asoft);border-color:var(--abdr);color:var(--acc)}.bb--add.is-pressed{transform:scale(.94);background:var(--acc);color:var(--aink)}
.bb--del{background:var(--dsoft);border-color:var(--dbdr);color:var(--del)}.bb--del.is-pressed{transform:scale(.94)}
.ar{display:flex;justify-content:flex-end;align-items:center;gap:10px;margin:14px 0}
.abtn{min-width:96px;height:36px;padding:0 16px;border:0;border-radius:10px;background:var(--acc);color:var(--aink);font-size:13px;font-weight:600;font-family:inherit;display:inline-flex;align-items:center;justify-content:center;cursor:pointer;touch-action:manipulation;transition:transform .24s cubic-bezier(.22,.8,.3,1),background .18s ease}
.abtn.is-pressed{background:var(--acc2);transform:scale(1.05);transition:transform .12s cubic-bezier(.2,.8,.4,1),background .16s ease}
.psec{margin-top:16px;padding-top:4px}
.ph{display:flex;align-items:center;justify-content:space-between;padding-bottom:8px}.pt{margin:0;font-size:12px;line-height:1.25;font-weight:600;color:var(--sub)}
.pm{display:inline-flex;align-items:center;height:20px;padding:0 8px;border-radius:7px;background:var(--asoft);border:1px solid var(--abdr);color:var(--acc);font-size:11px;font-weight:600;line-height:1}
.pb{min-height:64px;display:flex;flex-direction:column;gap:5px}.pe{margin:auto 0;font-size:12px;color:var(--muted)}
.plist{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:5px}
.pitem{padding:6px 10px;border-radius:9px;background:var(--ibg);display:flex;flex-direction:column;gap:2px}
.ptitle{font-size:13px;line-height:1.3;font-weight:500;color:var(--text);word-break:break-all}
.pproto{font-size:8.5px;line-height:1.2;font-weight:600;letter-spacing:.03em;color:var(--muted);text-transform:uppercase}
.toast{position:fixed;left:50%;bottom:calc(env(safe-area-inset-bottom) + 24px);z-index:50;transform:translate(-50%,12px);opacity:0;pointer-events:none;background:var(--card);color:var(--text);border:1px solid var(--bdr);border-radius:10px;padding:8px 14px;font-size:12px;font-weight:600;max-width:86vw;text-align:center;transition:opacity .18s ease,transform .2s ease}.toast.is-show{opacity:1;transform:translate(-50%,0)}
@media(prefers-reduced-motion:reduce){.page,.add-btn,.fi,.bb,.abtn,.ibtn,.rtab,.toast,.sub-card{transition:none}}
</style>
`;

const HTML_BODY = `</head>
<body>
<section class="page" id="subPage" aria-label="订阅">
  <header class="header-row">
    <h1 class="page-title">订阅</h1>
    <button type="button" class="add-btn" id="openEditorBtn" aria-label="添加"><svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg></button>
  </header>
  <main class="sub-content" id="subContent"><p class="sub-empty">暂无订阅分组，点击右上角加号添加。</p></main>
</section>
<section class="page" id="editorPage" aria-label="编辑" hidden>
  <div class="card">
    <div class="fg"><label class="fl" for="remarkInput">填写备注</label><div class="rr"><input class="fi" id="remarkInput" type="text" placeholder="请输入备注"></div></div>
    <div class="fg"><label class="fl" for="urlInput">添加URL</label><div class="rr"><input class="fi" id="urlInput" type="url" placeholder="https://"></div></div>
  </div>
  <div class="ar"><button type="button" class="abtn" id="saveBtn">保存配置</button><button type="button" class="abtn" id="pullBtn">拉取订阅</button></div>
  <div class="card" id="rulesCard">
    <div class="rule-tabs" id="ruleTabs" role="group" aria-label="节点筛选与修改参数">
      <button type="button" class="rtab" data-toggle-rule="keep" aria-label="节点保留" title="节点保留" aria-pressed="false"><svg viewBox="0 0 24 24"><path d="M4 5h16l-6 7v6l-4 2v-8L4 5z"/></svg></button>
      <button type="button" class="rtab" data-toggle-rule="exclude" aria-label="节点排除" title="节点排除" aria-pressed="false"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8"/><path d="M6.34 17.66 17.66 6.34"/></svg></button>
      <button type="button" class="rtab" data-toggle-rule="sort" aria-label="节点排序" title="节点排序" aria-pressed="false"><svg viewBox="0 0 24 24"><path d="M8 6v12"/><path d="m5 9 3-3 3 3"/><path d="M16 18V6"/><path d="m13 15 3 3 3-3"/></svg></button>
      <button type="button" class="rtab" data-toggle-rule="deleteName" aria-label="名称删除" title="名称删除" aria-pressed="false"><svg viewBox="0 0 24 24"><path d="M18 13 11 20H5l-1.5-1.5a2.1 2.1 0 0 1 0-3L12 7a2.1 2.1 0 0 1 3 0l3 3a2.1 2.1 0 0 1 0 3Z"/><path d="M7 20h14"/></svg></button>
      <button type="button" class="rtab" data-toggle-rule="rename" aria-label="重新改名" title="重新改名" aria-pressed="false"><svg viewBox="0 0 24 24"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg></button>
    </div>
    <div class="rule-panels" id="rulePanels"></div>
    <div class="psec">
      <div class="ph"><h2 class="pt">节点预览</h2><span class="pm" id="previewCount">0 个节点</span></div>
      <div class="pb" id="previewBody"><p class="pe">暂无预览节点，拉取订阅后将在此向下展开显示。</p></div>
    </div>
  </div>
</section>
<div class="toast" id="toast" role="status" aria-live="polite"></div>
`;

const HTML_SCRIPT = `<script>
(()=>{
const BASE_URL="https://node.hub";
const API={
  list:BASE_URL+"/list",
  save:BASE_URL+"/save",
  del:BASE_URL+"/del",
  pull:BASE_URL+"/pull",
  preview:BASE_URL+"/preview"
};
const ORDER_KEY="sub_card_order_v1";
const RULES=[
  {key:"keep",label:"节点保留",add:"添加节点保留",ph:"输入正则",rn:0},
  {key:"exclude",label:"节点排除",add:"添加节点排除",ph:"输入正则",rn:0},
  {key:"sort",label:"节点排序",add:"添加节点排序",ph:"例如：日本>美国>台湾",rn:0},
  {key:"deleteName",label:"名称删除",add:"添加名称删除",ph:"输入匹配正则",rn:0},
  {key:"rename",label:"重新改名",add:"添加重新改名",ph:"",rn:1}
];
const SVG={
  del:'<svg viewBox="0 0 24 24"><path d="M4 7h16"/><path d="M9.5 7V5a1.5 1.5 0 0 1 1.5-1.5h2A1.5 1.5 0 0 1 14.5 5v2"/><path d="M6.5 7l1 12.5a2 2 0 0 0 2 1.8h5a2 2 0 0 0 2-1.8L17.5 7"/><path d="M10 11v6M14 11v6"/></svg>',
  add:'<svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>',
  copy:'<svg viewBox="0 0 24 24"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/></svg>',
  edit:'<svg viewBox="0 0 24 24"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>'
};
const $=((s,r)=>(r||document).querySelector(s));
const tm=document.getElementById("tm"),subPage=$("#subPage"),editorPage=$("#editorPage"),openBtn=$("#openEditorBtn"),saveBtn=$("#saveBtn"),pullBtn=$("#pullBtn"),rulesCard=$("#rulesCard"),ruleTabs=$("#ruleTabs"),rulePanels=$("#rulePanels"),subContent=$("#subContent"),previewBody=$("#previewBody"),previewCount=$("#previewCount"),remarkInput=$("#remarkInput"),urlInput=$("#urlInput"),toastEl=$("#toast");

let itemsCache=[],isEd=0,edId="",rawNodes=[],rawCache={},stText={},errMap={},actRules={},pTimer=0,tTimer=0,dragLock=0;

const itemKey=it=>(it&&(it.id||it.url||it.remark))||"";
const readSavedOrder=()=>{try{const raw=localStorage.getItem(ORDER_KEY);const arr=raw?JSON.parse(raw):[];return Array.isArray(arr)?arr:[]}catch(_){return[]}};
const writeSavedOrder=list=>{try{localStorage.setItem(ORDER_KEY,JSON.stringify(list.map(itemKey).filter(Boolean)))}catch(_){}};
const applySavedOrder=list=>{
  const order=readSavedOrder();
  if(!order.length||!Array.isArray(list)||list.length<2)return list.slice();
  const rank=new Map(order.map((k,i)=>[String(k),i]));
  return list.slice().sort((a,b)=>{
    const ka=String(itemKey(a)),kb=String(itemKey(b));
    const ia=rank.has(ka)?rank.get(ka):1e6,ib=rank.has(kb)?rank.get(kb):1e6;
    return ia-ib;
  });
};

const metaOf=k=>RULES.find(x=>x.key===k)||null;
const errMsg=(e,fb)=>{
  const m=(e&&e.message?String(e.message):"").trim();
  if(!m)return fb||"操作失败，请稍后重试";
  if(/failed to fetch|networkerror|load failed/i.test(m))return"网络异常，请检查连接后重试";
  if(/timeout|timed out|abort/i.test(m))return"请求超时，请稍后再试";
  return m;
};
const withPrefix=(pfx,e,fb)=>{
  const msg=errMsg(e,fb);
  return msg.startsWith(pfx)?msg:pfx+"："+msg;
};
const toast=m=>{if(!toastEl)return;toastEl.textContent=m;toastEl.classList.add("is-show");clearTimeout(tTimer);tTimer=setTimeout(()=>toastEl.classList.remove("is-show"),2200)};
const fmtSize=b=>{let v=Number(b);if(!isFinite(v)||!v)return"0 B";const s=v<0?"-":"",u=["B","KB","MB","GB","TB"];let a=Math.abs(v),i=0;while(a>=1024&&i<u.length-1){a/=1024;i++}return s+(Math.round(a*100)/100)+" "+u[i]};
const fmtDate=ts=>{if(!ts)return"";const d=new Date(ts*1000);return isNaN(d)?"":d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")};
const fmtHdr=raw=>{if(!raw)return"";const p={};raw.split(";").forEach(s=>{const k=s.split("=");if(k.length===2)p[k[0].trim().toLowerCase()]=Number(k[1].trim())});const t=Number(p.total)||0,u=(Number(p.upload)||0)+(Number(p.download)||0);return(!t&&!u&&!p.expire)?"":fmtSize(t)+" → "+fmtSize(Math.max(0,t-u))+"  "+(p.expire>0?"到期 "+fmtDate(p.expire):"长期有效")};

const parseRes=r=>r.text().then(t=>{
  let d=null;
  try{d=t?JSON.parse(t):null}catch(_){throw new Error("服务响应异常，请稍后重试")}
  if(!r.ok||(d&&d.ok===false)){
    throw new Error((d&&(d.error||d.message))||"请求失败，请稍后重试");
  }
  return d||{};
});
const post=(u,p)=>fetch(u,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(p||{})}).then(parseRes);

const showPage=ed=>{isEd=!!ed;subPage.classList.remove("is-dragging");editorPage.classList.remove("is-dragging");subPage.style.transform=editorPage.style.transform="";subPage.hidden=isEd;editorPage.hidden=!isEd;scrollTo(0,0)};

const pulse=(btn,fn)=>{if(!btn)return;let t=0,pk=0;const dn=()=>{clearTimeout(t);pk=Date.now()+120;btn.classList.add("is-pressed")},up=()=>{clearTimeout(t);t=setTimeout(()=>btn.classList.remove("is-pressed"),Math.max(0,pk-Date.now())+110)};btn.addEventListener("pointerdown",e=>{if(e.pointerType!=="mouse"||!e.button)dn()});["pointerup","pointercancel","pointerleave"].forEach(ev=>btn.addEventListener(ev,up));btn.addEventListener("click",()=>{if(!btn.classList.contains("is-pressed"))dn();up();fn&&fn()})};

const mkBtn=(cls,lbl,svg,isAdd)=>{const b=document.createElement("button");b.type="button";b.className=cls;b.title=lbl;b.setAttribute("aria-label",lbl);if(isAdd)b.dataset.add="";else if(cls.includes("bb--del"))b.dataset.del="";b.innerHTML=svg;return b};
const mkInp=(ph,v)=>{const i=document.createElement("input");i.className="fi";i.type="text";i.placeholder=ph||"";i.value=v||"";return i};
const mkRow=(m,v,first)=>{const r=document.createElement("div");r.className="rr";if(m.rn){const d=document.createElement("div");d.className="dr";d.append(mkInp("匹配原名正则",v&&v.from),mkInp("写入新名",v&&v.to));r.append(d)}else r.append(mkInp(m.ph,v));r.append(first?mkBtn("bb bb--add",m.add,SVG.add,1):mkBtn("bb bb--del","删除此行",SVG.del,0));return r};

const syncTabs=()=>{if(!ruleTabs)return;ruleTabs.querySelectorAll("[data-toggle-rule]").forEach(b=>{const on=!!actRules[b.dataset.toggleRule];b.classList.toggle("is-active",on);b.setAttribute("aria-pressed",on)})};
const colSingle=g=>{const grp=$('[data-rule="'+g+'"]',rulePanels);return grp?[...grp.querySelectorAll(".rr>.fi")].map(i=>i.value.trim()).filter(Boolean):[]};
const colRename=()=>{const grp=$('[data-rule="rename"]',rulePanels);return grp?[...grp.querySelectorAll(".rr .dr")].map(d=>{const ins=d.querySelectorAll(".fi");return{from:(ins[0]&&ins[0].value.trim())||"",to:(ins[1]&&ins[1].value)||""}}).filter(p=>p.from):[]};
const colRules=()=>({keep:actRules.keep?colSingle("keep"):[],exclude:actRules.exclude?colSingle("exclude"):[],sort:actRules.sort?colSingle("sort"):[],deleteName:actRules.deleteName?colSingle("deleteName"):[],rename:actRules.rename?colRename():[]});

const renderPanels=preset=>{
  if(!rulePanels)return;const sv=preset||{};rulePanels.innerHTML="";
  RULES.forEach(m=>{if(!actRules[m.key])return;const fg=document.createElement("div");fg.className="fg";fg.dataset.rule=m.key;const fl=document.createElement("span");fl.className="fl";fl.textContent=m.label;const rs=document.createElement("div");rs.className="rs";const v=sv[m.key],list=(Array.isArray(v)&&v.length)?v:(m.rn?[{from:"",to:""}]:[""]);list.forEach((x,i)=>rs.append(mkRow(m,x,!i)));fg.append(fl,rs);rulePanels.append(fg)});
  syncTabs();
};

const toggleRule=k=>{const m=metaOf(k);if(!m)return;const snap={keep:colSingle("keep"),exclude:colSingle("exclude"),sort:colSingle("sort"),deleteName:colSingle("deleteName"),rename:colRename()};if(actRules[k]){delete actRules[k];snap[k]=null;toast("已关闭「"+m.label+"」")}else{actRules[k]=1;toast("已开启「"+m.label+"」")}renderPanels(snap);trigPreview()};

const getNodeProto=n=>{
  if(n&&typeof n==="object"){
    if(n.protocol&&String(n.protocol).trim())return String(n.protocol).trim().toUpperCase();
    const raw=String(n.raw||"");
    const idx=raw.indexOf("://");
    if(idx>0)return raw.slice(0,idx).trim().toUpperCase();
  }
  if(typeof n==="string"){
    const idx=n.indexOf("://");
    if(idx>0)return n.slice(0,idx).trim().toUpperCase();
  }
  return"UNKNOWN";
};

const renderPreview=ns=>{
  const a=Array.isArray(ns)?ns:[];previewCount.textContent=a.length+" 个节点";
  if(!a.length){previewBody.innerHTML='<p class="pe">暂无预览节点，拉取订阅后将在此向下展开显示。</p>';return}
  const ul=document.createElement("ul");ul.className="plist";
  a.forEach(n=>{
    const li=document.createElement("li");li.className="pitem";
    const title=document.createElement("div");title.className="ptitle";
    title.textContent=typeof n==="string"?n:(n.name||n.raw||"");
    const proto=document.createElement("div");proto.className="pproto";
    proto.textContent=getNodeProto(n);
    li.append(title,proto);ul.append(li);
  });
  previewBody.innerHTML="";previewBody.append(ul);
};

const trigPreview=()=>{if(!rawNodes.length)return;clearTimeout(pTimer);pTimer=setTimeout(()=>post(API.preview,{nodes:rawNodes,rules:colRules()}).then(d=>{if(d&&Array.isArray(d.nodes))renderPreview(d.nodes)}).catch(e=>toast(withPrefix("预览失败",e,"规则解析异常"))),100)};

const resetForm=it=>{
  edId=(it&&it.id)||"";remarkInput.value=(it&&it.remark)||"";urlInput.value=(it&&it.url)||"";
  const r=(it&&it.rules)||{};actRules={};RULES.forEach(m=>{if(Array.isArray(r[m.key])&&r[m.key].length)actRules[m.key]=1});
  renderPanels(r);rawNodes=((it&&it.url&&rawCache[it.url])||[]).slice();
  if(rawNodes.length){renderPreview(rawNodes);trigPreview()}else renderPreview([]);
};

const copyText=txt=>{
  if(!txt){toast("订阅链接为空，无法复制");return}
  const ok=()=>toast("已复制订阅链接"),fb=()=>{const ta=document.createElement("textarea");ta.value=txt;ta.style.cssText="position:fixed;opacity:0";document.body.append(ta);ta.select();try{toast(document.execCommand("copy")?"已复制订阅链接":"复制失败，请手动复制")}catch(_){toast("当前环境不支持自动复制")}ta.remove()};
  navigator.clipboard&&navigator.clipboard.writeText?navigator.clipboard.writeText(txt).then(ok,fb):fb();
};

const applyMeta=(id,url,d)=>{const txt=(d&&(d.statusText||fmtHdr(d.userinfo)))||"";if(!txt)return;if(id)stText[id]=txt;if(url)stText[url]=txt};

const persistOrder=ordered=>{
  itemsCache=ordered.slice();
  writeSavedOrder(itemsCache);
  renderList(itemsCache);
  const ids=ordered.map(x=>x.id).filter(Boolean);
  post(API.save,{reorder:1,order:ids}).then(d=>{
    if(Array.isArray(d.items)&&d.items.length){
      const merged=applySavedOrder(d.items);
      if(merged.length===ordered.length){itemsCache=merged;renderList(itemsCache)}
    }
    toast("已保存分组排序");
  }).catch(e=>{
    toast(withPrefix("排序同步失败",e,"已保存在本地"));
  });
};

const attachCardDrag=(card,origIdx)=>{
  let holdTimer=0,autoScrollTimer=0,sy=0,lastY=0,ready=0,dragging=0,baseTop=0,stepH=0,targetIdx=origIdx;
  const clearHold=()=>{clearTimeout(holdTimer);holdTimer=0};
  const stopScroll=()=>{clearInterval(autoScrollTimer);autoScrollTimer=0};

  const resetShifts=()=>{
    [...subContent.querySelectorAll(".sub-card")].forEach(c=>{
      c.classList.remove("is-shifted");
      c.style.removeProperty("--sy");
    });
  };

  const applyShifts=nextIdx=>{
    const cards=[...subContent.querySelectorAll(".sub-card")];
    cards.forEach((c,i)=>{
      if(c===card)return;
      let shift=0;
      if(origIdx<nextIdx&&i>origIdx&&i<=nextIdx)shift=-stepH;
      else if(origIdx>nextIdx&&i>=nextIdx&&i<origIdx)shift=stepH;
      if(shift){
        c.classList.add("is-shifted");
        c.style.setProperty("--sy",shift+"px");
      }else{
        c.classList.remove("is-shifted");
        c.style.removeProperty("--sy");
      }
    });
  };

  const calcTarget=centerY=>{
    const cards=[...subContent.querySelectorAll(".sub-card")];
    if(!cards.length)return origIdx;
    let best=origIdx;
    for(let i=0;i<cards.length;i++){
      if(i===origIdx)continue;
      const r=cards[i].getBoundingClientRect();
      const mid=r.top+r.height/2;
      if(origIdx<i&&centerY>mid-6)best=Math.max(best,i);
      if(origIdx>i&&centerY<mid+6)best=Math.min(best,i);
    }
    return best;
  };

  const cleanup=()=>{
    clearHold();stopScroll();resetShifts();
    card.classList.remove("is-drag-ready","is-dragging");
    card.style.removeProperty("--dy");
    ready=0;dragging=0;setTimeout(()=>{dragLock=0},60);
  };

  const stepDrag=(clientY,ev)=>{
    lastY=clientY;
    const dy=clientY-sy;
    if(!dragging){
      if(Math.abs(dy)>10){clearHold();if(!ready){detach();return}}
      if(!ready)return;
      dragging=1;dragLock=1;
      const cards=[...subContent.querySelectorAll(".sub-card")];
      const rect=card.getBoundingClientRect();
      baseTop=rect.top;
      if(cards.length>1){
        const r0=cards[0].getBoundingClientRect(),r1=cards[1].getBoundingClientRect();
        stepH=Math.max(rect.height+12,Math.abs(r1.top-r0.top));
      }else stepH=rect.height+12;
      targetIdx=origIdx;
      card.classList.remove("is-drag-ready");
      card.classList.add("is-dragging");
    }
    if(ev&&ev.cancelable)ev.preventDefault();
    card.style.setProperty("--dy",dy+"px");
    const nextIdx=calcTarget(baseTop+dy+card.offsetHeight/2);
    if(nextIdx!==targetIdx){
      targetIdx=nextIdx;
      applyShifts(targetIdx);
    }

    stopScroll();
    const edge=72,vh=window.innerHeight||800;
    if(clientY<edge&&scrollY>0){
      autoScrollTimer=setInterval(()=>{
        if(scrollY<=0){stopScroll();return}
        scrollBy(0,-8);baseTop-=8;
        const nIdx=calcTarget(baseTop+(lastY-sy)+card.offsetHeight/2);
        if(nIdx!==targetIdx){targetIdx=nIdx;applyShifts(targetIdx)}
      },16);
    }else if(clientY>vh-edge){
      autoScrollTimer=setInterval(()=>{
        const prev=scrollY;scrollBy(0,8);
        if(scrollY===prev){stopScroll();return}
        baseTop+=scrollY-prev;
        const nIdx=calcTarget(baseTop+(lastY-sy)+card.offsetHeight/2);
        if(nIdx!==targetIdx){targetIdx=nIdx;applyShifts(targetIdx)}
      },16);
    }
  };

  const onMove=e=>{const pt=e.touches?e.touches[0]:e;if(pt)stepDrag(pt.clientY,e)};

  const onEnd=()=>{
    detach();
    if(dragging&&targetIdx!==origIdx){
      const next=itemsCache.slice();
      const [moved]=next.splice(origIdx,1);
      next.splice(targetIdx,0,moved);
      cleanup();
      persistOrder(next);
    }else{
      cleanup();
      if(dragging)renderList(itemsCache);
    }
  };

  const detach=()=>{
    clearHold();stopScroll();
    window.removeEventListener("pointermove",onMove);window.removeEventListener("pointerup",onEnd);window.removeEventListener("pointercancel",onEnd);
    window.removeEventListener("touchmove",onMove);window.removeEventListener("touchend",onEnd);window.removeEventListener("touchcancel",onEnd);
  };

  const startHold=e=>{
    if(e.target.closest("button"))return;
    if(e.pointerType==="mouse"&&e.button!==0)return;
    const pt=e.touches?e.touches[0]:e;
    if(!pt)return;
    sy=lastY=pt.clientY;ready=0;dragging=0;targetIdx=origIdx;
    clearHold();
    holdTimer=setTimeout(()=>{ready=1;dragLock=1;card.classList.add("is-drag-ready");if(navigator.vibrate)try{navigator.vibrate(18)}catch(_){}},360);
    window.addEventListener("pointermove",onMove,{passive:false});window.addEventListener("pointerup",onEnd);window.addEventListener("pointercancel",onEnd);
    window.addEventListener("touchmove",onMove,{passive:false});window.addEventListener("touchend",onEnd,{passive:true});window.addEventListener("touchcancel",onEnd,{passive:true});
  };

  card.addEventListener("pointerdown",startHold);
  card.addEventListener("touchstart",startHold,{passive:true});
};

const renderList=items=>{
  const list=Array.isArray(items)?items:[];itemsCache=list.slice();
  if(!list.length){subContent.innerHTML='<p class="sub-empty">暂无订阅分组，点击右上角加号添加。</p>';return}
  subContent.innerHTML="";
  list.forEach((it,idx)=>{
    const card=document.createElement("div");card.className="sub-card";card.dataset.idx=idx;
    const top=document.createElement("div");top.className="sub-top";
    const name=document.createElement("div");name.className="sub-name";name.textContent=it.remark||it.id;
    const acts=document.createElement("div");acts.className="sub-acts";

    const cp=mkBtn("ibtn ibtn--copy","复制订阅链接",SVG.copy,0);
    cp.addEventListener("click",e=>{if(dragLock){e.preventDefault();return}copyText(it.subUrl||(BASE_URL+"/sub/"+it.id))});

    const dl=mkBtn("ibtn ibtn--del","删除订阅分组",SVG.del,0);
    dl.addEventListener("click",e=>{if(dragLock){e.preventDefault();return}post(API.del,{id:it.id}).then(d=>{delete errMap[it.id];delete errMap[it.url];delete stText[it.id];delete stText[it.url];const next=Array.isArray(d.items)?d.items:itemsCache.filter(x=>x!==it);writeSavedOrder(next);renderList(next);toast("已删除分组")}).catch(err=>toast(withPrefix("删除失败",err,"无法删除分组")))});

    const ed=mkBtn("ibtn ibtn--edit","编辑订阅分组",SVG.edit,0);
    ed.addEventListener("click",e=>{if(dragLock){e.preventDefault();return}resetForm(it);showPage(1)});

    acts.append(cp,dl,ed);top.append(name,acts);card.append(top);
    const bot=document.createElement("div");bot.className="sub-bottom";
    const err=errMap[it.id]||errMap[it.url]||"",meta=err?"":(stText[it.id]||stText[it.url]||"");
    if(err||meta){const el=document.createElement("div");el.className=err?"sub-err":"sub-meta";el.textContent=err||meta;bot.append(el)}
    card.append(bot);attachCardDrag(card,idx);subContent.append(card);
  });
};

const prefetch=items=>(Array.isArray(items)?items:[]).forEach(it=>{
  if(!it||!it.url)return;
  post(API.pull,{url:it.url,rules:it.rules||{}}).then(d=>{rawCache[it.url]=(Array.isArray(d.rawNodes)?d.rawNodes:[]).slice();applyMeta(it.id,it.url,d);delete errMap[it.id];delete errMap[it.url];if(!isEd)renderList(itemsCache)}).catch(e=>{errMap[it.id]=withPrefix("流量获取失败",e,"订阅拉取异常");if(!isEd)renderList(itemsCache)});
});

const checkUrl=raw=>{const u=String(raw||"").trim();if(!u){toast("请先填写订阅链接");return""}try{const p=new URL(u);if(p.protocol!=="http:"&&p.protocol!=="https:"){toast("订阅链接需以 http:// 或 https:// 开头");return""}}catch(_){toast("订阅链接格式无效，请检查后重试");return""}return u};

const pullSub=()=>{const u=checkUrl(urlInput.value);if(!u)return;toast("正在拉取订阅...");post(API.pull,{url:u,rules:colRules()}).then(d=>{const r=Array.isArray(d.rawNodes)?d.rawNodes:[];rawCache[u]=r.slice();rawNodes=r.slice();applyMeta(edId,u,d);renderPreview(Array.isArray(d.nodes)?d.nodes:rawNodes);toast("已获取 "+rawNodes.length+" 个节点")}).catch(e=>toast(withPrefix("拉取失败",e,"无法读取订阅源")))};

const saveSub=()=>{const u=checkUrl(urlInput.value);if(!u)return;const rem=remarkInput.value.trim()||"未命名订阅";post(API.save,{id:edId,remark:rem,url:u,rules:colRules()}).then(d=>{edId=d.id||edId;if(stText[u]&&d.id)stText[d.id]=stText[u];const next=applySavedOrder(d.items||[]);renderList(next);toast("已保存配置");showPage(0)}).catch(e=>toast(withPrefix("保存失败",e,"配置写入异常")))};

const loadList=()=>fetch(API.list,{method:"GET",cache:"no-store"}).then(parseRes).then(d=>{const rawList=Array.isArray(d.items)?d.items:(d.items&&typeof d.items==="object"?Object.values(d.items):[]);const list=applySavedOrder(rawList);renderList(list);prefetch(list)}).catch(e=>toast(withPrefix("加载列表失败",e,"无法读取订阅分组")));

const mq=matchMedia("(prefers-color-scheme: dark)"),syncTheme=()=>{if(tm)tm.setAttribute("content",mq.matches?"#121215":"#F1F1F1")};
syncTheme();mq.addEventListener?mq.addEventListener("change",syncTheme):mq.addListener&&mq.addListener(syncTheme);

["gesturestart","gesturechange","gestureend"].forEach(e=>document.addEventListener(e,ev=>ev.preventDefault(),{passive:false}));
let lastT=0;document.addEventListener("touchend",e=>{const n=Date.now();if(n-lastT<=300)e.preventDefault();lastT=n},{passive:false});

pulse(openBtn,()=>{resetForm(null);showPage(1)});
pulse(pullBtn,pullSub);
pulse(saveBtn,saveSub);

if(ruleTabs){
  ruleTabs.addEventListener("pointerdown",e=>{const t=e.target.closest("[data-toggle-rule]");if(t&&!(e.pointerType==="mouse"&&e.button))t.classList.add("is-pressed")});
  ["pointerup","pointercancel","pointerleave"].forEach(ev=>ruleTabs.addEventListener(ev,()=>ruleTabs.querySelectorAll(".is-pressed").forEach(el=>el.classList.remove("is-pressed"))));
  ruleTabs.addEventListener("click",e=>{const t=e.target.closest("[data-toggle-rule]");if(t)toggleRule(t.dataset.toggleRule)});
}

if(rulesCard){
  rulesCard.addEventListener("click",e=>{
    const addT=e.target.closest("[data-add]");
    if(addT){const grp=addT.closest(".fg"),st=grp&&$(".rs",grp),m=grp&&metaOf(grp.dataset.rule);if(st&&m){st.append(mkRow(m,m.rn?{from:"",to:""}:"",0));trigPreview()}return}
    const delT=e.target.closest("[data-del]");
    if(delT&&delT.closest(".rr")){delT.closest(".rr").remove();trigPreview()}
  });
  rulesCard.addEventListener("input",trigPreview);
}

let sx=0,sy=0,tr=0,sw=0;
document.addEventListener("touchstart",e=>{if(!isEd||!e.touches||!e.touches.length)return;const tx=e.touches[0].clientX;if(tx<=40){sx=tx;sy=e.touches[0].clientY;tr=1;sw=0}},{passive:true});
document.addEventListener("touchmove",e=>{if(!tr||!e.touches||!e.touches.length)return;const dx=e.touches[0].clientX-sx,dy=e.touches[0].clientY-sy;if(!sw){if(Math.abs(dx)>8&&Math.abs(dx)>Math.abs(dy)&&dx>0){sw=1;editorPage.classList.add("is-dragging")}else if(Math.abs(dy)>10){tr=0;return}}if(sw){e.preventDefault();editorPage.style.transform="translateX("+Math.max(0,dx)+"px)"}},{passive:false});
const endSw=e=>{if(!tr)return;const dx=(sw&&e.changedTouches&&e.changedTouches.length)?(e.changedTouches[0].clientX-sx):0;tr=0;if(sw){if(dx>75)showPage(0);else{editorPage.classList.remove("is-dragging");editorPage.style.transform=""}}sw=0};
document.addEventListener("touchend",endSw,{passive:true});
document.addEventListener("touchcancel",endSw,{passive:true});

loadList();
})();
</script>
</body>
</html>`;

const html = HTML_HEAD + HTML_STYLE + HTML_BODY + HTML_SCRIPT;

export default async function (ctx) {
  return ctx.respond({
    status: 200,
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": "no-cache"
    },
    body: html
  });
}
