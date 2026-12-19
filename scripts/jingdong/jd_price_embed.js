/**
 * 京东比价（详情表格图嵌入版 & 标题嵌入版）v3.0.0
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
    console.log(`[京东比价表格] ${title} | ${subtitle}: ${body}`);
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

  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function toToday() {
    const d = new Date(Date.now() - new Date().getTimezoneOffset() * 60000);
    return d.toISOString().split("T")[0];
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

  async function queryPriceDetails(auth, productId) {
    const jdUrl = `https://item.jd.com/${productId}.html`;
    const basic = await fetchBasicInfo(auth, jdUrl);
    if (!isMmbOk(basic) || !basic.result?.spbh) {
      throw new Error(basic?.msg || "慢慢买未返回商品编号(spbh)");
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
      throw new Error(trend?.msg || "获取历史价格趋势失败");
    }

    const remark = await sendMmb(auth, {
      methodName: "priceRemarkJava",
      jiagequshiyh: trend?.result?.trend || "",
      c_ctrl: "TrendDetailScene"
    }, "https://apapia-history-weblogic.manmanbuy.com/history/priceRemark");
    if (!isMmbOk(remark) || !Array.isArray(remark?.remark?.ListPriceDetail)) {
      throw new Error(remark?.msg || "获取价格明细失败");
    }

    return {
      list: remark.remark.ListPriceDetail,
      tip: remark.remark?.Tip || ""
    };
  }

  function buildNoticeCard(title, message, productId, tone) {
    const isWarn = tone === "warn";
    const bg = isWarn ? "#FFF2F0" : "#FFFBE6";
    const border = isWarn ? "#FFCCC7" : "#FFE58F";
    const color = isWarn ? "#CF1322" : "#AD6800";
    const btnBg = isWarn ? "#E1251B" : "#FA8C16";
    return `<div class="mmb-card mmb-notice" style="max-width:92%;margin:14px auto;padding:14px 16px;background:${bg};border:1px solid ${border};border-radius:12px;font-size:13px;color:${color};line-height:1.6;box-shadow:0 2px 8px rgba(0,0,0,0.05);font-family:-apple-system,BlinkMacSystemFont,'PingFang SC',sans-serif;">
  <div style="font-weight:700;font-size:14px;margin-bottom:4px;">${escapeHtml(title)}</div>
  <div style="margin-bottom:10px;">${escapeHtml(message)}</div>
  <button type="button" onclick="${mmbJumpJs(productId)}" style="background:${btnBg};color:#FFF;border:none;border-radius:8px;padding:7px 14px;font-size:12px;font-weight:600;cursor:pointer;">打开慢慢买查看</button>
</div>`;
  }

  function buildPriceTableHtml(priceList, tip, productId) {
    const exclude = /历史最高|常购价/;
    const filtered = (priceList || []).filter((item) => {
      const name = item?.Name || item?.ShowName || "";
      return name && !exclude.test(name);
    });

    const rows = filtered.length > 0 ? filtered.map((item) => {
      const name = item.Name || item.ShowName || "-";
      const date = name === "当前到手价" ? toToday() : (item.Date || "-");
      const price = item.Price || "-";
      const diff = item.Difference || "";
      const diffClass = diff.startsWith("↑") ? "mmb-up" : diff.startsWith("↓") ? "mmb-down" : "mmb-flat";
      return `<tr>
        <td class="mmb-name">${escapeHtml(name)}</td>
        <td class="mmb-date">${escapeHtml(date)}</td>
        <td class="mmb-price">${escapeHtml(price)}</td>
        <td class="mmb-diff ${diffClass}">${escapeHtml(diff || "-")}</td>
      </tr>`;
    }).join("") : `<tr><td colspan="4" style="text-align:center;color:#999;padding:16px;">暂无历史价格明细</td></tr>`;

    const tipHtml = tip ? `<div class="mmb-tip">${escapeHtml(tip)}（仅供参考）</div>` : "";
    return `<style>
  .mmb-wrap{max-width:800px;margin:12px auto;padding:12px;font-family:-apple-system,BlinkMacSystemFont,'PingFang SC',sans-serif;background:#FFFFFF;color:#222222;border-radius:12px;box-shadow:0 2px 10px rgba(0,0,0,0.06);box-sizing:border-box;}
  .mmb-head{display:flex;align-items:center;justify-content:space-between;margin-bottom:10px;gap:8px;}
  .mmb-title{font-size:14px;font-weight:700;color:#E1251B;}
  .mmb-btn{background:#E1251B;color:#FFF;border:none;border-radius:14px;padding:5px 12px;font-size:11px;font-weight:600;cursor:pointer;white-space:nowrap;}
  .mmb-table{width:100%;border-collapse:collapse;font-size:12px;border-radius:8px;overflow:hidden;}
  .mmb-table thead tr{background:linear-gradient(90deg,#FF4D4F,#E1251B);color:#FFF;}
  .mmb-table th{padding:9px 8px;text-align:left;font-weight:600;}
  .mmb-table td{padding:9px 8px;border-bottom:1px solid #F0F0F0;}
  .mmb-table tbody tr:last-child td{border-bottom:none;}
  .mmb-name{font-weight:600;color:#222;}
  .mmb-date{color:#888;}
  .mmb-price{font-weight:700;color:#E1251B;}
  .mmb-diff{font-weight:600;}
  .mmb-up{color:#E1251B;}
  .mmb-down{color:#00A854;}
  .mmb-flat{color:#888;}
  .mmb-tip{margin-top:8px;font-size:11px;color:#888;text-align:right;}
  @media (prefers-color-scheme: dark){
    .mmb-wrap{background:#1F1F1F;color:#EAEAEA;box-shadow:0 2px 10px rgba(0,0,0,0.3);}
    .mmb-table td{border-bottom-color:#333;}
    .mmb-name{color:#EAEAEA;}
    .mmb-date,.mmb-flat,.mmb-tip{color:#999;}
    .mmb-down{color:#49AA19;}
  }
</style>
<div class="mmb-wrap">
  <div class="mmb-head">
    <div class="mmb-title">📊 历史价格明细（慢慢买）</div>
    <button type="button" class="mmb-btn" onclick="${mmbJumpJs(productId)}">查看完整趋势</button>
  </div>
  <table class="mmb-table">
    <thead><tr><th>类型</th><th>日期</th><th>价格</th><th>差价</th></tr></thead>
    <tbody>${rows}</tbody>
  </table>
  ${tipHtml}
</div>`;
  }

  function createAdwordFloor(text) {
    return {
      bId: "eCustom_flo_199",
      cf: { bgc: "#ffffff", spl: "empty" },
      data: {
        ad: {
          adword: text,
          textColor: "#fe0000",
          color: "#f23030",
          newALContent: true,
          hasFold: true,
          adLinkContent: "",
          adLink: ""
        }
      },
      mId: "bpAdword",
      refId: "eAdword_0000000028",
      sortId: 13,
      overHeight: 0,
      overlayToViewHeight: 0,
      taroDegrade: false
    };
  }

  function extractSkuFromWareBusiness(obj) {
    const floors = Array.isArray(obj?.floors) ? obj.floors : [];
    for (let i = floors.length - 1; i >= 0; i--) {
      const floor = floors[i];
      const shareUrl = floor?.data?.property?.shareUrl || "";
      const m = /(?:product\/|item\.jd\.com\/)(\d+)\.html/.exec(shareUrl);
      if (m) return m[1];
      const skuId = floor?.data?.wareInfo?.skuId || floor?.data?.property?.skuId;
      if (skuId && /^\d+$/.test(String(skuId))) return String(skuId);
    }
    return null;
  }

  function done(result) {
    if (typeof $done === "function") {
      $done(result);
    }
  }

  const req = typeof $request !== "undefined" ? $request : (typeof ctx !== "undefined" && ctx?.request ? ctx.request : null);
  const resp = typeof $response !== "undefined" ? $response : (typeof ctx !== "undefined" && ctx?.response ? ctx.response : null);
  const url = req?.url || "";
  const reqBody = typeof req?.body === "string" ? req.body : "";
  let respBody = typeof resp?.body === "string" ? resp.body : "";

  // 1. 慢慢买 Cookie 兜底捕获
  if (url.includes("/baoliao/center/menu") && reqBody) {
    try {
      const params = parseQueryString(reqBody);
      const devId = params.c_mmbDevId || params.c_mmbdevid || (/c_mmbdevid=([^&"\s]+)/i.exec(reqBody)?.[1] || "");
      if (devId) {
        Storage.set("慢慢买CK", devId);
        Storage.set("manmanbuy_val", reqBody);
        Storage.set("mmb_ck", `c_mmbDevId=${devId}`);
        Notify("🎉 慢慢买：获取CK成功", `设备ID: ${devId}`, "凭证已保存，现在可以正常查看京东比价。");
      }
    } catch (e) {
      console.log(`[嵌入脚本捕获CK异常] ${e}`);
    }
    done({});
    return;
  }

  // 2. 京东详情页嵌入式比价（表格图版）
  const detailMatch = url.match(/product\/graphext\/(\d+)\.html/);
  if (detailMatch) {
    (async () => {
      const productId = detailMatch[1];
      try {
        const auth = getAuthParams();
        if (!auth) {
          const card = buildNoticeCard(
            "⚠️ 未检测到慢慢买比价凭证",
            "首次使用请先打开【慢慢买】App 点击底栏【我的】，收到“获取CK成功”通知后刷新此页即可查看历史价格表格。",
            productId,
            "warn"
          );
          respBody = injectHtml(respBody, card);
          return;
        }

        const { list, tip } = await queryPriceDetails(auth, productId);
        const tableHtml = buildPriceTableHtml(list, tip, productId);
        respBody = injectHtml(respBody, tableHtml);
      } catch (err) {
        console.log(`[京东比价表格版异常] ${err}`);
        const card = buildNoticeCard(
          "⚠️ 历史价格查询失败",
          String(err?.message || err || "未知错误，可能被慢慢买风控或该商品暂无收录"),
          productId,
          "warn"
        );
        respBody = injectHtml(respBody, card);
      } finally {
        done({ body: respBody });
      }
    })();
    return;
  }

  // 3. 标题嵌入版：serverConfig / basicConfig 去 HTTPDNS + wareBusiness 插入 bpAdword
  if (url.includes("functionId=serverConfig")) {
    try {
      const obj = JSON.parse(respBody || "{}");
      if (obj?.serverConfig) {
        delete obj.serverConfig.httpdns;
        delete obj.serverConfig.dnsvip;
        delete obj.serverConfig.dnsvip_v6;
        respBody = JSON.stringify(obj);
      }
    } catch (_) {}
    done({ body: respBody });
    return;
  }

  if (url.includes("functionId=basicConfig")) {
    try {
      const obj = JSON.parse(respBody || "{}");
      if (obj?.data?.JDHttpToolKit) {
        if (obj.data.JDHttpToolKit.httpdns && typeof obj.data.JDHttpToolKit.httpdns === "object") {
          obj.data.JDHttpToolKit.httpdns.httpdns = 0;
        } else {
          delete obj.data.JDHttpToolKit.httpdns;
        }
        delete obj.data.JDHttpToolKit.dnsvipV6;
        delete obj.data.JDHttpToolKit.dnsvip;
        respBody = JSON.stringify(obj);
      }
    } catch (_) {}
    done({ body: respBody });
    return;
  }

  if (url.includes("functionId=wareBusiness")) {
    (async () => {
      try {
        const obj = JSON.parse(respBody || "{}");
        if (Number(obj?.code) > 0 && Number(obj?.wait) > 0) {
          return;
        }
        const skuId = extractSkuFromWareBusiness(obj);
        const auth = getAuthParams();
        if (!skuId || !auth || !Array.isArray(obj.floors)) {
          return;
        }
        const { list, tip } = await queryPriceDetails(auth, skuId);
        const exclude = /历史最高|常购价/;
        const lines = list
          .filter((i) => !exclude.test(i?.Name || i?.ShowName || ""))
          .slice(0, 6)
          .map((i) => {
            const name = i.Name || i.ShowName || "";
            const date = name === "当前到手价" ? toToday() : (i.Date || "-");
            return `${name}  ${i.Price || "-"}  ${date}  ${i.Difference || ""}`.trim();
          });
        if (lines.length === 0) return;

        const text = `${tip ? `${tip}（仅供参考）\n` : ""}${lines.join("\n")}`;
        const adFloor = createAdwordFloor(text);
        let bestIndex = obj.floors.findIndex((el) => el?.mId === adFloor.mId || el?.sortId > adFloor.sortId);
        if (bestIndex === -1) bestIndex = obj.floors.length;
        obj.floors.splice(bestIndex, 0, adFloor);
        respBody = JSON.stringify(obj);
      } catch (e) {
        console.log(`[京东比价标题嵌入版异常] ${e}`);
      } finally {
        done({ body: respBody });
      }
    })();
    return;
  }

  done({ body: respBody });
})();
