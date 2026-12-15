const STORE_KEY = "NodeHub";
const ROCKET_UA = "Shadowrocket/3218 CFNetwork/3860.600.12 Darwin/25.5.0 iPhone18.1";

function createDefaultStore() {
  const now = Date.now();
  return {
    version: 1,
    createdAt: now,
    updatedAt: now,
    order: [],
    items: {}
  };
}

function normalizeOrder(orderArr, itemsObj) {
  const keys = Object.keys(itemsObj || {});
  const seen = new Set();
  const out = [];
  if (Array.isArray(orderArr)) {
    for (const id of orderArr) {
      const k = String(id || "").trim();
      if (k && Object.prototype.hasOwnProperty.call(itemsObj, k) && !seen.has(k)) {
        seen.add(k);
        out.push(k);
      }
    }
  }
  for (const k of keys) {
    if (!seen.has(k)) {
      seen.add(k);
      out.push(k);
    }
  }
  return out;
}

function resJson(ctx, data, status = 200) {
  return ctx.respond({
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store"
    },
    body: JSON.stringify(data, null, 2)
  });
}

function resErr(ctx, error, status = 400) {
  return resJson(ctx, { ok: false, error: String(error || "请求处理失败") }, status);
}

function resText(ctx, text, status = 200, extraHeaders = {}) {
  return ctx.respond({
    status,
    headers: Object.assign(
      {
        "Content-Type": "text/plain; charset=utf-8",
        "Cache-Control": "no-store"
      },
      extraHeaders
    ),
    body: String(text)
  });
}

function saveStore(ctx, store) {
  const now = Date.now();
  const items = store && store.items && typeof store.items === "object" ? store.items : {};
  const normalized = {
    version: (store && store.version) || 1,
    createdAt: (store && store.createdAt) || now,
    updatedAt: now,
    order: normalizeOrder(store && store.order, items),
    items
  };

  try {
    const storage = ctx && ctx.storage;
    if (storage) {
      if (typeof storage.set === "function") {
        storage.set(STORE_KEY, JSON.stringify(normalized, null, 2));
      } else if (typeof storage.setJSON === "function") {
        storage.setJSON(STORE_KEY, normalized);
      }
    }
  } catch (_) {}

  return normalized;
}

function loadStore(ctx) {
  const storage = ctx && ctx.storage;
  let existed = false;

  try {
    if (storage) {
      if (typeof storage.get === "function") {
        const raw = storage.get(STORE_KEY);
        if (raw !== null && raw !== undefined && String(raw).trim() !== "") {
          existed = true;
          const parsed = typeof raw === "string" ? JSON.parse(raw) : raw;
          if (parsed && typeof parsed === "object") {
            const items = parsed.items && typeof parsed.items === "object" ? parsed.items : {};
            return {
              version: parsed.version || 1,
              createdAt: parsed.createdAt || Date.now(),
              updatedAt: parsed.updatedAt || Date.now(),
              order: normalizeOrder(parsed.order, items),
              items
            };
          }
        }
      }

      if (typeof storage.getJSON === "function") {
        const parsed = storage.getJSON(STORE_KEY);
        if (parsed && typeof parsed === "object") {
          existed = true;
          const items = parsed.items && typeof parsed.items === "object" ? parsed.items : {};
          return {
            version: parsed.version || 1,
            createdAt: parsed.createdAt || Date.now(),
            updatedAt: parsed.updatedAt || Date.now(),
            order: normalizeOrder(parsed.order, items),
            items
          };
        }
      }
    }
  } catch (_) {}

  const initStore = createDefaultStore();
  if (!existed) {
    return saveStore(ctx, initStore);
  }
  return initStore;
}

