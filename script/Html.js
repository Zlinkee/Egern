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
:root{--bg:#F2F2F7;--title:#000;--sub:#6c6c70;--card:#fff;--input:#f2f2f7;--sep:rgba(60,60,67,.12);--hdr-line:rgba(0,0,0,.05);--accent:#7339DB;--accent-soft:rgba(115,57,219,.14);--danger:#FF3B30;--danger-soft:rgba(255,59,48,.12);--ok:#8347E5;--ok-soft:rgba(131,71,229,.15);--glass:rgba(242,242,247,.72);--glass-btn:rgba(255,255,255,.78)}
@media(prefers-color-scheme:dark){:root{--bg:#000;--title:#fff;--sub:#8e8e93;--card:#1c1c1e;--input:#2c2c2e;--sep:rgba(255,255,255,.12);--hdr-line:rgba(255,255,255,.06);--accent:#A26BFF;--accent-soft:rgba(162,107,255,.22);--danger:#FF453A;--danger-soft:rgba(255,69,58,.18);--ok:#B488FF;--ok-soft:rgba(180,136,255,.2);--glass:rgba(0,0,0,.68);--glass-btn:rgba(28,28,30,.78)}}
html{min-height:100%;touch-action:pan-y;scrollbar-width:none;-ms-overflow-style:none}
body{margin:0;min-height:100vh;width:100%;background:var(--bg);color:var(--title);font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","PingFang SC","Helvetica Neue",sans-serif;touch-action:pan-y;-webkit-tap-highlight-color:transparent;user-select:none;-webkit-user-select:none;scrollbar-width:none;-ms-overflow-style:none}
html::-webkit-scrollbar,body::-webkit-scrollbar{display:none;width:0;height:0}
main{min-height:100vh;width:100%;box-sizing:border-box;padding:calc(env(safe-area-inset-top, 0px) + 18px) 16px 40px}
.page-header{display:flex;align-items:center;justify-content:space-between;gap:12px;min-height:36px;padding:4px 2px 14px}
.page-header.is-editing{position:fixed;top:0;left:0;right:0;z-index:30;box-sizing:border-box;padding:calc(env(safe-area-inset-top, 0px) + 12px) 16px 12px;background:var(--glass);backdrop-filter:saturate(180%) blur(20px);-webkit-backdrop-filter:saturate(180%) blur(20px);border-bottom:1px solid var(--hdr-line)}
.page-header.is-editing .page-title{flex:1;text-align:center}
.header-side{display:inline-flex;align-items:center;justify-content:center;flex-shrink:0}
.header-spacer{width:52px;height:36px;flex-shrink:0;display:none}
.page-header.is-editing .header-spacer{display:inline-block}
.page-title{margin:0;font-size:20px;line-height:24px;font-weight:700;letter-spacing:-.02em;color:var(--title)}
.top-add-btn{width:36px;height:36px;border:0;border-radius:999px;background:var(--card);color:var(--accent);box-shadow:0 1px 3px rgba(0,0,0,.08);display:inline-flex;align-items:center;justify-content:center;cursor:pointer;flex-shrink:0;transition:transform .14s ease}
.top-add-btn:active{transform:scale(.92)}
.top-add-btn svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}
.top-back-btn{width:52px;height:36px;padding:0;border:0;border-radius:11px;background:var(--glass-btn);backdrop-filter:saturate(180%) blur(16px);-webkit-backdrop-filter:saturate(180%) blur(16px);color:var(--accent);box-shadow:0 1px 4px rgba(0,0,0,.08);display:none;align-items:center;justify-content:center;cursor:pointer;flex-shrink:0;transition:transform .14s ease}
.top-back-btn:active{transform:scale(.92)}
.top-back-btn svg{width:19px;height:19px;fill:none;stroke:currentColor;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}
.page-header.is-editing .top-back-btn{display:inline-flex}
.editor-panel{display:none;animation:panelIn .18s ease}
.editor-panel.is-open{display:block;padding-top:calc(env(safe-area-inset-top, 0px) + 54px)}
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
.sub-group-card{background:var(--card);border-radius:16px;padding:14px 16px;margin-bottom:12px;box-shadow:0 1px 3px rgba(0,0,0,.05)}
.sub-card-main{display:flex;align-items:center;justify-content:space-between;gap:12px}
.sub-name{margin:0;font-size:17px;line-height:22px;font-weight:700;color:var(--title);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;min-width:0;flex:1}
.sub-card-actions{display:flex;align-items:center;gap:6px;flex-shrink:0}
.icon-act-btn{width:34px;height:34px;padding:0;border:0;border-radius:10px;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;transition:transform .14s ease}
.icon-act-btn:active{transform:scale(.94)}
.icon-act-btn svg{width:16px;height:16px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.btn-copy-sub{background:var(--ok-soft);color:var(--ok)}
.btn-del-sub{background:var(--danger-soft);color:var(--danger)}
.btn-edit-sub{background:var(--accent);color:#fff}
.sub-card-traffic{margin-top:10px;font-size:12px;line-height:18px;font-weight:500;color:var(--sub);word-break:break-word}
.sub-card-status{margin-top:4px;font-size:12px;line-height:18px;font-weight:500;word-break:break-word}
.sub-card-status.is-err{color:var(--danger)}
@media(prefers-reduced-motion:reduce){.editor-panel,.sub-group-card,.btn-uniform,.top-add-btn,.top-back-btn,.icon-act-btn,.rename-side-btn{transition:none;animation:none}}
</style>
</head>
<body>
<main>
<header class="page-header" id="pageHeader">
<div class="header-side" id="headerLeftSide">
<button type="button" class="top-back-btn" id="btnTopBack" aria-label="返回"><svg viewBox="0 0 24 24"><path d="M15 18l-6-6 6-6"/></svg></button>
</div>
<h1 class="page-title" id="pageTitle">订阅</h1>
<div class="header-side" id="headerRightSide">
<button type="button" class="top-add-btn" id="btnOpenAdd" aria-label="添加订阅分组"><svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg></button>
<span class="header-spacer" aria-hidden="true"></span>
</div>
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
(()=>{const tm=document.getElementById("tm"),mq=window.matchMedia("(prefers-color-scheme: dark)"),syncTheme=()=>tm&&tm.setAttribute("content",mq.matches?"#000000":"#F2F2F7");syncTheme();mq.addEventListener?mq.addEventListener("change",syncTheme):mq.addListener&&mq.addListener(syncTheme);const blockZoom=e=>{if(e.touches&&e.touches.length>1)e.preventDefault()};document.addEventListener("touchstart",blockZoom,{passive:false});document.addEventListener("touchmove",blockZoom,{passive:false});["gesturestart","gesturechange","gestureend"].forEach(e=>document.addEventListener(e,x=>x.preventDefault(),{passive:false}));document.addEventListener("wheel",e=>{if(e.ctrlKey||e.metaKey)e.preventDefault()},{passive:false});let lastTouch=0;document.addEventListener("touchend",e=>{const n=Date.now();if(n-lastTouch<=300)e.preventDefault();lastTouch=n},{passive:false});const API_URL="https://nodehub.dev/api_config",SUB_BASE="https://nodehub.dev/";let editingId="",currentGroups={},nodesCache={},fetchStateCache={},trafficCache={},rawNodes=[];const $=id=>document.getElementById(id),pageHeader=$("pageHeader"),headerLeftSide=$("headerLeftSide"),pageTitle=$("pageTitle"),editorPanel=$("editorPanel"),subscribeListSection=$("subscribeListSection"),btnOpenAdd=$("btnOpenAdd"),btnTopBack=$("btnTopBack"),btnCancelEdit=$("btnCancelEdit"),subCardsContainer=$("subCardsContainer"),subRemark=$("subRemark"),subUrl=$("subUrl"),reInclude=$("reInclude"),reExclude=$("reExclude"),stripRulesContainer=$("stripRulesContainer"),renameRulesContainer=$("renameRulesContainer"),reSort=$("reSort"),rawCountBadge=$("rawCountBadge"),outCountBadge=$("outCountBadge"),previewCountBadge=$("previewCountBadge"),nodeList=$("nodeList"),formModeTitle=$("formModeTitle"),ICON_PLUS='<svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>',ICON_COPY='<svg viewBox="0 0 24 24"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>',ICON_CHECK='<svg viewBox="0 0 24 24"><path d="M20 6L9 17l-5-5"/></svg>',ICON_DEL='<svg viewBox="0 0 24 24"><path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6M10 11v6M14 11v6"/></svg>',ICON_EDIT='<svg viewBox="0 0 24 24"><path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>';
const reqApi=(method,body)=>{const o={method,cache:"no-store",headers:{"Content-Type":"application/json; charset=utf-8"}};if(body!==undefined)o.body=JSON.stringify(body);return fetch(API_URL,o).then(r=>r.text().then(t=>{let d=null;try{d=JSON.parse(t)}catch{}if(!r.ok)throw new Error((d&&d.message)||("HTTP "+r.status));return d||{}}))};
const esc=s=>String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
const escapeRegExp=s=>String(s).replace(/[.*+?^${}()|[\]\\]/g,"\\$&");
const fbCopy=(txt,cb)=>{try{const a=document.createElement("textarea");a.value=txt;a.style.cssText="position:fixed;opacity:0";document.body.appendChild(a);a.select();document.execCommand("copy");document.body.removeChild(a);cb(true)}catch{cb(false)}};
const copyText=(txt,cb)=>navigator.clipboard&&navigator.clipboard.writeText?navigator.clipboard.writeText(txt).then(()=>cb(true)).catch(()=>fbCopy(txt,cb)):fbCopy(txt,cb);
const genSourceKey=sourceUrl=>{
  const raw=String(sourceUrl||"").trim();
  let h1=0x811c9dc5,h2=0x01000193;
  for(let i=0;i<raw.length;i++){
    const c=raw.charCodeAt(i);
    h1^=c;h1=Math.imul(h1,0x01000193)>>>0;
    h2^=(c+i*31);h2=Math.imul(h2,0x85ebca6b)>>>0;
  }
  const hex=(h1.toString(16).padStart(8,"0")+h2.toString(16).padStart(8,"0")).slice(0,12);
  let hostTag="";
  try{
    const u=new URL(raw);
    hostTag=u.hostname.replace(/^www\./i,"").split(".")[0].toLowerCase().replace(/[^a-z0-9]/g,"").slice(0,8);
  }catch{}
  return (hostTag?(hostTag+"-"):"")+hex.slice(0,4)+"-"+hex.slice(4,8)+"-"+hex.slice(8,12);
};

const fmtTrafficText=tr=>{
  if(!tr)return"";
  const cap=(tr.totalText&&tr.remainText)?(tr.totalText+" / "+tr.remainText):(tr.totalText||tr.remainText||"");
  const exp=tr.expireText||"长期";
  return cap?(cap+" · "+exp):exp;
};

const makeRe=(pat,flags)=>{const r=String(pat||"").trim();return r?new RegExp(r,flags||""):null};
const makeStripMatcher=pat=>{const r=String(pat||"").trim();if(!r)return null;try{return new RegExp(r,"g")}catch{return new RegExp(escapeRegExp(r),"g")}};
const parseSortKeys=sortStr=>String(sortStr||"").split(/[>|/,\uFF0C\r\n]+/).map(s=>s.trim()).filter(Boolean);
const getSortRank=(name,keys)=>{if(!keys||!keys.length)return 0;const target=String(name||"");for(let i=0;i<keys.length;i++){if(target.includes(keys[i]))return i}return keys.length};
const sortByKeys=(list,keys,getName)=>{if(!Array.isArray(list)||!keys||!keys.length)return Array.isArray(list)?list.slice():[];return list.map((item,idx)=>({item,idx,rank:getSortRank(getName(item),keys)})).sort((a,b)=>a.rank!==b.rank?a.rank-b.rank:a.idx-b.idx).map(x=>x.item)};
const normalizeStrips=obj=>{if(!Array.isArray(obj&&obj.strips))return[""];const list=obj.strips.map(s=>String(s||"").trim()).filter(Boolean);return list.length?list:[""]};
const getStripInputsFromDom=()=>Array.from(stripRulesContainer.querySelectorAll(".strip-item-block")).map(b=>b.querySelector(".strip-val").value.trim()).filter(Boolean);
function renderStripRows(items){const list=Array.isArray(items)&&items.length?items:[""];stripRulesContainer.innerHTML=list.map((val,idx)=>'<div class="rename-item-block strip-item-block" data-idx="'+idx+'"><div class="split-row"><div class="split-col"><label for="stripVal_'+idx+'">'+(idx===0?"名称删除":"补充删除")+'</label><input class="app-input strip-val" id="stripVal_'+idx+'" type="text" placeholder="例如：官网 或 \\s*\\[.*?\\]" value="'+esc(val||"")+'"></div>'+(idx===0?'<button type="button" class="rename-side-btn rename-add-btn" id="btnAddStrip" aria-label="新增删除规则">'+ICON_PLUS+'</button>':'<button type="button" class="rename-side-btn rename-del-btn" data-del-strip="'+idx+'" aria-label="删除此条删除规则">'+ICON_DEL+'</button>')+'</div></div>').join("");stripRulesContainer.querySelectorAll("input").forEach(el=>el.addEventListener("input",processNodes))}
const normalizeRenames=obj=>{if(!Array.isArray(obj&&obj.renames))return[{from:"",to:""}];const list=obj.renames.map(r=>({from:String((r&&r.from)||"").trim(),to:(r&&r.to!==undefined)?String(r.to):""}));return list.length?list:[{from:"",to:""}]};
const getRenameInputsFromDom=()=>Array.from(renameRulesContainer.querySelectorAll(".rename-item-block")).map(b=>({from:b.querySelector(".ren-from").value.trim(),to:b.querySelector(".ren-to").value}));
function renderRenameRows(items){const list=Array.isArray(items)&&items.length?items:[{from:"",to:""}];renameRulesContainer.innerHTML=list.map((item,idx)=>'<div class="rename-item-block" data-idx="'+idx+'"><div class="split-row"><div class="split-col"><label for="renFrom_'+idx+'">匹配原始</label><input class="app-input ren-from" id="renFrom_'+idx+'" type="text" placeholder="例如：香港" value="'+esc(item.from||"")+'"></div><div class="split-col"><label for="renTo_'+idx+'">新的名字</label><input class="app-input ren-to" id="renTo_'+idx+'" type="text" placeholder="例如：HK" value="'+esc(item.to||"")+'"></div>'+(idx===0?'<button type="button" class="rename-side-btn rename-add-btn" id="btnAddRename" aria-label="新增改名规则">'+ICON_PLUS+'</button>':'<button type="button" class="rename-side-btn rename-del-btn" data-del-ren="'+idx+'" aria-label="删除改名规则">'+ICON_DEL+'</button>')+'</div></div>').join("");renameRulesContainer.querySelectorAll("input").forEach(el=>el.addEventListener("input",processNodes))}
const buildRulesFromObj=obj=>{const rawStrips=normalizeStrips(obj);const compiledStrips=rawStrips.map(makeStripMatcher).filter(Boolean);const rawRen=normalizeRenames(obj);const compiledRen=rawRen.map(r=>({re:makeRe(r.from,"g"),to:r.to}));return{inc:makeRe(obj.include,""),exc:makeRe(obj.exclude,""),strips:compiledStrips,renames:compiledRen,sortKeys:parseSortKeys(obj.sort)}};
const validateRules=()=>buildRulesFromObj({include:reInclude.value,exclude:reExclude.value,strips:getStripInputsFromDom(),renames:getRenameInputsFromDom(),sort:reSort.value});
const transformName=(orig,rules)=>{if(rules.inc&&!rules.inc.test(orig))return null;if(rules.exc&&rules.exc.test(orig))return null;let n=orig;if(Array.isArray(rules.strips)){rules.strips.forEach(re=>{if(re)n=n.replace(re,"")})}if(Array.isArray(rules.renames)){rules.renames.forEach(r=>{if(r.re&&r.to!=="")n=n.replace(r.re,r.to)})}return(n=n.replace(/\s+/g," ").trim())||null};
function processNodes(){let rules;try{rules=validateRules()}catch{return}const out=[];rawNodes.forEach(item=>{const next=transformName(item.name,rules);if(next)out.push({orig:item.name,next,changed:next!==item.name})});const sortedOut=sortByKeys(out,rules.sortKeys,x=>x.next);rawCountBadge.textContent=rawNodes.length+" 节点";outCountBadge.textContent=sortedOut.length+" 生效";previewCountBadge.textContent=sortedOut.length+" 节点";if(!rawNodes.length){nodeList.innerHTML='<div class="app-row"><span class="node-tag">暂无节点，请点击上方“拉取节点”获取。</span></div>';return}if(!sortedOut.length){nodeList.innerHTML='<div class="app-row"><span class="node-tag">当前规则过滤后无生效节点。</span></div>';return}nodeList.innerHTML=sortedOut.map(n=>'<div class="node-cell"><span class="node-main">'+esc(n.next)+'</span><span class="node-tag">'+(n.changed?("原："+esc(n.orig)):"未改名")+'</span></div>').join("")}
const showListView=()=>{editorPanel.classList.remove("is-open");subscribeListSection.classList.remove("is-hidden");pageHeader.classList.remove("is-editing");headerLeftSide.style.display="none";btnOpenAdd.style.display="inline-flex";pageTitle.textContent="订阅";editingId=""};
const showEditorView=title=>{subscribeListSection.classList.add("is-hidden");pageHeader.classList.add("is-editing");headerLeftSide.style.display="inline-flex";btnOpenAdd.style.display="none";pageTitle.textContent="编辑";formModeTitle.textContent=title;editorPanel.classList.add("is-open")};
const openNewPanel=()=>{editingId="";subRemark.value=subUrl.value=reInclude.value=reExclude.value=reSort.value="";renderStripRows([""]);renderRenameRows([{from:"",to:""}]);rawNodes=[];processNodes();showEditorView("添加订阅分组")};
const openEditPanel=id=>{const g=currentGroups[id];if(!g)return;editingId=id;subRemark.value=g.remark||"";subUrl.value=g.sourceUrl||"";reInclude.value=g.include||"";reExclude.value=g.exclude||"";reSort.value=g.sort||"";renderStripRows(normalizeStrips(g));renderRenameRows(normalizeRenames(g));rawNodes=Array.isArray(nodesCache[id])?nodesCache[id].slice():[];processNodes();showEditorView("订阅分组")};
const renderGroups=groupsObj=>{currentGroups=groupsObj||{};const keys=Object.keys(currentGroups);if(!keys.length){subCardsContainer.innerHTML="";return}subCardsContainer.innerHTML=keys.map(id=>{const g=currentGroups[id]||{},link=SUB_BASE+id,remark=g.remark||"未命名分组",st=fetchStateCache[id],trText=fmtTrafficText(trafficCache[id]);const trafficHtml=trText?'<div class="sub-card-traffic">'+esc(trText)+"</div>":"";const statusHtml=(st&&!st.ok)?'<div class="sub-card-status is-err">请求失败：'+esc(st.msg)+"</div>":"";return'<div class="sub-group-card" data-id="'+esc(id)+'"><div class="sub-card-main"><h2 class="sub-name">'+esc(remark)+'</h2><div class="sub-card-actions"><button type="button" class="icon-act-btn btn-copy-sub" data-copy="'+esc(link)+'" aria-label="复制订阅地址">'+ICON_COPY+'</button><button type="button" class="icon-act-btn btn-del-sub" data-del="'+esc(id)+'" aria-label="删除">'+ICON_DEL+'</button><button type="button" class="icon-act-btn btn-edit-sub" data-edit="'+esc(id)+'" aria-label="编辑">'+ICON_EDIT+'</button></div></div>'+trafficHtml+statusHtml+"</div>"}).join("")};
const fetchSourceSub=u=>reqApi("POST",{action:"fetch",url:u}).then(d=>{if(!d||!d.ok)throw new Error((d&&d.message)||"拉取失败");return{nodes:Array.isArray(d.nodes)?d.nodes:[],traffic:d.traffic||null}});
const autoFetchAllGroups=groupsObj=>Object.keys(groupsObj||{}).forEach(id=>{const g=groupsObj[id];if(!g||!g.sourceUrl)return;fetchSourceSub(g.sourceUrl).then(res=>{nodesCache[id]=res.nodes;if(res.traffic)trafficCache[id]=res.traffic;fetchStateCache[id]={ok:true};renderGroups(currentGroups)}).catch(e=>{fetchStateCache[id]={ok:false,msg:(e&&e.message)||"网络错误"};renderGroups(currentGroups)})});
const initGroups=()=>{reqApi("GET").then(d=>{const g=d&&d.groups&&typeof d.groups==="object"?d.groups:{};renderGroups(g);if(Object.keys(g).length)autoFetchAllGroups(g)}).catch(()=>{})};
btnOpenAdd.addEventListener("click",openNewPanel);
btnTopBack.addEventListener("click",showListView);
btnCancelEdit.addEventListener("click",showListView);
stripRulesContainer.addEventListener("click",e=>{if(e.target.closest("#btnAddStrip")){const cur=Array.from(stripRulesContainer.querySelectorAll(".strip-item-block")).map(b=>b.querySelector(".strip-val").value);cur.push("");renderStripRows(cur);processNodes();return}const delBtn=e.target.closest("[data-del-strip]");if(!delBtn)return;const idx=Number(delBtn.getAttribute("data-del-strip"));const cur=Array.from(stripRulesContainer.querySelectorAll(".strip-item-block")).map(b=>b.querySelector(".strip-val").value);if(idx>=1&&idx<cur.length){cur.splice(idx,1);renderStripRows(cur);processNodes()}});
renameRulesContainer.addEventListener("click",e=>{if(e.target.closest("#btnAddRename")){const cur=getRenameInputsFromDom();cur.push({from:"",to:""});renderRenameRows(cur);processNodes();return}const delBtn=e.target.closest("[data-del-ren]");if(!delBtn)return;const idx=Number(delBtn.getAttribute("data-del-ren"));const cur=getRenameInputsFromDom();if(idx>=1&&idx<cur.length){cur.splice(idx,1);renderRenameRows(cur);processNodes()}});
subCardsContainer.addEventListener("click",e=>{const editBtn=e.target.closest("[data-edit]");if(editBtn){openEditPanel(editBtn.getAttribute("data-edit"));return}const copyBtn=e.target.closest("[data-copy]");if(copyBtn){const link=copyBtn.getAttribute("data-copy")||"";copyText(link,ok=>{copyBtn.innerHTML=ok?ICON_CHECK:ICON_COPY;setTimeout(()=>copyBtn.innerHTML=ICON_COPY,1400)});return}const delBtn=e.target.closest("[data-del]");if(delBtn){const delId=delBtn.getAttribute("data-del");if(!delId)return;reqApi("DELETE",{id:delId}).then(d=>{delete nodesCache[delId];delete fetchStateCache[delId];delete trafficCache[delId];renderGroups(d.groups||{})})}});
const fetchBtn=$("btnFetch");
fetchBtn.addEventListener("click",()=>{const u=(subUrl.value||"").trim();if(!u)return;fetchBtn.disabled=true;rawCountBadge.textContent="拉取中...";previewCountBadge.textContent="拉取中...";nodeList.innerHTML='<div class="app-row"><span class="node-tag">正在拉取节点...</span></div>';fetchSourceSub(u).then(res=>{rawNodes=res.nodes;if(editingId){nodesCache[editingId]=rawNodes.slice();if(res.traffic)trafficCache[editingId]=res.traffic}processNodes()}).catch(e=>{const msg=(e&&e.message)||"网络错误";if(editingId)fetchStateCache[editingId]={ok:false,msg};rawCountBadge.textContent="0 节点";outCountBadge.textContent="0 生效";previewCountBadge.textContent="0 节点";nodeList.innerHTML='<div class="app-row"><span class="node-tag" style="color:var(--danger)">拉取失败：'+esc(msg)+'</span></div>'}).finally(()=>{fetchBtn.disabled=false})});
[reInclude,reExclude,reSort].forEach(el=>el.addEventListener("input",processNodes));
$("btnSaveRule").addEventListener("click",()=>{const u=(subUrl.value||"").trim(),rm=(subRemark.value||"").trim()||"未命名分组";if(!u)return;try{validateRules()}catch{return}const strips=getStripInputsFromDom(),renames=getRenameInputsFromDom();const reqId=genSourceKey(u),oldId=editingId;const grp={id:reqId,remark:rm,sourceUrl:u,include:reInclude.value.trim(),exclude:reExclude.value.trim(),strips,renames,sort:reSort.value.trim(),updatedAt:new Date().toISOString()};const srcNodes=rawNodes.length?rawNodes.slice():(Array.isArray(nodesCache[oldId])?nodesCache[oldId].slice():(Array.isArray(nodesCache[reqId])?nodesCache[reqId].slice():[]));reqApi(oldId?"PUT":"POST",{group:grp,oldId:oldId||undefined}).then(d=>{const finalId=(d&&d.id)||reqId;if(oldId&&oldId!==finalId){delete nodesCache[oldId];delete fetchStateCache[oldId];if(trafficCache[oldId]){trafficCache[finalId]=trafficCache[oldId];delete trafficCache[oldId]}}const nextGroups=(d&&d.groups&&typeof d.groups==="object")?d.groups:Object.assign({},currentGroups);if(oldId&&oldId!==finalId)delete nextGroups[oldId];nextGroups[finalId]=Object.assign({},grp,{id:finalId});const finalGrp=nextGroups[finalId];if(srcNodes.length){nodesCache[finalId]=srcNodes;fetchStateCache[finalId]={ok:true}}showListView();renderGroups(nextGroups);if(!srcNodes.length)autoFetchAllGroups({[finalId]:finalGrp})})});
renderStripRows([""]);
renderRenameRows([{from:"",to:""}]);
showListView();
initGroups()})();
</script>
</body>
</html>
