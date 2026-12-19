# Egern 模块编写规范与注意事项（`.sgmodule` 统一标准）

本文档基于本仓库（[`ReLIFE-1/egern-modules`](https://github.com/ReLIFE-1/egern-modules)）在菜鸟 `v2.0.0`、京东 `v3.0.0`、YouTube `v1.1.0` 实战调试中的经验整理，作为后续编写、维护与排查模块的统一规范。

---

## 一、 模块载体格式约定（统一 `.sgmodule`）

> **仓库唯一标准**：本仓库统一只维护 **Surge 模块格式（`.sgmodule`）**，不再同时维护 `.yaml` 或 Loon `.plugin` 格式文件，避免多格式同步漂移与参数注入差异导致的问题。

* **适用范围**：`.sgmodule` 可直接导入 **Egern**（**工具 → 模块 → + → 从 URL 安装**）、**Surge** 及兼容解析器，一份文件即可覆盖日常使用。
* **历史教训与避坑**：曾出现多格式并行维护时，各解析器对参数键名、`max_size`、传参桥接格式要求不一致，导致参数失效或行为分叉。统一 `.sgmodule` 后，所有规则、参数与脚本引用均保持单一事实来源。

### 常见导入报错：`发生错误，位于第一行第一列`

导入远程模块时出现此报错，按以下顺序排查：

1. **链接返回了非模块内容**：如填写了 GitHub 网页 URL 而非 raw/CDN 直链，或目标返回了 404/403 的 `<!DOCTYPE html>` 错误页。
2. **文件编码或隐藏字符异常**：文件头部包含 **UTF-8 BOM** 或中文全角空格。所有 `.sgmodule` 与 `.js` 文件必须保存为 **UTF-8（无 BOM）**。
3. **导入入口错位**：在 Egern 中必须从 **工具 → 模块 → + → 从 URL 安装** 导入，不要当作主配置文件导入。
4. **元数据头缺失**：文件顶部必须以 `#!name=` 开头，不能缺失元数据或混入其他格式语法。

---

## 二、 `.sgmodule` 元数据与可配置参数规范

### 1. 标准元数据头

```ini
#!name=模块中文名称
#!desc=清晰说明屏蔽范围、保留的核心功能、前提条件与适用版本
#!author=ReLIFE-1
#!icon=https://cdn.jsdelivr.net/gh/.../icon.png
#!category=去广告
#!system=iOS
#!date=2026-12-19
```

* **`#!icon`**：优先使用 CDN 加速的高清透明 PNG，或直接使用 iOS SF Symbol 名称（如 `shippingbox.fill`）。
* **`#!author`**：仓库内统一署名为 `ReLIFE-1`。
* **`#!date`**：每次重大规则更新时同步更新日期，便于排查版本。

### 2. 可配置参数（`#!arguments` 与 `#!arguments-desc`）

需要向用户暴露开关或选项时，在头部声明 `#!arguments` 与 `#!arguments-desc`，并在 `[Script]` 的 `argument="..."` 中用 `{{{参数名}}}` 占位符引用：

```ini
#!arguments=屏蔽上传按钮:true,屏蔽选段按钮:true,屏蔽Shorts按钮:false,字幕翻译语言:off,启用调试模式:false
#!arguments-desc=- 屏蔽参数：[true, false]\n- 翻译参数：[语言代码(如 zh-Hans / zh-Hant / en), off]\n- 调试模式：[true, false] 开启后输出详细日志
```

* **`#!arguments` 格式**：`键名:默认值`，多项之间使用英文逗号 `,` 分隔（逗号后不加空格）。
* **`#!arguments-desc` 格式**：支持 `\n` 换行，需明确列出可选取值及默认值含义。
* **⚠️ `[Script]` 传参避坑（关键）**：包含 `argument="..."` 的 `[Script]` 行中，**所有参数之间的逗号后绝对不要加空格**（写成 `...,script-path=...,argument="..."`，不要写成 `, argument="..."`），否则部分解析器在切分指令时会截断或丢弃 `argument=`，导致用户修改参数后完全不生效。

---

## 三、 分层处理架构与语法规范

编写 `.sgmodule` 应遵循**从轻到重、最小侵入**的原则：能用规则/Header 阻断的不用 Rewrite，能用 Map Local 的不启动 JS 脚本。

### 第 1 层：`[Rule]`（协议、HTTPDNS 与广告域防御）

#### 1) 定向阻断 QUIC / HTTP/3 绕过（关键）

国内大厂 App 与 YouTube 等均普遍支持 HTTP/3（QUIC / UDP 443），直接走 UDP 会绕过 TCP HTTPS MITM 解密，导致重写与脚本彻底失效。

* **正确做法**：仅对**目标 App 的核心域名**组合拦截 `QUIC` 与 `UDP/443`，强制其回退到标准 TCP HTTPS：

  ```ini
  [Rule]
  AND,((DOMAIN-SUFFIX,example.com),(PROTOCOL,QUIC)),REJECT
  AND,((DOMAIN-SUFFIX,example.com),(PROTOCOL,UDP),(DEST-PORT,443)),REJECT
  ```

* **严禁全局粗暴阻断 `UDP/443`**：否则会导致依赖 QUIC/UDP 的代理节点（如 Hysteria 2、TUIC）直接断连，或影响正常音视频通话。

#### 2) 全面击穿 HTTPDNS / DoH 与直连 VIP IP

仅拦截单一 HTTPDNS 域名往往不够，现代 App 还会回退到公共 HTTPDNS、硬编码直连 IP（IPv4/IPv6）甚至带参数特征的 IP URL：

* **域名拦截**：如阿里 `amdc.m.taobao.com` / `httpdns.alicdn.com` / `httpdns-api.aliyuncs.com`、京东 `dns.jd.com`、公共 `dns.alidns.com` / `doh.pub` / `httpdns.push.qq.com` / `httpdns.baidubce.com`。
* **直连 IP 段 / VIP 拦截**：如阿里 HTTPDNS `203.107.1.0/24`、DNSPod `119.29.29.29/32`、目标 App 硬编码 VIP（IPv4/IPv6），**务必附加 `no-resolve`**，避免规则匹配时额外触发 DNS 解析造成延迟或泄露。
* **带特征参数的 IP 直连 HTTPDNS URL**：如拦截 DNSPod 指定 `id` 参数的请求（例：`^http:\/\/119\.29\.29\.98\/d\?(?:.*&)?id=6192(?:&|$)`），避免误伤其他 App。
* **注意 `URL-REGEX` 边界**：`URL-REGEX` 仅对 HTTP/HTTPS 流量生效；若路径为 HTTPS，必须先完成 MITM 解密才能命中。

#### 3) 精准拦截第三方广告 SDK 与打点域

* 针对内嵌开屏 SDK（如优量汇 GDT、穿山甲 Pangolin、快手广告、聚合竞价 RTB 等）与纯广告/打点域名（如 `doubleclick.net`、`googlesyndication.com`）定向 `REJECT`。
* **避免误杀公共 CDN / 图片 / 登录风控域**，以免导致商品图裂开、验证码无法加载或账号风控异常。

---

### 第 2 层：`[Header Rewrite]`（防止再次升级 HTTP/3）

仅在 `[Rule]` 层拦截 `UDP/443` 有时会触发 App 短暂重试；在响应头中直接移除 **`alt-svc`**，可彻底阻止客户端在首次 HTTPS 握手后再次协商升级到 HTTP/3 (QUIC)：

```ini
[Header Rewrite]
http-response ^https?:\/\/api\.example\.com\/ header-del alt-svc
```

> **提示**：修改 HTTPS 响应头同样依赖 `[MITM]` 生效。

---

### 第 3 层：`[URL Rewrite]`（轻量级正则拦截）

纯广告接口、强更提示、诊断上报优先用 `[URL Rewrite]` 阻断，不启动 JS 引擎，省电且响应极快：

| 动作 | 返回内容 | 常见用途 |
| :--- | :--- | :--- |
| `reject` | `404` 空响应 / 断开 | 静态资源、强制更新、诊断上报 |
| `reject-200` | `200` 空响应 | 接受空体的开屏图、广告位接口 |
| `reject-dict` | `{}` 空 JSON 对象 | 大部分返回 JSON 对象的 API |
| `reject-array` | `[]` 空 JSON 数组 | 返回 JSON 数组的列表接口 |
| `reject-img` | `1×1` 透明 GIF | 追踪像素、纯图片广告 |
| `reject-video` | 空 MP4 视频 | 视频类贴片/开屏广告 |

```ini
[URL Rewrite]
^https?:\/\/api\.example\.com\/openUpgrade - reject
^https?:\/\/api\.example\.com\/ads\.get - reject-dict
```

---

### 第 4 层：`[Map Local]`（更稳妥的本地 Mock）

对于校验 `Content-Type`、状态码或二进制协议格式极严的接口，推荐使用 `[Map Local]` 显式返回合法状态码与响应体：

```ini
[Map Local]
# JSON API 返回合法空对象
^https?:\/\/api\.example\.com\/ads\.get data-type=json data="{}" status-code=200
# 静态图或 Protobuf 接口返回 0 字节空响应（切勿对 Protobuf 接口返回 "{}"！）
^https?:\/\/youtubei(?:-att)?\.googleapis\.com\/youtubei\/v1\/player\/ad_break data-type=text data="" status-code=200
```

> **⚠️ Protobuf 避坑**：`"{}"` 的字节是 `0x7b 0x7d`，属于非法 Protobuf 数据，会导致客户端反序列化报错。Protobuf 接口（如 YouTube `player/ad_break`、`initplayback` 回落）必须返回 **0 字节空响应** `data-type=text data="" status-code=200`。

---

### 第 5 层：`[Script]`（深度请求/响应处理）

仅在“正常业务数据与广告数据混合在同一个接口”、需解析 Protobuf 或涉及异步请求/持久化存储时使用 `[Script]`：

```ini
[Script]
# JSON 文本响应体净化
app_clean = type=http-response,pattern=^https?:\/\/api\.example\.com\/home,requires-body=true,max-size=-1,timeout=60,script-path=https://cdn.jsdelivr.net/gh/ReLIFE-1/egern-modules@main/scripts/app/app.js?v=1.0.0

# 二进制 / Protobuf 响应体 + 参数注入（注意逗号后无空格）
app_pb = type=http-response,pattern=^https?:\/\/api\.example\.com\/v1\/(feed|player)(?:\?.*)?$,requires-body=1,max-size=-1,binary-body-mode=1,timeout=60,script-path=https://cdn.jsdelivr.net/gh/ReLIFE-1/egern-modules@main/scripts/app/app_pb.js?v=1.0.0,argument="{"blockAds":{{{屏蔽广告}}},"debug":{{{启用调试模式}}}}"

# 仅读取/修改请求头时显式设为 requires-body=0，避免高频请求无谓缓冲大 body
app_hdr = type=http-request,pattern=^https?:\/\/api\.example\.com\/v1\/log_event,requires-body=0,timeout=60,script-path=https://cdn.jsdelivr.net/gh/ReLIFE-1/egern-modules@main/scripts/app/app_req.js?v=1.0.0,argument="{"debug":{{{启用调试模式}}}}"
```

**关键参数说明**：

* `type`：`http-request` 或 `http-response`。
* `requires-body`：需读写 body 时设为 `1`/`true`；仅改 Header 时设为 `0`/`false`，降低内存开销。
* `max-size=-1`：防止大响应体被截断或跳过。
* `binary-body-mode=1`：处理 Protobuf / 图片等二进制流量时必须开启。
* `timeout=60`：防止超时误杀，异步外部请求仍需脚本内自带更短超时保护。
* `argument="..."`：向脚本注入参数；**该行逗号后严禁加空格**。

**防双脚本冲突与互斥模式设计**：

* **捕获规则必须唯一**：如 Cookie/Token 捕获探针，不要在同一域名上同时挂宽泛探针规则与精确规则两条脚本，以免重复触发通知或写脏存储。
* **多选一展示模式必须互斥**：如果多个脚本匹配同一 URL（例如京东比价的表格图、折线图、通知版），默认仅保留一行启用，其余整行注释，并在注释中明确提示“先注释当前模式，再取消目标模式注释”。

---

### 第 6 层：`[MITM]`（精确解密范围）

* **必须使用 `%APPEND%` 前缀**：写成 `hostname = %APPEND% host1.com, host2.com`，防止覆盖用户原本设置的 MITM 主机名。
* **精确枚举域名，慎用大通配符**：例如不要图省事写 `*.cainiao.com`、`*.jd.com` 或 `*.youtube.com`，应精确列出实际命中的 API 子域。大通配符不仅增加解密开销，还容易误伤带 **Certificate Pinning（证书绑定）** 的登录、支付、安全风控接口导致断网。
* **严禁在公开模块中写入 `ca_p12` 或 `ca_passphrase`**，避免泄露个人私钥或覆盖用户的 CA 证书。

---

## 四、 JavaScript 脚本编写规范

### 1. 标准跨端运行时 API

本仓库脚本以 Surge/Egern 通用全局 API 为主（同时兼顾其他兼容客户端）：

| 能力 | 通用全局 API |
| :--- | :--- |
| 请求 / 响应对象 | `$request` / `$response` |
| 结束并放行 / 修改 | `$done({ body })` / `$done({})` |
| 中止 / 直接返回响应 | `$done()` / `$done({ response: { status, headers, body } })` |
| 持久化存储 | `$persistentStore.read/write`（QX 兼容 `$prefs`） |
| 发起 HTTP 请求 | `$httpClient.get/post`（QX 兼容 `$task.fetch`） |
| 系统通知 | `$notification.post(title, subtitle, body, opts)` |
| 模块参数读取 | `$argument` |

### 2. 防御性代码骨架（JSON 接口示例）

```javascript
(function () {
  const req = typeof $request !== "undefined" ? $request : null;
  const resp = typeof $response !== "undefined" ? $response : null;
  const url = req?.url || "";
  const body = resp?.body;

  function done(result) {
    if (typeof $done === "function") {
      $done(result);
    }
  }

  if (!body || typeof body !== "string") {
    done({});
    return;
  }

  try {
    const obj = JSON.parse(body);

    // 精准业务判断与清洗，保留核心数据
    if (url.includes("specific.api.endpoint") && Array.isArray(obj?.data?.items)) {
      obj.data.items = obj.data.items.filter(
        (item) => !["ad", "marketing"].includes(item?.type)
      );
    }

    // 修改 body 后不要透传陈旧的 headers（防 Content-Length 截断）
    done({ body: JSON.stringify(obj) });
  } catch (e) {
    console.log("Purge error: " + e);
    done({ body });
  }
})();
```

### 3. 脚本实战避坑铁律

1. **禁止回传陈旧 `headers`（防 `Content-Length` 截断）**：修改或注入 HTML / JSON / Protobuf 响应体后，不要把原 `$response.headers` 原样传回 `$done({ headers, body })`，旧的 `Content-Length`、`Content-Encoding` 或 `ETag` 会导致客户端截断、白屏或解析报错。
2. **强容错与必退出**：用 `try-catch` 包裹 `JSON.parse` 与 Protobuf 解码，配合可选链 `?.` 与 `Array.isArray()` 访问属性；任何分支（成功、异常、提前退出）都必须执行 `$done(...)`，避免请求挂起直至超时。
3. **健壮的 `$argument` 解析**：兼容 JSON 字符串、带转义/未加引号的 JSON、query-string（`k=v&...`）和对象；忽略尚未替换的 `{{{...}}}` 占位符，并在开启 `debug` 时打印最终生效参数便于真机排查。
4. **异步请求必须带超时保护**：脚本内发起外部 HTTP 请求时，使用 `Promise` + `setTimeout` 双重兜底，防止上游卡死拖满脚本总 `timeout`。
5. **安全解析 URL Query 参数**：正则匹配参数不要假设它紧跟 `?` 后，使用 `(?:[^#]*&)?param=...` 兼容任意参数顺序；提取后用 `try { decodeURIComponent(...) } catch (_) {}` 解码；替换或拼接参数时保留正确的 `?` / `&` 分隔符。
6. **精准剔除，保留核心业务**：采用针对性 `filter` 或定向 `delete`，绝不粗暴清空整个 `data` 数组或覆盖根对象。

---

## 五、 仓库托管、目录规范与 CDN 分发

1. **100% 独立自托管**
   * 所有 `.sgmodule` 文件与脚本（`scripts/<module>/*.js`）统一托管在 [`ReLIFE-1/egern-modules`](https://github.com/ReLIFE-1/egern-modules)。
   * **禁止直接引用第三方仓库 raw 链接**或依赖第三方个人 Worker 服务作为核心链路，避免对方删库、限流或改版导致模块失效。
2. **目录与单文件约束**
   * 每个模块的脚本归档在 `scripts/<module>/` 子目录下，详见 [scripts/README.md](scripts/README.md)。
   * 远程脚本经 jsDelivr 独立加载，不支持跨文件 `import`/`require`，公共逻辑需内嵌在各自脚本中。
3. **CDN 镜像与强制缓存刷新（`?v=` 版本戳）**
   * GitHub `raw.githubusercontent.com` 在中国大陆网络环境下常不稳定，分发时推荐使用 **jsDelivr CDN**：
     * 主链接：`https://cdn.jsdelivr.net/gh/ReLIFE-1/egern-modules@main/<filename>.sgmodule`
     * 备选镜像：`https://fastly.jsdelivr.net/gh/ReLIFE-1/egern-modules@main/<filename>.sgmodule`
   * **⚠️ 强缓存避坑**：jsDelivr 对 `@main` 分支存在较长缓存周期。**每次修改 `scripts/<module>/*.js` 后，必须同步更新对应 `.sgmodule` 引用 URL 末尾的版本号查询参数**（如 `?v=1.0.0` → `?v=1.1.0`），确保用户更新模块后立刻拉取到最新脚本。
4. **URL Scheme 与 Universal Link 一键导入**
   * Egern 支持以下两种一键导入链接（`url` 参数必须经过完整 URL 编码）：
     * 自定义 Scheme：`egern:/modules/new?url=https%3A%2F%2Fcdn.jsdelivr.net%2Fgh%2FReLIFE-1%2Fegern-modules%40main%2F<filename>.sgmodule`
     * Universal Link：`https://egernapp.com/modules/new?url=https%3A%2F%2Fcdn.jsdelivr.net%2Fgh%2FReLIFE-1%2Fegern-modules%40main%2F<filename>.sgmodule`
     * 可选附带 `&name=<URL编码后的显示名>`。

---

## 六、 标准开发工作流、排查指南与检查清单

### 开发流程

1. **抓包与逆向分析**：梳理目标 App 核心 API 域名、HTTPDNS 调度域名及硬编码 IP、是否走 QUIC/HTTP/3、是否存在 Certificate Pinning。
2. **按层分配规则**：
   * QUIC / HTTPDNS / 纯广告 SDK 域 → `[Rule]`
   * `alt-svc` 响应头 → `[Header Rewrite]`
   * 静态广告/强更/诊断 URL → `[URL Rewrite]`
   * 要求 `200` + 指定响应体的纯广告 API（JSON 或 0 字节 Protobuf）→ `[Map Local]`
   * 混合业务数据流 / Protobuf / 异步逻辑 → `[Script]`
3. **本地编写与验证**：存放脚本于 `scripts/<module>/`，编写 `<app>.sgmodule` 并做语法检查及关键分支测试。
4. **提交同步与文档更新**：推送到 `ReLIFE-1/egern-modules`，同步更新 `?v=` 版本戳、`scripts/README.md` 与 `README.md`。

### 真机排查指南

当模块看似“没生效”或参数无反应时，按以下顺序排查：

1. **证书与 MITM 开关**：确认 Egern CA 证书已在 iOS **设置 → 通用 → 关于本机 → 证书信任设置** 开启完全信任，且 Egern MITM 总开关处于开启状态。
2. **清理 App 缓存**：彻底划掉目标 App 后台并重开（开屏广告、底栏菜单等普遍有内存或本地预缓存）。
3. **看抓包日志判断流量去向**：
   * 看到纯 IP 连接且未走域名规则 → 检查是否漏拦 **HTTPDNS 域名、IP 段或硬编码 VIP**。
   * 看到 `UDP / 443` 或 `QUIC` → 检查是否漏配针对该域名的 **QUIC 阻断**与 **`alt-svc` 删除**。
   * 看到 HTTPS 请求显示为未解密密文 → 检查 **`[MITM]` 主机名**是否遗漏（含 `%APPEND%`）。
   * 出现 TLS 握手失败或页面断网 → 目标域名可能启用了 **Certificate Pinning**，立即从 `[MITM]` 列表中剔除。
4. **检查脚本层与参数**：开启模块的调试开关查看 Egern 脚本日志，确认是否因 `argument=` 前多余空格导致未收到参数、旧 `Content-Length` 截断、双脚本冲突、超时或 jsDelivr `?v=` 未刷新导致异常。

### 发布前检查清单

* [ ] 仓库仅保留 `.sgmodule` 模块文件（无 `.yaml` 或 `.plugin` 文件）
* [ ] 文件编码为 **UTF-8（无 BOM）**，顶部包含规范 `#!name` / `#!desc` / `#!author=ReLIFE-1` / `#!icon` / `#!date`
* [ ] `[Script]` 含 `argument="..."` 的行**所有逗号后均无空格**
* [ ] 模块内**无全局 `UDP/443` 阻断**，**无硬编码 `ca_p12` / 私钥 / 个人凭证**
* [ ] 所有 `IP-CIDR` / `IP-CIDR6` / `GEOIP` / `ASN` 规则均已添加 `no-resolve`
* [ ] `[MITM]` 使用了 `%APPEND%`，域名列表精确且未误伤 Pinning 接口
* [ ] 同一 URL 无冲突双脚本；多选一模式默认仅启用一行，其余整行注释
* [ ] 修改响应体的脚本未透传陈旧 `Content-Length` / `Content-Encoding` 头
* [ ] 所有远程脚本 URL 已自托管于 `scripts/<module>/`、使用 jsDelivr CDN 并同步更新 `?v=x.y.z` 版本戳
* [ ] `README.md` 与 `scripts/README.md` 中的订阅链接、一键导入链接（已 URL 编码）与版本说明已同步更新