function makeSubId(urlStr) {
  let sig = String(urlStr || "").trim();
  try {
    const u = new URL(sig);
    const keys = [...u.searchParams.keys()].sort();
    const q = keys
      .map((k) => `${k}=${u.searchParams.getAll(k).sort().join(",")}`)
      .join("&");
    const portPart = u.port ? `:${u.port}` : "";
    sig = `${u.protocol.toLowerCase()}//${u.hostname.toLowerCase()}${portPart}${u.pathname}${q ? "?" + q : ""}`;
  } catch (_) {}

  let h1 = 2166136261;
  let h2 = 16777619;
  let h3 = 0x811c9dc5;
  for (let i = 0; i < sig.length; i++) {
    const c = sig.charCodeAt(i);
    h1 = Math.imul(h1 ^ c, 16777619);
    h2 = Math.imul(h2 ^ (c + i), 2246822519);
    h3 = Math.imul(h3 ^ (c * 131 + i), 3266489917);
  }

  const digitsPool =
    (h1 >>> 0).toString().padStart(10, "0") +
    (h2 >>> 0).toString().padStart(10, "0") +
    (h3 >>> 0).toString().padStart(10, "0");
  const letters = "abcdefghjkmnpqrstuvwxyz";
  const l1 = letters[(h1 >>> 3) % letters.length];
  const l2 = letters[(h2 >>> 5) % letters.length];

  const d1 = digitsPool.slice(0, 2);
  const d2 = digitsPool.slice(2, 5);
  const d3 = digitsPool.slice(5, 6);

  return `${d1}${l1}${d2}${l2}${d3}`.slice(0, 8);
}

function b64Dec(str) {
  let c = String(str || "")
    .replace(/\s+/g, "")
    .replace(/-/g, "+")
    .replace(/_/g, "/");
  if (!c) return "";
  while (c.length % 4) c += "=";

  try {
    if (typeof atob === "function") {
      const b = atob(c);
      const u = new Uint8Array(b.length);
      for (let i = 0; i < b.length; i++) u[i] = b.charCodeAt(i);
      return new TextDecoder("utf-8", { fatal: false }).decode(u);
    }
  } catch (_) {}
  return "";
}

function b64Enc(str) {
  try {
    if (typeof btoa === "function") {
      const u = new TextEncoder().encode(String(str || ""));
      let b = "";
      for (let i = 0; i < u.length; i++) b += String.fromCharCode(u[i]);
      return btoa(b);
    }
  } catch (_) {}
  return "";
}

function sizeToGb(valStr) {
  const m = String(valStr || "")
    .trim()
    .match(/^([\d.]+)\s*(TB|GB|MB|KB|B)?$/i);
  if (!m) return NaN;
  const num = parseFloat(m[1]);
  if (!isFinite(num)) return NaN;

  const unit = (m[2] || "GB").toUpperCase();
  if (unit === "TB") return num * 1024;
  if (unit === "GB") return num;
  if (unit === "MB") return num / 1024;
  if (unit === "KB") return num / (1024 * 1024);
  return num / (1024 * 1024 * 1024);
}

function fmtGbAuto(gb) {
  if (!isFinite(gb)) return "0 B";
  const sign = gb < 0 ? "-" : "";
  const absGb = Math.abs(gb);
  if (absGb === 0) return "0 B";

  if (absGb >= 1024) return `${sign}${Math.round((absGb / 1024) * 100) / 100} TB`;
  if (absGb >= 1) return `${sign}${Math.round(absGb * 100) / 100} GB`;
  const mb = absGb * 1024;
  if (mb >= 1) return `${sign}${Math.round(mb * 100) / 100} MB`;
  const kb = mb * 1024;
  if (kb >= 1) return `${sign}${Math.round(kb * 100) / 100} KB`;
  return `${sign}${Math.round(kb * 1024)} B`;
}

