const STORAGE_KEY = 'SubPersist';
const SR_UA = 'Shadowrocket/3218 CFNetwork/3860.600.12 Darwin/25.5.0 iPhone18.1';

function jsonResp(payload, status = 200) {
  return { status, headers: { 'Content-Type': 'application/json; charset=utf-8' }, body: JSON.stringify(payload) };
}

function makeShortId(input) {
  const text = String(input || '').trim();
  let h1 = 0x811c9dc5;
  let h2 = 0x01000193;
  for (let i = 0; i < text.length; i++) {
    const code = text.charCodeAt(i);
    h1 = Math.imul(h1 ^ code, 0x01000193);
    h2 = Math.imul(h2 ^ code, 0x85ebca6b);
  }
  const digits = '0123456789';
  const letters = 'abcdefghijklmnopqrstuvwxyz';
  const chars = [];
  let n1 = h1 >>> 0;
  let n2 = h2 >>> 0;
  for (let i = 0; i < 6; i++) {
    chars.push(digits[n1 % 10]);
    n1 = Math.floor(n1 / 10) + ((n2 >>> (i * 3)) & 7);
  }
  for (let i = 0; i < 2; i++) {
    chars.push(letters[(n2 + i * 7) % 26]);
    n2 = Math.floor(n2 / 26) + n1;
  }
  for (let i = chars.length - 1; i > 0; i--) {
    const j = ((n1 + i * 13 + n2) >>> 0) % (i + 1);
    const tmp = chars[i];
    chars[i] = chars[j];
    chars[j] = tmp;
  }
  return chars.join('');
}

function normalizeSub(raw) {
  if (!raw || typeof raw !== 'object') return null;
  const rules = raw.rules && typeof raw.rules === 'object' ? raw.rules : raw;
  const link = String(raw.link || raw.url || '').trim();
  if (!link) return null;
  const id = String(raw.id || makeShortId(link)).trim();
  const rawRename = Array.isArray(rules.renm) ? rules.renm : (Array.isArray(rules.rename) ? rules.rename : []);
  const renm = rawRename
    .map(item => ({
      src: String((item && (item.src ?? item.from)) ?? ''),
      dst: String((item && (item.dst ?? item.to)) ?? '')
    }))
    .filter(item => item.src || item.dst);
  return {
    id,
    name: String(raw.name || raw.remark || '未命名订阅').trim() || '未命名订阅',
    link,
    keep: String(rules.keep ?? ''),
    excl: String(rules.excl ?? rules.exclude ?? ''),
    deln: String(rules.deln ?? rules.delname ?? ''),
    renm,
    sort: String(rules.sort ?? ''),
    time: Number(raw.time || raw.updatedAt) || Date.now()
  };
}

function readStore(ctx) {
  let data = null;
  if (typeof ctx.storage.get === 'function') data = ctx.storage.get(STORAGE_KEY);
  if (!data && typeof ctx.storage.getJSON === 'function') data = ctx.storage.getJSON(STORAGE_KEY);
  if (typeof data === 'string') {
    try { data = JSON.parse(data); } catch (_) { data = null; }
  }
  if (!data || typeof data !== 'object' || !Array.isArray(data.subscriptions)) {
    const emptyStore = { subscriptions: [] };
    writeStore(ctx, emptyStore);
    return emptyStore;
  }
  return { subscriptions: data.subscriptions.map(normalizeSub).filter(Boolean) };
}

function writeStore(ctx, store) {
  const items = (store.subscriptions || []).map(normalizeSub).filter(Boolean);
  const jsonText = JSON.stringify({ subscriptions: items }, null, 2);
  if (typeof ctx.storage.set === 'function') ctx.storage.set(STORAGE_KEY, jsonText);
  else if (typeof ctx.storage.setJSON === 'function') ctx.storage.setJSON(STORAGE_KEY, jsonText);
}

function decodeBase64(raw) {
  const clean = (raw || '').replace(/\s+/g, '');
  if (!clean) return '';
  const standard = clean.replace(/-/g, '+').replace(/_/g, '/');
  const padded = standard.length % 4 === 0 ? standard : standard + '='.repeat(4 - (standard.length % 4));
  if (typeof atob === 'function') {
    const bin = atob(padded);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    return new TextDecoder('utf-8', { fatal: false }).decode(bytes);
  }
  return decodeURIComponent(escape(Buffer.from(padded, 'base64').toString('binary')));
}

function parseUnitValue(text) {
  const match = String(text || '').trim().match(/^([\d.]+)\s*([TGMKPB]?B)$/i);
  if (!match) return null;
  const num = parseFloat(match[1]);
  const unit = match[2].toUpperCase();
  return Number.isFinite(num) ? { num, unit } : null;
}

