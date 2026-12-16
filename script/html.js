export default async function(ctx) {
  var head = '<!DOCTYPE html><html lang="zh-CN"><head><meta charset="utf-8">' +
    '<meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no,viewport-fit=cover">' +
    '<meta name="color-scheme" content="light dark"><meta name="theme-color" id="tm" content="#F1F1F1">' +
    '<meta name="apple-mobile-web-app-title" content="订阅管理"><meta name="apple-mobile-web-app-capable" content="yes">' +
    '<meta name="apple-mobile-web-app-status-bar-style" content="default">' +
    '<link rel="apple-touch-icon" href="https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/3f/28/1f/3f281f48-7225-f201-3f62-e736a39f9e62/AppIcon-0-0-1x_U007epad-0-1-85-220.png/512x512bb.png">' +
    '<link rel="icon" href="https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/3f/28/1f/3f281f48-7225-f201-3f62-e736a39f9e62/AppIcon-0-0-1x_U007epad-0-1-85-220.png/512x512bb.png">' +
    '<title>订阅管理</title><style>' +
    ':root{--bg:#F5F5F5;--card:#FFF;--text:#333;--muted:#666;--border:rgba(0,0,0,.14);--accent:#6C38D6;--accent-h:#5826BE;--on-a:#FFF;--div:rgba(0,0,0,.08);--sh:0 0 12px rgba(0,0,0,.06);--copy:#2563EB;--edit:#6C38D6;--del:#DC2626;--del-bg:rgba(181,92,108,.18);--ref:#D97706;--t-bg:rgba(36,36,40,.94);--t-tx:#F4F4F6;--t-err:#FF8A9B;--t-warn:#FFBE55}' +
    '@media(prefers-color-scheme:dark){:root{--bg:#141416;--card:#1E1E22;--text:#f2f2f7;--muted:#a1a1aa;--border:rgba(255,255,255,.15);--accent:#7258B8;--accent-h:#5F46A3;--on-a:#FFF;--div:rgba(255,255,255,.1);--sh:0 0 14px rgba(0,0,0,.38);--copy:#60A5FA;--edit:#7258B8;--del:#B55C6C;--del-bg:rgba(181,92,108,.18);--ref:#F59E0B;--t-bg:rgba(44,44,50,.96);--t-tx:#F2F2F7;--t-err:#FF92A2;--t-warn:#FFCA6A}}' +
    'html{min-height:100%;background:var(--bg);touch-action:manipulation;scrollbar-width:none;-ms-overflow-style:none}' +
    'body{margin:0;min-height:100vh;background:var(--bg);color:var(--text);-webkit-tap-highlight-color:transparent;touch-action:manipulation}' +
    '@keyframes pageBlurFadeIn{0%{opacity:0;filter:blur(8px)}100%{opacity:1;filter:blur(0)}}' +
    '.view{min-height:100vh;animation:pageBlurFadeIn .3s cubic-bezier(.22,.8,.3,1) both}.is-hidden{display:none!important}' +
    'body.is-sorting,body.is-sorting html{overflow:hidden!important;touch-action:none!important}' +
    'html::-webkit-scrollbar,body::-webkit-scrollbar{display:none;width:0;height:0}' +
    '.top-bar{display:flex;align-items:center;justify-content:space-between;padding:14px 18px;border-bottom:.5px solid var(--div);user-select:none;-webkit-user-select:none}' +
    '.left-group{display:flex;align-items:center;gap:8px}' +
    '.page-title{margin:0;font-size:18px;line-height:21px;font-weight:600}.sub-title{margin:0;font-size:16px;line-height:20px;font-weight:600}' +
    'button{font-family:inherit}' +
    '.back-btn,.add-btn,.pill-btn,.icon-tool,.sub-act-btn,.row-act-btn{cursor:pointer;touch-action:manipulation;transition:transform .16s cubic-bezier(.22,.8,.3,1),opacity .16s,color .16s,border-color .16s,background-color .16s}' +
    '.back-btn:active,.add-btn:active,.pill-btn:active,.icon-tool:active,.sub-act-btn:active,.row-act-btn:active{transform:scale(1.06)}' +
    '.back-btn,.add-btn{padding:0;border:0;background:transparent;border-radius:999px;display:inline-flex;align-items:center;justify-content:center;color:var(--accent)}' +
    '.back-btn{width:34px;height:34px}.back-btn svg{width:21px;height:21px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}' +
    '.add-btn{width:38px;height:38px}.add-btn svg{width:25px;height:25px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}' +
    '.feed{padding:14px 18px 28px;display:flex;flex-direction:column;gap:12px}' +
    '.card{background:var(--card);box-shadow:var(--sh);border-radius:12px;padding:12px;display:flex;flex-direction:column;gap:10px}' +
    '.sub-item-card{min-height:56px;background:var(--card);box-shadow:var(--sh);border-radius:12px;padding:10px 14px;display:flex;flex-direction:column;justify-content:space-between;gap:6px;user-select:none;-webkit-user-select:none;transition:transform .18s cubic-bezier(.22,.8,.3,1),box-shadow .18s,opacity .18s}' +
    '.sub-item-card.is-dragging{transition:box-shadow .16s,opacity .16s;box-shadow:0 12px 26px rgba(0,0,0,.24);opacity:.96;z-index:30;position:relative;touch-action:none}' +
    '.sub-item-top{display:flex;align-items:center;justify-content:space-between;gap:10px}' +
    '.sub-item-title{margin:0;font-size:14px;line-height:20px;font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}' +
    '.sub-item-actions{display:flex;align-items:center;gap:4px;flex-shrink:0}' +
    '.sub-act-btn{width:34px;height:34px;padding:0;border:0;background:transparent;border-radius:8px;display:inline-flex;align-items:center;justify-content:center}' +
    '.sub-act-btn--copy{color:var(--copy)}.sub-act-btn--edit{color:var(--edit)}.sub-act-btn--del{color:var(--del);transform:translateY(-1px)}.sub-act-btn--refresh{color:var(--ref)}' +
    '.sub-act-btn svg{width:19px;height:19px;fill:none;stroke:currentColor;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round}' +
    '.sub-act-btn--del svg{width:21px;height:21px}' +
    '.sub-item-meta{margin:0;font-size:12px;line-height:16px;color:var(--muted);word-break:break-word;white-space:pre-wrap;display:flex;align-items:center;flex-wrap:wrap;gap:4px}' +
    '.sub-item-meta.is-error{color:var(--del)}.sub-item-meta.is-notice{color:var(--ref)}' +
    '.flow-arrow{display:inline-flex;align-items:center;line-height:1;font-size:12px;transform:translateY(0.5px)}' +
    '.field{display:flex;flex-direction:column;gap:5px}' +
    '.field-label{font-size:12px;line-height:16px;font-weight:500;color:var(--muted);user-select:none;-webkit-user-select:none}' +
    '.field-input{width:100%;height:38px;box-sizing:border-box;padding:8px 10px;font-size:14px;line-height:18px;color:var(--text);background:transparent;border:1px solid var(--border);border-radius:9px;outline:none;transition:border-color .16s}' +
    '.field-input:focus{border-color:var(--accent)}' +
    '.param-rows{display:flex;flex-direction:column;gap:8px}' +
    '.param-row,.rename-pair{display:flex;align-items:center;gap:8px}' +
    '.param-row .field-input,.rename-pair,.rename-pair .field-input{flex:1;min-width:0}' +
    '.row-act-btn{width:38px;height:38px;flex-shrink:0;padding:0;border-radius:9px;border:1px solid transparent;display:inline-flex;align-items:center;justify-content:center}' +
    '.row-act-btn--add{color:var(--on-a);background:var(--accent);border-color:var(--accent)}' +
    '.row-act-btn--del{color:var(--del);background:var(--del-bg)}' +
    '.row-act-btn svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}' +
    '.action-row{display:flex;justify-content:flex-end;gap:10px;margin-top:-2px;user-select:none;-webkit-user-select:none}' +
    '.pill-btn{height:35px;padding:0 16px;font-size:13px;line-height:1;font-weight:500;border-radius:9px;border:1px solid var(--accent);background:var(--accent);color:var(--on-a)}' +
    '.pill-btn:active{background:var(--accent-h);border-color:var(--accent-h)}' +
    '.tool-icons{display:flex;align-items:center;gap:10px;user-select:none;-webkit-user-select:none}' +
    '.icon-tool{width:35px;height:35px;padding:0;border:1px solid var(--border);background:transparent;border-radius:9px;display:inline-flex;align-items:center;justify-content:center;color:var(--muted)}' +
    '.icon-tool.is-active{color:var(--on-a);border-color:var(--accent);background:var(--accent)}' +
    '.icon-tool svg{width:19px;height:19px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}' +
    '.param-fields{display:flex;flex-direction:column;gap:10px}.param-fields:empty{display:none}' +
    '.preview-head{display:flex;align-items:center;justify-content:space-between;padding:0 2px;user-select:none;-webkit-user-select:none}' +
    '.preview-title{font-size:12px;line-height:16px;font-weight:500;color:var(--muted)}' +
    '.node-count{font-size:12px;line-height:16px;font-weight:500;color:var(--muted)}' +
    '.preview-box{background:var(--card);box-shadow:var(--sh);border-radius:12px;padding:8px 12px;display:flex;flex-direction:column}' +
    '.preview-item{display:flex;flex-direction:column;gap:2px;padding:8px 0;border-bottom:.5px solid var(--div);word-break:break-all}' +
    '.preview-item:last-child{border-bottom:0}' +
    '.preview-name{font-size:13px;line-height:18px;font-weight:500}' +
    '.preview-proto{font-size:11px;line-height:14px;font-weight:500;color:var(--muted);letter-spacing:.3px}' +
    '.preview-empty{margin:0;font-size:12px;line-height:18px;color:var(--muted);text-align:center;padding:10px 0}' +
    '.pull-status{margin:0;padding:0 2px;font-size:12px;line-height:18px;font-weight:500;color:var(--muted);word-break:break-word}' +
    '.pull-status:empty{display:none}' +
    '.pull-status.is-error{color:var(--del)}' +
    '.toast-dock{position:fixed;left:0;right:0;bottom:72px;z-index:10000;display:flex;justify-content:center;padding:0 18px;pointer-events:none}' +
    '.toast-msg{max-width:92%;padding:8px 14px;border-radius:10px;background:var(--t-bg);color:var(--t-tx);font-size:12px;line-height:18px;font-weight:500;box-shadow:0 4px 16px rgba(0,0,0,.22);opacity:0;transform:translateY(6px);transition:opacity .15s,transform .15s,color .15s}' +
    '.toast-msg.is-show{opacity:1;transform:translateY(0)}.toast-msg.is-error{color:var(--t-err)}.toast-msg.is-warn{color:var(--t-warn)}' +
    '@media(prefers-reduced-motion:reduce){.view{animation:none}.back-btn,.add-btn,.pill-btn,.icon-tool,.sub-act-btn,.row-act-btn,.field-input,.toast-msg,.sub-item-card{transition:none}}' +
    '</style></head><body>';

  var body = '<section class="view" id="subView">' +
    '<header class="top-bar"><div class="left-group"><h1 class="page-title">订阅</h1></div><button type="button" class="add-btn" id="addBtn" aria-label="添加"><svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg></button></header>' +
    '<main class="feed" id="subFeed"></main>' +
    '</section>' +
    '<section class="view is-hidden" id="editView">' +
    '<header class="top-bar"><div class="left-group"><button type="button" class="back-btn" id="backBtn" aria-label="返回"><svg viewBox="0 0 24 24"><path d="M15 18l-6-6 6-6"/></svg></button><h1 class="sub-title" id="editTitle">添加订阅</h1></div></header>' +
    '<main class="feed">' +
    '<div class="card">' +
    '<div class="field"><label class="field-label" for="noteInput">填写备注</label><input class="field-input" id="noteInput" type="text" placeholder="请输入备注"></div>' +
    '<div class="field"><label class="field-label" for="urlInput">添加URL</label><input class="field-input" id="urlInput" type="url" placeholder="https://"></div>' +
    '</div>' +
    '<div class="action-row"><button type="button" class="pill-btn" id="pullBtn">拉取订阅</button><button type="button" class="pill-btn" id="saveBtn">保存配置</button></div>' +
    '<div class="card" id="paramCard">' +
    '<div class="tool-icons" role="group" aria-label="节点参数操作">' +
    '<button type="button" class="icon-tool" data-param="keep" title="节点保留" aria-label="节点保留" aria-pressed="false"><svg viewBox="0 0 24 24"><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/></svg></button>' +
    '<button type="button" class="icon-tool" data-param="remove" title="节点移除" aria-label="节点移除" aria-pressed="false"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M8 12h8"/></svg></button>' +
    '<button type="button" class="icon-tool" data-param="delName" title="名称删除" aria-label="名称删除" aria-pressed="false"><svg viewBox="0 0 24 24"><path d="M18 6L6 18M6 6l12 12"/></svg></button>' +
    '<button type="button" class="icon-tool" data-param="rename" title="节点改名" aria-label="节点改名" aria-pressed="false"><svg viewBox="0 0 24 24"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg></button>' +
    '<button type="button" class="icon-tool" data-param="sort" title="节点排序" aria-label="节点排序" aria-pressed="false"><svg viewBox="0 0 24 24"><path d="M3 6h18"/><path d="M7 12h14"/><path d="M11 18h10"/></svg></button>' +
    '</div>' +
    '<div class="param-fields" id="paramFields"></div>' +
    '</div>' +
    '<div class="preview-head"><span class="preview-title" id="previewTitle">节点预览</span><span class="node-count" id="nodeCount">0 个节点</span></div>' +
    '<div class="preview-box" id="previewBox"><p class="preview-empty" id="previewEmpty">暂无节点，填写订阅 URL 并拉取后在此预览</p></div>' +
    '<p class="pull-status" id="pullStatus" aria-live="polite"></p>' +
    '</main>' +
    '</section>' +
    '<div class="toast-dock" aria-live="polite"><div class="toast-msg" id="toastMsg"></div></div>';

  var script = '<script>(function(){' +
    'var API="https://submgr.hub";' +
    'function $(id){return document.getElementById(id);}' +
    'var tm=$("tm"),mq=window.matchMedia("(prefers-color-scheme:dark)"),subView=$("subView"),editView=$("editView"),subFeed=$("subFeed"),editTitle=$("editTitle"),noteInput=$("noteInput"),urlInput=$("urlInput"),paramFields=$("paramFields"),previewTitle=$("previewTitle"),nodeCount=$("nodeCount"),previewBox=$("previewBox"),pullStatus=$("pullStatus"),toastMsg=$("toastMsg");' +
    'var state={editingId:"",rawNodes:[],nodes:[],groups:[],currentTraffic:null,tempCache:{},trafficCache:{},errorCache:{},loadingCache:{},needsRefreshCache:{}};' +
    'var activeFields={},toastTimer=null,previewTimer=null,previewReqSeq=0;' +
    'var pCfg={keep:{label:"节点保留",ph:"输入保留节点名称正则"},remove:{label:"节点移除",ph:"输入要排除的节点名称正则"},delName:{label:"名称删除",ph:"输入要删除的名称片段正则"},rename:{label:"节点改名",mPh:"匹配原名",tPh:"填写新名"},sort:{label:"节点排序",ph:"按顺序输入匹配香港>台湾>日本"}};' +
    'var TRASH=[{d:"M4 7h16"},{d:"M9.5 7V5a1.5 1.5 0 0 1 1.5-1.5h2A1.5 1.5 0 0 1 14.5 5v2"},{d:"M6.5 7l1 12.5a2 2 0 0 0 2 1.8h5a2 2 0 0 0 2-1.8L17.5 7"}];' +
    'function el(tag,cls,text){var n=document.createElement(tag);if(cls)n.className=cls;if(text!==undefined&&text!==null)n.textContent=text;return n;}' +
    'function svg(paths){var s=document.createElementNS("http://www.w3.org/2000/svg","svg");s.setAttribute("viewBox","0 0 24 24");for(var i=0;i<paths.length;i++){var p=paths[i],node=document.createElementNS("http://www.w3.org/2000/svg",p.tag||"path");for(var k in p)if(k!=="tag")node.setAttribute(k,p[k]);s.appendChild(node);}return s;}' +
    'function setPreviewTitle(text){if(previewTitle)previewTitle.textContent=text||"节点预览";}' +
    'function setPullStatus(msg,isErr){if(!pullStatus)return;pullStatus.textContent=msg||"";pullStatus.className="pull-status"+(isErr?" is-error":"");}' +
    'function showToast(m,kind){if(!toastMsg||!m)return;clearTimeout(toastTimer);toastMsg.textContent=m;toastMsg.className="toast-msg is-show"+(kind==="error"?" is-error":kind==="warn"?" is-warn":"");toastTimer=setTimeout(function(){toastMsg.className="toast-msg";},2400);}' +
    'function netErr(scene,err){var m=(err&&err.message)?String(err.message):"";if(m.indexOf("Failed to fetch")!==-1||m.indexOf("NetworkError")!==-1)return scene+"失败：网络连接异常，请检查网络或接口可用性";if(m.indexOf("timeout")!==-1||m.indexOf("超时")!==-1)return scene+"失败：服务端响应超时，请稍后重试";return scene+"失败（"+(m||"未知错误")+"）";}' +
    'function syncTheme(){if(tm)tm.setAttribute("content",mq.matches?"#141416":"#F1F1F1");}syncTheme();if(mq.addEventListener)mq.addEventListener("change",syncTheme);else if(mq.addListener)mq.addListener(syncTheme);' +
    'window.addEventListener("unhandledrejection",function(e){showToast(netErr("异步请求",e&&e.reason),"error");});' +
    'function post(path,data){return fetch(API+path,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(data||{})}).then(function(r){if(!r.ok)throw new Error("HTTP "+r.status);return r.json();});}' +
    'function rowBtn(cls,title,paths,fn){var b=el("button","row-act-btn "+cls);b.type="button";b.title=title;b.setAttribute("aria-label",title);b.appendChild(svg(paths));b.addEventListener("click",fn);return b;}' +
    'function appendRow(key,box,val,first){var c=pCfg[key];if(!c||!box)return;var row=el("div","param-row");' +
    'if(key==="rename"){var pair=el("div","rename-pair"),m=el("input","field-input"),t=el("input","field-input");m.type="text";t.type="text";m.placeholder=c.mPh;t.placeholder=c.tPh;m.setAttribute("data-role","match");t.setAttribute("data-role","to");if(val&&typeof val==="object"){m.value=val.match||"";t.value=val.to||"";}m.addEventListener("input",schedulePreview);t.addEventListener("input",schedulePreview);pair.appendChild(m);pair.appendChild(t);row.appendChild(pair);}' +
    'else{var inp=el("input","field-input");inp.type="text";inp.placeholder=c.ph;if(typeof val==="string"&&val)inp.value=val;inp.addEventListener("input",schedulePreview);row.appendChild(inp);}' +
    'if(key!=="sort"){row.appendChild(first?rowBtn("row-act-btn--add","新增一行",[{d:"M12 5v14M5 12h14"}],function(){appendRow(key,box,null,false);schedulePreview();}):rowBtn("row-act-btn--del","删除该行",TRASH,function(){row.remove();schedulePreview();}));}' +
    'box.appendChild(row);}' +
    'function getRules(){var rules={keep:[],remove:[],delName:[],rename:[],sort:""},sk=["keep","remove","delName"];' +
    'for(var i=0;i<sk.length;i++){var k=sk[i],h=activeFields[k];if(!h)continue;var inps=h.querySelectorAll(".param-row .field-input");for(var j=0;j<inps.length;j++){var v=(inps[j].value||"").trim();if(v)rules[k].push(v);}}' +
    'if(activeFields.rename){var rows=activeFields.rename.querySelectorAll(".param-row");for(var r=0;r<rows.length;r++){var m=rows[r].querySelector("[data-role=match]"),t=rows[r].querySelector("[data-role=to]"),mv=m?(m.value||"").trim():"";if(mv)rules.rename.push({match:mv,to:t?(t.value||""):""});}}' +
    'if(activeFields.sort){var s=activeFields.sort.querySelector(".param-row .field-input");if(s)rules.sort=(s.value||"").trim();}' +
    'return rules;}' +
    'function setParam(key,open,vals){var btn=document.querySelector(".icon-tool[data-param=\\""+key+"\\"]"),c=pCfg[key];if(!btn||!c||!paramFields)return;' +
    'if(!open){if(activeFields[key]){activeFields[key].remove();delete activeFields[key];}btn.classList.remove("is-active");btn.setAttribute("aria-pressed","false");return;}' +
    'if(!activeFields[key]){var wrap=el("div","field"),lbl=el("label","field-label",c.label),rows=el("div","param-rows"),list=Array.isArray(vals)&&vals.length?vals:[null];for(var i=0;i<list.length;i++)appendRow(key,rows,list[i],i===0);wrap.appendChild(lbl);wrap.appendChild(rows);paramFields.appendChild(wrap);activeFields[key]=wrap;}' +
    'btn.classList.add("is-active");btn.setAttribute("aria-pressed","true");}' +
    'function clearParams(){var ks=["keep","remove","delName","rename","sort"];for(var i=0;i<ks.length;i++)setParam(ks[i],false,null);}' +
    'var tBtns=document.querySelectorAll(".icon-tool[data-param]");for(var tb=0;tb<tBtns.length;tb++){tBtns[tb].addEventListener("click",function(){var k=this.getAttribute("data-param");setParam(k,!activeFields[k],null);schedulePreview();});}' +
    'function parseBytes(raw){var s=String(raw||"").replace(/^(全部流量|剩余流量)\\s*/,"").trim(),m=s.match(/^(-?[\\d.]+)\\s*(TB|GB|MB|KB|B)$/i);if(!m)return null;var v=Number(m[1]);if(!isFinite(v))return null;var u=m[2].toUpperCase(),mult=u==="TB"?1099511627776:u==="GB"?1073741824:u==="MB"?1048576:u==="KB"?1024:1;return Math.round(v*mult);}' +
    'function fmtSize(b,fb){var n=Number(b);if(!isFinite(n)||b===null||b===undefined)n=parseBytes(fb);if(n===null||!isFinite(n))return String(fb||"").replace(/^(全部流量|剩余流量)\\s*/,"").trim();var sign=n<0?"-":"",a=Math.abs(n);if(!a)return"0 B";var units=["B","KB","MB","GB","TB"],i=0;while(a>=1024&&i<units.length-1){a/=1024;i++;}return sign+(i?a.toFixed(2):Math.round(a))+" "+units[i];}' +
    'function renderTraffic(meta,t){meta.innerHTML="";if(!t){meta.textContent="流量信息暂无";return;}var tot=fmtSize(t.totalBytes,t.totalText),rem=fmtSize(t.remainBytes,t.remainText),exp=String(t.expireText||"").trim()||"长期有效";' +
    'if(tot&&rem){meta.appendChild(el("span",null,tot));meta.appendChild(el("span","flow-arrow","→"));meta.appendChild(el("span",null,rem));meta.appendChild(el("span",null," "+exp));return;}meta.textContent=t.summary||exp;}' +
    'function updateMeta(id){var meta=document.querySelector(".sub-item-meta[data-gid=\\""+id+"\\"]");if(!meta)return;meta.className="sub-item-meta";' +
    'if(state.errorCache[id]){meta.textContent=state.errorCache[id];meta.classList.add("is-error");return;}' +
    'if(state.needsRefreshCache[id]){meta.textContent="更新订阅";meta.classList.add("is-notice");return;}' +
    'if(state.loadingCache[id]){meta.textContent="正在请求订阅";return;}' +
    'renderTraffic(meta,state.trafficCache[id]);}' +
    'function fetchGroup(grp,retry){if(!grp||!grp.url)return;state.loadingCache[grp.id]=true;delete state.errorCache[grp.id];renderGroups(state.groups);if(retry)showToast("正在重新拉取订阅...");' +
    'post("/api/pull",{url:grp.url,rules:grp.rules||{}}).then(function(res){delete state.loadingCache[grp.id];' +
    'if(res&&res.ok){state.tempCache[grp.id]=res.rawNodes||[];if(res.traffic)state.trafficCache[grp.id]=res.traffic;delete state.errorCache[grp.id];delete state.needsRefreshCache[grp.id];renderGroups(state.groups);if(retry)showToast("已重新获取订阅内容");}' +
    'else{state.errorCache[grp.id]=(res&&res.error)||"拉取失败";renderGroups(state.groups);showToast((grp.remark||grp.id)+"："+state.errorCache[grp.id],"warn");}}).catch(function(err){delete state.loadingCache[grp.id];var d=netErr("拉取订阅",err);state.errorCache[grp.id]=d;renderGroups(state.groups);showToast((grp.remark||grp.id)+" "+d,"error");});}' +
    'function protoOf(n){if(n&&n.protocol)return String(n.protocol).toUpperCase();var m=String((n&&n.raw)||"").trim().match(/^([a-zA-Z0-9+.-]+):\\/\\//);return m?m[1].toUpperCase():"UNKNOWN";}' +
    'function renderPreview(list,fromRule){var nextList=Array.isArray(list)?list:[];' +
    'if(fromRule&&nextList.length===0&&state.nodes.length>0){setPullStatus("当前规则暂无匹配节点，已保留现有预览",false);setPreviewTitle("节点预览");return;}' +
    'if(fromRule&&nextList.length>0&&pullStatus&&pullStatus.textContent==="当前规则暂无匹配节点，已保留现有预览"){setPullStatus("",false);}' +
    'state.nodes=nextList;if(nodeCount)nodeCount.textContent=state.nodes.length+" 个节点";previewBox.innerHTML="";' +
    'if(!state.nodes.length){setPreviewTitle("节点预览");previewBox.appendChild(el("p","preview-empty","暂无节点，填写订阅 URL 并拉取后在此预览"));return;}' +
    'setPreviewTitle("节点预览");' +
    'for(var i=0;i<state.nodes.length;i++){var n=state.nodes[i],item=el("div","preview-item");item.appendChild(el("div","preview-name",(n&&(n.name||n.raw))||""));item.appendChild(el("div","preview-proto",protoOf(n)));previewBox.appendChild(item);}}' +
    'function syncPreview(){if(!state.rawNodes.length)return;var seq=++previewReqSeq;' +
    'post("/api/preview",{rawNodes:state.rawNodes,rules:getRules()}).then(function(res){if(seq!==previewReqSeq)return;' +
    'if(res&&res.ok)renderPreview(res.nodes,true);else showToast("规则预览失败："+((res&&res.error)||"过滤规则有误"),"warn");}).catch(function(err){if(seq!==previewReqSeq)return;showToast(netErr("规则预览",err),"error");});}' +
    'function schedulePreview(){clearTimeout(previewTimer);if(!state.rawNodes.length)return;previewTimer=setTimeout(syncPreview,300);}' +
    'function copyText(text){if(navigator.clipboard&&navigator.clipboard.writeText)return navigator.clipboard.writeText(text).catch(function(){});var ta=el("textarea");ta.value=text;document.body.appendChild(ta);ta.select();try{document.execCommand("copy");}catch(e){}ta.remove();return Promise.resolve();}' +
    'function syncOrder(){var cards=subFeed.querySelectorAll(".sub-item-card[data-gid]"),ids=[],map={};for(var i=0;i<cards.length;i++){var id=cards[i].getAttribute("data-gid");if(id)ids.push(id);}for(var j=0;j<state.groups.length;j++)map[state.groups[j].id]=state.groups[j];var next=[];for(var k=0;k<ids.length;k++)if(map[ids[k]])next.push(map[ids[k]]);state.groups=next;return ids;}' +
    'function bindSort(card){var timer=null,startY=0,drag=false,moved=false,orig=0,tgt=0,cards=[],rects=[],gap=12;' +
    'function getY(e){if(e.touches&&e.touches.length)return e.touches[0].clientY;if(e.changedTouches&&e.changedTouches.length)return e.changedTouches[0].clientY;return typeof e.clientY==="number"?e.clientY:0;}' +
    'function clearT(){if(timer){clearTimeout(timer);timer=null;}}' +
    'function shiftOf(i){var r=rects[i],o=rects[orig];if(!r||!o)return 0;' +
    'if(tgt>orig&&i>orig&&i<=tgt)return -(o.height+gap);' +
    'if(tgt<orig&&i>=tgt&&i<orig)return o.height+gap;' +
    'return 0;}' +
    'function moveCards(dy){for(var i=0;i<cards.length;i++){if(i===orig)continue;var s=shiftOf(i);cards[i].style.transform=s?"translateY("+s+"px)":"";}card.style.transform="translateY("+dy+"px)";}' +
    'function stopDrag(){clearT();if(!drag)return;drag=false;document.body.classList.remove("is-sorting");card.classList.remove("is-dragging");var f=tgt;' +
    'for(var i=0;i<cards.length;i++)cards[i].style.transition="none";' +
    'if(f!==orig){var all=Array.prototype.slice.call(subFeed.querySelectorAll(".sub-item-card")),ref=all[f];if(ref&&ref!==card)subFeed.insertBefore(card,f>orig?(ref.nextSibling||null):ref);}' +
    'for(var j=0;j<cards.length;j++)cards[j].style.transform="";' +
    'void subFeed.offsetHeight;' +
    'for(var k=0;k<cards.length;k++)cards[k].style.transition="";' +
    'cards=[];rects=[];var ids=syncOrder();if(f!==orig)post("/api/reorder",{ids:ids}).then(function(res){if(res&&res.ok&&Array.isArray(res.groups))state.groups=res.groups;else showToast("排序持久化失败："+((res&&res.error)||"后端未能保存新顺序"),"warn");}).catch(function(err){showToast(netErr("保存分组排序",err),"error");});}' +
    'function onStart(e){if(e.target&&e.target.closest("button"))return;if(e.type==="pointerdown"&&e.pointerType==="mouse"&&e.button!==0)return;startY=getY(e);moved=false;clearT();timer=setTimeout(function(){var all=Array.prototype.slice.call(subFeed.querySelectorAll(".sub-item-card"));orig=all.indexOf(card);if(orig<0)return;tgt=orig;cards=all;rects=all.map(function(n){return n.getBoundingClientRect();});gap=rects.length>1?Math.max(0,rects[1].top-rects[0].bottom):12;drag=true;moved=true;document.body.classList.add("is-sorting");card.classList.add("is-dragging");showToast("上下拖动卡片到目标位置");},340);}' +
    'function onMove(e){if(!drag){if(Math.abs(getY(e)-startY)>8)clearT();return;}if(e.cancelable)e.preventDefault();e.stopPropagation();var dy=getY(e)-startY,firstR=rects[0],lastR=rects[rects.length-1],curR=rects[orig],maxD=lastR.bottom-curR.bottom,maxU=firstR.top-curR.top;if(dy>maxD)dy=maxD;if(dy<maxU)dy=maxU;' +
    'var curCenter=curR.top+curR.height/2+dy,n=orig;' +
    'for(var i=0;i<rects.length;i++){var r=rects[i],visTop=r.top+shiftOf(i),visMid=visTop+r.height/2;if(dy>0&&i>orig&&curCenter>=visMid)n=i;if(dy<0&&i<orig&&curCenter<=visMid)n=i;}' +
    'tgt=n;moveCards(dy);}' +
    'card.addEventListener("pointerdown",onStart);card.addEventListener("touchstart",onStart,{passive:true});window.addEventListener("pointermove",onMove,{passive:false});window.addEventListener("touchmove",onMove,{passive:false});window.addEventListener("pointerup",stopDrag);window.addEventListener("pointercancel",stopDrag);window.addEventListener("touchend",stopDrag);window.addEventListener("touchcancel",stopDrag);card.addEventListener("click",function(e){if(moved){e.preventDefault();e.stopPropagation();moved=false;}},true);}' +
    'function actBtn(cls,title,paths,fn){var b=el("button","sub-act-btn "+cls);b.type="button";b.title=title;b.appendChild(svg(paths));b.addEventListener("click",fn);return b;}' +
    'function renderGroups(groups){if(document.body.classList.contains("is-sorting"))return;state.groups=Array.isArray(groups)?groups:[];subFeed.innerHTML="";' +
    'for(var i=0;i<state.groups.length;i++){(function(grp){var card=el("div","sub-item-card"),top=el("div","sub-item-top"),actions=el("div","sub-item-actions"),meta=el("p","sub-item-meta");' +
    'card.setAttribute("data-gid",grp.id);meta.setAttribute("data-gid",grp.id);top.appendChild(el("p","sub-item-title",grp.remark||grp.id));top.appendChild(actions);' +
    'var hasErr=!!state.errorCache[grp.id],needRef=!!state.needsRefreshCache[grp.id];' +
    'if(hasErr){meta.textContent=state.errorCache[grp.id];meta.classList.add("is-error");}else if(needRef){meta.textContent="更新订阅";meta.classList.add("is-notice");}else if(state.loadingCache[grp.id]){meta.textContent="正在请求订阅";}else{renderTraffic(meta,state.trafficCache[grp.id]);}' +
    'if(hasErr||needRef){var rb=actBtn("sub-act-btn--refresh","重新获取",[{d:"M21 12a9 9 0 1 1-2.64-6.36"},{d:"M21 3v6h-6"}],function(){fetchGroup(grp,true);});rb.setAttribute("aria-label","重新获取");actions.appendChild(rb);}' +
    'actions.appendChild(actBtn("sub-act-btn--copy","复制订阅链接",[{tag:"rect",x:"9",y:"9",width:"13",height:"13",rx:"2"},{d:"M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"}],function(){copyText(API+"/"+grp.id).then(function(){showToast("已复制订阅链接");}).catch(function(err){showToast(netErr("复制订阅链接",err),"error");});}));' +
    'actions.appendChild(actBtn("sub-act-btn--edit","编辑",[{d:"M12 20h9"},{d:"M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"}],function(){openEditor(grp);}));' +
    'actions.appendChild(actBtn("sub-act-btn--del","删除",TRASH,function(){post("/api/delete",{id:grp.id}).then(function(res){if(res&&res.ok){delete state.tempCache[grp.id];delete state.trafficCache[grp.id];delete state.errorCache[grp.id];delete state.loadingCache[grp.id];delete state.needsRefreshCache[grp.id];renderGroups(res.groups);showToast("已删除订阅分组");}else showToast("删除订阅失败："+((res&&res.error)||"分组不存在或无法删除"),"warn");}).catch(function(err){showToast(netErr("删除订阅分组",err),"error");});}));' +
    'card.appendChild(top);card.appendChild(meta);bindSort(card);subFeed.appendChild(card);})(state.groups[i]);}}' +
    'function warmCache(groups){if(!Array.isArray(groups))return;for(var i=0;i<groups.length;i++){var grp=groups[i];if(grp&&grp.url&&!state.trafficCache[grp.id]&&!state.needsRefreshCache[grp.id])fetchGroup(grp,false);}}' +
    'function normList(v){return Array.isArray(v)?v:v?[v]:[];}' +
    'function normSort(v){return Array.isArray(v)?v.filter(Boolean).join(">"):v?String(v):"";}' +
    'function showSubView(){clearTimeout(previewTimer);previewReqSeq++;if(document.activeElement&&typeof document.activeElement.blur==="function")document.activeElement.blur();clearParams();setPullStatus("",false);renderPreview([],false);editView.classList.add("is-hidden");subView.classList.remove("is-hidden");window.scrollTo(0,0);}' +
    'function openEditor(grp){clearTimeout(previewTimer);previewReqSeq++;clearParams();setPullStatus("",false);state.currentTraffic=null;' +
    'if(grp){state.editingId=grp.id;editTitle.textContent="编辑订阅";noteInput.value=grp.remark||"";urlInput.value=grp.url||"";state.rawNodes=Array.isArray(state.tempCache[grp.id])?state.tempCache[grp.id]:[];if(state.trafficCache[grp.id])state.currentTraffic=state.trafficCache[grp.id];' +
    'var r=grp.rules||{},k=normList(r.keep),rm=normList(r.remove),dn=normList(r.delName),rn=Array.isArray(r.rename)?r.rename:[],s=normSort(r.sort);' +
    'if(k.length)setParam("keep",true,k);if(rm.length)setParam("remove",true,rm);if(dn.length)setParam("delName",true,dn);if(rn.length)setParam("rename",true,rn);if(s)setParam("sort",true,[s]);' +
    'if(state.rawNodes.length)syncPreview();else renderPreview([],false);}' +
    'else{state.editingId="";editTitle.textContent="添加订阅";noteInput.value="";urlInput.value="";state.rawNodes=[];renderPreview([],false);}' +
    'subView.classList.add("is-hidden");editView.classList.remove("is-hidden");window.scrollTo(0,0);}' +
    '$("addBtn").addEventListener("click",function(){openEditor(null);});' +
    '$("backBtn").addEventListener("click",function(){showSubView();});' +
    '$("pullBtn").addEventListener("click",function(){var u=(urlInput.value||"").trim();if(!u){setPullStatus("请先填写订阅 URL 再拉取",true);showToast("操作提示：请先填写订阅 URL 再拉取","warn");return;}clearTimeout(previewTimer);previewReqSeq++;setPullStatus("",false);setPreviewTitle("正在拉取");' +
    'post("/api/pull",{url:u,rules:getRules()}).then(function(res){if(res&&res.ok){setPullStatus("",false);state.rawNodes=res.rawNodes||[];if(res.traffic)state.currentTraffic=res.traffic;' +
    'if(state.editingId){state.tempCache[state.editingId]=state.rawNodes;if(res.traffic)state.trafficCache[state.editingId]=res.traffic;delete state.errorCache[state.editingId];delete state.loadingCache[state.editingId];delete state.needsRefreshCache[state.editingId];updateMeta(state.editingId);}' +
    'renderPreview(res.nodes||[],false);}else{setPreviewTitle("节点预览");var em="拉取失败："+((res&&res.error)||"上游订阅返回异常");setPullStatus(em,true);showToast(em,"error");}}).catch(function(err){setPreviewTitle("节点预览");var em=netErr("拉取订阅",err);setPullStatus(em,true);showToast(em,"error");});});' +
    '$("saveBtn").addEventListener("click",function(){var remark=(noteInput.value||"").trim(),u=(urlInput.value||"").trim();' +
    'if(!remark&&!u){showToast("操作提示：请填写备注名称和订阅 URL","warn");return;}' +
    'if(!remark){showToast("操作提示：请先填写备注名称","warn");return;}' +
    'if(!u){showToast("操作提示：请先填写订阅 URL","warn");return;}' +
    'post("/api/save",{id:state.editingId,remark:remark,url:u,rules:getRules(),rawNodes:state.rawNodes}).then(function(res){if(res&&res.ok){var sg=res.group||(res.groups&&res.groups[0])||null,gid=sg&&sg.id?sg.id:state.editingId,prevN=state.editingId?state.tempCache[state.editingId]:null,prevT=state.editingId?state.trafficCache[state.editingId]:null,hasN=state.rawNodes.length>0||(Array.isArray(prevN)&&prevN.length>0),nextT=state.currentTraffic||prevT||null;' +
    'if(gid){if(state.rawNodes.length)state.tempCache[gid]=state.rawNodes;else if(Array.isArray(prevN)&&prevN.length)state.tempCache[gid]=prevN;' +
    'if(nextT)state.trafficCache[gid]=nextT;delete state.errorCache[gid];delete state.loadingCache[gid];' +
    'if(!hasN&&!nextT)state.needsRefreshCache[gid]=true;else delete state.needsRefreshCache[gid];}' +
    'renderGroups(res.groups||[]);state.currentTraffic=null;showSubView();showToast("已保存配置");}else showToast("保存配置失败："+((res&&res.error)||"后端未能写入分组数据"),"warn");}).catch(function(err){showToast(netErr("保存订阅配置",err),"error");});});' +
    'post("/api/init",{}).then(function(res){if(res&&res.ok){renderGroups(res.groups||[]);warmCache(res.groups||[]);}else showToast("初始化失败："+((res&&res.error)||"无法读取订阅分组数据"),"warn");}).catch(function(err){showToast(netErr("初始化订阅列表",err),"error");});' +
    '["gesturestart","gesturechange","gestureend"].forEach(function(evt){document.addEventListener(evt,function(e){e.preventDefault();},{passive:false});});' +
    'var lastTouch=0;document.addEventListener("touchend",function(e){var now=Date.now();if(now-lastTouch<=300)e.preventDefault();lastTouch=now;},{passive:false});' +
    '})();</script></body></html>';

  return ctx.respond({
    status: 200,
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": "no-cache"
    },
    body: head + body + script
  });
}