function parseStatusLine(line) {
  const raw = String(line || "").replace(/^STATUS=/i, "").trim();
  const upM = raw.match(/↑\s*:\s*([\d.]+\s*(?:TB|GB|MB|KB|B)?)/i);
  const dnM = raw.match(/↓\s*:\s*([\d.]+\s*(?:TB|GB|MB|KB|B)?)/i);
  const totM = raw.match(/TOT\s*:\s*([\d.]+\s*(?:TB|GB|MB|KB|B)?)/i);
  const expM = raw.match(/Expires?\s*:\s*([^\s💡,]+)/i);

  const upGb = upM ? sizeToGb(upM[1]) : 0;
  const dnGb = dnM ? sizeToGb(dnM[1]) : 0;
  const totGb = totM ? sizeToGb(totM[1]) : NaN;
  const remGb = isFinite(totGb)
    ? Math.max(0, totGb - (isFinite(upGb) ? upGb : 0) - (isFinite(dnGb) ? dnGb : 0))
    : NaN;

  const expireRaw = expM ? expM[1].trim() : "";
  const isForever = !expireRaw || /长期|永久|无限|unlimited/i.test(expireRaw);
  const expPart = isForever ? "长期有效" : `到期 ${expireRaw}`;
  const display = isFinite(totGb)
    ? `${fmtGbAuto(totGb)} → ${fmtGbAuto(remGb)}  ${expPart}`
    : expPart;

  const toBytes = (gb) => (isFinite(gb) ? Math.round(gb * 1073741824) : 0);
  let expTs = 0;
  if (!isForever && expireRaw) {
    const ts = Date.parse(expireRaw);
    if (!isNaN(ts)) expTs = Math.floor(ts / 1000);
  }

  const userinfo = isFinite(totGb)
    ? `upload=${toBytes(upGb)}; download=${toBytes(dnGb)}; total=${toBytes(totGb)}; expire=${expTs}`
    : "";

  return { display, userinfo };
}

function extractRocketContent(rawText) {
  let t = String(rawText || "").trim();
  if (!t) return { lines: [], status: null };

  if (!t.includes("://") && !t.toUpperCase().includes("STATUS=")) {
    const dec = b64Dec(t);
    if (dec && (dec.includes("://") || dec.toUpperCase().includes("STATUS="))) {
      t = dec.trim();
    }
  }

  const lines = t
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);

  let status = null;
  const nodeLines = [];
  lines.forEach((l) => {
    if (/^STATUS=/i.test(l)) {
      status = parseStatusLine(l);
      return;
    }
    nodeLines.push(l);
  });

  return { lines: nodeLines, status };
}

function parseRocketNodes(lines) {
  const nodes = [];
  lines.forEach((line, idx) => {
    if (!line.includes("://")) return;

    if (line.startsWith("vmess://")) {
      const j = b64Dec(line.slice(8).trim());
      if (j) {
        try {
          const o = JSON.parse(j);
          nodes.push({
            id: `n_${idx}`,
            name: String(o.ps || o.remarks || `VMess-${idx + 1}`),
            raw: line,
            protocol: "vmess",
            vmessObj: o
          });
          return;
        } catch (_) {}
      }
      nodes.push({
        id: `n_${idx}`,
        name: `VMess-${idx + 1}`,
        raw: line,
        protocol: "vmess"
      });
      return;
    }

    const hi = line.indexOf("#");
    if (hi !== -1) {
      const prefix = line.slice(0, hi);
      const frag = line.slice(hi + 1);
      let name = frag;
      try {
        name = decodeURIComponent(frag);
      } catch (_) {}

      nodes.push({
        id: `n_${idx}`,
        name: name || `节点-${idx + 1}`,
        raw: line,
        prefix,
        protocol: line.split("://")[0] || "link"
      });
      return;
    }

    nodes.push({
      id: `n_${idx}`,
      name: `${line.split("://")[0].toUpperCase()}-${idx + 1}`,
      raw: line,
      prefix: line,
      protocol: line.split("://")[0] || "link"
    });
  });

  return nodes;
}

