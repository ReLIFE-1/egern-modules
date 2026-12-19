/**
 * YouTube 客户端代理字幕翻译脚本 v1.2.0
 * 解决新版 YouTube 点击 &tlang= 自动翻译字幕直接报错的问题：
 *   1. http-request 阶段：记录 videoId -> targetLang，剥离 &tlang= 并 302 转为 &subtype=Translate 拉取合法原字幕
 *   2. http-response 阶段：本地调用 translate.googleapis.com 翻译（支持 JSON3 / WebVTT / SRV3 XML / Legacy XML），回填双语或仅译文
 * 适用: Egern / Surge (.sgmodule)
 * 仓库: https://github.com/ReLIFE-1/egern-modules
 */
(() => {
  const TARGET_STORE_KEY = "YouTubeSubTarget";
  const CACHE_STORE_KEY = "YouTubeSubCache";
  const MAX_TARGET_ENTRIES = 20;
  const MAX_CACHE_ENTRIES = 6;
  const MAX_CHUNK_ENCODED = 12000;
  const MAX_CHUNKS = 20;
  const CONCURRENCY = 4;

  const LANG_ALIASES = {
    off: "off",
    none: "off",
    false: "off",
    "关闭": "off",
    "关": "off",
    "zh-cn": "zh-CN",
    "zh_cn": "zh-CN",
    "zh-hans": "zh-CN",
    "zh_hans": "zh-CN",
    "zh-sg": "zh-CN",
    zh: "zh-CN",
    cn: "zh-CN",
    "简体中文": "zh-CN",
    "中文（简体）": "zh-CN",
    "中文(简体)": "zh-CN",
    "简体": "zh-CN",
    "zh-tw": "zh-TW",
    "zh_tw": "zh-TW",
    "zh-hk": "zh-TW",
    "zh_hk": "zh-TW",
    "zh-mo": "zh-TW",
    "zh-hant": "zh-TW",
    "zh_hant": "zh-TW",
    tw: "zh-TW",
    "繁体中文": "zh-TW",
    "繁體中文": "zh-TW",
    "中文（繁體）": "zh-TW",
    "中文(繁體)": "zh-TW",
    "中文（繁体）": "zh-TW",
    "繁体": "zh-TW",
    "英语": "en",
    "英文": "en",
    "日语": "ja",
    "日文": "ja",
    "韩语": "ko",
    "韩文": "ko"
  };

  function isPlaceholder(val) {
    if (typeof val !== "string") return false;
    const s = val.trim();
    return Boolean(s) && ((s.includes("{{{") && s.includes("}}}")) || /^\{[a-zA-Z0-9_\u4e00-\u9fa5.-]+\}$/.test(s));
  }

  function toGoogleLang(val, fallback) {
    if (typeof val !== "string") return fallback || "off";
    const s = val.trim();
    if (!s || isPlaceholder(s)) return fallback || "off";
    const lower = s.toLowerCase();
    if (Object.prototype.hasOwnProperty.call(LANG_ALIASES, lower)) return LANG_ALIASES[lower];
    if (Object.prototype.hasOwnProperty.call(LANG_ALIASES, s)) return LANG_ALIASES[s];
    return s;
  }

  function parseBool(val, fallback) {
    if (typeof val === "boolean") return val;
    if (typeof val === "string" && !isPlaceholder(val)) {
      const l = val.trim().toLowerCase();
      if (l === "true" || l === "1" || l === "on" || l === "yes") return true;
      if (l === "false" || l === "0" || l === "off" || l === "no") return false;
    }
    return fallback;
  }

  function safeDecode(v) {
    try {
      return decodeURIComponent(String(v == null ? "" : v).replace(/\+/g, " "));
    } catch (_) {
      return String(v == null ? "" : v);
    }
  }

  function stripOuterQuotes(str) {
    let s = str.trim();
    while (s.length >= 2) {
      const a = s[0];
      const b = s[s.length - 1];
      if ((a === '"' && b === '"') || (a === "'" && b === "'")) {
        const inner = s.slice(1, -1).trim();
        if (inner.startsWith("{") || inner.includes("=") || inner.includes('\\"')) {
          s = inner;
          continue;
        }
      }
      break;
    }
    return s;
  }

  function parseArgs(rawArg) {
    const out = { captionLang: "off", subtitleMode: "bilingual", debug: false };
    const apply = (obj) => {
      if (!obj || typeof obj !== "object" || Array.isArray(obj)) return;
      const cap = obj.captionLang ?? obj["字幕翻译语言"];
      if (cap !== undefined && cap !== null && !isPlaceholder(String(cap))) {
        out.captionLang = toGoogleLang(String(cap), "off");
      }
      const mode = obj.subtitleMode ?? obj["字幕显示模式"];
      if (mode !== undefined && mode !== null && !isPlaceholder(String(mode))) {
        const m = String(mode).trim().toLowerCase();
        if (m === "translate" || m === "only" || m === "译文" || m === "仅译文") out.subtitleMode = "translate";
        else if (m === "bilingual" || m === "both" || m === "双语") out.subtitleMode = "bilingual";
      }
      const dbg = obj.debug ?? obj["启用调试模式"];
      if (dbg !== undefined && dbg !== null) out.debug = parseBool(dbg, false);
    };

    if (!rawArg) return out;
    if (typeof rawArg === "object") {
      apply(rawArg);
      return out;
    }
    if (typeof rawArg !== "string") return out;
    const raw = stripOuterQuotes(rawArg);
    if (!raw) return out;

    if (raw.startsWith("{") || raw.includes('\\"')) {
      const cands = [raw];
      if (raw.includes('\\"')) cands.push(raw.replace(/\\"/g, '"'));
      for (const c of cands) {
        const t = stripOuterQuotes(c)
          .replace(/"\{\{\{[^}]+\}\}\}"/g, "null")
          .replace(/\{\{\{[^}]+\}\}\}/g, "null");
        try {
          apply(JSON.parse(t));
          return out;
        } catch (_) {}
      }
      const obj = {};
      const re = /"?([a-zA-Z0-9_\u4e00-\u9fa5-]+)"?\s*:\s*(?:"([^"]*)"|'([^']*)'|([^,}\s]+))/g;
      let m;
      while ((m = re.exec(raw)) !== null) obj[m[1]] = m[2] ?? m[3] ?? m[4];
      apply(obj);
      return out;
    }

    if (raw.includes("=")) {
      const obj = {};
      const sep = raw.includes("&") ? "&" : ",";
      for (const part of raw.split(sep)) {
        const eq = part.indexOf("=");
        if (eq <= 0) continue;
        obj[safeDecode(part.slice(0, eq).trim())] = safeDecode(part.slice(eq + 1).trim());
      }
      apply(obj);
    }
    return out;
  }

  function storeGet(key) {
    try {
      if (typeof $persistentStore !== "undefined" && typeof $persistentStore.read === "function") {
        return $persistentStore.read(key) || "";
      }
      if (typeof $prefs !== "undefined" && typeof $prefs.valueForKey === "function") {
        return $prefs.valueForKey(key) || "";
      }
    } catch (_) {}
    return "";
  }

  function storeSet(key, val) {
    const str = String(val);
    try {
      if (typeof $persistentStore !== "undefined" && typeof $persistentStore.write === "function") {
        $persistentStore.write(str, key);
        return;
      }
      if (typeof $prefs !== "undefined" && typeof $prefs.setValueForKey === "function") {
        $prefs.setValueForKey(str, key);
      }
    } catch (_) {}
  }

  function getJSON(key, fallback) {
    const raw = storeGet(key);
    if (!raw) return fallback;
    try {
      const parsed = JSON.parse(raw);
      return parsed && typeof parsed === "object" ? parsed : fallback;
    } catch (_) {
      return fallback;
    }
  }

  function getQueryParam(url, name) {
    const q = String(url || "").split("#")[0].split("?")[1] || "";
    for (const part of q.split("&")) {
      const eq = part.indexOf("=");
      const k = safeDecode(eq >= 0 ? part.slice(0, eq) : part);
      if (k === name) return safeDecode(eq >= 0 ? part.slice(eq + 1) : "");
    }
    return "";
  }

  function buildRedirectUrl(url) {
    const hashIdx = url.indexOf("#");
    const hash = hashIdx >= 0 ? url.slice(hashIdx) : "";
    const noHash = hashIdx >= 0 ? url.slice(0, hashIdx) : url;
    const qIdx = noHash.indexOf("?");
    if (qIdx < 0) return noHash + "?subtype=Translate" + hash;

    const base = noHash.slice(0, qIdx);
    const params = noHash.slice(qIdx + 1).split("&").filter((p) => {
      if (!p) return false;
      const k = safeDecode(p.split("=")[0]);
      return k !== "tlang" && k !== "subtype";
    });
    params.push("subtype=Translate");
    return base + "?" + params.join("&") + hash;
  }

  function saveTargetLang(videoId, lang) {
    const store = getJSON(TARGET_STORE_KEY, { map: {}, lastTarget: "" });
    const map = (store.map && typeof store.map === "object" && !Array.isArray(store.map)) ? { ...store.map } : {};
    if (videoId) {
      delete map[videoId];
      map[videoId] = lang;
      const keys = Object.keys(map);
      if (keys.length > MAX_TARGET_ENTRIES) {
        for (const oldKey of keys.slice(0, keys.length - MAX_TARGET_ENTRIES)) {
          delete map[oldKey];
        }
      }
    }
    storeSet(TARGET_STORE_KEY, JSON.stringify({ map, lastTarget: lang }));
  }

  function resolveTargetLang(videoId, configCaptionLang) {
    const store = getJSON(TARGET_STORE_KEY, { map: {}, lastTarget: "" });
    if (videoId && store.map && store.map[videoId]) {
      return toGoogleLang(store.map[videoId], "off");
    }
    const fromCfg = toGoogleLang(configCaptionLang, "off");
    if (fromCfg && fromCfg !== "off") return fromCfg;
    if (store.lastTarget) return toGoogleLang(store.lastTarget, "off");
    return "off";
  }

  function fnvHash(str) {
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return (h >>> 0).toString(36);
  }

  function cacheGet(key) {
    const cache = getJSON(CACHE_STORE_KEY, {});
    return typeof cache[key] === "string" ? cache[key] : "";
  }

  function cacheSet(key, val) {
    // Skip caching very large subtitles to keep persistentStore compact
    if (!val || val.length > 200000) return;
    const cache = getJSON(CACHE_STORE_KEY, {});
    delete cache[key];
    cache[key] = val;
    const keys = Object.keys(cache);
    if (keys.length > MAX_CACHE_ENTRIES) {
      for (const oldKey of keys.slice(0, keys.length - MAX_CACHE_ENTRIES)) {
        delete cache[oldKey];
      }
    }
    storeSet(CACHE_STORE_KEY, JSON.stringify(cache));
  }

  function sameExactLang(sl, tl) {
    if (!sl || !tl) return false;
    const a = toGoogleLang(sl, "").toLowerCase();
    const b = toGoogleLang(tl, "").toLowerCase();
    if (!a || a === "auto" || a === "und" || !b || b === "off") return false;
    // Preserve zh-CN <-> zh-TW conversion; skip only exact same code
    return a === b;
  }

  function htmlDecode(value) {
    const entities = { "&amp;": "&", "&lt;": "<", "&gt;": ">", "&quot;": '"', "&apos;": "'" };
    return String(value == null ? "" : value).replace(
      /(&(?:lt|gt|amp|apos|quot|#(?:\d{1,7}|x[0-9a-fA-F]{1,6}));)/g,
      (entity) => {
        if (entity[1] === "#") {
          const code = entity[2] === "x" || entity[2] === "X"
            ? parseInt(entity.slice(3), 16)
            : parseInt(entity.slice(2), 10);
          if (code >= 0 && code <= 0x10ffff && !(code >= 0xd800 && code <= 0xdfff)) {
            return String.fromCodePoint(code);
          }
        }
        return entities[entity] || entity;
      }
    );
  }

  function htmlEncode(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function cleanCueText(value) {
    return String(value == null ? "" : value).replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
  }

  function combineCue(source, translated, translateOnly, xmlMode) {
    const cleanTrans = xmlMode
      ? String(translated == null ? "" : translated).replace(/\s+/g, " ").trim()
      : cleanCueText(translated);
    if (!cleanTrans) return source;
    if (translateOnly) return cleanTrans;
    return source ? source + "\n" + cleanTrans : cleanTrans;
  }

  function httpGet(url, timeoutMs) {
    return new Promise((resolve, reject) => {
      let settled = false;
      const timer = setTimeout(() => {
        if (!settled) {
          settled = true;
          reject(new Error("translate timeout"));
        }
      }, timeoutMs);
      const ok = (res) => {
        if (!settled) {
          settled = true;
          clearTimeout(timer);
          resolve(res);
        }
      };
      const fail = (err) => {
        if (!settled) {
          settled = true;
          clearTimeout(timer);
          reject(err);
        }
      };
      try {
        if (typeof $httpClient !== "undefined" && typeof $httpClient.get === "function") {
          $httpClient.get(
            { url, headers: { Accept: "application/json", "Accept-Encoding": "identity" }, timeout: Math.ceil(timeoutMs / 1000) },
            (err, resp, data) => {
              if (err) fail(err);
              else ok({ status: resp?.status ?? resp?.statusCode ?? 200, body: data || "" });
            }
          );
        } else if (typeof $task !== "undefined" && typeof $task.fetch === "function") {
          $task.fetch({ url, method: "GET", headers: { Accept: "application/json" } })
            .then((resp) => ok({ status: resp.statusCode ?? resp.status ?? 200, body: resp.body || "" }))
            .catch(fail);
        } else {
          fail(new Error("No HTTP client available"));
        }
      } catch (e) {
        fail(e);
      }
    });
  }

  function extractGoogleText(data) {
    const parts = [];
    if (Array.isArray(data) && Array.isArray(data[0])) {
      for (let i = 0; i < data[0].length; i++) {
        if (Array.isArray(data[0][i]) && data[0][i][0]) parts.push(data[0][i][0]);
      }
    }
    return parts.join("");
  }

  async function translateRows(rows, sl, tl) {
    const out = new Array(rows.length);
    const sep = "\r";
    const sepCost = encodeURIComponent(sep).length;
    const chunks = [];
    let current = [];
    let currentCost = 0;
    let offset = 0;

    for (let i = 0; i < rows.length; i++) {
      const row = String(rows[i] == null ? "" : rows[i]);
      const cost = encodeURIComponent(row).length;
      if (cost > MAX_CHUNK_ENCODED) return null;
      const addCost = cost + (current.length ? sepCost : 0);
      if (current.length && currentCost + addCost > MAX_CHUNK_ENCODED) {
        chunks.push({ offset, rows: current });
        offset += current.length;
        current = [];
        currentCost = 0;
      }
      current.push(row);
      currentCost += current.length > 1 ? addCost : cost;
    }
    if (current.length) chunks.push({ offset, rows: current });
    if (!chunks.length || chunks.length > MAX_CHUNKS) return null;

    const translateChunk = async (chunk) => {
      const url = "https://translate.googleapis.com/translate_a/single?client=gtx&dt=t" +
        "&sl=" + encodeURIComponent(sl || "auto") +
        "&tl=" + encodeURIComponent(tl) +
        "&q=" + encodeURIComponent(chunk.rows.join(sep));
      const res = await httpGet(url, 8000);
      if ((res.status || 0) < 200 || (res.status || 0) >= 300 || !res.body) return null;
      let translated = "";
      try {
        translated = extractGoogleText(JSON.parse(res.body));
      } catch (_) {
        return null;
      }
      let parts = translated.split(/\r\n?|\n/);
      if (parts.length !== chunk.rows.length) {
        parts = chunk.rows.length === 1 ? [translated] : translated.split(/\n+/);
      }
      return chunk.rows.map((_, idx) => (parts[idx] || "").trim());
    };

    for (let i = 0; i < chunks.length; i += CONCURRENCY) {
      const batch = chunks.slice(i, i + CONCURRENCY);
      const results = await Promise.all(batch.map((c) => translateChunk(c).catch(() => null)));
      for (let j = 0; j < results.length; j++) {
        if (!results[j]) return null;
        const ch = batch[j];
        for (let k = 0; k < ch.rows.length; k++) {
          out[ch.offset + k] = results[j][k] || "";
        }
      }
    }
    return out;
  }

  async function translateJson3(text, sl, tl, translateOnly) {
    let data;
    try {
      data = JSON.parse(text);
    } catch (_) {
      return "";
    }
    const slots = [];
    const events = Array.isArray(data?.events) ? data.events : [];
    for (const ev of events) {
      const segs = Array.isArray(ev?.segs) ? ev.segs : [];
      const source = segs.map((s) => (s && s.utf8 ? s.utf8 : "")).join("").trim();
      if (source) slots.push({ ev, source });
    }
    if (!slots.length) return "";
    const translated = await translateRows(slots.map((s) => s.source), sl, tl);
    if (!translated) return "";
    slots.forEach((slot, idx) => {
      slot.ev.segs = [{ utf8: combineCue(slot.source, translated[idx], translateOnly, false) }];
      delete slot.ev.wWinId;
    });
    return JSON.stringify(data);
  }

  async function translateVtt(text, sl, tl, translateOnly) {
    const blocks = text.replace(/\r\n/g, "\n").split(/\n\n+/);
    const slots = [];
    blocks.forEach((block, blockIndex) => {
      const lines = block.split("\n");
      const timeIndex = lines.findIndex((l) => l.includes("-->"));
      if (timeIndex < 0) return;
      const source = cleanCueText(lines.slice(timeIndex + 1).join(" "));
      if (source) slots.push({ blockIndex, lines, timeIndex, source });
    });
    if (!slots.length) return "";
    const translated = await translateRows(slots.map((s) => s.source), sl, tl);
    if (!translated) return "";
    slots.forEach((slot, idx) => {
      slot.lines.splice(
        slot.timeIndex + 1,
        slot.lines.length - slot.timeIndex - 1,
        combineCue(slot.source, translated[idx], translateOnly, false)
      );
      blocks[slot.blockIndex] = slot.lines.join("\n");
    });
    return blocks.join("\n\n");
  }

  function normalizeXmlHead(xml) {
    let seen = 0;
    return xml.replace(/<wp\b([^>]*)>/g, (full, attrs) => {
      seen++;
      if (seen === 2 && /\brc="[^"]*"/.test(attrs)) {
        return "<wp" + attrs.replace(/\brc="[^"]*"/, 'rc="1"') + ">";
      }
      return full;
    });
  }

  async function translateXml(text, sl, tl, fmt, translateOnly) {
    let re = /<(text|p)\b([^>]*)>([\s\S]*?)<\/\1>/g;
    const sources = [];
    let match;
    while ((match = re.exec(text)) !== null) {
      const src = htmlDecode(cleanCueText(match[3]));
      if (src) sources.push(src);
    }
    if (!sources.length && (fmt === "srv3" || /<s\b/i.test(text))) {
      re = /<(s)\b([^>]*)>([\s\S]*?)<\/\1>/g;
      while ((match = re.exec(text)) !== null) {
        const src = htmlDecode(cleanCueText(match[3]));
        if (src) sources.push(src);
      }
    }
    if (!sources.length) return "";
    const translated = await translateRows(sources, sl, tl);
    if (!translated) return "";
    let idx = 0;
    return normalizeXmlHead(text).replace(re, (full, tag, attrs, body) => {
      const src = htmlDecode(cleanCueText(body));
      if (!src) return full;
      const trans = String(translated[idx++] || "").replace(/\s+/g, " ").trim();
      const nl = tag === "text" ? "&#10;" : "&#x000A;";
      return "<" + tag + attrs + ">" + htmlEncode(combineCue(src, trans, translateOnly, true)).replace(/\n/g, nl) + "</" + tag + ">";
    });
  }

  function getHeader(headers, name) {
    if (!headers || typeof headers !== "object") return "";
    const lower = name.toLowerCase();
    for (const k of Object.keys(headers)) {
      if (k.toLowerCase() === lower) return String(headers[k] ?? "");
    }
    return "";
  }

  function handleRequest(req, params, log) {
    const url = req?.url || "";
    const tlang = getQueryParam(url, "tlang");
    if (!tlang) {
      $done({});
      return;
    }
    const target = toGoogleLang(tlang, "off");
    if (!target || target === "off") {
      $done({});
      return;
    }
    const videoId = getQueryParam(url, "v");
    saveTargetLang(videoId, target);
    const redirectUrl = buildRedirectUrl(url);
    log("redirect tlang=" + target + " v=" + (videoId || "-") + " -> subtype=Translate");
    $done({ response: { status: 302, headers: { Location: redirectUrl } } });
  }

  async function handleResponse(req, resp, params, log) {
    const status = Number(resp?.status ?? resp?.statusCode ?? 200);
    if (status >= 300) {
      $done({});
      return;
    }
    const rawBody = resp?.body;
    let body = "";
    if (rawBody instanceof Uint8Array) body = new TextDecoder().decode(rawBody);
    else if (typeof rawBody === "string") body = rawBody;
    if (!body || !body.trim()) {
      $done({});
      return;
    }

    const url = req?.url || "";
    const videoId = getQueryParam(url, "v");
    const sourceLang = toGoogleLang(getQueryParam(url, "lang"), "auto");
    const targetLang = resolveTargetLang(videoId, params.captionLang);
    if (!targetLang || targetLang === "off" || sameExactLang(sourceLang, targetLang)) {
      log("skip translate sl=" + sourceLang + " tl=" + targetLang);
      $done({});
      return;
    }

    const fmt = (getQueryParam(url, "fmt") || getQueryParam(url, "format") || "").toLowerCase();
    const translateOnly = params.subtitleMode === "translate";
    const cacheKey = "yt:" + (videoId || "-") + ":" + sourceLang + ":" + targetLang + ":" + fmt + ":" + (translateOnly ? 1 : 0) + ":" + body.length + ":" + fnvHash(body);
    const cached = cacheGet(cacheKey);
    if (cached) {
      log("cache hit v=" + (videoId || "-") + " tl=" + targetLang);
      $done({ body: cached });
      return;
    }

    const contentType = getHeader(resp?.headers, "content-type").split(";")[0].trim().toLowerCase();
    const trimmed = body.trim();
    let translatedBody = "";
    if (contentType.includes("json") || fmt.includes("json") || trimmed.startsWith("{")) {
      translatedBody = await translateJson3(body, sourceLang, targetLang, translateOnly);
    } else if (contentType.includes("vtt") || fmt.includes("vtt") || /^WEBVTT/i.test(trimmed)) {
      translatedBody = await translateVtt(body, sourceLang, targetLang, translateOnly);
    } else if (contentType.includes("xml") || fmt === "srv3" || fmt === "ttml" || trimmed.startsWith("<")) {
      translatedBody = await translateXml(body, sourceLang, targetLang, fmt, translateOnly);
    }

    if (!translatedBody) {
      log("translate returned empty, keeping original subtitles");
      $done({});
      return;
    }
    cacheSet(cacheKey, translatedBody);
    log("translated v=" + (videoId || "-") + " " + sourceLang + "->" + targetLang + " mode=" + params.subtitleMode);
    $done({ body: translatedBody });
  }

  const req = typeof $request !== "undefined" ? $request : null;
  const resp = typeof $response !== "undefined" ? $response : null;
  const params = parseArgs(typeof $argument !== "undefined" ? $argument : "");
  const log = (msg) => {
    if (params.debug) console.log("[YouTubeSub] " + msg);
  };

  if (resp) {
    handleResponse(req, resp, params, log).catch((err) => {
      log("response error: " + String(err));
      $done({});
    });
  } else {
    try {
      handleRequest(req, params, log);
    } catch (err) {
      log("request error: " + String(err));
      $done({});
    }
  }
})();
