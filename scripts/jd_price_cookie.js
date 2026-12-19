/**
 * 慢慢买 Cookie/设备指纹捕获 & 京东详情通知版比价 v3.0.0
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

  const Notify = function (title, subtitle, body, opts) {
    console.log(`[京东比价] ${title} | ${subtitle}: ${body}`);
    try {
      if (typeof $notification !== "undefined" && typeof $notification.post === "function") {
        $notification.post(title, subtitle || "", body || "", opts || {});
        return;
      }
      if (typeof $notify === "function") {
        $notify(title, subtitle || "", body || "", opts || {});
        return;
      }
      if (typeof ctx !== "undefined" && typeof ctx.notify === "function") {
        ctx.notify({ title, subtitle: subtitle || "", body: body || "" });
        return;
      }
    } catch (e) {
      console.log(`[通知发送失败] ${e}`);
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

  function countFormFields(str) {
    const parsed = parseQueryString(str);
    return Object.keys(parsed).length;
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

  function extractDevId(urlStr, bodyStr, headersObj) {
    let devId = null;
    if (bodyStr && typeof bodyStr === "string") {
      const params = parseQueryString(bodyStr);
      devId = params.c_mmbDevId || params.c_mmbdevid || null;
      if (!devId) {
        const m = /c_mmbdevid=([^&"\s]+)/i.exec(bodyStr);
        if (m) devId = decodeURIComponent(m[1]);
      }
      if (!devId) {
        try {
          const json = JSON.parse(bodyStr);
          devId = json?.c_mmbDevId || json?.c_mmbdevid || json?.devId || json?.deviceId || null;
        } catch (_) {}
      }
    }
    if (!devId && urlStr) {
      const m = /[?&]c_mmbdevid=([^&"\s]+)/i.exec(urlStr);
      if (m) devId = decodeURIComponent(m[1]);
    }
    if (!devId && headersObj && typeof headersObj === "object") {
      for (const v of Object.values(headersObj)) {
        if (typeof v === "string" && /c_mmbdevid=/i.test(v)) {
          const m = /c_mmbdevid=([^;&\s]+)/i.exec(v);
          if (m) {
            devId = decodeURIComponent(m[1].trim());
            break;
          }
        }
      }
    }
    return devId ? String(devId).trim() : null;
  }

  function mmbOpenUrl(productId) {
    const jdUrl = encodeURIComponent(`https://item.jd.com/${productId}.html`);
    return `manmanbuy://?type=func&value=MainUtils.openWin(%7Bname%3A'TrendDetailScene',navi%3Anavigation%2CpageParam%3A%7BsearchKey%3A'${jdUrl}'%2CsceneFrom%3A'mmbwx'%7D%7D)`;
  }

  function toToday() {
    const d = new Date(Date.now() - new Date().getTimezoneOffset() * 60000);
    return d.toISOString().split("T")[0];
  }

  function formatPriceList(list) {
    const exclude = /历史最高|常购价/;
    const nameMap = {
      "双11价格": "双十一价",
      "618价格": "六一八价",
      "30天最低价": "30天最低",
      "60天最低价": "60天最低",
      "180天最低价": "180天最低"
    };
    const rows = (list || []).filter((i) => {
      const name = i?.Name || i?.ShowName || "";
      return name && !exclude.test(name) && i?.Price && i.Price !== "-";
    });
    return rows.map((i) => {
      const rawName = i.Name || i.ShowName || "";
      const name = nameMap[rawName] || rawName;
      const date = rawName === "当前到手价" ? toToday() : (i.Date || "-");
      const price = i.Price || "-";
      const diff = i.Difference && i.Difference !== "-" ? ` ${i.Difference}` : "";
      return `${name}  ${price}  ${date}${diff}`;
    }).join("\n");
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

  async function queryByThreeStep(auth, productId) {
    const jdUrl = `https://item.jd.com/${productId}.html`;
    const basic = await fetchBasicInfo(auth, jdUrl);
    if (!isMmbOk(basic) || !basic.result?.spbh) {
      throw new Error(basic?.msg || "获取商品编号失败");
    }
    const spbh = basic.result.spbh;
    const itemUrl = basic.result.url || jdUrl;

    const trend = await sendMmb(auth, {
      methodName: "getHistoryTrend2021",
      url: itemUrl,
      spbh,
      c_ctrl: "TrendDetailScene",
      callPos: "trend_detail",
      currentScene: "TrendDetailRecent",
      eventName: "查询商品历史价格",
      pagecFrom: "TrendHomeUnInput",
      chartStyleTest: "testA"
    }, "https://apapia-history-weblogic.manmanbuy.com/history/v2/getHistoryTrend");
    if (!isMmbOk(trend)) {
      throw new Error(trend?.msg || "获取价格趋势失败");
    }
    const jiagequshiyh = trend?.result?.trend || "";
    const remark = await sendMmb(auth, {
      methodName: "priceRemarkJava",
      jiagequshiyh,
      c_ctrl: "TrendDetailScene"
    }, "https://apapia-history-weblogic.manmanbuy.com/history/priceRemark");
    if (!isMmbOk(remark) || !Array.isArray(remark?.remark?.ListPriceDetail)) {
      throw new Error(remark?.msg || "获取价格明细失败");
    }
    return {
      title: basic.result?.title || trend.result?.title || "京东历史价格比价",
      list: remark.remark.ListPriceDetail,
      tip: remark.remark?.Tip || ""
    };
  }

  async function queryByShareFallback(auth, productId) {
    const jdUrl = `https://item.jd.com/${productId}.html`;
    const shareRes = await sendMmb(auth, {
      methodName: "trendJava",
      spbh: `1|${productId}`,
      url: jdUrl
    }, "https://apapia-history-weblogic.manmanbuy.com/app/share");
    if (!isMmbOk(shareRes) || !shareRes.data) {
      throw new Error(shareRes?.msg || "获取分享链接失败");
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
    const trendData = JSON.parse(trendRes.body || "{}");
    if (!isMmbOk(trendData) || !trendData.result) {
      throw new Error(trendData?.msg || "获取趋势数据失败");
    }
    const r = trendData.result;
    return {
      title: r?.trendData?.title || "京东历史价格比价",
      list: r?.priceRemark?.ListPriceDetail || [],
      tip: r?.priceRemark?.Tip || "",
      lowestPrice: r?.priceRemark?.lowestPrice ?? r?.priceRemark?.LowestPrice ?? null,
      lowestDate: r?.priceRemark?.lowestDate ? String(r.priceRemark.lowestDate).slice(0, 10) : "",
      currentPrice: r?.trendData?.currentPrice ?? null
    };
  }

  function done(result) {
    if (typeof $done === "function") {
      $done(result);
    }
  }

  const req = typeof $request !== "undefined" ? $request : (typeof ctx !== "undefined" && ctx?.request ? ctx.request : null);
  if (!req || !req.url) {
    done({});
    return;
  }

  const url = req.url;
  const body = typeof req.body === "string" ? req.body : "";
  const headers = req.headers || {};

  // ================= 1. 慢慢买 请求拦截与凭证捕获 =================
  if (url.includes("manmanbuy.com")) {
    try {
      if (/\.(?:png|jpg|jpeg|gif|webp|svg|css|ico|woff|woff2|js)(\?.*)?$/i.test(url)) {
        done({});
        return;
      }

      const devId = extractDevId(url, body, headers);
      const isMenuEndpoint = url.includes("/baoliao/center/menu");
      const now = Date.now();

      if (devId) {
        const prevDevId = Storage.get("慢慢买CK");
        const prevVal = Storage.get("manmanbuy_val") || "";
        const prevFieldCount = countFormFields(prevVal);
        const newFieldCount = body && /c_mmbDevId/i.test(body) ? countFormFields(body) : 0;

        Storage.set("慢慢买CK", devId);
        Storage.set("mmb_ck", `c_mmbDevId=${devId}`);

        let savedFieldCount = prevFieldCount;
        // 仅当新请求是完整表单参数（>=5 字段）或当前尚无完整指纹时覆盖，避免短请求冲掉设备指纹
        if (newFieldCount >= 5 || (newFieldCount > 0 && prevFieldCount < 5) || !prevVal) {
          const payloadToSave = newFieldCount > 0 ? body : `c_mmbDevId=${devId}`;
          Storage.set("manmanbuy_val", payloadToSave);
          savedFieldCount = countFormFields(payloadToSave);
        }

        const lastSuccess = parseInt(Storage.get("MMB_LAST_SUCCESS_TIME") || "0", 10);
        if (devId !== prevDevId || isMenuEndpoint || now - lastSuccess > 5000) {
          Storage.set("MMB_LAST_SUCCESS_TIME", String(now));
          Notify(
            "🎉 慢慢买：获取CK成功",
            `设备ID: ${devId}（已捕获 ${savedFieldCount} 项参数）`,
            "凭证与设备指纹已保存！现在可返回京东 App 查看历史价格。"
          );
        }
      } else if (isMenuEndpoint) {
        const lastFail = parseInt(Storage.get("MMB_FAIL_NOTIFY_TIME") || "0", 10);
        if (now - lastFail > 5000) {
          Storage.set("MMB_FAIL_NOTIFY_TIME", String(now));
          Notify(
            "⚠️ 慢慢买：未提取到凭证",
            "请求体中缺少 c_mmbDevId",
            "请确认已开启 requires-body=true，并在慢慢买 App 内重新点击【我的】。"
          );
        }
      }
    } catch (e) {
      console.log(`[慢慢买捕获异常] ${e}`);
    } finally {
      done({});
    }
    return;
  }

  // ================= 2. 京东比价 详情通知版 =================
  const jdMatch = url.match(/product\/graphext\/(\d+)\.html/);
  if (jdMatch) {
    (async () => {
      const productId = jdMatch[1];
      try {
        const auth = getAuthParams();
        if (!auth) {
          Notify(
            "京东比价提示",
            "未获取到慢慢买凭证",
            "请先打开【慢慢买】App 点击底栏【我的】，收到获取CK成功通知后再试。",
            { "open-url": "manmanbuy://" }
          );
          return;
        }

        let result;
        try {
          result = await queryByThreeStep(auth, productId);
        } catch (err1) {
          console.log(`[三步接口失败，尝试 share 回退] ${err1}`);
          result = await queryByShareFallback(auth, productId);
        }

        const detail = formatPriceList(result.list);
        let subtitle = "历史价格查询完成";
        if (result.lowestPrice !== undefined && result.lowestPrice !== null) {
          const datePart = result.lowestDate ? `(${result.lowestDate})` : "";
          subtitle = `历史最低: ¥${result.lowestPrice}${datePart}`;
        } else {
          const lowItem = (result.list || []).find((i) => (i?.Name || i?.ShowName) === "历史最低价");
          if (lowItem?.Price) {
            subtitle = `历史最低: ${lowItem.Price}${lowItem.Date ? `(${lowItem.Date})` : ""}`;
          }
        }
        const tipText = result.tip ? `\n${result.tip}（仅供参考）` : "";
        Notify(
          result.title || "京东历史价格比价",
          subtitle,
          (detail || "暂无明细数据") + tipText,
          { "open-url": mmbOpenUrl(productId) }
        );
      } catch (err) {
        console.log(`[京东比价通知版异常] ${err}`);
        Notify(
          "京东比价失败",
          "点击打开慢慢买查看",
          String(err?.message || err || "未知错误"),
          { "open-url": mmbOpenUrl(productId) }
        );
      } finally {
        done({});
      }
    })();
    return;
  }

  done({});
})();