function rebuildNodeRaw(node) {
  if (node.protocol === "vmess" && node.vmessObj) {
    const b64 = b64Enc(JSON.stringify(Object.assign({}, node.vmessObj, { ps: node.name })));
    return b64 ? `vmess://${b64}` : node.raw;
  }
  return node.prefix ? `${node.prefix}#${encodeURIComponent(node.name)}` : node.raw;
}

function toRegex(expr, forceGlobal = false) {
  const s = String(expr || "").trim();
  if (!s) return null;

  let pat = s;
  let flags = "i";
  if (s.startsWith("/") && s.lastIndexOf("/") > 0) {
    const last = s.lastIndexOf("/");
    pat = s.slice(1, last);
    flags = s.slice(last + 1) || "i";
  }
  if (forceGlobal && !flags.includes("g")) flags += "g";

  try {
    return new RegExp(pat, flags);
  } catch (_) {
    return null;
  }
}

function applyRules(nodes, rules = {}) {
  let list = Array.isArray(nodes) ? nodes.map((n) => Object.assign({}, n)) : [];
  const keep = (rules.keep || []).map((s) => String(s || "").trim()).filter(Boolean);
  const exclude = (rules.exclude || []).map((s) => String(s || "").trim()).filter(Boolean);
  const sort = (rules.sort || []).map((s) => String(s || "").trim()).filter(Boolean);
  const delName = (rules.deleteName || []).map((s) => String(s || "").trim()).filter(Boolean);
  const rename = Array.isArray(rules.rename) ? rules.rename : [];

  if (keep.length) {
    const regs = keep.map((x) => toRegex(x)).filter(Boolean);
    if (regs.length) {
      list = list.filter((n) => regs.some((re) => re.test(n.name)));
    }
  }

  if (exclude.length) {
    const regs = exclude.map((x) => toRegex(x)).filter(Boolean);
    if (regs.length) {
      list = list.filter((n) => !regs.some((re) => re.test(n.name)));
    }
  }

  if (sort.length) {
    const order = sort.map((s) => s.toLowerCase());
    const desc = order.some((o) => o === "desc" || o === "倒序");
    const score = (name) => {
      const low = String(name || "").toLowerCase();
      for (let i = 0; i < order.length; i++) {
        if (order[i] === "asc" || order[i] === "正序") return 500 + i;
        if (order[i] === "desc" || order[i] === "倒序") return 600 + i;
        const re = toRegex(order[i]);
        if (re && re.test(name)) return i;
        if (low.includes(order[i])) return i;
      }
      return order.length + 10;
    };

    list.sort((a, b) => {
      const sa = score(a.name);
      const sb = score(b.name);
      if (sa !== sb) return sa - sb;
      return desc
        ? b.name.localeCompare(a.name, "zh-CN")
        : a.name.localeCompare(b.name, "zh-CN");
    });
  }

  if (delName.length) {
    const regs = delName.map((x) => toRegex(x, true)).filter(Boolean);
    list = list.map((n) => {
      let name = String(n.name || "");
      regs.forEach((re) => {
        name = name.replace(re, "");
      });
      return Object.assign({}, n, {
        name: name.replace(/\s{2,}/g, " ").trim() || n.name
      });
    });
  }

  if (rename.length) {
    list = list.map((n) => {
      let name = String(n.name || "");
      rename.forEach((item) => {
        const from = String((item && item.from) || "").trim();
        const to = String((item && item.to) ?? "");
        const re = toRegex(from, true);
        if (re) name = name.replace(re, to);
      });
      return Object.assign({}, n, { name: name || n.name });
    });
  }

  return list.map((n) => Object.assign({}, n, { raw: rebuildNodeRaw(n) }));
}

function pickUserInfo(headers) {
  if (!headers) return "";
  if (typeof headers.get === "function") {
    return String(headers.get("subscription-userinfo") || "").trim();
  }
  if (typeof headers === "object") {
    for (const k of Object.keys(headers)) {
      if (k.toLowerCase() === "subscription-userinfo") {
        return String(headers[k] || "").trim();
      }
    }
  }
  return "";
}