function toBytes(parsed) {
  if (!parsed) return 0;
  const units = { B: 1, KB: 1024, MB: 1024 ** 2, GB: 1024 ** 3, TB: 1024 ** 4, PB: 1024 ** 5 };
  return Math.round(parsed.num * (units[parsed.unit] || 1));
}

function trimDecimal(num) {
  return String(Number(num.toFixed(6)));
}

function parseExpireTs(rawExpire) {
  const clean = String(rawExpire || '').trim();
  if (!clean || /长期|无限|永久|never/i.test(clean)) return '';
  const normalized = clean
    .replace(/年|月|\./g, '-')
    .replace(/日/g, ' ')
    .replace(/\//g, '-')
    .trim();
  let date = new Date(normalized);
  if (Number.isNaN(date.getTime()) && /^\d{4}-\d{1,2}-\d{1,2}$/.test(normalized)) {
    date = new Date(`${normalized}T23:59:59`);
  }
  return Number.isNaN(date.getTime()) ? '' : String(Math.floor(date.getTime() / 1000));
}

function parseTrafficLine(line) {
  const up = parseUnitValue((line.match(/↑\s*[:：]?\s*([\d.]+\s*[TGMKPB]?B)/i) || [])[1]);
  const down = parseUnitValue((line.match(/↓\s*[:：]?\s*([\d.]+\s*[TGMKPB]?B)/i) || [])[1]);
  const tot = parseUnitValue((line.match(/TOT\s*[:：]?\s*([\d.]+\s*[TGMKPB]?B)/i) || [])[1]);
  const expMatch = line.match(/Expires?\s*[:：]\s*(.+?)(?=\s*(?:💡|\||$))/i);

  const upload = toBytes(up);
  const download = toBytes(down);
  const total = toBytes(tot);
  const expireRaw = expMatch ? expMatch[1].trim() : '';
  const expireTs = parseExpireTs(expireRaw);

  const units = { B: 1, KB: 1024, MB: 1024 ** 2, GB: 1024 ** 3, TB: 1024 ** 4, PB: 1024 ** 5 };
  const totUnit = (tot && tot.unit) || (up && up.unit) || (down && down.unit) || 'GB';
  const totScale = units[totUnit] || units.GB;
  const totalVal = tot ? tot.num : 0;
  const usedVal = (upload + download) / totScale;

  const totalText = tot ? `${trimDecimal(totalVal)}${tot.unit}` : '';
  const remText = tot
    ? `${trimDecimal(Math.max(0, totalVal - usedVal))}${tot.unit}`
    : `${trimDecimal(usedVal)}${totUnit}`;
  const usedText = `${trimDecimal(usedVal)}${totUnit}`;
  const expSuffix = expireRaw ? ` ${expireRaw}` : '';

  return {
    upload,
    download,
    total,
    expire: expireTs,
    display: (totalText ? `${totalText} / ${remText}` : usedText) + expSuffix,
    header: `upload=${upload}; download=${download}; total=${total}; expire=${expireTs}`
  };
}

function parseSubscription(rawText) {
  let content = (rawText || '').trim();
  if (!content.includes('://') && !/STATUS=/i.test(content)) {
    const decoded = decodeBase64(content);
    if (decoded) content = decoded;
  }
  let traffic = null;
  const nodes = [];
  for (const line of content.split(/\r?\n/).map(l => l.trim()).filter(Boolean)) {
    if (/^STATUS=/i.test(line)) {
      traffic = parseTrafficLine(line);
      continue;
    }
    const protoMatch = line.match(/^([a-zA-Z0-9+.-]+):\/\//);
    if (!protoMatch) continue;
    const protocol = protoMatch[1].toUpperCase();
    const index = nodes.length;
    let name = `节点 ${index + 1}`;
    const hashIdx = line.indexOf('#');
    if (hashIdx !== -1) {
      try { name = decodeURIComponent(line.slice(hashIdx + 1)) || name; } catch (_) { name = line.slice(hashIdx + 1) || name; }
    } else if (protocol === 'VMESS') {
      try {
        const vmObj = JSON.parse(decodeBase64(line.slice(8)));
        if (vmObj && vmObj.ps) name = String(vmObj.ps);
      } catch (_) {}
    }
    nodes.push({ id: `${index}_${makeShortId(line + index)}`, name, protocol, uri: line });
  }
  return { nodes, traffic };
}

function renameNode(node, newName) {
  const hashIdx = node.uri.indexOf('#');
  const encoded = encodeURIComponent(newName);
  return hashIdx !== -1
    ? { ...node, name: newName, uri: node.uri.slice(0, hashIdx + 1) + encoded }
    : { ...node, name: newName, uri: `${node.uri}#${encoded}` };
}

function compileRegex(pattern) {
  if (!pattern || !pattern.trim()) return null;
  try { return new RegExp(pattern.trim()); } catch (_) { return null; }
}

function sortNodes(list, sortText) {
  const keys = String(sortText || '').split(/[>＞\r\n]+/).map(s => s.trim()).filter(Boolean);
  if (!keys.length) return list;
  return list
    .map((node, idx) => {
      const name = String(node.name || '');
      let rank = keys.length;
      for (let k = 0; k < keys.length; k++) {
        if (name.includes(keys[k])) { rank = k; break; }
      }
      return { node, idx, rank };
    })
    .sort((a, b) => (a.rank - b.rank) || (a.idx - b.idx))
    .map(item => item.node);
}

function applyRules(nodes, cfg = {}) {
  let list = Array.isArray(nodes) ? nodes.map(node => ({ ...node })) : [];
  const keepRe = compileRegex(cfg.keep);
  if (keepRe) list = list.filter(node => keepRe.test(node.name));

  const exclRe = compileRegex(cfg.excl ?? cfg.exclude);
  if (exclRe) list = list.filter(node => !exclRe.test(node.name));

  const delnRe = compileRegex(cfg.deln ?? cfg.delname);
  if (delnRe) {
    const globalDel = new RegExp(delnRe.source, delnRe.flags.includes('g') ? delnRe.flags : delnRe.flags + 'g');
    list = list.map(node => renameNode(node, node.name.replace(globalDel, '')));
  }

  const renameList = Array.isArray(cfg.renm) ? cfg.renm : (Array.isArray(cfg.rename) ? cfg.rename : []);
  for (const rule of renameList) {
    const src = rule && (rule.src ?? rule.from);
    const dst = rule && (rule.dst ?? rule.to);
    const matchRe = compileRegex(src);
    if (!matchRe) continue;
    const globalMatch = new RegExp(matchRe.source, matchRe.flags.includes('g') ? matchRe.flags : matchRe.flags + 'g');
    list = list.map(node => renameNode(node, node.name.replace(globalMatch, dst ?? '')));
  }

  return sortNodes(list, cfg.sort);
}

function buildSubResponse(method, item, nodes, traffic) {
  const headers = { 'Content-Type': 'text/plain; charset=utf-8', 'Profile-Title': encodeURIComponent(item.name) };
  if (traffic && traffic.header) headers['subscription-userinfo'] = traffic.header;
  if (method === 'HEAD') return { status: 200, headers };
  const plainText = applyRules(nodes, item).map(node => node.uri).join('\n');
  const encodedBody = typeof btoa === 'function'
    ? btoa(unescape(encodeURIComponent(plainText)))
    : Buffer.from(plainText, 'utf8').toString('base64');
  return { status: 200, headers, body: encodedBody };
}

function formatConnError(err) {
  const raw = typeof err === 'string' ? err : ((err && (err.message || err.code)) || '');
  const low = String(raw).toLowerCase();
  if (low.includes('timeout') || low.includes('timed out') || low.includes('aborted')) return '\u8fde\u63a5\u8ba2\u9605\u670d\u52a1\u5668\u8d85\u65f6';
  if (low.includes('dns') || low.includes('enotfound') || low.includes('getaddrinfo') || low.includes('resolve')) return '\u8ba2\u9605\u57df\u540d\u89e3\u6790\u5931\u8d25';
  if (low.includes('refused') || low.includes('econnrefused')) return '\u8ba2\u9605\u670d\u52a1\u5668\u62d2\u7edd\u8fde\u63a5';
  if (low.includes('reset') || low.includes('econnreset')) return '\u8ba2\u9605\u8fde\u63a5\u4e2d\u9014\u65ad\u5f00';
  if (low.includes('unreachable') || low.includes('enetunreach') || low.includes('ehostunreach')) return '\u7f51\u7edc\u65e0\u6cd5\u5230\u8fbe\u8ba2\u9605\u670d\u52a1\u5668';
  if (low.includes('tls') || low.includes('ssl') || low.includes('cert') || low.includes('certificate')) return '\u8ba2\u9605\u5b89\u5168\u8bc1\u4e66\u6821\u9a8c\u5931\u8d25';
  if (low.includes('network') || low.includes('fetch') || low.includes('failed')) return '\u7f51\u7edc\u8fde\u63a5\u5931\u8d25';
  return raw || '\u62c9\u53d6\u8ba2\u9605\u5931\u8d25';
}

export default async function(ctx) {
  const url = new URL(ctx.request.url);
  if (url.hostname !== 'node.hub') return;
  const path = url.pathname.replace(/\/+$/, '') || '/';
  const method = ctx.request.method.toUpperCase();

  if (method === 'POST' && path === '/api/init') {
    return ctx.respond(jsonResp({ ok: true, config: readStore(ctx) }));
  }

  if (method === 'POST' && path === '/api/fetch') {
    const body = await ctx.request.json().catch(() => ({}));
    const subUrl = String(body.link || body.url || '').trim();
    if (!subUrl) return ctx.respond(jsonResp({ ok: false, error: '订阅地址不能为空' }, 400));
    try {
      const resp = await ctx.http.get(subUrl, { headers: { 'User-Agent': SR_UA }, timeout: 15000 });
      if (resp.status >= 400) return ctx.respond(jsonResp({ ok: false, error: `响应状态 ${resp.status}` }, 502));
      const { nodes, traffic } = parseSubscription(await resp.text());
      return ctx.respond(jsonResp({ ok: true, nodes, previewNodes: applyRules(nodes, body.rules || body), traffic }));
    } catch (err) {
      return ctx.respond(jsonResp({ ok: false, error: formatConnError(err) }, 500));
    }
  }

  if (method === 'POST' && path === '/api/preview') {
    const body = await ctx.request.json().catch(() => ({}));
    return ctx.respond(jsonResp({ ok: true, previewNodes: applyRules(body.nodes || [], body.rules || body) }));
  }

  if (method === 'POST' && path === '/api/save') {
    const body = await ctx.request.json().catch(() => ({}));
    const subUrl = String(body.link || body.url || '').trim();
    if (!subUrl) return ctx.respond(jsonResp({ ok: false, error: '订阅地址不能为空' }, 400));
    const store = readStore(ctx);
    const id = makeShortId(subUrl);
    const origId = String(body.origId || '').trim();
    const rules = body.rules && typeof body.rules === 'object' ? body.rules : body;
    const record = normalizeSub({
      id,
      name: body.name ?? body.remark ?? '未命名订阅',
      link: subUrl,
      keep: rules.keep,
      excl: rules.excl ?? rules.exclude,
      deln: rules.deln ?? rules.delname,
      renm: rules.renm ?? rules.rename,
      sort: rules.sort,
      time: Date.now()
    });
    const origIdx = origId ? store.subscriptions.findIndex(item => item.id === origId) : -1;
    const newIdx = store.subscriptions.findIndex(item => item.id === id);
    if (origIdx >= 0) {
      store.subscriptions[origIdx] = record;
      if (newIdx >= 0 && newIdx !== origIdx) store.subscriptions.splice(newIdx, 1);
    } else if (newIdx >= 0) {
      store.subscriptions[newIdx] = record;
    } else {
      store.subscriptions.unshift(record);
    }
    writeStore(ctx, store);
    return ctx.respond(jsonResp({ ok: true, item: record, subscriptions: store.subscriptions }));
  }

  if (method === 'POST' && path === '/api/reorder') {
    const body = await ctx.request.json().catch(() => ({}));
    const ids = Array.isArray(body.ids) ? body.ids.map(String) : [];
    const store = readStore(ctx);
    const subMap = new Map(store.subscriptions.map(item => [item.id, item]));
    const ordered = [];
    for (const id of ids) {
      if (subMap.has(id)) {
        ordered.push(subMap.get(id));
        subMap.delete(id);
      }
    }
    for (const item of subMap.values()) ordered.push(item);
    store.subscriptions = ordered;
    writeStore(ctx, store);
    return ctx.respond(jsonResp({ ok: true, subscriptions: store.subscriptions }));
  }

  if (method === 'POST' && path === '/api/delete') {
    const body = await ctx.request.json().catch(() => ({}));
    const store = readStore(ctx);
    store.subscriptions = store.subscriptions.filter(item => item.id !== body.id);
    writeStore(ctx, store);
    return ctx.respond(jsonResp({ ok: true, subscriptions: store.subscriptions }));
  }

  if ((method === 'HEAD' || method === 'GET') && path !== '/') {
    const id = path.slice(1).split('/')[0];
    const store = readStore(ctx);
    const item = store.subscriptions.find(sub => sub.id === id);
    if (!item) {
      return ctx.respond(method === 'HEAD' ? { status: 404 } : { status: 404, body: 'Subscription not found' });
    }
    let nodes = [];
    let traffic = null;
    try {
      const resp = await ctx.http.get(item.link, { headers: { 'User-Agent': SR_UA }, timeout: 15000 });
      ({ nodes, traffic } = parseSubscription(await resp.text()));
    } catch (_) {}
    return ctx.respond(buildSubResponse(method, item, nodes, traffic));
  }
}
