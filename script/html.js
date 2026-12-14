<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,minimum-scale=1,maximum-scale=1,user-scalable=no,viewport-fit=cover">
<meta name="color-scheme" content="light dark">
<meta id="tm" name="theme-color" content="#F2F2F7">
<meta name="apple-mobile-web-app-title" content="订阅管理">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-status-bar-style" content="default">
<title>订阅管理</title>
<link rel="apple-touch-icon" href="https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/d5/26/32/d52632c1-f33e-504b-8701-d0c34d5cc3b4/AppIcon-0-0-1x_U007epad-0-1-85-220.png/512x512bb.png">
<link rel="icon" href="https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/d5/26/32/d52632c1-f33e-504b-8701-d0c34d5cc3b4/AppIcon-0-0-1x_U007epad-0-1-85-220.png/512x512bb.png">
<style>
:root{--bg:#F2F2F7;--title:#000;--sub:#6c6c70;--card:#fff;--input:#f2f2f7;--sep:rgba(60,60,67,.12);--accent:#7339DB;--accent-soft:rgba(115,57,219,.14);--danger:#FF3B30;--danger-soft:rgba(255,59,48,.12);--ok:#8347E5;--ok-soft:rgba(131,71,229,.15)}
@media(prefers-color-scheme:dark){:root{--bg:#000;--title:#fff;--sub:#8e8e93;--card:#1c1c1e;--input:#2c2c2e;--sep:rgba(255,255,255,.12);--accent:#A26BFF;--accent-soft:rgba(162,107,255,.22);--danger:#FF453A;--danger-soft:rgba(255,69,58,.18);--ok:#B488FF;--ok-soft:rgba(180,136,205,.2)}}
html{min-height:100%;touch-action:pan-y;scrollbar-width:none;-ms-overflow-style:none}
body{margin:0;min-height:100vh;width:100%;background:var(--bg);color:var(--title);font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","PingFang SC","Helvetica Neue",sans-serif;touch-action:pan-y;-webkit-tap-highlight-color:transparent;user-select:none;-webkit-user-select:none;scrollbar-width:none;-ms-overflow-style:none}
html::-webkit-scrollbar,body::-webkit-scrollbar{display:none;width:0;height:0}
main{min-height:100vh;width:100%;box-sizing:border-box;padding:calc(env(safe-area-inset-top, 0px) + 18px) 16px 40px;overflow-x:hidden}
.page-header{display:flex;align-items:center;justify-content:space-between;gap:12px;min-height:36px;padding:4px 2px 14px}
.page-header.is-hidden{display:none}
.page-title{margin:0;font-size:20px;line-height:24px;font-weight:700;letter-spacing:-.02em;color:var(--title)}
.top-add-btn{width:36px;height:36px;border:0;border-radius:999px;background:var(--card);color:var(--accent);box-shadow:0 1px 3px rgba(0,0,0,.08);display:inline-flex;align-items:center;justify-content:center;cursor:pointer;flex-shrink:0;transition:transform .14s ease}
.top-add-btn:active{transform:scale(.92)}
.top-add-btn svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}
.editor-panel{display:none;will-change:transform,opacity;animation:panelIn .18s ease}
.editor-panel.is-open{display:block}
.editor-panel.is-dragging{animation:none;transition:none}
.editor-panel.is-settling{animation:none;transition:transform .24s cubic-bezier(.22,1,.36,1),opacity .24s cubic-bezier(.22,1,.36,1)}
.subscribe-list-section.is-hidden{display:none}
@keyframes panelIn{from{opacity:.3;transform:translateY(5px)}to{opacity:1;transform:translateY(0)}}
.app-group{background:var(--card);border-radius:16px;overflow:hidden;margin-bottom:14px;box-shadow:0 1px 2px rgba(0,0,0,.04)}
.app-group-head{display:flex;align-items:center;justify-content:space-between;padding:12px 16px;border-bottom:1px solid var(--sep)}
.app-group-title{margin:0;font-size:15px;font-weight:600;color:var(--title)}
.app-pill{font-size:11px;font-weight:600;padding:3px 9px;border-radius:999px;background:var(--accent-soft);color:var(--accent)}
.app-row{padding:11px 16px}
.app-row label{display:block;font-size:12px;font-weight:500;color:var(--sub);margin-bottom:6px}
.app-input{width:100%;height:36px;box-sizing:border-box;border:0;border-radius:10px;background:var(--input);color:var(--title);font-size:14px;padding:0 12px;outline:none;user-select:text;-webkit-user-select:text}
.app-input:focus{box-shadow:0 0 0 2px var(--accent-soft)}
.split-row{display:flex;align-items:flex-end;gap:10px}
.split-col{flex:1;min-width:0}
.rename-item-block{margin-bottom:10px}
.rename-item-block:last-child{margin-bottom:0}
.rename-side-btn{width:36px;height:36px;padding:0;border:0;border-radius:10px;display:inline-flex;align-items:center;justify-content:center;cursor:pointer;flex-shrink:0;transition:transform .14s ease}
.rename-side-btn:active{transform:scale(.92)}
.rename-side-btn svg{width:17px;height:17px;fill:none;stroke:currentColor;stroke-width:2.1;stroke-linecap:round;stroke-linejoin:round}
.rename-add-btn{background:var(--accent-soft);color:var(--accent)}
.rename-del-btn{background:var(--danger-soft);color:var(--danger)}
.action-right-bar{display:flex;justify-content:flex-end;gap:10px;margin-bottom:14px}
.btn-uniform{width:84px;height:38px;padding:0;border:0;border-radius:11px;font-size:14px;font-weight:600;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;transition:transform .14s ease,opacity .16s ease}
.btn-uniform:active{transform:scale(.96);opacity:.88}
.btn-purple{background:var(--accent);color:#fff}
.btn-gray{background:var(--card);color:var(--sub);box-shadow:0 1px 2px rgba(0,0,0,.04)}
.node-full-list{display:flex;flex-direction:column}
.node-cell{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:11px 16px;font-size:13px}
.node-main{color:var(--title);font-weight:500;word-break:break-all;user-select:text;-webkit-user-select:text}
.node-tag{font-size:11px;color:var(--sub);flex-shrink:0}
.sub-group-card{background:var(--card);border:1px solid var(--sep);border-radius:18px;padding:15px 16px;margin-bottom:12px;box-shadow:0 4px 14px rgba(0,0,0,.045);transition:transform .16s ease,box-shadow .16s ease}
.sub-group-card:active{transform:scale(.99);box-shadow:0 2px 8px rgba(0,0,0,.04)}
.sub-card-main{display:flex;align-items:center;justify-content:space-between;gap:12px}
.sub-name{margin:0;font-size:16.5px;line-height:22px;font-weight:700;letter-spacing:-.015em;color:var(--title);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;min-width:0;flex:1}
.sub-card-actions{display:flex;align-items:center;gap:7px;flex-shrink:0}
.icon-act-btn{width:34px;height:34px;padding:0;border:0;border-radius:11px;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;transition:transform .14s ease,filter .14s ease}
.icon-act-btn:active{transform:scale(.92);filter:brightness(.94)}
.icon-act-btn svg{width:16px;height:16px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.btn-copy-sub{background:var(--ok-soft);color:var(--ok)}
.btn-del-sub{background:var(--danger-soft);color:var(--danger)}
.btn-edit-sub{background:var(--accent-soft);color:var(--accent)}
.sub-card-traffic{margin-top:8px;font-size:12px;line-height:18px;font-weight:500;color:var(--sub);letter-spacing:.005em;word-break:break-word}
.sub-card-status{margin-top:5px;font-size:12px;line-height:18px;font-weight:500;word-break:break-word}
.sub-card-status.is-err{color:var(--danger)}
@media(prefers-color-scheme:dark){.sub-group-card{box-shadow:0 6px 18px rgba(0,0,0,.38)}}
@media(prefers-reduced-motion:reduce){.editor-panel,.editor-panel.is-settling,.sub-group-card,.btn-uniform,.top-add-btn,.icon-act-btn,.rename-side-btn{transition:none;animation:none}}
</style>
</head>
<body>
<main>
<header class="page-header" id="pageHeader">
<h1 class="page-title" id="pageTitle">订阅</h1>
<button type="button" class="top-add-btn" id="btnOpenAdd" aria-label="添加订阅分组"><svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg></button>
</header>

<section class="editor-panel" id="editorPanel" aria-label="订阅分组">
<div class="app-group">
<div class="app-group-head"><h2 class="app-group-title" id="formModeTitle">添加订阅分组</h2><span class="app-pill" id="rawCountBadge">0 节点</span></div>
<div class="app-row"><label for="subRemark">分组备注名称</label><input class="app-input" id="subRemark" type="text" placeholder="例如：XX机场"></div>
<div class="app-row"><label for="subUrl">添加订阅地址</label><input class="app-input" id="subUrl" type="url" placeholder="https://example.com/sub?token=..."></div>
</div>

<div class="action-right-bar">
<button class="btn-uniform btn-purple" id="btnFetch" type="button">拉取节点</button>
</div>

<div class="app-group">
<div class="app-group-head"><h2 class="app-group-title">节点处理</h2><span class="app-pill" id="outCountBadge">0 生效</span></div>
<div class="app-row"><label for="reInclude">节点保留</label><input class="app-input" id="reInclude" type="text" placeholder="例如：香港|HK|日本"></div>
<div class="app-row"><label for="reExclude">节点排除</label><input class="app-input" id="reExclude" type="text" placeholder="例如：到期|流量|倍率"></div>
<div class="app-row"><label for="reSort">节点排序</label><input class="app-input" id="reSort" type="text" placeholder="例如：香港>台湾>日本>韩国"></div>
<div class="app-row"><div id="stripRulesContainer"></div></div>
<div class="app-row"><div id="renameRulesContainer"></div></div>
</div>

<div class="action-right-bar">
<button class="btn-uniform btn-purple" id="btnSaveRule" type="button">保存</button>
<button class="btn-uniform btn-gray" id="btnCancelEdit" type="button">取消</button>
</div>

<div class="app-group">
<div class="app-group-head"><h2 class="app-group-title">节点预览</h2><span class="app-pill" id="previewCountBadge">0 节点</span></div>
<div class="node-full-list" id="nodeList"><div class="app-row"><span class="node-tag">暂无节点，请点击上方“拉取节点”获取。</span></div></div>
</div>
</section>

<section class="subscribe-list-section" id="subscribeListSection">
<div id="subCardsContainer"></div>
</section>
</main>

<script>
(()=>{
const $=id=>document.getElementById(id),tm=$("tm"),mq=matchMedia("(prefers-color-scheme: dark)"),syncTheme=()=>tm&&tm.setAttribute("content",mq.matches?"#000000":"#F2F2F7");
syncTheme();
mq.addEventListener?mq.addEventListener("change",syncTheme):mq.addListener&&mq.addListener(syncTheme);

const noZoom=e=>{if(e.touches&&e.touches.length>1)e.preventDefault()};
["touchstart","touchmove"].forEach(ev=>document.addEventListener(ev,noZoom,{passive:false}));
["gesturestart","gesturechange","gestureend"].forEach(ev=>document.addEventListener(ev,e=>e.preventDefault(),{passive:false}));
document.addEventListener("wheel",e=>{if(e.ctrlKey||e.metaKey)e.preventDefault()},{passive:false});
let lastT=0;
document.addEventListener("touchend",e=>{const n=Date.now();if(n-lastT<=300)e.preventDefault();lastT=n},{passive:false});

const API="https://nodehub.dev/api/config",BASE="https://nodehub.dev/sub/";
let editId="",openEdit=false,groups={},nCache={},sCache={},tCache={},draftTr=null,draftUrl="",raw=[];
const hdr=$("pageHeader"),ttl=$("pageTitle"),panel=$("editorPanel"),listSec=$("subscribeListSection"),cards=$("subCardsContainer"),remIn=$("subRemark"),urlIn=$("subUrl"),incIn=$("reInclude"),excIn=$("reExclude"),srtIn=$("reSort"),stripBox=$("stripRulesContainer"),renBox=$("renameRulesContainer"),rawB=$("rawCountBadge"),outB=$("outCountBadge"),preB=$("previewCountBadge"),nList=$("nodeList"),modeT=$("formModeTitle");
const IC_ADD='<svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>',IC_CPY='<svg viewBox="0 0 24 24"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>',IC_OK='<svg viewBox="0 0 24 24"><path d="M20 6L9 17l-5-5"/></svg>',IC_DEL='<svg viewBox="0 0 24 24"><path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6M10 11v6M14 11v6"/></svg>',IC_EDT='<svg viewBox="0 0 24 24"><path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>';

const api=(method,body)=>{const o={method,cache:"no-store",headers:{"Content-Type":"application/json; charset=utf-8"}};if(body!==undefined)o.body=JSON.stringify(body);return fetch(API,o).then(r=>r.text().then(t=>{let d=null;try{d=JSON.parse(t)}catch{}if(!r.ok)throw new Error(d&&d.message||"HTTP "+r.status);return d||{}}))};
const esc=s=>String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
const escRe=s=>String(s).replace(/[.*+?^${}()|[\]\\]/g,"\\$&");
const fbCopy=(txt,cb)=>{try{const a=document.createElement("textarea");a.value=txt;a.style.cssText="position:fixed;opacity:0";document.body.appendChild(a);a.select();document.execCommand("copy");document.body.removeChild(a);cb(true)}catch{cb(false)}};
const copy=(txt,cb)=>navigator.clipboard&&navigator.clipboard.writeText?navigator.clipboard.writeText(txt).then(()=>cb(true)).catch(()=>fbCopy(txt,cb)):fbCopy(txt,cb);

const srcKey=u=>{
  const s=String(u||"").trim();
  let h1=0x811c9dc5,h2=0x01000193;
  for(let i=0;i<s.length;i++){const c=s.charCodeAt(i);h1^=c;h1=Math.imul(h1,0x01000193)>>>0;h2^=c+i*31;h2=Math.imul(h2,0x85ebca6b)>>>0}
  const hex=(h1.toString(16).padStart(8,"0")+h2.toString(16).padStart(8,"0")).slice(0,12);
  let tag="";
  try{tag=new URL(s).hostname.replace(/^www\./i,"").split(".")[0].toLowerCase().replace(/[^a-z0-9]/g,"").slice(0,8)}catch{}
  return(tag?tag+"-":"")+hex.slice(0,4)+"-"+hex.slice(4,8)+"-"+hex.slice(8,12);
};

const normUnit=txt=>{
  const s=String(txt||"").trim(),m=s.match(/^([0-9.]+)\s*([KMGTP]?i?B)$/i);
  if(!m)return s;
  let v=parseFloat(m[1]);if(!isFinite(v))return s;
  const u=m[2].toUpperCase();
  let gb=u.startsWith("P")?v*1024*1024:u.startsWith("T")?v*1024:u.startsWith("G")?v:u.startsWith("M")?v/1024:u.startsWith("K")?v/(1024*1024):v/(1024*1024*1024);
  return gb>=1024?(gb/1024).toFixed(2)+"TB":gb.toFixed(2)+"GB";
};
const fmtTr=t=>{if(!t)return"";const tot=normUnit(t.totalText),rem=normUnit(t.remainText),c=tot&&rem?tot+" / "+rem:tot||rem||"",e=t.expireText||"长期";return c?c+" · "+e:e};
const mkRe=(p,f)=>{const r=String(p||"").trim();return r?new RegExp(r,f||""):null};
const mkStrip=p=>{const r=String(p||"").trim();if(!r)return null;try{return new RegExp(r,"g")}catch{return new RegExp(escRe(r),"g")}};
const sortKeys=s=>String(s||"").split(/[>|/,\uFF0C\r\n]+/).map(x=>x.trim()).filter(Boolean);
const rankOf=(n,k)=>{if(!k||!k.length)return 0;const t=String(n||"");for(let i=0;i<k.length;i++)if(t.includes(k[i]))return i;return k.length};
const sortBy=(arr,k,fn)=>!Array.isArray(arr)||!k||!k.length?Array.isArray(arr)?arr.slice():[]:arr.map((item,idx)=>({item,idx,r:rankOf(fn(item),k)})).sort((a,b)=>a.r-b.r||a.idx-b.idx).map(x=>x.item);

const normStrips=o=>{const a=Array.isArray(o&&o.strips)?o.strips.map(s=>String(s||"").trim()).filter(Boolean):[];return a.length?a:[""]};
const domStrips=()=>Array.from(stripBox.querySelectorAll(".strip-val")).map(i=>i.value.trim()).filter(Boolean);
function drawStrips(items){
  const list=Array.isArray(items)&&items.length?items:[""];
  stripBox.innerHTML=list.map((v,i)=>'<div class="rename-item-block strip-item-block" data-idx="'+i+'"><div class="split-row"><div class="split-col"><label for="stripVal_'+i+'">'+(i?"补充删除":"名称删除")+'</label><input class="app-input strip-val" id="stripVal_'+i+'" type="text" placeholder="例如：官网 或 \\s*\\[.*?\\]" value="'+esc(v||"")+'"></div>'+(i?'<button type="button" class="rename-side-btn rename-del-btn" data-del-strip="'+i+'" aria-label="删除此条删除规则">'+IC_DEL+'</button>':'<button type="button" class="rename-side-btn rename-add-btn" id="btnAddStrip" aria-label="新增删除规则">'+IC_ADD+'</button>')+"</div></div>").join("");
  stripBox.querySelectorAll("input").forEach(el=>el.addEventListener("input",runNodes));
}

const normRenames=o=>{const a=Array.isArray(o&&o.renames)?o.renames.map(r=>({from:String(r&&r.from||"").trim(),to:r&&r.to!==undefined?String(r.to):""})):[];return a.length?a:[{from:"",to:""}]};
const domRenames=()=>Array.from(renBox.querySelectorAll(".rename-item-block")).map(b=>({from:b.querySelector(".ren-from").value.trim(),to:b.querySelector(".ren-to").value}));
function drawRenames(items){
  const list=Array.isArray(items)&&items.length?items:[{from:"",to:""}];
  renBox.innerHTML=list.map((it,i)=>'<div class="rename-item-block" data-idx="'+i+'"><div class="split-row"><div class="split-col"><label for="renFrom_'+i+'">匹配原始</label><input class="app-input ren-from" id="renFrom_'+i+'" type="text" placeholder="例如：香港" value="'+esc(it.from||"")+'"></div><div class="split-col"><label for="renTo_'+i+'">新的名字</label><input class="app-input ren-to" id="renTo_'+i+'" type="text" placeholder="例如：HK" value="'+esc(it.to||"")+'"></div>'+(i?'<button type="button" class="rename-side-btn rename-del-btn" data-del-ren="'+i+'" aria-label="删除改名规则">'+IC_DEL+'</button>':'<button type="button" class="rename-side-btn rename-add-btn" id="btnAddRename" aria-label="新增改名规则">'+IC_ADD+'</button>')+"</div></div>").join("");
  renBox.querySelectorAll("input").forEach(el=>el.addEventListener("input",runNodes));
}

const buildRules=o=>({inc:mkRe(o.include,""),exc:mkRe(o.exclude,""),strips:normStrips(o).map(mkStrip).filter(Boolean),renames:normRenames(o).map(r=>({re:mkRe(r.from,"g"),to:r.to})),sortKeys:sortKeys(o.sort)});
const getRules=()=>buildRules({include:incIn.value,exclude:excIn.value,strips:domStrips(),renames:domRenames(),sort:srtIn.value});
const mapName=(orig,r)=>{if(r.inc&&!r.inc.test(orig)||r.exc&&r.exc.test(orig))return null;let n=orig;r.strips.forEach(re=>{n=n.replace(re,"")});r.renames.forEach(x=>{if(x.re&&x.to!=="")n=n.replace(x.re,x.to)});return n.replace(/\s+/g," ").trim()||null};

function runNodes(){
  let r;try{r=getRules()}catch{return}
  const out=[];
  raw.forEach(it=>{const next=mapName(it.name,r);if(next)out.push({orig:it.name,next,changed:next!==it.name})});
  const sorted=sortBy(out,r.sortKeys,x=>x.next);
  rawB.textContent=raw.length+" 节点";outB.textContent=sorted.length+" 生效";preB.textContent=sorted.length+" 节点";
  if(!raw.length){nList.innerHTML='<div class="app-row"><span class="node-tag">暂无节点，请点击上方“拉取节点”获取。</span></div>';return}
  if(!sorted.length){nList.innerHTML='<div class="app-row"><span class="node-tag">当前规则过滤后无生效节点。</span></div>';return}
  nList.innerHTML=sorted.map(n=>'<div class="node-cell"><span class="node-main">'+esc(n.next)+'</span><span class="node-tag">'+(n.changed?"原："+esc(n.orig):"未改名")+"</span></div>").join("");
}

const resetPanelStyle=()=>{panel.classList.remove("is-dragging","is-settling");panel.style.transform="";panel.style.opacity=""};
const toList=()=>{openEdit=false;resetPanelStyle();panel.classList.remove("is-open");listSec.classList.remove("is-hidden");hdr.classList.remove("is-hidden");ttl.textContent="订阅";editId="";draftTr=null;draftUrl=""};
const toEditor=title=>{openEdit=true;resetPanelStyle();listSec.classList.add("is-hidden");hdr.classList.add("is-hidden");modeT.textContent=title;panel.classList.add("is-open");scrollTo(0,0)};
const openAdd=()=>{editId="";draftTr=null;draftUrl="";remIn.value=urlIn.value=incIn.value=excIn.value=srtIn.value="";drawStrips([""]);drawRenames([{from:"",to:""}]);raw=[];runNodes();toEditor("添加订阅分组")};
const openEditId=id=>{const g=groups[id];if(!g)return;editId=id;draftTr=tCache[id]||null;draftUrl=g.sourceUrl||"";remIn.value=g.remark||"";urlIn.value=g.sourceUrl||"";incIn.value=g.include||"";excIn.value=g.exclude||"";srtIn.value=g.sort||"";drawStrips(normStrips(g));drawRenames(normRenames(g));raw=Array.isArray(nCache[id])?nCache[id].slice():[];runNodes();toEditor("订阅分组")};

const renderList=obj=>{
  groups=obj||{};
  const ks=Object.keys(groups);
  if(!ks.length){cards.innerHTML="";return}
  cards.innerHTML=ks.map(id=>{
    const g=groups[id]||{},link=BASE+id,rem=g.remark||"未命名分组",st=sCache[id],tr=fmtTr(tCache[id]);
    return'<div class="sub-group-card" data-id="'+esc(id)+'"><div class="sub-card-main"><h2 class="sub-name">'+esc(rem)+'</h2><div class="sub-card-actions"><button type="button" class="icon-act-btn btn-copy-sub" data-copy="'+esc(link)+'" aria-label="复制订阅地址">'+IC_CPY+'</button><button type="button" class="icon-act-btn btn-del-sub" data-del="'+esc(id)+'" aria-label="删除">'+IC_DEL+'</button><button type="button" class="icon-act-btn btn-edit-sub" data-edit="'+esc(id)+'" aria-label="编辑">'+IC_EDT+"</button></div></div>"+(tr?'<div class="sub-card-traffic">'+esc(tr)+"</div>":"")+(st&&!st.ok?'<div class="sub-card-status is-err">请求失败：'+esc(st.msg)+"</div>":"")+"</div>";
  }).join("");
};

const fetchSub=u=>api("POST",{action:"fetch",url:u}).then(d=>{if(!d||!d.ok)throw new Error(d&&d.message||"拉取失败");return{nodes:Array.isArray(d.nodes)?d.nodes:[],traffic:d.traffic||null}});
const fetchAll=obj=>Object.keys(obj||{}).forEach(id=>{const g=obj[id];if(!g||!g.sourceUrl)return;fetchSub(g.sourceUrl).then(res=>{nCache[id]=res.nodes;if(res.traffic)tCache[id]=res.traffic;sCache[id]={ok:true};renderList(groups)}).catch(e=>{sCache[id]={ok:false,msg:e&&e.message||"网络错误"};renderList(groups)})});
const boot=()=>api("GET").then(d=>{const g=d&&d.groups&&typeof d.groups==="object"?d.groups:{};renderList(g);if(Object.keys(g).length)fetchAll(g)}).catch(()=>{});

let sx=0,sy=0,st=0,mode=0,settleTimer=0;
const finishSettle=cb=>{
  clearTimeout(settleTimer);
  panel.classList.remove("is-dragging");
  panel.classList.add("is-settling");
  settleTimer=setTimeout(()=>{resetPanelStyle();cb&&cb()},240);
};
document.addEventListener("touchstart",e=>{
  if(!openEdit||!e.touches||e.touches.length!==1)return;
  const t=e.touches[0];
  if(t.clientX<=44){clearTimeout(settleTimer);panel.classList.remove("is-settling");sx=t.clientX;sy=t.clientY;st=Date.now();mode=1}
  else mode=0;
},{passive:true});
document.addEventListener("touchmove",e=>{
  if(!mode||!openEdit||!e.touches||e.touches.length!==1)return;
  const t=e.touches[0],dx=t.clientX-sx,dy=t.clientY-sy;
  if(mode===1){
    if(Math.abs(dy)>14&&Math.abs(dy)>Math.abs(dx)*1.15){mode=0;return}
    if(dx>8&&Math.abs(dx)>Math.abs(dy)*1.2){mode=2;panel.classList.add("is-dragging")}
    else return;
  }
  if(mode===2){
    e.preventDefault();
    const x=Math.max(0,dx),w=innerWidth||375,op=Math.max(.35,1-x/w*.55);
    panel.style.transform="translate3d("+x+"px,0,0)";
    panel.style.opacity=op.toFixed(3);
  }
},{passive:false});
const endSwipe=e=>{
  if(!mode)return;
  const wasDrag=mode===2;mode=0;
  if(!wasDrag||!openEdit||!e.changedTouches||!e.changedTouches.length)return;
  const t=e.changedTouches[0],dx=Math.max(0,t.clientX-sx),dy=Math.abs(t.clientY-sy),dt=Math.max(1,Date.now()-st),vx=dx/dt,w=innerWidth||375;
  if((dx>w*.28||dx>88||vx>.55)&&dy<120){
    panel.style.transform="translate3d("+w+"px,0,0)";
    panel.style.opacity="0";
    finishSettle(toList);
  }else{
    panel.style.transform="translate3d(0,0,0)";
    panel.style.opacity="1";
    finishSettle();
  }
};
document.addEventListener("touchend",endSwipe,{passive:true});
document.addEventListener("touchcancel",endSwipe,{passive:true});

$("btnOpenAdd").addEventListener("click",openAdd);
$("btnCancelEdit").addEventListener("click",toList);
stripBox.addEventListener("click",e=>{if(e.target.closest("#btnAddStrip")){const a=Array.from(stripBox.querySelectorAll(".strip-val")).map(i=>i.value);a.push("");drawStrips(a);runNodes();return}const b=e.target.closest("[data-del-strip]");if(!b)return;const idx=+b.getAttribute("data-del-strip"),a=Array.from(stripBox.querySelectorAll(".strip-val")).map(i=>i.value);if(idx>=1&&idx<a.length){a.splice(idx,1);drawStrips(a);runNodes()}});
renBox.addEventListener("click",e=>{if(e.target.closest("#btnAddRename")){const a=domRenames();a.push({from:"",to:""});drawRenames(a);runNodes();return}const b=e.target.closest("[data-del-ren]");if(!b)return;const idx=+b.getAttribute("data-del-ren"),a=domRenames();if(idx>=1&&idx<a.length){a.splice(idx,1);drawRenames(a);runNodes()}});

cards.addEventListener("click",e=>{
  const ed=e.target.closest("[data-edit]");if(ed){openEditId(ed.getAttribute("data-edit"));return}
  const cp=e.target.closest("[data-copy]");if(cp){const l=cp.getAttribute("data-copy")||"";copy(l,ok=>{cp.innerHTML=ok?IC_OK:IC_CPY;setTimeout(()=>cp.innerHTML=IC_CPY,1400)});return}
  const dl=e.target.closest("[data-del]");if(dl){const id=dl.getAttribute("data-del");if(!id)return;api("DELETE",{id}).then(d=>{delete nCache[id];delete sCache[id];delete tCache[id];renderList(d.groups||{})})}
});

const fetchBtn=$("btnFetch");
fetchBtn.addEventListener("click",()=>{
  const u=(urlIn.value||"").trim();if(!u)return;
  fetchBtn.disabled=true;rawB.textContent=preB.textContent="拉取中...";nList.innerHTML='<div class="app-row"><span class="node-tag">正在拉取节点...</span></div>';
  fetchSub(u).then(res=>{
    raw=res.nodes;draftUrl=u;draftTr=res.traffic||null;
    if(editId){nCache[editId]=raw.slice();if(res.traffic)tCache[editId]=res.traffic}
    runNodes();
  }).catch(e=>{const m=e&&e.message||"网络错误";if(editId)sCache[editId]={ok:false,msg:m};rawB.textContent=preB.textContent="0 节点";outB.textContent="0 生效";nList.innerHTML='<div class="app-row"><span class="node-tag" style="color:var(--danger)">拉取失败：'+esc(m)+"</span></div>"}).finally(()=>{fetchBtn.disabled=false});
});

[incIn,excIn,srtIn].forEach(el=>el.addEventListener("input",runNodes));
$("btnSaveRule").addEventListener("click",()=>{
  const u=(urlIn.value||"").trim(),rm=(remIn.value||"").trim()||"未命名分组";if(!u)return;
  try{getRules()}catch{return}
  const strips=domStrips(),renames=domRenames(),reqId=srcKey(u),oldId=editId,grp={id:reqId,remark:rm,sourceUrl:u,include:incIn.value.trim(),exclude:excIn.value.trim(),strips,renames,sort:srtIn.value.trim(),updatedAt:new Date().toISOString()};
  const srcNodes=raw.length?raw.slice():Array.isArray(nCache[oldId])?nCache[oldId].slice():Array.isArray(nCache[reqId])?nCache[reqId].slice():[];
  const trFromDraft=draftTr&&(draftUrl===u||!draftUrl)?draftTr:(tCache[oldId]&&groups[oldId]&&groups[oldId].sourceUrl===u?tCache[oldId]:tCache[reqId]||null);
  api(oldId?"PUT":"POST",{group:grp,oldId:oldId||undefined}).then(d=>{
    const fin=d&&d.id||reqId;
    if(oldId&&oldId!==fin){delete nCache[oldId];delete sCache[oldId];delete tCache[oldId]}
    if(trFromDraft)tCache[fin]=trFromDraft;
    const next=d&&d.groups&&typeof d.groups==="object"?d.groups:Object.assign({},groups);
    if(oldId&&oldId!==fin)delete next[oldId];
    next[fin]=Object.assign({},grp,{id:fin});
    if(srcNodes.length){nCache[fin]=srcNodes;sCache[fin]={ok:true}}
    toList();renderList(next);
  });
});

drawStrips([""]);drawRenames([{from:"",to:""}]);toList();boot();
})();
</script>
</body>
</html>