async function fetchRocketSub(urlStr, ctx) {
  if (!ctx || !ctx.http || typeof ctx.http.get !== "function") {
    throw new Error("服务环境不支持网络请求，请稍后重试");
  }

  const resp = await ctx.http.get(urlStr, {
    headers: {
      "User-Agent": ROCKET_UA
    },
    timeout: 15000
  });

  const statusCode = typeof resp.status === "number" ? resp.status : 200;
  if (statusCode < 200 || statusCode >= 400) {
    throw new Error(`订阅源响应异常（状态码 ${statusCode}）`);
  }

  const text = await resp.text();
  const hdrInfo = pickUserInfo(resp.headers);
  const { lines, status } = extractRocketContent(text);
  const rawNodes = parseRocketNodes(lines);
  const userinfo = hdrInfo || (status && status.userinfo) || "";
  const statusText = (status && status.display) || "";

  return { rawNodes, userinfo, statusText };
}

function buildSubUrl(reqUrlStr, id) {
  try {
    const origin = new URL(reqUrlStr).origin;
    return `${origin}/sub/${id}`;
  } catch (_) {
    return `/sub/${id}`;
  }
}

function listWithSubUrls(reqUrlStr, store) {
  const itemsObj = (store && store.items) || {};
  const orderedIds = normalizeOrder(store && store.order, itemsObj);
  return orderedIds
    .map((id) => itemsObj[id])
    .filter(Boolean)
    .map((item) =>
      Object.assign({}, item, {
        subUrl: buildSubUrl(reqUrlStr, item.id)
      })
    );
}

async function readJsonBody(ctx) {
  const req = ctx && ctx.request;
  if (!req) return {};
  if (typeof req.text === "function") {
    const raw = await req.text();
    if (!raw || !String(raw).trim()) return {};
    try {
      return JSON.parse(raw);
    } catch (_) {
      throw new Error("请求数据格式不正确");
    }
  }
  if (typeof req.json === "function") {
    return await req.json();
  }
  return {};
}

