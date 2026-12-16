export default async function(ctx) {
  var STORAGE_KEY = "NodeMaster";
  var SUB_UA = "Shadowrocket/3218 CFNetwork/3860.600.12 Darwin/25.5.0 iPhone18.1";
  var FETCH_TIMEOUT_MS = 10000;

  var parsedUrl;
  try {
    parsedUrl = new URL(ctx.request.url);
  } catch (e) {
    return jsonResp({ ok: false, error: "Invalid URL" }, 400);
  }

  var pathname = parsedUrl.pathname || "/";
  var method = (ctx.request.method || "GET").toUpperCase();

  function jsonResp(data, status) {
    return ctx.respond({
      status: status || 200,
      headers: {
        "Content-Type": "application/json; charset=utf-8",
        "Cache-Control": "no-cache"
      },
      body: method === "HEAD" ? "" : JSON.stringify(data, null, 2)
    });
  }

  function saveStore(store) {
    var payload = {
      groups: Array.isArray(store && store.groups) ? store.groups : []
    };
    ctx.storage.set(STORAGE_KEY, JSON.stringify(payload, null, 2));
  }

  function loadStore() {
    var raw = ctx.storage.get(STORAGE_KEY);
    var store = null;
    if (typeof raw === "string" && raw.trim()) {
      try {
        store = JSON.parse(raw);
      } catch (e) {
        store = null;
      }
    } else if (raw && typeof raw === "object") {
      store = raw;
    }
    if (!store || typeof store !== "object" || !Array.isArray(store.groups)) {
      store = { groups: [] };
      saveStore(store);
    }
    return store;
  }

  function hash32(str, seed) {
    var h = (seed || 0x811c9dc5) >>> 0;
    var s = String(str || "");
    for (var i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 0x01000193) >>> 0;
    }
    return h >>> 0;
  }

  function pad6(n) {
    var s = String(Math.abs(Math.floor(n)) % 1000000);
    while (s.length < 6) s = "0" + s;
    return s;
  }

  function buildDeterministicGroupId(rawNodes, fallbackUrl) {
    var list = Array.isArray(rawNodes) ? rawNodes : [];
    var sigParts = [];
    for (var i = 0; i < list.length; i++) {
      var item = list[i];
      var raw = typeof item === "string" ? item : ((item && item.raw) || "");
      if (!raw) continue;
      sigParts.push(String(raw).trim().split("#")[0]);
    }
    sigParts.sort();
    var basis = sigParts.length ? sigParts.join("|") : String(fallbackUrl || "").trim();

    var h1 = hash32(basis, 0x811c9dc5);
    var h2 = hash32(basis + "#n", 0x9e3779b9);
    var h3 = hash32(basis + "#p", 0x85ebca6b);

    var digits = pad6(h1) + pad6(h2);
    var letters = "abcdef";
    var tail1 = letters.charAt(h1 % letters.length);
    var tail2 = letters.charAt(h3 % letters.length);
    return digits.slice(0, 5) + tail1 + digits.slice(5, 10) + tail2;
  }

  function safeDecodeBase64(str) {
    try {
      var clean = String(str || "").replace(/\s+/g, "").replace(/-/g, "+").replace(/_/g, "/");
      while (clean.length % 4 !== 0) clean += "=";
      if (typeof atob === "function") {
        var bin = atob(clean);
        var bytes = new Uint8Array(bin.length);
        for (var i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
        return new TextDecoder("utf-8").decode(bytes);
      }
    } catch (e) {}
    return "";
  }

  function encodeBase64Utf8(str) {
    try {
      if (typeof TextEncoder !== "undefined" && typeof btoa === "function") {
        var bytes = new TextEncoder().encode(String(str || ""));
        var bin = "";
        for (var i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
        return btoa(bin);
      }
    } catch (e) {}
    return String(str || "");
  }

  function safeDecodeURIComponent(s) {
    try {
      return decodeURIComponent(s);
    } catch (e) {
      return s;
    }
  }

  function parseSizeToBytes(rawVal) {
    var s = String(rawVal || "").trim();
    var m = s.match(/^(-?[\d.]+)\s*(TB|GB|MB|KB|B)$/i);
    if (!m) return null;
    var val = Number(m[1]);
    if (!isFinite(val)) return null;
    var unit = m[2].toUpperCase();
    var mult = 1;
    if (unit === "TB") mult = 1099511627776;
    else if (unit === "GB") mult = 1073741824;
    else if (unit === "MB") mult = 1048576;
    else if (unit === "KB") mult = 1024;
    return Math.round(val * mult);
  }

  function formatBytes(bytes) {
    var num = Number(bytes);
    if (!isFinite(num)) return "";
    var sign = num < 0 ? "-" : "";
    num = Math.abs(num);
    if (num === 0) return "0 B";
    var units = ["B", "KB", "MB", "GB", "TB"];
    var idx = 0;
    while (num >= 1024 && idx < units.length - 1) {
      num = num / 1024;
      idx++;
    }
    return sign + (idx === 0 ? String(Math.round(num)) : num.toFixed(2)) + " " + units[idx];
  }

  function parseExpireToUnixSec(rawExp) {
    var s = String(rawExp || "").trim();
    if (!s || s.indexOf("长期") !== -1 || s.indexOf("永久") !== -1 || s.toLowerCase() === "unlimited") {
      return 0;
    }
    var normalized = s.replace(/\//g, "-");
    var ts = Date.parse(normalized);
    if (isNaN(ts)) return 0;
    return Math.floor(ts / 1000);
  }

  function extractTrafficFromContent(rawText) {
    var text = String(rawText || "");
    var decoded = safeDecodeBase64(text);
    var candidates = [text];
    if (decoded && decoded !== text) candidates.push(decoded);

    for (var c = 0; c < candidates.length; c++) {
      var src = candidates[c];
      var lines = src.split(/\r?\n/);
      for (var i = 0; i < lines.length; i++) {
        var line = lines[i].trim();
        if (!line) continue;
        if (line.indexOf("STATUS=") !== -1 || (line.indexOf("TOT:") !== -1 && line.indexOf("Expires:") !== -1)) {
          var upMatch = line.match(/↑\s*:\s*([\d.]+\s*(?:TB|GB|MB|KB|B))/i);
          var downMatch = line.match(/↓\s*:\s*([\d.]+\s*(?:TB|GB|MB|KB|B))/i);
          var totMatch = line.match(/TOT\s*:\s*([\d.]+\s*(?:TB|GB|MB|KB|B))/i);
          var expMatch = line.match(/Expires\s*:\s*([^\s,;|]+)/i);

          var totStr = totMatch ? totMatch[1].replace(/\s+/g, "") : "";
          var totBytes = totStr ? parseSizeToBytes(totStr) : null;
          var upBytes = upMatch ? (parseSizeToBytes(upMatch[1]) || 0) : 0;
          var downBytes = downMatch ? (parseSizeToBytes(downMatch[1]) || 0) : 0;

          var remainBytes = totBytes !== null ? (totBytes - (upBytes + downBytes)) : null;
          var remainStr = remainBytes !== null ? formatBytes(remainBytes) : "";

          var rawExp = expMatch ? String(expMatch[1] || "").trim() : "";
          var expireSec = parseExpireToUnixSec(rawExp);
          var expText = "长期有效";
          if (rawExp && rawExp.indexOf("长期") === -1 && rawExp.indexOf("永久") === -1 && rawExp.toLowerCase() !== "unlimited") {
            expText = "到期 " + rawExp;
          }

          var totalText = totStr ? ("全部流量 " + totStr) : "";
          var remainText = remainStr ? ("剩余流量 " + remainStr) : "";
          var parts = [];
          if (totalText) parts.push(totalText);
          if (remainText) parts.push(remainText);
          if (expText) parts.push(expText);

          return {
            totalText: totalText,
            remainText: remainText,
            expireText: expText,
            summary: parts.join(" · ") || line,
            uploadBytes: upBytes,
            downloadBytes: downBytes,
            totalBytes: totBytes || 0,
            remainBytes: remainBytes,
            expireSec: expireSec
          };
        }
      }
    }

    return null;
  }

  function buildUserInfoHeader(traffic) {
    if (!traffic) return "";
    var up = Math.max(0, Math.round(Number(traffic.uploadBytes) || 0));
    var down = Math.max(0, Math.round(Number(traffic.downloadBytes) || 0));
    var tot = Math.max(0, Math.round(Number(traffic.totalBytes) || 0));
    var exp = Math.max(0, Math.floor(Number(traffic.expireSec) || 0));
    if (tot === 0 && up === 0 && down === 0 && exp === 0) return "";
    return "upload=" + up + "; download=" + down + "; total=" + tot + "; expire=" + exp;
  }

  function extractProtocol(uri) {
    var line = String(uri || "").trim();
    var m = line.match(/^([a-zA-Z0-9+.-]+):\/\//);
    return m ? m[1].toUpperCase() : "UNKNOWN";
  }

  function extractNodeName(uri) {
    var line = String(uri || "").trim();
    if (!line) return "";
    var hashIdx = line.indexOf("#");
    if (hashIdx !== -1) {
      return safeDecodeURIComponent(line.slice(hashIdx + 1)).trim();
    }
    if (line.indexOf("vmess://") === 0) {
      var rawJson = safeDecodeBase64(line.slice(8));
      try {
        var obj = JSON.parse(rawJson);
        if (obj && obj.ps) return String(obj.ps).trim();
      } catch (e) {}
    }
    return line;
  }

  function setNodeName(uri, newName) {
    var line = String(uri || "").trim();
    var encodedName = encodeURIComponent(String(newName || ""));
    if (line.indexOf("vmess://") === 0) {
      var rawJson = safeDecodeBase64(line.slice(8));
      try {
        var obj = JSON.parse(rawJson);
        obj.ps = String(newName || "");
        return "vmess://" + encodeBase64Utf8(JSON.stringify(obj));
      } catch (e) {}
    }
    var hashIdx = line.indexOf("#");
    if (hashIdx !== -1) {
      return line.slice(0, hashIdx + 1) + encodedName;
    }
    return line + "#" + encodedName;
  }

  function parseMiniProgramSub(rawText) {
    var text = String(rawText || "").trim();
    if (!text) return [];
    var decoded = safeDecodeBase64(text);
    var source = decoded && (decoded.indexOf("://") !== -1 || decoded.indexOf("\n") !== -1) ? decoded : text;
    var lines = source.split(/\r?\n/);
    var protocols = ["vmess://", "vless://", "trojan://", "ss://", "ssr://", "hysteria://", "hysteria2://", "hy2://", "tuic://", "wireguard://", "anytls://"];
    var nodes = [];
    for (var i = 0; i < lines.length; i++) {
      var l = lines[i].trim();
      if (!l) continue;
      var matched = false;
      for (var p = 0; p < protocols.length; p++) {
        if (l.indexOf(protocols[p]) === 0) {
          matched = true;
          break;
        }
      }
      if (matched) {
        nodes.push({
          raw: l,
          name: extractNodeName(l) || ("节点 " + (nodes.length + 1)),
          protocol: extractProtocol(l)
        });
      }
    }
    return nodes;
  }

  function buildRegex(pattern) {
    var p = String(pattern || "").trim();
    if (!p) return null;
    try {
      return new RegExp(p);
    } catch (e) {
      return null;
    }
  }

  function toGlobalRegex(re) {
    if (!re) return null;
    return new RegExp(re.source, re.flags.indexOf("g") === -1 ? re.flags + "g" : re.flags);
  }

  function matchesName(re, name) {
    if (!re) return false;
    re.lastIndex = 0;
    return !!(name && re.test(name));
  }

  function removeMatchedFromName(name, re) {
    var gRe = toGlobalRegex(re);
    if (!gRe || !name) return name || "";
    return String(name).replace(gRe, "").replace(/\s{2,}/g, " ").trim();
  }

  function normalizePatternList(val) {
    if (!Array.isArray(val)) return [];
    var out = [];
    for (var i = 0; i < val.length; i++) {
      var v = String(val[i] || "").trim();
      if (v) out.push(v);
    }
    return out;
  }

  function normalizeRenameList(val) {
    if (!Array.isArray(val)) return [];
    var out = [];
    for (var i = 0; i < val.length; i++) {
      var item = val[i] || {};
      var match = String(item.match || "").trim();
      var to = String(item.to || "");
      if (match) out.push({ match: match, to: to });
    }
    return out;
  }

  function normalizeSortOrder(val) {
    var s = String(val || "").trim();
    if (!s) return [];
    var parts = s.split(/\s*(?:>|→|\r?\n)\s*/);
    var tokens = [];
    for (var j = 0; j < parts.length; j++) {
      var t = String(parts[j] || "").trim();
      if (t && tokens.indexOf(t) === -1) tokens.push(t);
    }
    return tokens;
  }

  function normalizeRulesInput(rules) {
    var r = rules || {};
    return {
      keep: normalizePatternList(r.keep),
      remove: normalizePatternList(r.remove),
      delName: normalizePatternList(r.delName),
      rename: normalizeRenameList(r.rename),
      sort: normalizeSortOrder(r.sort)
    };
  }

  function getSortRank(name, sortTokens) {
    if (!Array.isArray(sortTokens) || !sortTokens.length) return -1;
    var target = String(name || "");
    for (var i = 0; i < sortTokens.length; i++) {
      if (target.indexOf(sortTokens[i]) !== -1) return i;
    }
    return sortTokens.length;
  }

  function processNodes(nodes, rules) {
    var nr = normalizeRulesInput(rules);
    var keepRes = [];
    for (var a = 0; a < nr.keep.length; a++) {
      var kr = buildRegex(nr.keep[a]);
      if (kr) keepRes.push(kr);
    }
    var removeRes = [];
    for (var b = 0; b < nr.remove.length; b++) {
      var rr = buildRegex(nr.remove[b]);
      if (rr) removeRes.push(rr);
    }
    var delNameRes = [];
    for (var c = 0; c < nr.delName.length; c++) {
      var dr = buildRegex(nr.delName[c]);
      if (dr) delNameRes.push(dr);
    }
    var renamePairs = [];
    for (var rp = 0; rp < nr.rename.length; rp++) {
      var reObj = buildRegex(nr.rename[rp].match);
      if (reObj) renamePairs.push({ re: reObj, to: nr.rename[rp].to });
    }

    var list = Array.isArray(nodes) ? nodes : [];
    var result = [];

    for (var i = 0; i < list.length; i++) {
      var item = list[i];
      var raw = typeof item === "string" ? item : ((item && item.raw) || "");
      if (!raw) continue;
      var name = (typeof item === "object" && item && item.name) ? item.name : extractNodeName(raw);
      var protocol = (typeof item === "object" && item && item.protocol) ? String(item.protocol).toUpperCase() : extractProtocol(raw);

      if (keepRes.length > 0) {
        var anyKeep = false;
        for (var k = 0; k < keepRes.length; k++) {
          if (matchesName(keepRes[k], name)) {
            anyKeep = true;
            break;
          }
        }
        if (!anyKeep) continue;
      }

      var anyRemove = false;
      for (var rm = 0; rm < removeRes.length; rm++) {
        if (matchesName(removeRes[rm], name)) {
          anyRemove = true;
          break;
        }
      }
      if (anyRemove) continue;

      var nextName = name;
      var changed = false;

      for (var dn = 0; dn < delNameRes.length; dn++) {
        var afterDel = removeMatchedFromName(nextName, delNameRes[dn]);
        if (afterDel !== nextName) {
          nextName = afterDel;
          changed = true;
        }
      }

      for (var rn = 0; rn < renamePairs.length; rn++) {
        var pair = renamePairs[rn];
        if (matchesName(pair.re, nextName)) {
          var gPair = toGlobalRegex(pair.re);
          var afterRen = String(nextName).replace(gPair, pair.to).trim();
          if (afterRen !== nextName) {
            nextName = afterRen;
            changed = true;
          }
        }
      }

      var nextRaw = changed ? setNodeName(raw, nextName) : raw;

      result.push({
        raw: nextRaw,
        name: nextName || ("未命名节点 " + (result.length + 1)),
        protocol: protocol
      });
    }

    if (nr.sort.length > 0 && result.length > 1) {
      var indexed = [];
      for (var idx = 0; idx < result.length; idx++) {
        indexed.push({
          node: result[idx],
          idx: idx,
          rank: getSortRank(result[idx].name, nr.sort)
        });
      }
      indexed.sort(function(x, y) {
        if (x.rank !== y.rank) return x.rank - y.rank;
        return x.idx - y.idx;
      });
      var sorted = [];
      for (var sIdx = 0; sIdx < indexed.length; sIdx++) {
        sorted.push(indexed[sIdx].node);
      }
      result = sorted;
    }

    return result;
  }

  async function fetchSubByUrl(url) {
    var timerId = null;
    var timeoutPromise = new Promise(function(_, reject) {
      timerId = setTimeout(function() {
        reject(new Error("请求超时（超过 10 秒）"));
      }, FETCH_TIMEOUT_MS);
    });

    try {
      var reqPromise = ctx.http.get(url, {
        headers: {
          "User-Agent": SUB_UA
        }
      }).then(function(resp) {
        return resp.text();
      });

      var text = await Promise.race([reqPromise, timeoutPromise]);
      var traffic = extractTrafficFromContent(text);
      return { text: text, traffic: traffic };
    } finally {
      if (timerId !== null) clearTimeout(timerId);
    }
  }

  async function readBodyJson() {
    try {
      return await ctx.request.json();
    } catch (e) {
      return {};
    }
  }

  if (pathname === "/api/init" && method === "POST") {
    var store = loadStore();
    return jsonResp({ ok: true, groups: store.groups });
  }

  if (pathname === "/api/pull" && method === "POST") {
    var body = await readBodyJson();
    var url = String(body.url || "").trim();
    if (!url) {
      return jsonResp({ ok: false, error: "请先填写机场订阅 URL" }, 400);
    }
    try {
      var fetched = await fetchSubByUrl(url);
      var rawNodes = parseMiniProgramSub(fetched.text);
      var filtered = processNodes(rawNodes, body.rules || {});
      return jsonResp({
        ok: true,
        rawNodes: rawNodes,
        nodes: filtered,
        count: filtered.length,
        traffic: fetched.traffic
      });
    } catch (err) {
      return jsonResp({ ok: false, error: "拉取失败: " + (err && err.message ? err.message : String(err)) }, 500);
    }
  }

  if (pathname === "/api/preview" && method === "POST") {
    var pBody = await readBodyJson();
    var baseNodes = Array.isArray(pBody.rawNodes) ? pBody.rawNodes : [];
    var processed = processNodes(baseNodes, pBody.rules || {});
    return jsonResp({
      ok: true,
      nodes: processed,
      count: processed.length
    });
  }

  if (pathname === "/api/save" && method === "POST") {
    var sBody = await readBodyJson();
    var remark = String(sBody.remark || "").trim();
    var subUrl = String(sBody.url || "").trim();
    if (!remark || !subUrl) {
      return jsonResp({ ok: false, error: "备注名称与订阅 URL 不能为空" }, 400);
    }
    var curStore = loadStore();
    var oldId = String(sBody.id || "").trim();
    var normRules = normalizeRulesInput(sBody.rules || {});
    var rawNodesForId = Array.isArray(sBody.rawNodes) ? sBody.rawNodes : [];
    var nextId = buildDeterministicGroupId(rawNodesForId, subUrl);

    var groupObj = {
      id: nextId,
      remark: remark,
      url: subUrl,
      rules: normRules,
      updatedAt: Date.now()
    };

    var replacedIdx = -1;
    for (var g = 0; g < curStore.groups.length; g++) {
      var gid = curStore.groups[g].id;
      if (gid === nextId || (oldId && gid === oldId)) {
        replacedIdx = g;
        break;
      }
    }

    if (replacedIdx !== -1) {
      curStore.groups[replacedIdx] = groupObj;
      var filteredGroups = [];
      for (var fIdx = 0; fIdx < curStore.groups.length; fIdx++) {
        if (fIdx === replacedIdx) {
          filteredGroups.push(curStore.groups[fIdx]);
        } else if (curStore.groups[fIdx].id !== nextId && (!oldId || curStore.groups[fIdx].id !== oldId)) {
          filteredGroups.push(curStore.groups[fIdx]);
        }
      }
      curStore.groups = filteredGroups;
    } else {
      curStore.groups.unshift(groupObj);
    }

    saveStore(curStore);
    return jsonResp({ ok: true, group: groupObj, groups: curStore.groups });
  }

  if (pathname === "/api/reorder" && method === "POST") {
    var rBody = await readBodyJson();
    var orderIds = [];
    if (Array.isArray(rBody.ids)) {
      for (var rI = 0; rI < rBody.ids.length; rI++) {
        orderIds.push(String(rBody.ids[rI] || ""));
      }
    }
    var ordStore = loadStore();
    var mapById = {};
    for (var mIdx = 0; mIdx < ordStore.groups.length; mIdx++) {
      mapById[ordStore.groups[mIdx].id] = ordStore.groups[mIdx];
    }
    var reordered = [];
    var seen = {};
    for (var oIdx = 0; oIdx < orderIds.length; oIdx++) {
      var oid = orderIds[oIdx];
      if (mapById[oid] && !seen[oid]) {
        reordered.push(mapById[oid]);
        seen[oid] = true;
      }
    }
    for (var remIdx = 0; remIdx < ordStore.groups.length; remIdx++) {
      var remGrp = ordStore.groups[remIdx];
      if (!seen[remGrp.id]) {
        reordered.push(remGrp);
      }
    }
    ordStore.groups = reordered;
    saveStore(ordStore);
    return jsonResp({ ok: true, groups: ordStore.groups });
  }

  if (pathname === "/api/delete" && method === "POST") {
    var dBody = await readBodyJson();
    var delId = String(dBody.id || "").trim();
    var delStore = loadStore();
    var nextDel = [];
    for (var dIdx = 0; dIdx < delStore.groups.length; dIdx++) {
      if (delStore.groups[dIdx].id !== delId) {
        nextDel.push(delStore.groups[dIdx]);
      }
    }
    delStore.groups = nextDel;
    saveStore(delStore);
    return jsonResp({ ok: true, groups: delStore.groups });
  }

  var subMatch = pathname.match(/^\/([a-zA-Z0-9]+)$/);
  if (subMatch && (method === "GET" || method === "HEAD")) {
    var groupId = subMatch[1];
    var subStore = loadStore();
    var found = null;
    for (var k = 0; k < subStore.groups.length; k++) {
      if (subStore.groups[k].id === groupId) {
        found = subStore.groups[k];
        break;
      }
    }
    if (!found) {
      return ctx.respond({
        status: 404,
        headers: { "Content-Type": "text/plain; charset=utf-8" },
        body: method === "HEAD" ? "" : "Subscription group not found"
      });
    }
    try {
      var upstream = await fetchSubByUrl(found.url);
      var parsed = parseMiniProgramSub(upstream.text);
      var finalNodes = processNodes(parsed, found.rules || {});
      var rawArr = [];
      for (var fnIdx = 0; fnIdx < finalNodes.length; fnIdx++) {
        rawArr.push(finalNodes[fnIdx].raw);
      }
      var outBody = method === "HEAD" ? "" : encodeBase64Utf8(rawArr.join("\n"));
      var respHeaders = {
        "Content-Type": "text/plain; charset=utf-8",
        "Cache-Control": "no-cache"
      };
      var userInfoHeader = buildUserInfoHeader(upstream.traffic);
      if (userInfoHeader) {
        respHeaders["Subscription-Userinfo"] = userInfoHeader;
      }
      return ctx.respond({
        status: 200,
        headers: respHeaders,
        body: outBody
      });
    } catch (e) {
      return ctx.respond({
        status: 502,
        headers: { "Content-Type": "text/plain; charset=utf-8" },
        body: method === "HEAD" ? "" : "Failed to fetch subscription"
      });
    }
  }

  return jsonResp({ ok: false, error: "Not Found" }, 404);
}
