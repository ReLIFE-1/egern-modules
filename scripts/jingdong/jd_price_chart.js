/**
 * 京东比价（详情原生 SVG 交互式折线图版）v3.0.0
 * 零外部 CDN 依赖，内置周期切换、触摸/鼠标十字准线浮窗、深浅色自适应与双通道数据获取
 * 适用: Egern / Surge / Loon / Quantumult X / Shadowrocket
 * 仓库: https://github.com/ReLIFE-1/egern-modules
 */
(function () {
  const SECRET_KEY = "3E41D1331F5DDAFCD0A38FE2D52FF66F";
  const DEFAULT_APPVER = "4.8.3.1";
  const MMB_UA = "Mozilla/5.0 (iPhone; CPU iPhone OS 16_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Mobile/15E148 - mmbWebBrowse - ios";
  const STRIP_CK_KEYS = new Set(["c_ctrl", "methodName", "level", "t", "token"]);

  const Storage = {
    get: function (key) {
      const readers = [
        () => (typeof $persistentStore !== "undefined" && typeof $persistentStore.read === "function" ? $persistentStore.read(key) : null),
        () => (typeof $prefs !== "undefined" && typeof $prefs.valueForKey === "function" ? $prefs.valueForKey(key) : null),
        () => (typeof ctx !== "undefined" && ctx?.storage && typeof ctx.storage.get === "function" ? ctx.storage.get(key) : null)
      ];
      for (const read of readers) {
        try {
          const val = read();
          if (val !== undefined && val !== null && val !== "") {
            return val;
          }
        } catch (_) {}
      }
      return null;
    },
    set: function (key, val) {
      const strVal = String(val);
      let ok = false;
      try {
        if (typeof $persistentStore !== "undefined" && typeof $persistentStore.write === "function") {
          ok = Boolean($persistentStore.write(strVal, key)) || ok;
        }
      } catch (_) {}
      try {
        if (typeof $prefs !== "undefined" && typeof $prefs.setValueForKey === "function") {
          ok = Boolean($prefs.setValueForKey(strVal, key)) || ok;
        }
      } catch (_) {}
      try {
        if (typeof ctx !== "undefined" && ctx?.storage && typeof ctx.storage.set === "function") {
          ctx.storage.set(key, strVal);
          ok = true;
        }
      } catch (_) {}
      return ok;
    }
  };

  const HttpClient = {
    post: function (options) {
      const timeoutMs = options.timeout || 12000;
      return new Promise((resolve, reject) => {
        let settled = false;
        const timer = setTimeout(() => {
          if (!settled) {
            settled = true;
            reject(new Error("请求超时"));
          }
        }, timeoutMs);
        const finishOk = (val) => {
          if (!settled) {
            settled = true;
            clearTimeout(timer);
            resolve(val);
          }
        };
        const finishErr = (err) => {
          if (!settled) {
            settled = true;
            clearTimeout(timer);
            reject(err);
          }
        };

        try {
          if (typeof $httpClient !== "undefined" && typeof $httpClient.post === "function") {
            $httpClient.post(options, (err, resp, body) => {
              if (err) finishErr(err);
              else finishOk({ status: resp?.status || resp?.statusCode, headers: resp?.headers, body: body ?? resp?.body ?? "" });
            });
            return;
          }
          if (typeof $task !== "undefined" && typeof $task.fetch === "function") {
            $task.fetch({ ...options, method: "POST" }).then(
              (resp) => finishOk({ status: resp.statusCode, headers: resp.headers, body: resp.body ?? "" }),
              (err) => finishErr(err)
            );
            return;
          }
          if (typeof ctx !== "undefined" && ctx?.http && typeof ctx.http.post === "function") {
            Promise.resolve(ctx.http.post(options.url, { headers: options.headers, body: options.body }))
              .then(async (resp) => {
                const body = typeof resp.text === "function" ? await resp.text() : (resp.body ?? "");
                finishOk({ status: resp.status, headers: resp.headers, body });
              })
              .catch(finishErr);
            return;
          }
          finishErr(new Error("未找到可用的 HTTP 客户端"));
        } catch (e) {
          finishErr(e);
        }
      });
    }
  };

  function md5(string) {
    function rotateLeft(lValue, iShiftBits) {
      return (lValue << iShiftBits) | (lValue >>> (32 - iShiftBits));
    }
    function addUnsigned(lX, lY) {
      const lX8 = lX & 0x80000000;
      const lY8 = lY & 0x80000000;
      const lX4 = lX & 0x40000000;
      const lY4 = lY & 0x40000000;
      const lResult = (lX & 0x3fffffff) + (lY & 0x3fffffff);
      if (lX4 & lY4) return lResult ^ 0x80000000 ^ lX8 ^ lY8;
      if (lX4 | lY4) {
        if (lResult & 0x40000000) return lResult ^ 0xc0000000 ^ lX8 ^ lY8;
        return lResult ^ 0x40000000 ^ lX8 ^ lY8;
      }
      return lResult ^ lX8 ^ lY8;
    }
    function F(x, y, z) { return (x & y) | (~x & z); }
    function G(x, y, z) { return (x & z) | (y & ~z); }
    function H(x, y, z) { return x ^ y ^ z; }
    function I(x, y, z) { return y ^ (x | ~z); }
    function FF(a, b, c, d, x, s, ac) {
      a = addUnsigned(a, addUnsigned(addUnsigned(F(b, c, d), x), ac));
      return addUnsigned(rotateLeft(a, s), b);
    }
    function GG(a, b, c, d, x, s, ac) {
      a = addUnsigned(a, addUnsigned(addUnsigned(G(b, c, d), x), ac));
      return addUnsigned(rotateLeft(a, s), b);
    }
    function HH(a, b, c, d, x, s, ac) {
      a = addUnsigned(a, addUnsigned(addUnsigned(H(b, c, d), x), ac));
      return addUnsigned(rotateLeft(a, s), b);
    }
    function II(a, b, c, d, x, s, ac) {
      a = addUnsigned(a, addUnsigned(addUnsigned(I(b, c, d), x), ac));
      return addUnsigned(rotateLeft(a, s), b);
    }
    function convertToWordArray(str) {
      const lMessageLength = str.length;
      const lNumberOfWordsTemp1 = lMessageLength + 8;
      const lNumberOfWordsTemp2 = (lNumberOfWordsTemp1 - (lNumberOfWordsTemp1 % 64)) / 64;
      const lNumberOfWords = (lNumberOfWordsTemp2 + 1) * 16;
      const lWordArray = Array(lNumberOfWords - 1);
      let lByteCount = 0;
      while (lByteCount < lMessageLength) {
        const lWordCount = (lByteCount - (lByteCount % 4)) / 4;
        const lBytePosition = (lByteCount % 4) * 8;
        lWordArray[lWordCount] = lWordArray[lWordCount] | (str.charCodeAt(lByteCount) << lBytePosition);
        lByteCount++;
      }
      const lWordCount = (lByteCount - (lByteCount % 4)) / 4;
      const lBytePosition = (lByteCount % 4) * 8;
      lWordArray[lWordCount] = lWordArray[lWordCount] | (0x80 << lBytePosition);
      lWordArray[lNumberOfWords - 2] = lMessageLength << 3;
      lWordArray[lNumberOfWords - 1] = lMessageLength >>> 29;
      return lWordArray;
    }
    function wordToHex(lValue) {
      let result = "";
      for (let lCount = 0; lCount <= 3; lCount++) {
        const lByte = (lValue >>> (lCount * 8)) & 255;
        const temp = "0" + lByte.toString(16);
        result += temp.substr(temp.length - 2, 2);
      }
      return result;
    }
    function utf8Encode(str) {
      return unescape(encodeURIComponent(String(str).replace(/\r\n/g, "\n")));
    }

    const S11 = 7, S12 = 12, S13 = 17, S14 = 22;
    const S21 = 5, S22 = 9, S23 = 14, S24 = 20;
    const S31 = 4, S32 = 11, S33 = 16, S34 = 23;
    const S41 = 6, S42 = 10, S43 = 15, S44 = 21;
    const x = convertToWordArray(utf8Encode(string));
    let a = 0x67452301, b = 0xefcdab89, c = 0x98badcfe, d = 0x10325476;

    for (let k = 0; k < x.length; k += 16) {
      const AA = a, BB = b, CC = c, DD = d;
      a = FF(a, b, c, d, x[k + 0], S11, 0xd76aa478);
      d = FF(d, a, b, c, x[k + 1], S12, 0xe8c7b756);
      c = FF(c, d, a, b, x[k + 2], S13, 0x242070db);
      b = FF(b, c, d, a, x[k + 3], S14, 0xc1bdceee);
      a = FF(a, b, c, d, x[k + 4], S11, 0xf57c0faf);
      d = FF(d, a, b, c, x[k + 5], S12, 0x4787c62a);
      c = FF(c, d, a, b, x[k + 6], S13, 0xa8304613);
      b = FF(b, c, d, a, x[k + 7], S14, 0xfd469501);
      a = FF(a, b, c, d, x[k + 8], S11, 0x698098d8);
      d = FF(d, a, b, c, x[k + 9], S12, 0x8b44f7af);
      c = FF(c, d, a, b, x[k + 10], S13, 0xffff5bb1);
      b = FF(b, c, d, a, x[k + 11], S14, 0x895cd7be);
      a = FF(a, b, c, d, x[k + 12], S11, 0x6b901122);
      d = FF(d, a, b, c, x[k + 13], S12, 0xfd987193);
      c = FF(c, d, a, b, x[k + 14], S13, 0xa679438e);
      b = FF(b, c, d, a, x[k + 15], S14, 0x49b40821);
      a = GG(a, b, c, d, x[k + 1], S21, 0xf61e2562);
      d = GG(d, a, b, c, x[k + 6], S22, 0xc040b340);
      c = GG(c, d, a, b, x[k + 11], S23, 0x265e5a51);
      b = GG(b, c, d, a, x[k + 0], S24, 0xe9b6c7aa);
      a = GG(a, b, c, d, x[k + 5], S21, 0xd62f105d);
      d = GG(d, a, b, c, x[k + 10], S22, 0x2441453);
      c = GG(c, d, a, b, x[k + 15], S23, 0xd8a1e681);
      b = GG(b, c, d, a, x[k + 4], S24, 0xe7d3fbc8);
      a = GG(a, b, c, d, x[k + 9], S21, 0x21e1cde6);
      d = GG(d, a, b, c, x[k + 14], S22, 0xc33707d6);
      c = GG(c, d, a, b, x[k + 3], S23, 0xf4d50d87);
      b = GG(b, c, d, a, x[k + 8], S24, 0x455a14ed);
      a = GG(a, b, c, d, x[k + 13], S21, 0xa9e3e905);
      d = GG(d, a, b, c, x[k + 2], S22, 0xfcefa3f8);
      c = GG(c, d, a, b, x[k + 7], S23, 0x676f02d9);
      b = GG(b, c, d, a, x[k + 12], S24, 0x8d2a4c8a);
      a = HH(a, b, c, d, x[k + 5], S31, 0xfffa3942);
      d = HH(d, a, b, c, x[k + 8], S32, 0x8771f681);
      c = HH(c, d, a, b, x[k + 11], S33, 0x6d9d6122);
      b = HH(b, c, d, a, x[k + 14], S34, 0xfde5380c);
      a = HH(a, b, c, d, x[k + 1], S31, 0xa4beea44);
      d = HH(d, a, b, c, x[k + 4], S32, 0x4bdecfa9);
      c = HH(c, d, a, b, x[k + 7], S33, 0xf6bb4b60);
      b = HH(b, c, d, a, x[k + 10], S34, 0xbebfbc70);
      a = HH(a, b, c, d, x[k + 13], S31, 0x289b7ec6);
      d = HH(d, a, b, c, x[k + 0], S32, 0xeaa127fa);
      c = HH(c, d, a, b, x[k + 3], S33, 0xd4ef3085);
      b = HH(b, c, d, a, x[k + 6], S34, 0x4881d05);
      a = HH(a, b, c, d, x[k + 9], S31, 0xd9d4d039);
      d = HH(d, a, b, c, x[k + 12], S32, 0xe6db99e5);
      c = HH(c, d, a, b, x[k + 15], S33, 0x1fa27cf8);
      b = HH(b, c, d, a, x[k + 2], S34, 0xc4ac5665);
      a = II(a, b, c, d, x[k + 0], S41, 0xf4292244);
      d = II(d, a, b, c, x[k + 7], S42, 0x432aff97);
      c = II(c, d, a, b, x[k + 14], S43, 0xab9423a7);
      b = II(b, c, d, a, x[k + 5], S44, 0xfc93a039);
      a = II(a, b, c, d, x[k + 12], S41, 0x655b59c3);
      d = II(d, a, b, c, x[k + 3], S42, 0x8f0ccc92);
      c = II(c, d, a, b, x[k + 10], S43, 0xffeff47d);
      b = II(b, c, d, a, x[k + 1], S44, 0x85845dd1);
      a = II(a, b, c, d, x[k + 8], S41, 0x6fa87e4f);
      d = II(d, a, b, c, x[k + 15], S42, 0xfe2ce6e0);
      c = II(c, d, a, b, x[k + 6], S43, 0xa3014314);
      b = II(b, c, d, a, x[k + 13], S44, 0x4e0811a1);
      a = II(a, b, c, d, x[k + 4], S41, 0xf7537e82);
      d = II(d, a, b, c, x[k + 11], S42, 0xbd3af235);
      c = II(c, d, a, b, x[k + 2], S43, 0x2ad7d2bb);
      b = II(b, c, d, a, x[k + 9], S44, 0xeb86d391);
      a = addUnsigned(a, AA);
      b = addUnsigned(b, BB);
      c = addUnsigned(c, CC);
      d = addUnsigned(d, DD);
    }
    return (wordToHex(a) + wordToHex(b) + wordToHex(c) + wordToHex(d)).toLowerCase();
  }

  function parseQueryString(str) {
    const obj = {};
    if (!str || typeof str !== "string") return obj;
    for (const pair of str.split("&")) {
      if (!pair) continue;
      const idx = pair.indexOf("=");
      if (idx === -1) continue;
      const rawK = pair.slice(0, idx);
      const rawV = pair.slice(idx + 1);
      try {
        obj[decodeURIComponent(rawK)] = decodeURIComponent(rawV.replace(/\+/g, " "));
      } catch (_) {
        obj[rawK] = rawV;
      }
    }
    return obj;
  }

  function jsonToCustomString(jsonObject) {
    return Object.keys(jsonObject)
      .filter((key) => {
        const v = jsonObject[key];
        return v !== "" && v !== undefined && v !== null && key.toLowerCase() !== "token";
      })
      .sort()
      .map((key) => `${key.toUpperCase()}${String(jsonObject[key]).toUpperCase()}`)
      .join("");
  }

  function jsonToQueryString(jsonObject) {
    return Object.keys(jsonObject)
      .filter((key) => jsonObject[key] !== undefined && jsonObject[key] !== null)
      .map((key) => `${encodeURIComponent(key)}=${encodeURIComponent(String(jsonObject[key]))}`)
      .join("&");
  }

  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function getAuthParams() {
    const savedVal = Storage.get("manmanbuy_val");
    const savedDevId = Storage.get("慢慢买CK");
    const savedLegacy = Storage.get("mmb_ck");

    let base = {};
    if (savedVal && typeof savedVal === "string" && savedVal.includes("=")) {
      base = parseQueryString(savedVal);
      for (const k of Object.keys(base)) {
        if (STRIP_CK_KEYS.has(k)) delete base[k];
      }
    }
    const devId = base.c_mmbDevId || base.c_mmbdevid || savedDevId || parseQueryString(savedLegacy || "").c_mmbDevId || "";
    if (!devId) return null;
    if (!base.c_mmbDevId) base.c_mmbDevId = devId;
    if (!base.c_appver) base.c_appver = DEFAULT_APPVER;
    return base;
  }

  function isMmbOk(res) {
    return Boolean(res && (res.ok === 1 || res.code === 2000 || res.code === 6001));
  }

  function isJsonString(str) {
    if (!str || typeof str !== "string") return false;
    const trimmed = str.trim();
    if (!trimmed.startsWith("{") && !trimmed.startsWith("[")) return false;
    try {
      JSON.parse(trimmed);
      return true;
    } catch (_) {
      return false;
    }
  }

  function injectHtml(respBody, snippet) {
    if (!respBody || typeof respBody !== "string") return snippet;
    if (/<body[^>]*>/i.test(respBody)) {
      return respBody.replace(/<body[^>]*>/i, (m) => `${m}\n${snippet}`);
    }
    if (isJsonString(respBody)) {
      return respBody;
    }
    return `${snippet}\n${respBody}`;
  }

  function mmbJumpJs(productId) {
    const jdUrl = `https://item.jd.com/${productId}.html`;
    return `try{navigator.clipboard&&navigator.clipboard.writeText('${jdUrl}').catch(function(){});}catch(e){}window.location.href='manmanbuy://?type=func&value=MainUtils.openWin(%7Bname%3A%27TrendDetailScene%27,navi%3Anavigation,pageParam%3A%7BsearchKey%3A%27${encodeURIComponent(jdUrl)}%27,sceneFrom%3A%27mmbwx%27%7D%7D)';`;
  }

  function formatDate(ts) {
    const d = new Date(ts);
    if (isNaN(d.getTime())) return String(ts || "");
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${y}-${m}-${day}`;
  }

  // 解析慢慢买走势数据，兼容字符串 "[1700000000000,99.0,\"促销\"]"、二维数组、以及 trendData.info 对象数组
  function normalizeTrendPoints(raw) {
    if (!raw) return [];
    let arr = raw;
    if (typeof raw === "string") {
      const trimmed = raw.trim();
      if (!trimmed) return [];
      try {
        arr = trimmed.startsWith("[") ? JSON.parse(trimmed) : JSON.parse(`[${trimmed}]`);
      } catch (_) {
        return [];
      }
    }
    if (!Array.isArray(arr)) return [];

    const points = [];
    for (const item of arr) {
      if (Array.isArray(item) && item.length >= 2) {
        const tsRaw = item[0];
        const ts = typeof tsRaw === "number" ? tsRaw : parseInt(String(tsRaw).match(/\d+/)?.[0] || "0", 10);
        const price = parseFloat(item[1]);
        if (!isNaN(price) && price >= 0) {
          const date = ts > 0 ? formatDate(ts) : "";
          const note = item[2] ? String(item[2]) : "";
          points.push({ d: date, p: Math.round(price * 100) / 100, n: note });
        }
      } else if (item && typeof item === "object") {
        const price = parseFloat(item.actualPrice ?? item.price ?? item.Price);
        const dateStr = String(item.date || item.Date || "").split(" ")[0];
        const note = String(item.discounts || item.promo || item.note || "");
        if (!isNaN(price) && price >= 0 && dateStr) {
          points.push({ d: dateStr, p: Math.round(price * 100) / 100, n: note });
        }
      }
    }
    return points;
  }

  async function sendMmb(auth, payload, apiUrl) {
    const reqObj = {
      ...auth,
      ...payload,
      t: Date.now().toString()
    };
    delete reqObj.token;
    reqObj.token = md5(encodeURIComponent(SECRET_KEY + jsonToCustomString(reqObj) + SECRET_KEY)).toUpperCase();

    const res = await HttpClient.post({
      url: apiUrl,
      headers: {
        "Content-Type": "application/x-www-form-urlencoded;charset=utf-8",
        "User-Agent": MMB_UA
      },
      body: jsonToQueryString(reqObj)
    });
    return JSON.parse(res.body || "{}");
  }

  async function fetchBasicInfo(auth, jdUrl) {
    const v1 = await sendMmb(auth, {
      methodName: "getHistoryInfoJava",
      searchKey: jdUrl,
      c_ctrl: "Tabs"
    }, "https://apapia-history-weblogic.manmanbuy.com/basic/getItemBasicInfo");
    if (isMmbOk(v1) && v1.result?.spbh) {
      return v1;
    }

    const parsed = await sendMmb(auth, {
      methodName: "commonMethod",
      searchKey: jdUrl,
      scene: "TrendHomeUnInput",
      c_ctrl: "Tabs"
    }, "https://apapia-common.manmanbuy.com/SiteCommand/parse");
    const link = parsed?.result?.link || jdUrl;
    const stteId = parsed?.result?.stteId;
    if (stteId) {
      const v2 = await sendMmb(auth, {
        methodName: "getHistoryInfoJava",
        searchKey: link,
        stteId,
        c_ctrl: "Tabs"
      }, "https://apapia-history-weblogic.manmanbuy.com/basic/v2/getItemBasicInfo");
      if (isMmbOk(v2) && v2.result?.spbh) {
        return v2;
      }
      return v2;
    }
    return v1;
  }

  async function fetchChannel1(auth, productId) {
    const jdUrl = `https://item.jd.com/${productId}.html`;
    const basic = await fetchBasicInfo(auth, jdUrl);
    if (!isMmbOk(basic) || !basic.result?.spbh) {
      throw new Error(basic?.msg || "获取商品编号失败");
    }
    const spbh = basic.result.spbh;
    const realUrl = basic.result.url || jdUrl;

    const trend = await sendMmb(auth, {
      methodName: "getHistoryTrend2021",
      url: realUrl,
      spbh,
      c_ctrl: "TrendDetailScene",
      callPos: "trend_detail",
      currentScene: "TrendDetailRecent",
      eventName: "查询商品历史价格",
      pagecFrom: "TrendHomeUnInput",
      chartStyleTest: "testA"
    }, "https://apapia-history-weblogic.manmanbuy.com/history/v2/getHistoryTrend");
    if (!isMmbOk(trend)) {
      throw new Error(trend?.msg || "获取历史走势失败");
    }
    const rawTrend = trend?.result?.trend || "";
    const points = normalizeTrendPoints(rawTrend);

    let listDetail = [];
    let tip = "";
    try {
      const remark = await sendMmb(auth, {
        methodName: "priceRemarkJava",
        jiagequshiyh: rawTrend,
        c_ctrl: "TrendDetailScene"
      }, "https://apapia-history-weblogic.manmanbuy.com/history/priceRemark");
      if (isMmbOk(remark)) {
        listDetail = Array.isArray(remark?.remark?.ListPriceDetail) ? remark.remark.ListPriceDetail : [];
        tip = remark?.remark?.Tip || "";
      }
    } catch (_) {}

    return { points, listDetail, tip };
  }

  async function fetchChannel2(auth, productId) {
    const jdUrl = `https://item.jd.com/${productId}.html`;
    const shareRes = await sendMmb(auth, {
      methodName: "trendJava",
      spbh: `1|${productId}`,
      url: jdUrl
    }, "https://apapia-history-weblogic.manmanbuy.com/app/share");
    if (!isMmbOk(shareRes) || !shareRes.data) {
      throw new Error(shareRes?.msg || "获取分享走势地址失败");
    }
    const qIdx = shareRes.data.indexOf("?");
    const params = parseQueryString(qIdx >= 0 ? shareRes.data.slice(qIdx + 1) : "");
    const fields = {
      shareId: params.shareId || "",
      sign: params.sign || "",
      spbh: params.spbh || `1|${productId}`,
      url: params.url || jdUrl
    };
    const boundary = "----WebKitFormBoundary" + Math.random().toString(36).slice(2);
    let multipartBody = "";
    for (const [k, v] of Object.entries(fields)) {
      multipartBody += `--${boundary}\r\nContent-Disposition: form-data; name="${k}"\r\n\r\n${v}\r\n`;
    }
    multipartBody += `--${boundary}--\r\n`;

    const trendRes = await HttpClient.post({
      url: "https://apapia-history-weblogic.manmanbuy.com/h5/share/trendData",
      headers: {
        "Content-Type": `multipart/form-data; boundary=${boundary}`,
        "User-Agent": MMB_UA
      },
      body: multipartBody
    });
    const json = JSON.parse(trendRes.body || "{}");
    if (!isMmbOk(json) || !json.result) {
      throw new Error(json?.msg || "获取分享走势数据失败");
    }
    const rawInfo = json.result?.trendData?.info || json.result?.trendData?.jiagequshiyh || [];
    const points = normalizeTrendPoints(rawInfo);
    const listDetail = Array.isArray(json.result?.priceRemark?.ListPriceDetail) ? json.result.priceRemark.ListPriceDetail : [];
    const tip = json.result?.priceRemark?.Tip || "";
    return { points, listDetail, tip };
  }

  function buildNoticeCard(title, message, productId) {
    return `<div style="max-width:92%;margin:14px auto;padding:14px 16px;background:#FFF2F0;border:1px solid #FFCCC7;border-radius:12px;font-size:13px;color:#CF1322;line-height:1.6;box-shadow:0 2px 8px rgba(0,0,0,0.05);font-family:-apple-system,BlinkMacSystemFont,'PingFang SC',sans-serif;">
  <div style="font-weight:700;font-size:14px;margin-bottom:4px;">${escapeHtml(title)}</div>
  <div style="margin-bottom:10px;">${escapeHtml(message)}</div>
  <button type="button" onclick="${mmbJumpJs(productId)}" style="background:#E1251B;color:#FFF;border:none;border-radius:8px;padding:7px 14px;font-size:12px;font-weight:600;cursor:pointer;">打开慢慢买查看</button>
</div>`;
  }

  function extractSummaryTags(points, listDetail) {
    const tags = [];
    const byName = {};
    for (const item of listDetail || []) {
      const n = item?.Name || item?.ShowName || "";
      if (n && item?.Price && item.Price !== "-") {
        byName[n] = String(item.Price);
      }
    }
    const prices = points.map((pt) => pt.p);
    const minP = prices.length ? Math.min.apply(null, prices) : null;
    const curP = prices.length ? prices[prices.length - 1] : null;

    tags.push({ label: "当前价", value: byName["当前到手价"] || (curP !== null ? `¥${curP}` : "-"), cls: "cur" });
    tags.push({ label: "历史最低", value: byName["历史最低价"] || (minP !== null ? `¥${minP}` : "-"), cls: "low" });
    if (byName["618价格"]) tags.push({ label: "618价", value: byName["618价格"], cls: "mid" });
    if (byName["双11价格"]) tags.push({ label: "双11价", value: byName["双11价格"], cls: "mid" });
    return tags;
  }

  function buildChartHtml(points, listDetail, tip, productId) {
    const hour = new Date().getHours();
    const defaultNight = hour >= 20 || hour < 6;
    const tags = extractSummaryTags(points, listDetail);
    const tagsHtml = tags.map((t) => `<div class="mmbc-tag mmbc-tag-${t.cls}"><span class="mmbc-tl">${escapeHtml(t.label)}</span><span class="mmbc-tv">${escapeHtml(t.value)}</span></div>`).join("");
    const safePointsJson = JSON.stringify(points).replace(/</g, "\\u003c");
    const tipHtml = tip ? `<div class="mmbc-tip">${escapeHtml(tip)}（仅供参考）</div>` : "";

    return `<style>
  .mmbc-box{max-width:800px;margin:12px auto;padding:14px 12px 12px;border-radius:12px;background:#FFFFFF;color:#222222;box-shadow:0 2px 10px rgba(0,0,0,0.06);font-family:-apple-system,BlinkMacSystemFont,'PingFang SC',sans-serif;box-sizing:border-box;}
  .mmbc-head{display:flex;align-items:center;justify-content:space-between;margin-bottom:10px;gap:8px;}
  .mmbc-title{font-size:14px;font-weight:700;color:#E1251B;}
  .mmbc-jump{background:#E1251B;color:#FFF;border:none;border-radius:14px;padding:5px 11px;font-size:11px;font-weight:600;cursor:pointer;white-space:nowrap;}
  .mmbc-tags{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:10px;}
  .mmbc-tag{flex:1 1 22%;min-width:70px;background:#FAFAFA;border:1px solid #F0F0F0;border-radius:8px;padding:6px 8px;box-sizing:border-box;}
  .mmbc-tl{display:block;font-size:10px;color:#888;margin-bottom:2px;}
  .mmbc-tv{display:block;font-size:13px;font-weight:700;color:#222;}
  .mmbc-tag-cur .mmbc-tv{color:#E1251B;}
  .mmbc-tag-low .mmbc-tv{color:#00A854;}
  .mmbc-ranges{display:flex;gap:6px;margin-bottom:8px;}
  .mmbc-rbtn{border:1px solid #E5E5E5;background:#FFF;color:#555;border-radius:12px;padding:3px 10px;font-size:11px;cursor:pointer;}
  .mmbc-rbtn.active{background:#E1251B;border-color:#E1251B;color:#FFF;font-weight:600;}
  .mmbc-stage{position:relative;width:100%;height:230px;user-select:none;-webkit-user-select:none;}
  .mmbc-svg{width:100%;height:100%;display:block;}
  .mmbc-pop{position:absolute;top:6px;left:10px;background:rgba(255,255,255,0.96);border:1px solid #E8E8E8;border-radius:8px;padding:6px 9px;font-size:11px;line-height:1.45;color:#222;box-shadow:0 2px 8px rgba(0,0,0,0.08);pointer-events:none;display:none;max-width:78%;z-index:2;}
  .mmbc-tip{margin-top:6px;font-size:11px;color:#888;text-align:right;}
  .mmbc-dark{background:#1E1E1E;color:#EAEAEA;box-shadow:0 2px 10px rgba(0,0,0,0.35);}
  .mmbc-dark .mmbc-tag{background:#2A2A2A;border-color:#3A3A3A;}
  .mmbc-dark .mmbc-tv{color:#EAEAEA;}
  .mmbc-dark .mmbc-tag-low .mmbc-tv{color:#49AA19;}
  .mmbc-dark .mmbc-rbtn{background:#2A2A2A;border-color:#444;color:#CCC;}
  .mmbc-dark .mmbc-rbtn.active{background:#E1251B;border-color:#E1251B;color:#FFF;}
  .mmbc-dark .mmbc-pop{background:rgba(40,40,40,0.96);border-color:#444;color:#EAEAEA;}
  .mmbc-dark .mmbc-tl,.mmbc-dark .mmbc-tip{color:#999;}
  @media (prefers-color-scheme: dark){
    .mmbc-box{background:#1E1E1E;color:#EAEAEA;box-shadow:0 2px 10px rgba(0,0,0,0.35);}
    .mmbc-tag{background:#2A2A2A;border-color:#3A3A3A;}
    .mmbc-tv{color:#EAEAEA;}
    .mmbc-tag-low .mmbc-tv{color:#49AA19;}
    .mmbc-rbtn{background:#2A2A2A;border-color:#444;color:#CCC;}
    .mmbc-rbtn.active{background:#E1251B;border-color:#E1251B;color:#FFF;}
    .mmbc-pop{background:rgba(40,40,40,0.96);border-color:#444;color:#EAEAEA;}
    .mmbc-tl,.mmbc-tip{color:#999;}
  }
</style>
<div id="mmbc-root" class="mmbc-box${defaultNight ? " mmbc-dark" : ""}">
  <div class="mmbc-head">
    <div class="mmbc-title">📈 历史价格走势（慢慢买）</div>
    <button type="button" class="mmbc-jump" onclick="${mmbJumpJs(productId)}">打开慢慢买</button>
  </div>
  <div class="mmbc-tags">${tagsHtml}</div>
  <div class="mmbc-ranges">
    <button type="button" class="mmbc-rbtn active" data-days="0">全部</button>
    <button type="button" class="mmbc-rbtn" data-days="180">180天</button>
    <button type="button" class="mmbc-rbtn" data-days="60">60天</button>
    <button type="button" class="mmbc-rbtn" data-days="30">30天</button>
  </div>
  <div class="mmbc-stage">
    <svg id="mmbc-svg" class="mmbc-svg" viewBox="0 0 360 220" preserveAspectRatio="none"></svg>
    <div id="mmbc-pop" class="mmbc-pop"></div>
  </div>
  ${tipHtml}
</div>
<script>
(function(){
  var ALL_POINTS = ${safePointsJson};
  var isDark = false;
  try {
    isDark = (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) || ${defaultNight ? "true" : "false"};
  } catch (e) {
    isDark = ${defaultNight ? "true" : "false"};
  }
  var root = document.getElementById('mmbc-root');
  var svg = document.getElementById('mmbc-svg');
  var pop = document.getElementById('mmbc-pop');
  if (!root || !svg || !ALL_POINTS.length) return;
  if (isDark) root.classList.add('mmbc-dark');

  var W = 360, H = 220, PL = 44, PR = 12, PT = 16, PB = 26;
  var CW = W - PL - PR, CH = H - PT - PB;
  var curPoints = ALL_POINTS;

  function makeEl(tag, attrs) {
    var el = document.createElementNS('http://www.w3.org/2000/svg', tag);
    for (var k in attrs) el.setAttribute(k, attrs[k]);
    return el;
  }

  function render(days) {
    curPoints = days > 0 && ALL_POINTS.length > days ? ALL_POINTS.slice(ALL_POINTS.length - days) : ALL_POINTS;
    while (svg.firstChild) svg.removeChild(svg.firstChild);
    if (!curPoints.length) return;

    var prices = curPoints.map(function(x){ return x.p; });
    var minP = Math.min.apply(null, prices);
    var maxP = Math.max.apply(null, prices);
    var pad = (maxP - minP) * 0.12;
    if (pad === 0) pad = Math.max(maxP * 0.1, 1);
    var yMin = Math.max(0, minP - pad);
    var yMax = maxP + pad;

    var xOf = function(i){ return curPoints.length === 1 ? PL + CW / 2 : PL + (i / (curPoints.length - 1)) * CW; };
    var yOf = function(p){ return PT + (1 - (p - yMin) / (yMax - yMin)) * CH; };

    var defs = makeEl('defs', {});
    var grad = makeEl('linearGradient', { id: 'mmbcGrad', x1: '0', y1: '0', x2: '0', y2: '1' });
    grad.appendChild(makeEl('stop', { offset: '0%', 'stop-color': '#E1251B', 'stop-opacity': isDark ? '0.32' : '0.22' }));
    grad.appendChild(makeEl('stop', { offset: '100%', 'stop-color': '#E1251B', 'stop-opacity': '0.02' }));
    defs.appendChild(grad);
    svg.appendChild(defs);

    var gridColor = isDark ? '#333' : '#EEE';
    var textColor = isDark ? '#999' : '#888';

    for (var g = 0; g <= 3; g++) {
      var val = yMin + ((yMax - yMin) * g) / 3;
      var gy = yOf(val).toFixed(1);
      svg.appendChild(makeEl('line', { x1: PL, y1: gy, x2: W - PR, y2: gy, stroke: gridColor, 'stroke-width': '1', 'stroke-dasharray': g === 0 ? '' : '3,3' }));
      var t = makeEl('text', { x: PL - 5, y: (parseFloat(gy) + 3).toFixed(1), fill: textColor, 'font-size': '9', 'text-anchor': 'end' });
      t.textContent = '¥' + (val >= 100 ? Math.round(val) : val.toFixed(1));
      svg.appendChild(t);
    }

    var xSteps = [0, Math.floor((curPoints.length - 1) / 2), curPoints.length - 1];
    var seenX = {};
    xSteps.forEach(function(idx){
      if (seenX[idx] || !curPoints[idx]) return;
      seenX[idx] = true;
      var lbl = (curPoints[idx].d || '').slice(5) || curPoints[idx].d;
      var anchor = idx === 0 ? 'start' : idx === curPoints.length - 1 ? 'end' : 'middle';
      var xt = makeEl('text', { x: xOf(idx).toFixed(1), y: H - 7, fill: textColor, 'font-size': '9', 'text-anchor': anchor });
      xt.textContent = lbl;
      svg.appendChild(xt);
    });

    var lineD = '';
    var minIdx = 0, maxIdx = 0;
    for (var i = 0; i < curPoints.length; i++) {
      if (curPoints[i].p < curPoints[minIdx].p) minIdx = i;
      if (curPoints[i].p > curPoints[maxIdx].p) maxIdx = i;
      lineD += (i === 0 ? 'M' : 'L') + xOf(i).toFixed(1) + ',' + yOf(curPoints[i].p).toFixed(1);
    }
    var areaD = lineD + 'L' + xOf(curPoints.length - 1).toFixed(1) + ',' + (PT + CH).toFixed(1) + 'L' + xOf(0).toFixed(1) + ',' + (PT + CH).toFixed(1) + 'Z';
    svg.appendChild(makeEl('path', { d: areaD, fill: 'url(#mmbcGrad)' }));
    svg.appendChild(makeEl('path', { d: lineD, fill: 'none', stroke: '#E1251B', 'stroke-width': '2', 'stroke-linejoin': 'round' }));

    var lowPt = makeEl('circle', { cx: xOf(minIdx).toFixed(1), cy: yOf(curPoints[minIdx].p).toFixed(1), r: '3.5', fill: '#00A854', stroke: '#FFF', 'stroke-width': '1' });
    svg.appendChild(lowPt);

    var cursor = makeEl('line', { id: 'mmbc-cur', x1: '0', y1: PT, x2: '0', y2: PT + CH, stroke: '#999', 'stroke-width': '1', 'stroke-dasharray': '2,2', visibility: 'hidden' });
    var dot = makeEl('circle', { id: 'mmbc-dot', cx: '0', cy: '0', r: '4', fill: '#E1251B', stroke: '#FFF', 'stroke-width': '1.5', visibility: 'hidden' });
    svg.appendChild(cursor);
    svg.appendChild(dot);

    function showAt(clientX) {
      var rect = svg.getBoundingClientRect();
      if (!rect.width) return;
      var sx = ((clientX - rect.left) / rect.width) * W;
      var ratio = Math.max(0, Math.min(1, (sx - PL) / CW));
      var idx = Math.round(ratio * (curPoints.length - 1));
      var pt = curPoints[idx];
      if (!pt) return;
      var cx = xOf(idx).toFixed(1);
      var cy = yOf(pt.p).toFixed(1);
      cursor.setAttribute('x1', cx);
      cursor.setAttribute('x2', cx);
      cursor.setAttribute('visibility', 'visible');
      dot.setAttribute('cx', cx);
      dot.setAttribute('cy', cy);
      dot.setAttribute('visibility', 'visible');
      pop.textContent = '';
      var l1 = document.createElement('div');
      l1.textContent = (pt.d || '') + '  ¥' + pt.p;
      l1.style.fontWeight = '700';
      pop.appendChild(l1);
      if (pt.n) {
        var l2 = document.createElement('div');
        l2.textContent = pt.n;
        pop.appendChild(l2);
      }
      pop.style.display = 'block';
    }

    svg.onmousemove = function(e){ showAt(e.clientX); };
    svg.onclick = function(e){ showAt(e.clientX); };
    svg.ontouchmove = function(e){ if (e.touches && e.touches[0]) showAt(e.touches[0].clientX); };
    svg.ontouchstart = function(e){ if (e.touches && e.touches[0]) showAt(e.touches[0].clientX); };
  }

  var btns = root.querySelectorAll('.mmbc-rbtn');
  for (var b = 0; b < btns.length; b++) {
    btns[b].onclick = function() {
      for (var j = 0; j < btns.length; j++) btns[j].classList.remove('active');
      this.classList.add('active');
      pop.style.display = 'none';
      render(parseInt(this.getAttribute('data-days'), 10) || 0);
    };
  }
  render(0);
})();
</script>`;
  }

  function done(result) {
    if (typeof $done === "function") {
      $done(result);
    }
  }

  (async function main() {
    const req = typeof $request !== "undefined" ? $request : (typeof ctx !== "undefined" && ctx?.request ? ctx.request : null);
    const resp = typeof $response !== "undefined" ? $response : (typeof ctx !== "undefined" && ctx?.response ? ctx.response : null);
    const url = req?.url || "";
    let respBody = typeof resp?.body === "string" ? resp.body : "";

    try {
      const idMatch = url.match(/\/product\/graphext\/(\d+)\.html/) || url.match(/(\d{6,})/);
      const skuId = idMatch ? idMatch[1] : null;
      if (!skuId) {
        return;
      }

      const auth = getAuthParams();
      if (!auth) {
        respBody = injectHtml(respBody, buildNoticeCard(
          "⚠️ 未检测到慢慢买比价凭证",
          "首次使用请先打开【慢慢买】App 点击底栏【我的】，收到“获取CK成功”通知后刷新此页即可查看历史价格折线图。",
          skuId
        ));
        return;
      }

      let data = null;
      let lastErr = null;
      try {
        data = await fetchChannel1(auth, skuId);
      } catch (e1) {
        lastErr = e1;
        console.log(`[折线图通道1失败，尝试通道2] ${e1}`);
      }
      if (!data || !data.points || data.points.length === 0) {
        try {
          const fallback = await fetchChannel2(auth, skuId);
          if (fallback && fallback.points && fallback.points.length > 0) {
            data = fallback;
          }
        } catch (e2) {
          lastErr = lastErr || e2;
          console.log(`[折线图通道2失败] ${e2}`);
        }
      }

      if (data && data.points && data.points.length > 0) {
        const html = buildChartHtml(data.points, data.listDetail, data.tip, skuId);
        respBody = injectHtml(respBody, html);
      } else {
        const msg = lastErr ? String(lastErr.message || lastErr) : "该商品暂无历史价格走势数据";
        respBody = injectHtml(respBody, buildNoticeCard("⚠️ 历史价格走势获取失败", msg, skuId));
      }
    } catch (e) {
      console.log(`[京东比价折线图异常] ${e}`);
      const idFallback = (typeof $request !== "undefined" && $request?.url?.match(/(\d{6,})/)?.[1]) || "";
      respBody = injectHtml(respBody, buildNoticeCard("⚠️ 历史价格走势渲染异常", String(e?.message || e || "未知错误"), idFallback));
    } finally {
      // 不传陈旧 headers（避免旧 Content-Length 截断新注入的 HTML）
      done({ body: respBody });
    }
  })();
})();
