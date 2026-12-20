/**
 * YouTube 客户端代理字幕翻译脚本 v1.3.0
 * 解决新版 YouTube 点击 &tlang= 自动翻译字幕报错（含 529 / pot 校验）的问题：
 *   1. http-request 阶段：剥离 &tlang=，保留 pot=/signature 等全部参数，302 转为 &subtype=Translate&yt_tl=<lang>（tlang=und/同语种直接回落原字幕）
 *   2. http-response 阶段：POST 调用 translate.googleapis.com 分块翻译（支持 JSON3 / WebVTT / SRV3 XML / Legacy XML），回填双语或仅译文
 * 适用: Egern / Surge (.sgmodule)
 * 仓库: https://github.com/ReLIFE-1/egern-modules
 */
(() => {
  const CACHE_STORE_KEY = "YouTubeSubCache";
  const MAX_CACHE_ENTRIES = 3;
  const MAX_CACHE_ITEM_CHARS = 80000;
  const MAX_CHUNK_RAW_CHARS = 3000;
  const MAX_CHUNK_ENCODED = 4500;
  const MAX_CHUNKS = 40;
  const CONCURRENCY = 4;
  const CHUNK_TIMEOUT_MS = 6000;
  const OVERALL_BUDGET_MS = 35000;
  const MAX_SPLIT_DEPTH = 3;

  const LANG_ALIASES = {
    off: "off",
    none: "off",
    false: "off",
    und: "off",
    original: "off",
    orig: "off",
    "关闭": "off",
    "关": "off",
    "原语言": "off",
    "原文": "off",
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
    const fb = fallback || "off";
    if (typeof val !== "string") return fb;
    const s = val.trim();
    if (!s || isPlaceholder(s)) return fb;
    const lower = s.toLowerCase();
    if (Object.prototype.hasOwnProperty.call(LANG_ALIASES, lower)) return LANG_ALIASES[lower];
    if (Object.prototype.hasOwnProperty.call(LANG_ALIASES, s)) return LANG_ALIASES[s];
    if (/^zh[-_]hans(?:[-_].+)?$/i.test(lower) || /^zh[-_](?:cn|sg)(?:[-_].+)?$/i.test(lower)) return "zh-CN";
    if (/^zh[-_]hant(?:[-_].+)?$/i.test(lower) || /^zh[-_](?:tw|hk|mo)(?:[-_].+)?$/i.test(lower)) return "zh-TW";
    return s;
  }

  function parseBool(val, fallback) {
    if (typeof val === "boolean") return val;
    if (typeof val === "number") return val !== 0;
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

  function sanitizeJsonPlaceholders(raw) {
    return raw
      .replace(/"\{\{\{[^}]+\}\}\}"/g, "null")
      .replace(/\{\{\{[^}]+\}\}\}/g, "null")
      .replace(/"\{[a-zA-Z0-9_\u4e00-\u9fa5.-]+\}"/g, "null")
      .replace(/\{[a-zA-Z0-9_\u4e00-\u9fa5.-]+\}/g, "null");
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
      if (raw.includes('\\"')) {
        cands.push(raw.replace(/\\"/g, '"').replace(/\\\\/g, "\\"));
      }
      for (const c of cands) {
        const trimmed = stripOuterQuotes(c);
        if (!trimmed.startsWith("{")) continue;
        try {
          apply(JSON.parse(sanitizeJsonPlaceholders(trimmed)));
          return out;
        } catch (_) {}
        const obj = {};
        const re = /"?([a-zA-Z0-9_\u4e00-\u9fa5-]+)"?\s*:\s*(?:"([^"]*)"|'([^']*)'|([^,}\s]+))/g;
        let m;
        let matched = false;
        while ((m = re.exec(trimmed)) !== null) {
          matched = true;
          obj[m[1]] = m[2] ?? m[3] ?? m[4];
        }
        if (matched) {
          apply(obj);
          return out;
        }
      }
      return out;
    }

    if (raw.includes("=")) {
      const obj = {};
      const sep = raw.includes("&") ? "&" : ",";
      for (const part of raw.split(sep)) {
        const eq = part.indexOf("=");
        if (eq <= 0) continue;
        let v = safeDecode(part.slice(eq + 1).trim());
        if (v.length >= 2 && ((v[0] === '"' && v[v.length - 1] === '"') || (v[0] === "'" && v[v.length - 1] === "'"))) {
          v = v.slice(1, -1);
        }
        obj[safeDecode(part.slice(0, eq).trim())] = v;
      }
      apply(obj);
    }
    return out;
  }

  function getStatus(resp) {
    if (!resp || typeof resp !== "object") return 200;
    const raw = resp.status ?? resp.statusCode ?? 200;
    if (typeof raw === "number") return Number.isFinite(raw) ? raw : 200;
    const m = String(raw).match(/\b(\d{3})\b/);
    return m ? parseInt(m[1], 10) : 200;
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
    if (!q) return "";
    for (const part of q.split("&")) {
      if (!part) continue;
      const eq = part.indexOf("=");
      const k = safeDecode(eq >= 0 ? part.slice(0, eq) : part);
      if (k === name) return safeDecode(eq >= 0 ? part.slice(eq + 1) : "");
    }
    return "";
  }

  function buildRedirectUrl(url, targetLang) {
    const hashIdx = url.indexOf("#");
    const hash = hashIdx >= 0 ? url.slice(hashIdx) : "";
    const noHash = hashIdx >= 0 ? url.slice(0, hashIdx) : url;
    const qIdx = noHash.indexOf("?");
    const base = qIdx >= 0 ? noHash.slice(0, qIdx) : noHash;
    const existing = qIdx >= 0
      ? noHash.slice(qIdx + 1).split("&").filter((p) => {
          if (!p) return false;
          const eq = p.indexOf("=");
          const k = safeDecode(eq >= 0 ? p.slice(0, eq) : p);
          return k !== "tlang" && k !== "subtype" && k !== "yt_tl";
        })
      : [];

    if (targetLang && targetLang !== "off") {
      existing.push("subtype=Translate");
      existing.push("yt_tl=" + encodeURIComponent(targetLang));
    }
    return existing.length ? (base + "?" + existing.join("&") + hash) : (base + hash);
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
    if (!val || val.length > MAX_CACHE_ITEM_CHARS) return;
    const rawCache = getJSON(CACHE_STORE_KEY, {});
    const cache = {};
    for (const k of Object.keys(rawCache)) {
      if (k !== key && typeof rawCache[k] === "string" && rawCache[k].length <= MAX_CACHE_ITEM_CHARS) {
        cache[k] = rawCache[k];
      }
    }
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
    if (!a || a === "auto" || a === "und" || a === "off" || !b || b === "off" || b === "und") return false;
    // Preserve zh-CN <-> zh-TW conversion; skip only exact same Chinese variant
    if (a.startsWith("zh") && b.startsWith("zh")) return a === b;
    const baseA = a.split(/[-_]/)[0];
    const baseB = b.split(/[-_]/)[0];
    if ((baseA === "iw" && baseB === "he") || (baseA === "he" && baseB === "iw")) return true;
    return baseA === baseB;
  }

  function resolveGoogleSourceLang(sourceLang, targetLang) {
    const sl = toGoogleLang(sourceLang, "auto");
    const tl = toGoogleLang(targetLang, "off");
    if ((sl === "zh-CN" && tl === "zh-TW") || (sl === "zh-TW" && tl === "zh-CN")) {
      return sl;
    }
    return "auto";
  }

  function htmlDecode(value) {
    const entities = { "&amp;": "&", "&lt;": "<", "&gt;": ">", "&quot;": '"', "&apos;": "'", "&nbsp;": " " };
    return String(value == null ? "" : value).replace(
      /(&(?:lt|gt|amp|apos|quot|nbsp|#(?:\d{1,7}|x[0-9a-fA-F]{1,6}));)/g,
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

  function normalizeInlineSpaces(value) {
    return String(value == null ? "" : value)
      .replace(/[\r\n\t]+/g, " ")
      .replace(/ {2,}/g, " ")
      .trim();
  }

  function cleanCueText(value) {
    const withoutTags = String(value == null ? "" : value)
      .replace(/<br\s*\/?>/gi, " ")
      .replace(/<\/?s\b[^>]*>/gi, "")
      .replace(/<[^>]*>/g, "");
    return normalizeInlineSpaces(htmlDecode(withoutTags));
  }

  function combineCue(source, translated, translateOnly) {
    const cleanTrans = normalizeInlineSpaces(translated);
    if (!cleanTrans) return source;
    if (translateOnly) return cleanTrans;
    return source ? source + "\n" + cleanTrans : cleanTrans;
  }

  function httpPost(url, formBody, timeoutMs) {
    const headers = {
      "Content-Type": "application/x-www-form-urlencoded; charset=utf-8",
      Accept: "application/json",
      "Accept-Encoding": "identity",
      "User-Agent": "Mozilla/5.0"
    };
    return new Promise((resolve, reject) => {
      let settled = false;
      const timer = setTimeout(() => {
        if (!settled) {
          settled = true;
          reject(new Error("translate timeout (" + timeoutMs + "ms)"));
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
        if (typeof $httpClient !== "undefined" && typeof $httpClient.post === "function") {
          $httpClient.post(
            { url, headers, body: formBody, timeout: Math.ceil(timeoutMs / 1000) },
            (err, resp, data) => {
              if (err) fail(err);
              else ok({ status: getStatus(resp), body: data || "" });
            }
          );
        } else if (typeof $task !== "undefined" && typeof $task.fetch === "function") {
          $task.fetch({ url, method: "POST", headers, body: formBody })
            .then((resp) => ok({ status: getStatus(resp), body: resp?.body || "" }))
            .catch(fail);
        } else if (typeof fetch === "function") {
          fetch(url, { method: "POST", headers, body: formBody })
            .then(async (resp) => ok({ status: resp.status, body: await resp.text() }))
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

  async function translateChunkWithRetry(rows, sl, tl, depth, deadline, log) {
    if (!rows.length) return [];
    const remaining = deadline - Date.now();
    if (remaining <= 500) {
      log("translate skipped chunk due to deadline (rows=" + rows.length + ")");
      return null;
    }

    const url = "https://translate.googleapis.com/translate_a/single?client=gtx&dt=t" +
      "&sl=" + encodeURIComponent(sl) +
      "&tl=" + encodeURIComponent(tl);
    const formBody = "q=" + encodeURIComponent(rows.join("\n"));

    let res;
    try {
      res = await httpPost(url, formBody, Math.min(CHUNK_TIMEOUT_MS, remaining));
    } catch (err) {
      log("translate request error (rows=" + rows.length + ", depth=" + depth + "): " + String(err));
      return null;
    }

    if (res.status < 200 || res.status >= 300 || !res.body) {
      log("translate HTTP error status=" + res.status + " rows=" + rows.length + " depth=" + depth);
      return null;
    }

    let translated = "";
    try {
      translated = extractGoogleText(JSON.parse(res.body));
    } catch (err) {
      log("translate JSON parse error (rows=" + rows.length + "): " + String(err));
      return null;
    }

    if (!translated) {
      log("translate empty result (rows=" + rows.length + ")");
      return null;
    }

    if (rows.length === 1) {
      return [normalizeInlineSpaces(translated)];
    }

    const parts = translated.split(/\r\n|\r|\n/);
    if (parts.length === rows.length + 1 && parts[parts.length - 1] === "") {
      parts.pop();
    }
    if (parts.length === rows.length) {
      return parts.map((p) => normalizeInlineSpaces(p));
    }

    log("translate line mismatch got=" + parts.length + " expected=" + rows.length + " depth=" + depth);
    if (depth < MAX_SPLIT_DEPTH && rows.length > 1) {
      const mid = Math.ceil(rows.length / 2);
      const [left, right] = await Promise.all([
        translateChunkWithRetry(rows.slice(0, mid), sl, tl, depth + 1, deadline, log),
        translateChunkWithRetry(rows.slice(mid), sl, tl, depth + 1, deadline, log)
      ]);
      if (!left && !right) return null;
      return [
        ...(left || new Array(mid).fill("")),
        ...(right || new Array(rows.length - mid).fill(""))
      ];
    }

    const nonEmpty = translated.split(/\r?\n+/).map((p) => normalizeInlineSpaces(p)).filter(Boolean);
    if (nonEmpty.length === rows.length) {
      return nonEmpty;
    }
    log("translate line mismatch unresolved after split (rows=" + rows.length + "), keeping original cues");
    return null;
  }

  async function translateRows(rawRows, sourceLang, targetLang, log) {
    const out = new Array(rawRows.length).fill("");
    const sl = resolveGoogleSourceLang(sourceLang, targetLang);
    const sepEncCost = 3; // encodeURIComponent("\n").length
    const chunks = [];
    let current = [];
    let currentIndices = [];
    let currentRaw = 0;
    let currentEnc = 0;
    let skippedOversized = 0;
    let totalQueuedRows = 0;

    for (let i = 0; i < rawRows.length; i++) {
      const row = normalizeInlineSpaces(rawRows[i]);
      if (!row) continue;
      const rawLen = row.length;
      const encLen = encodeURIComponent(row).length;
      if (rawLen > MAX_CHUNK_RAW_CHARS || encLen > MAX_CHUNK_ENCODED) {
        skippedOversized++;
        continue;
      }
      const nextRaw = currentRaw + rawLen + (current.length ? 1 : 0);
      const nextEnc = currentEnc + encLen + (current.length ? sepEncCost : 0);
      if (current.length && (nextRaw > MAX_CHUNK_RAW_CHARS || nextEnc > MAX_CHUNK_ENCODED)) {
        chunks.push({ indices: currentIndices, rows: current });
        current = [];
        currentIndices = [];
        currentRaw = 0;
        currentEnc = 0;
      }
      current.push(row);
      currentIndices.push(i);
      totalQueuedRows++;
      currentRaw += rawLen + (current.length > 1 ? 1 : 0);
      currentEnc += encLen + (current.length > 1 ? sepEncCost : 0);
    }
    if (current.length) chunks.push({ indices: currentIndices, rows: current });

    if (skippedOversized) {
      log("translate skipped oversized cues=" + skippedOversized);
    }
    if (!chunks.length) return { rows: null, complete: false, translatedCount: 0 };

    let truncated = false;
    let activeChunks = chunks;
    if (chunks.length > MAX_CHUNKS) {
      truncated = true;
      activeChunks = chunks.slice(0, MAX_CHUNKS);
      log("translate capping chunks " + chunks.length + " -> " + MAX_CHUNKS);
    }

    const deadline = Date.now() + OVERALL_BUDGET_MS;
    let failedChunks = 0;
    let missingRows = 0;
    let translatedCount = 0;

    for (let i = 0; i < activeChunks.length; i += CONCURRENCY) {
      if (Date.now() >= deadline - 500) {
        failedChunks += activeChunks.length - i;
        log("translate stopped early due to overall timeout budget");
        break;
      }
      const batch = activeChunks.slice(i, i + CONCURRENCY);
      const results = await Promise.all(
        batch.map((ch) => translateChunkWithRetry(ch.rows, sl, targetLang, 0, deadline, log).catch(() => null))
      );
      for (let j = 0; j < results.length; j++) {
        const resRows = results[j];
        if (!resRows) {
          failedChunks++;
          continue;
        }
        const ch = batch[j];
        for (let k = 0; k < ch.indices.length; k++) {
          const val = resRows[k] || "";
          if (val) {
            out[ch.indices[k]] = val;
            translatedCount++;
          } else {
            missingRows++;
          }
        }
      }
    }

    if (translatedCount === 0) {
      return { rows: null, complete: false, translatedCount: 0 };
    }
    return {
      rows: out,
      complete: !truncated && failedChunks === 0 && skippedOversized === 0 && missingRows === 0 && translatedCount === totalQueuedRows,
      translatedCount
    };
  }

  async function translateJson3(text, sl, tl, translateOnly, log) {
    let data;
    try {
      data = JSON.parse(text);
    } catch (err) {
      log("json3 parse error: " + String(err));
      return { body: "", complete: false };
    }
    const slots = [];
    const events = Array.isArray(data?.events) ? data.events : [];
    for (const ev of events) {
      const segs = Array.isArray(ev?.segs) ? ev.segs : [];
      const source = normalizeInlineSpaces(segs.map((s) => (s && s.utf8 ? s.utf8 : "")).join(""));
      if (source) slots.push({ ev, source });
    }
    log("json3 cues=" + slots.length);
    if (!slots.length) return { body: "", complete: false };

    const res = await translateRows(slots.map((s) => s.source), sl, tl, log);
    if (!res.rows) return { body: "", complete: false };

    slots.forEach((slot, idx) => {
      const trans = res.rows[idx];
      if (!trans) return;
      slot.ev.segs = [{ utf8: combineCue(slot.source, trans, translateOnly) }];
      delete slot.ev.wWinId;
    });
    return { body: JSON.stringify(data), complete: res.complete };
  }

  async function translateVtt(text, sl, tl, translateOnly, log) {
    const timeLineRe = /^\s*(?:\d{1,2}:)?\d{2}:\d{2}[.,]\d{3}\s*-->/;
    const blocks = text.replace(/\r\n/g, "\n").split(/\n\n+/);
    const slots = [];
    blocks.forEach((block, blockIndex) => {
      const lines = block.split("\n");
      const timeIndex = lines.findIndex((l) => timeLineRe.test(l));
      if (timeIndex < 0) return;
      const source = cleanCueText(lines.slice(timeIndex + 1).join(" "));
      if (source) slots.push({ blockIndex, lines, timeIndex, source });
    });
    log("vtt cues=" + slots.length);
    if (!slots.length) return { body: "", complete: false };

    const res = await translateRows(slots.map((s) => s.source), sl, tl, log);
    if (!res.rows) return { body: "", complete: false };

    slots.forEach((slot, idx) => {
      const trans = res.rows[idx];
      if (!trans) return;
      slot.lines.splice(
        slot.timeIndex + 1,
        slot.lines.length - slot.timeIndex - 1,
        combineCue(slot.source, trans, translateOnly)
      );
      blocks[slot.blockIndex] = slot.lines.join("\n");
    });
    return { body: blocks.join("\n\n"), complete: res.complete };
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

  async function translateXml(text, sl, tl, fmt, translateOnly, log) {
    // Skip self-closing tags (<p .../> / <text .../>) so SRV3 XML stays strictly well-formed
    let re = /<(text|p)\b([^>]*[^/>]|)>([\s\S]*?)<\/\1>/g;
    const sources = [];
    let match;
    while ((match = re.exec(text)) !== null) {
      const src = cleanCueText(match[3]);
      if (src) sources.push(src);
    }
    if (!sources.length && (fmt === "srv3" || /<s\b/i.test(text))) {
      re = /<(s)\b([^>]*[^/>]|)>([\s\S]*?)<\/\1>/g;
      while ((match = re.exec(text)) !== null) {
        const src = cleanCueText(match[3]);
        if (src) sources.push(src);
      }
    }
    log("xml(" + (fmt || "auto") + ") cues=" + sources.length);
    if (!sources.length) return { body: "", complete: false };

    const res = await translateRows(sources, sl, tl, log);
    if (!res.rows) return { body: "", complete: false };

    let idx = 0;
    const outXml = normalizeXmlHead(text).replace(re, (full, tag, attrs, body) => {
      const src = cleanCueText(body);
      if (!src) return full;
      const trans = res.rows[idx++];
      if (!trans) return full;
      const nl = tag === "text" ? "&#10;" : "&#x000A;";
      return "<" + tag + attrs + ">" + htmlEncode(combineCue(src, trans, translateOnly)).replace(/\n/g, nl) + "</" + tag + ">";
    });
    return { body: outXml, complete: res.complete };
  }

  function getHeader(headers, name) {
    if (!headers || typeof headers !== "object") return "";
    const lower = name.toLowerCase();
    for (const k of Object.keys(headers)) {
      if (k.toLowerCase() === lower) return String(headers[k] ?? "");
    }
    return "";
  }

  function sendRedirect(redirectUrl) {
    const isQuanX = typeof $task !== "undefined";
    if (isQuanX) {
      $done({
        status: "HTTP/1.1 302 Found",
        headers: { Location: redirectUrl, "Cache-Control": "no-store" },
        body: ""
      });
      return;
    }
    $done({
      response: {
        status: 302,
        headers: { Location: redirectUrl, "Cache-Control": "no-store" },
        body: ""
      }
    });
  }

  function handleRequest(req, params, log) {
    const url = req?.url || "";
    const tlang = getQueryParam(url, "tlang");
    const videoId = getQueryParam(url, "v");
    if (!tlang) {
      log("req skip: no tlang v=" + (videoId || "-"));
      $done({});
      return;
    }

    const rawLang = getQueryParam(url, "lang");
    const source = toGoogleLang(rawLang, "auto");
    const target = toGoogleLang(tlang, "off");

    if (!target || target === "off" || sameExactLang(source, target)) {
      const cleanUrl = buildRedirectUrl(url, "");
      log("req redirect original (tlang=" + tlang + " sl=" + source + " tl=" + target + ") v=" + (videoId || "-"));
      sendRedirect(cleanUrl);
      return;
    }

    const redirectUrl = buildRedirectUrl(url, target);
    log("req redirect tlang=" + tlang + " -> yt_tl=" + target + " sl=" + source + " v=" + (videoId || "-"));
    sendRedirect(redirectUrl);
  }

  async function handleResponse(req, resp, params, log) {
    const url = req?.url || "";
    const videoId = getQueryParam(url, "v");
    const status = getStatus(resp);
    if (status >= 300) {
      log("res skip: status=" + status + " v=" + (videoId || "-"));
      $done({});
      return;
    }

    const rawBody = resp?.body;
    let body = "";
    if (rawBody instanceof Uint8Array) {
      body = typeof TextDecoder !== "undefined" ? new TextDecoder().decode(rawBody) : "";
    } else if (typeof rawBody === "string") {
      body = rawBody;
    }
    if (!body || !body.trim()) {
      log("res skip: empty body status=" + status + " v=" + (videoId || "-"));
      $done({});
      return;
    }

    const sourceLang = toGoogleLang(getQueryParam(url, "lang"), "auto");
    const urlTarget = getQueryParam(url, "yt_tl");
    const targetLang = urlTarget ? toGoogleLang(urlTarget, "off") : toGoogleLang(params.captionLang, "off");
    if (!targetLang || targetLang === "off" || sameExactLang(sourceLang, targetLang)) {
      log("res skip translate: sl=" + sourceLang + " tl=" + targetLang + " v=" + (videoId || "-"));
      $done({});
      return;
    }

    const fmt = (getQueryParam(url, "fmt") || getQueryParam(url, "format") || "").toLowerCase();
    const translateOnly = params.subtitleMode === "translate";
    const cacheKey = "yt:" + (videoId || "-") + ":" + sourceLang + ":" + targetLang + ":" + fmt + ":" + (translateOnly ? 1 : 0) + ":" + body.length + ":" + fnvHash(body);
    const cached = cacheGet(cacheKey);
    if (cached) {
      log("res cache hit v=" + (videoId || "-") + " tl=" + targetLang + " fmt=" + (fmt || "-"));
      $done({ body: cached });
      return;
    }

    const contentType = getHeader(resp?.headers, "content-type").split(";")[0].trim().toLowerCase();
    log("res cache miss v=" + (videoId || "-") + " sl=" + sourceLang + " tl=" + targetLang + " fmt=" + (fmt || "-") + " ct=" + (contentType || "-") + " len=" + body.length);

    const trimmed = body.trim();
    let result = { body: "", complete: false };
    if (contentType.includes("json") || fmt.includes("json") || trimmed.startsWith("{")) {
      result = await translateJson3(body, sourceLang, targetLang, translateOnly, log);
    } else if (contentType.includes("vtt") || fmt.includes("vtt") || /^WEBVTT/i.test(trimmed)) {
      result = await translateVtt(body, sourceLang, targetLang, translateOnly, log);
    } else if (contentType.includes("xml") || fmt === "srv3" || fmt === "ttml" || trimmed.startsWith("<")) {
      result = await translateXml(body, sourceLang, targetLang, fmt, translateOnly, log);
    } else {
      log("res skip: unrecognized format fmt=" + (fmt || "-") + " ct=" + (contentType || "-"));
    }

    if (!result.body) {
      log("res fallback: translate returned empty, keeping original v=" + (videoId || "-"));
      $done({});
      return;
    }

    if (result.complete) {
      cacheSet(cacheKey, result.body);
    }
    log("res translated v=" + (videoId || "-") + " " + sourceLang + "->" + targetLang + " mode=" + params.subtitleMode + " complete=" + result.complete + " len=" + body.length + "->" + result.body.length);
    $done({ body: result.body });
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