export default async function (ctx) {
  const reqUrl = (ctx && ctx.request && ctx.request.url) || "";
  let parsed;
  try {
    parsed = new URL(reqUrl);
  } catch (_) {
    return resText(ctx, "请求地址无效", 400);
  }

  const pathname = (parsed.pathname || "/").replace(/\/+$/, "") || "/";
  const method = ((ctx && ctx.request && ctx.request.method) || "GET").toUpperCase();

  const subMatch = pathname.match(/^\/sub\/([a-zA-Z0-9_-]+)$/);
  if (subMatch) {
    const subId = subMatch[1];
    const store = loadStore(ctx);
    const item = store.items[subId];
    if (!item || !item.url) {
      return resText(ctx, "未找到对应的订阅分组", 404);
    }

    try {
      const { rawNodes, userinfo } = await fetchRocketSub(item.url, ctx);
      const out = applyRules(rawNodes, item.rules || {})
        .map((n) => n.raw)
        .join("\n");

      const hdrs = {
        "Profile-Title": encodeURIComponent(item.remark || subId)
      };
      if (userinfo) hdrs["Subscription-Userinfo"] = userinfo;

      return resText(ctx, out, 200, hdrs);
    } catch (e) {
      return resText(
        ctx,
        e && e.message ? e.message : "订阅拉取失败，请稍后重试",
        502
      );
    }
  }

  if (pathname === "/api/list") {
    if (method !== "GET") return resErr(ctx, "不支持的请求方式", 405);
    const store = loadStore(ctx);
    return resJson(ctx, {
      ok: true,
      order: store.order,
      items: listWithSubUrls(reqUrl, store)
    });
  }

  if (pathname === "/api/pull") {
    if (method !== "POST") return resErr(ctx, "不支持的请求方式", 405);
    let body = {};
    try {
      body = await readJsonBody(ctx);
    } catch (e) {
      return resErr(ctx, e.message, 400);
    }

    const u = String(body.url || "").trim();
    if (!u) return resErr(ctx, "请先填写订阅链接", 400);
    try {
      const p = new URL(u);
      if (p.protocol !== "http:" && p.protocol !== "https:") {
        return resErr(ctx, "订阅链接需以 http:// 或 https:// 开头", 400);
      }
    } catch (_) {
      return resErr(ctx, "订阅链接格式无效，请检查后重试", 400);
    }

    try {
      const { rawNodes, userinfo, statusText } = await fetchRocketSub(u, ctx);
      return resJson(ctx, {
        ok: true,
        totalCount: rawNodes.length,
        userinfo,
        statusText,
        rawNodes,
        nodes: applyRules(rawNodes, body.rules || {})
      });
    } catch (e) {
      return resErr(ctx, e && e.message ? e.message : "订阅拉取失败，请稍后重试", 502);
    }
  }

  if (pathname === "/api/preview") {
    if (method !== "POST") return resErr(ctx, "不支持的请求方式", 405);
    let body = {};
    try {
      body = await readJsonBody(ctx);
    } catch (e) {
      return resErr(ctx, e.message, 400);
    }

    return resJson(ctx, {
      ok: true,
      nodes: applyRules(Array.isArray(body.nodes) ? body.nodes : [], body.rules || {})
    });
  }

  if (pathname === "/api/save") {
    if (method !== "POST") return resErr(ctx, "不支持的请求方式", 405);
    let body = {};
    try {
      body = await readJsonBody(ctx);
    } catch (e) {
      return resErr(ctx, e.message, 400);
    }

    const store = loadStore(ctx);

    if (body.reorder && Array.isArray(body.order)) {
      const nextOrder = body.order.map((x) => String(x || "").trim()).filter(Boolean);
      store.order = normalizeOrder(nextOrder, store.items);
      const saved = saveStore(ctx, store);
      return resJson(ctx, {
        ok: true,
        order: saved.order,
        items: listWithSubUrls(reqUrl, saved)
      });
    }

    const u = String(body.url || "").trim();
    const rem = String(body.remark || "").trim() || "未命名订阅";
    if (!u) return resErr(ctx, "请先填写订阅链接", 400);
    try {
      const p = new URL(u);
      if (p.protocol !== "http:" && p.protocol !== "https:") {
        return resErr(ctx, "订阅链接需以 http:// 或 https:// 开头", 400);
      }
    } catch (_) {
      return resErr(ctx, "订阅链接格式无效，请检查后重试", 400);
    }

    const id = String(body.id || "").trim() || makeSubId(u);
    const subUrl = buildSubUrl(reqUrl, id);
    store.items[id] = {
      id,
      remark: rem,
      url: u,
      subUrl,
      rules: body.rules || {},
      updatedAt: Date.now()
    };
    if (!store.order.includes(id)) {
      store.order.push(id);
    }

    const saved = saveStore(ctx, store);

    return resJson(ctx, {
      ok: true,
      id,
      subUrl,
      order: saved.order,
      item: saved.items[id],
      items: listWithSubUrls(reqUrl, saved)
    });
  }

  if (pathname === "/api/del") {
    if (method !== "POST") return resErr(ctx, "不支持的请求方式", 405);
    let body = {};
    try {
      body = await readJsonBody(ctx);
    } catch (e) {
      return resErr(ctx, e.message, 400);
    }

    const store = loadStore(ctx);
    const id = String(body.id || "").trim();
    if (!id) return resErr(ctx, "缺少要删除的分组标识", 400);

    if (store.items[id]) {
      delete store.items[id];
      store.order = store.order.filter((x) => x !== id);
      saveStore(ctx, store);
    }

    const saved = loadStore(ctx);
    return resJson(ctx, {
      ok: true,
      id,
      order: saved.order,
      items: listWithSubUrls(reqUrl, saved)
    });
  }

  return resText(ctx, "页面不存在", 404);
}
