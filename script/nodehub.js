export default async function (ctx) {
  const req = ctx.request || {};
  const url = String(req.url || "");
  const method = String(req.method || "GET").toUpperCase();
  const CONFIG_KEY = "NodeHub";
  const SUB_UA = "Shadowrocket/3218 CFNetwork/3860.600.12 Darwin/25.5.2 iPhone18,2";

  function loadConfig() {
    try {
      const raw = ctx.storage.get(CONFIG_KEY);
      if (!raw) return { groups: {} };
      const parsed = JSON.parse(String(raw));
      if (parsed && typeof parsed === "object" && parsed.groups && typeof parsed.groups === "object") {
        return { groups: parsed.groups };
      }
      return { groups: {} };
    } catch (e) {
      return { groups: {} };
    }
  }

  function saveConfig(cfg) {
    ctx.storage.set(CONFIG_KEY, JSON.stringify({ groups: cfg.groups || {} }));
  }

  function jsonOut(status, obj) {
    return {
      response: {
        status,
        headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-cache" },
        body: JSON.stringify(obj)
      }
    };
  }

  function textOut(status, body, extraHeaders) {
    const headers = { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-cache" };
    if (extraHeaders && typeof extraHeaders === "object") {
      Object.keys(extraHeaders).forEach((k) => {
        if (extraHeaders[k] !== undefined && extraHeaders[k] !== "") headers[k] = extraHeaders[k];
      });
    }
    return {
      response: {
        status,
        headers,
        body: String(body)
      }
    };
  }

  /* 根据原始订阅地址确定性生成特征标识（与前端保持一致） */
  function genSourceKey(sourceUrl) {
    const raw = String(sourceUrl || "").trim();
    let h1 = 0x811c9dc5;
    let h2 = 0x01000193;
    for (let i = 0; i < raw.length; i++) {
      const c = raw.charCodeAt(i);
      h1 ^= c;
      h1 = Math.imul(h1, 0x01000193) >>> 0;
      h2 ^= (c + i * 31);
      h2 = Math.imul(h2, 0x85ebca6b) >>> 0;
    }
    const hex = (h1.toString(16).padStart(8, "0") + h2.toString(16).padStart(8, "0")).slice(0, 12);
    let hostTag = "";
    try {
      const u = new URL(raw);
      hostTag = u.hostname.replace(/^www\./i, "").split(".")[0].toLowerCase().replace(/[^a-z0-9]/g, "").slice(0, 8);
    } catch (e) {}
    return `${hostTag ? hostTag + "-" : ""}${hex.slice(0, 4)}-${hex.slice(4, 8)}-${hex.slice(8, 12)}`;
  }

  function escapeRegExp(s) {
    return String(s).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }

  function decB64(str) {
    const clean = str.replace(/\s+/g, "");
    if (!clean || clean.length < 8 || !/^[A-Za-z0-9+/=_-]+$/.test(clean)) return null;
    try {
      let norm = clean.replace(/-/g, "+").replace(/_/g, "/");
      while (norm.length % 4) norm += "=";
      const bin = atob(norm);
      const bytes = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
      return new TextDecoder("utf-8", { fatal: false }).decode(bytes);
    } catch (e) {
      return null;
    }
  }

  function encB64(str) {
    try {
      const bytes = new TextEncoder().encode(str);
      let bin = "";
      for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
      return btoa(bin);
    } catch (e) {
      return str;
    }
  }

  function toBytes(numStr, unitStr) {
    const n = parseFloat(numStr);
    if (!isFinite(n)) return 0;
    const u = String(unitStr || "GB").toUpperCase();
    const mul = u.startsWith("T") ? 1024 ** 4 : u.startsWith("G") ? 1024 ** 3 : u.startsWith("M") ? 1024 ** 2 : u.startsWith("K") ? 1024 : 1;
    return Math.round(n * mul);
  }

  function fmtGB(bytes) {
    return (Math.max(0, bytes) / (1024 ** 3)).toFixed(2) + "GB";
  }

  function parseTrafficLine(rawText) {
    const decoded = decB64(String(rawText || ""));
    const src = (decoded && (decoded.includes("://") || decoded.includes("\n") || decoded.includes("STATUS="))) ? decoded : String(rawText || "");
    const lines = src.split(/\r?\n/);
    for (let i = 0; i < lines.length; i++) {
      const line = lines[i].trim();
      const pos = line.indexOf("STATUS=");
      if (pos === -1) continue;
      const info = line.slice(pos + 7);
      const upM = info.match(/↑\s*[:：]?\s*([0-9.]+)\s*([KMGTP]?i?B)/i);
      const dnM = info.match(/↓\s*[:：]?\s*([0-9.]+)\s*([KMGTP]?i?B)/i);
      const ttM = info.match(/TOT\s*[:：]?\s*([0-9.]+)\s*([KMGTP]?i?B)/i);
      const exM = info.match(/Expires?\s*[:：]?\s*([^\r\n|]+)/i);

      const upB = upM ? toBytes(upM[1], upM[2]) : 0;
      const dnB = dnM ? toBytes(dnM[1], dnM[2]) : 0;
      const ttB = ttM ? toBytes(ttM[1], ttM[2]) : 0;
      const remB = Math.max(0, ttB - upB - dnB);

      const expRaw = exM ? exM[1].trim() : "";
      const isLong = !expRaw || /长期|永久|无限|never/i.test(expRaw);
      const expText = isLong ? "长期" : expRaw;
      let expTs = 0;
      if (!isLong) {
        const parsedTs = Date.parse(expRaw.replace(/\//g, "-"));
        if (isFinite(parsedTs)) expTs = Math.floor(parsedTs / 1000);
      }

      return {
        totalText: ttM ? (ttM[1] + ttM[2].toUpperCase()) : fmtGB(ttB),
        remainText: fmtGB(remB),
        expireText: expText,
        header: `upload=${upB}; download=${dnB}; total=${ttB}; expire=${expTs}`
      };
    }
    return null;
  }

  function isStatusItem(line) {
    return /^STATUS=/i.test(String(line || "").trim());
  }

  function parseSortKeys(sortStr) {
    return String(sortStr || "")
      .split(/[>|/,\uFF0C\r\n]+/)
      .map((s) => s.trim())
      .filter(Boolean);
  }

  function getSortRank(name, keys) {
    if (!keys || !keys.length) return 0;
    const target = String(name || "");
    for (let i = 0; i < keys.length; i++) {
      if (target.includes(keys[i])) return i;
    }
    return keys.length;
  }

  function sortEntriesByKeys(entries, keys) {
    if (!Array.isArray(entries) || !keys || !keys.length) return Array.isArray(entries) ? entries.slice() : [];
    return entries
      .map((entry, idx) => ({
        entry,
        idx,
        rank: getSortRank(entry.name, keys)
      }))
      .sort((a, b) => (a.rank !== b.rank ? a.rank - b.rank : a.idx - b.idx))
      .map((x) => x.entry);
  }

  function normalizeStrips(g) {
    if (!Array.isArray(g && g.strips)) return [];
    return g.strips.map((s) => String(s || "").trim()).filter(Boolean);
  }

  function normalizeRenames(g) {
    if (!Array.isArray(g && g.renames)) return [{ from: "", to: "" }];
    const list = g.renames.map((r) => ({
      from: String((r && r.from) || "").trim(),
      to: (r && r.to !== undefined) ? String(r.to) : ""
    }));
    return list.length ? list : [{ from: "", to: "" }];
  }

  function makeStrictRe(pat, flags, label) {
    const raw = String(pat || "").trim();
    if (!raw) return null;
    try {
      return new RegExp(raw, flags || "");
    } catch (e) {
      throw new Error(`${label}正则表达式无效：${raw}`);
    }
  }

  function makeStripMatcher(pat) {
    const raw = String(pat || "").trim();
    if (!raw) return null;
    try {
      return new RegExp(raw, "g");
    } catch (e) {
      return new RegExp(escapeRegExp(raw), "g");
    }
  }

  function buildCompiledRules(g) {
    const rawStrips = normalizeStrips(g);
    const rawRenames = normalizeRenames(g);
    return {
      inc: makeStrictRe(g.include, "", "节点保留"),
      exc: makeStrictRe(g.exclude, "", "节点排除"),
      strips: rawStrips.map(makeStripMatcher).filter(Boolean),
      renames: rawRenames.map((r) => ({
        re: makeStrictRe(r.from, "g", "匹配原始"),
        to: r.to
      })),
      sortKeys: parseSortKeys(g.sort)
    };
  }

  function transformName(origName, rules) {
    if (rules.inc && !rules.inc.test(origName)) return null;
    if (rules.exc && rules.exc.test(origName)) return null;
    let next = origName;
    if (Array.isArray(rules.strips)) {
      rules.strips.forEach((re) => {
        if (re) next = next.replace(re, "");
      });
    }
    if (Array.isArray(rules.renames)) {
      rules.renames.forEach((r) => {
        if (r.re && r.to !== "") next = next.replace(r.re, r.to);
      });
    }
    next = next.replace(/\s+/g, " ").trim();
    return next || null;
  }

  function previewNodesByRule(rawNodes, g) {
    const rules = buildCompiledRules(g);
    const list = Array.isArray(rawNodes) ? rawNodes : [];
    const mapped = [];
    list.forEach((item, idx) => {
      const orig = typeof item === "string"
        ? item
        : String((item && item.name) || ("节点 " + (idx + 1)));
      const next = transformName(orig, rules);
      if (!next) return;
      mapped.push({
        orig,
        next,
        changed: next !== orig
      });
    });
    return sortEntriesByKeys(mapped, rules.sortKeys);
  }

  function getNodeName(line, idx) {
    const hashIdx = line.indexOf("#");
    if (hashIdx > -1 && hashIdx < line.length - 1) {
      try {
        return decodeURIComponent(line.slice(hashIdx + 1)).trim() || ("节点 " + (idx + 1));
      } catch (e) {
        return line.slice(hashIdx + 1).trim() || ("节点 " + (idx + 1));
      }
    }
    if (/^vmess:\/\//i.test(line)) {
      const jsonStr = decB64(line.slice(8));
      if (jsonStr) {
        try {
          const obj = JSON.parse(jsonStr);
          if (obj && obj.ps) return String(obj.ps).trim() || ("节点 " + (idx + 1));
        } catch (e) {}
      }
    }
    return line.trim();
  }

  function extractNodes(rawText) {
    const decoded = decB64(rawText);
    const src = (decoded && (decoded.includes("://") || decoded.includes("\n"))) ? decoded : rawText;
    return src.split(/\r?\n/).map((s) => s.trim()).filter((s) => s && !isStatusItem(s)).map((line, i) => ({
      name: getNodeName(line, i),
      raw: line
    }));
  }

  if (/^https?:\/\/node\.hub\/api\/config(?:\?|$)/.test(url)) {
    const cfg = loadConfig();
    if (method === "GET") return jsonOut(200, { ok: true, groups: cfg.groups });

    let payload = {};
    try {
      const rawBody = typeof req.body === "string" ? req.body : (req.text ? await req.text() : "");
      if (rawBody) payload = JSON.parse(rawBody);
    } catch (e) {
      return jsonOut(400, { ok: false, message: "无效 JSON 请求体" });
    }

    if (method === "POST" && payload.action === "preview") {
      try {
        const items = previewNodesByRule(payload.nodes, payload.rule || {});
        return jsonOut(200, { ok: true, items });
      } catch (err) {
        return jsonOut(400, { ok: false, message: err && err.message ? err.message : String(err) });
      }
    }

    if (method === "POST" && payload.action === "fetch") {
      const targetUrl = String(payload.url || "").trim();
      if (!targetUrl) return jsonOut(400, { ok: false, message: "缺少订阅地址" });
      try {
        const res = await ctx.http.get(targetUrl, { headers: { "User-Agent": SUB_UA } });
        if (!res || res.status >= 400) {
          return jsonOut(502, { ok: false, message: "HTTP " + (res ? res.status : "unknown") });
        }
        const rawBody = await res.text();
        return jsonOut(200, {
          ok: true,
          nodes: extractNodes(rawBody),
          traffic: parseTrafficLine(rawBody)
        });
      } catch (err) {
        return jsonOut(502, { ok: false, message: err && err.message ? err.message : String(err) });
      }
    }

    if (method === "POST" || method === "PUT") {
      const g = payload.group || {};
      const sourceUrl = String(g.sourceUrl || "").trim();
      if (!sourceUrl) return jsonOut(400, { ok: false, message: "原始订阅地址不能为空" });

      const id = genSourceKey(sourceUrl);
      const oldId = String(payload.oldId || g.id || "").trim();
      if (oldId && oldId !== id && cfg.groups[oldId]) {
        delete cfg.groups[oldId];
      }

      const strips = normalizeStrips(g);
      const renames = normalizeRenames(g);
      cfg.groups[id] = {
        id,
        remark: String(g.remark || "未命名分组").trim(),
        sourceUrl,
        include: String(g.include || "").trim(),
        exclude: String(g.exclude || "").trim(),
        strips,
        renames,
        sort: String(g.sort || "").trim(),
        updatedAt: String(g.updatedAt || new Date().toISOString())
      };
      saveConfig(cfg);
      return jsonOut(200, { ok: true, id, groups: cfg.groups });
    }

    if (method === "DELETE") {
      const delId = String(payload.id || "").trim();
      if (!delId) return jsonOut(400, { ok: false, message: "缺少分组 ID" });
      delete cfg.groups[delId];
      saveConfig(cfg);
      return jsonOut(200, { ok: true, groups: cfg.groups });
    }

    return jsonOut(405, { ok: false, message: "不支持的方法" });
  }

  const m = url.match(/^https?:\/\/node\.hub\/sub\/([A-Za-z0-9-]+)(?:\?.*)?$/);
  if (!m) return;

  const id = m[1];
  const cfg = loadConfig();
  const group = cfg.groups[id];
  if (!group || !group.sourceUrl) return textOut(404, "Group not found: " + id);

  function applyRules(rawText, g) {
    const rules = buildCompiledRules(g);
    const decoded = decB64(rawText);
    const isB64 = Boolean(decoded && (decoded.includes("://") || decoded.includes("\n")));
    const content = isB64 ? decoded : rawText;

    const entries = [];
    content.split(/\r?\n/).forEach((rawLine, idx) => {
      const line = rawLine.trim();
      if (!line || isStatusItem(line)) return;

      if (/^vmess:\/\//i.test(line)) {
        const b64Part = line.slice(8);
        const jsonStr = decB64(b64Part);
        if (jsonStr) {
          try {
            const obj = JSON.parse(jsonStr);
            const origPs = obj.ps !== undefined ? String(obj.ps) : ("节点 " + (idx + 1));
            const finalPs = transformName(origPs, rules);
            if (!finalPs) return;
            obj.ps = finalPs;
            entries.push({
              name: finalPs,
              line: "vmess://" + encB64(JSON.stringify(obj))
            });
            return;
          } catch (e) {}
        }
      }

      const hashIdx = line.indexOf("#");
      const prefix = hashIdx > -1 ? line.slice(0, hashIdx) : line;
      const origName = hashIdx > -1
        ? (() => { try { return decodeURIComponent(line.slice(hashIdx + 1)); } catch (e) { return line.slice(hashIdx + 1); } })()
        : ("节点 " + (idx + 1));

      const finalName = transformName(origName, rules);
      if (!finalName) return;

      entries.push({
        name: finalName,
        line: prefix + "#" + encodeURIComponent(finalName)
      });
    });

    const sortedLines = sortEntriesByKeys(entries, rules.sortKeys).map((e) => e.line);
    const joined = sortedLines.join("\n");
    return isB64 ? encB64(joined) : joined;
  }

  try {
    const res = await ctx.http.get(group.sourceUrl, { headers: { "User-Agent": SUB_UA } });
    if (!res || res.status >= 400) return textOut(502, "Upstream status: " + (res ? res.status : "unknown"));
    const rawBody = await res.text();
    const traffic = parseTrafficLine(rawBody);
    const finalBody = applyRules(rawBody, group);
    const extraHeaders = {};
    if (traffic && traffic.header) {
      extraHeaders["Subscription-Userinfo"] = traffic.header;
    }
    return textOut(200, finalBody, extraHeaders);
  } catch (err) {
    return textOut(502, "Fetch upstream error: " + (err && err.message ? err.message : String(err)));
  }
}
