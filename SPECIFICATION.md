# Egern 模块编写规范与注意事项

本文档基于 **Egern 官方文档（`egernapp.com`）** 以及本仓库（[`ReLIFE-1/egern-modules`](https://github.com/ReLIFE-1/egern-modules)）在菜鸟 `v2.0.0`、京东 `v3.0.0` 实战调试中的真实踩坑经验重新整理，作为后续编写、维护与排查模块的统一规范。

---

## 一、 模块载体格式选型（`.yaml` vs `.sgmodule` vs `.plugin`）

> **重要修正**：早期经验曾误认为“Egern 模块只能使用 `.sgmodule`，不能使用 `.yaml`”。事实上，**Egern 原生模块格式就是 YAML（`.yaml`）**，同时对 Surge 的 **`.sgmodule`** 具有良好兼容性；Loon 的 **`.plugin`** 语法则属于第三方生态兼容格式，部分专属指令需转换或验证。

| 格式 | 定位 | 适用场景 | 兼容性与注意事项 |
| :--- | :--- | :--- | :--- |
| **`.yaml`** | **Egern 原生模块** | 仅面向 Egern 用户，需使用 `env_schema`、`body_rewrites`（含 `jq`）、`compat_arguments` 等原生能力 | Egern 原生解析，支持自动生成设置页 UI 控件；不可直接导入 Surge/Loon |
| **`.sgmodule`** | **Surge 兼容模块** | 希望一套文件同时兼容 **Egern / Surge / Shadowrocket**，或使用 NutRepo 等社区生态 | Egern 对标准 `.sgmodule` 兼容性较好；但依赖 Surge 专属机制的高级指令（如部分 `[Panel]`、专属 JS API）可能被忽略 |
| **`.plugin`** | **Loon 兼容插件** | 兼顾 **Loon** 用户（例如使用 `[Argument]` 开关控制互斥脚本） | 并非 Egern/Surge 原生首选；涉及 Loon 专属 Script v2 参数或 API 时，建议实测或通过 [Script-Hub](https://github.com/Script-Hub-Org/Script-Hub) 转换 |

### 常见导入报错：`发生错误，位于第一行第一列`

导入远程模块或配置时出现此报错，常见原因如下（按排查顺序）：

1. **链接返回了非模块内容**：如填写了 GitHub 网页 URL 而非 raw/CDN 直链，或目标返回了 404/403 的 `<!DOCTYPE html>` 错误页。
2. **文件编码或缩进异常**：文件头部包含 **UTF-8 BOM**、中文全角空格，或 YAML 中混用了 `Tab` 缩进。所有模块文件必须保存为 **UTF-8（无 BOM）**，YAML 统一使用 **2 空格缩进**。
3. **导入入口与格式错位**：把 `.sgmodule` 当成“主配置文件（Profile）”导入，或把使用了错误顶层字段结构的旧版 `.yaml` 当成模块导入。
4. **YAML 顶层 Schema 错误**：例如把规则写成 `- type: domain`（旧版错误写法），而非 Egern 原生的 `- domain: { match: ..., policy: REJECT }`。

---

## 二、 元数据、参数与环境变量规范

### 1. Egern 原生 `.yaml` 元数据

Egern 原生模块支持以下元数据与动态参数字段：

```yaml
name: "模块中文名称"
description: "清晰说明屏蔽范围、保留的核心功能、前提条件与适用版本"
author: "ReLIFE-1"
homepage: "https://github.com/ReLIFE-1/egern-modules"
icon: "https://cdn.jsdelivr.net/gh/.../icon.png" # 支持图片 URL 或 iOS SF Symbol 名称
open_url: "https://apps.apple.com/app/idXXXXXXXXX"

# 可配置参数默认值，在模块内通过 {{{ARG_NAME}}} 占位符引用
compat_arguments:
  BLOCK_MODE: "reject"
  TIMEOUT: 60
  FEATURE_DISABLED: true

# 参数说明文档
compat_arguments_desc: |
  BLOCK_MODE: 拦截策略
  TIMEOUT: 脚本超时秒数
  FEATURE_DISABLED: 是否禁用某项可选功能

# 自动在 Egern 模块设置页生成 UI 控件的环境变量声明
env_schema:
  ENABLE_DEBUG:
    name: "调试日志"
    description: "开启后输出详细匹配日志"
    default_value: "false"
    options: ["true", "false"] # 传 ["true", "false"] 生成 Toggle 开关
  THEME_MODE:
    name: "展示模式"
    default_value: "auto"
    options: ["auto", "light", "dark"] # 其他数组生成 Picker 下拉菜单
  CUSTOM_TOKEN:
    name: "自定义凭证"
    description: "留空则自动获取"
    default_value: "" # 不设 options 则生成 TextField 输入框
```

**注意事项**：

* **占位符类型保留**：引用 `{{{ARG}}}` 时，字符串需加引号（如 `match: "https://{{{HOST}}}/"`），数字或布尔值**不要加引号**（如 `disabled: {{{FEATURE_DISABLED}}}`、`timeout: {{{TIMEOUT}}}`）。
* **环境变量优先级**：主配置中模块级别的 `env` 优先级高于单个脚本或小组件内部的同名变量。
* **主配置引用示例**：在 `Profile.yaml` 中可通过 `modules` 引入，支持 `name`（覆盖显示名）、`url`、`enabled`、`update_interval`（秒，默认 `86400`）、`compat_arguments`、`env`。

### 2. Surge `.sgmodule` 元数据

```ini
#!name=模块中文名称
#!desc=清晰描述功能范围、保留的正常功能与前提条件
#!author=ReLIFE-1
#!icon=https://cdn.jsdelivr.net/gh/.../icon.png
#!category=去广告
#!system=iOS
#!date=2026-12-19
```

* **`#!icon`**：优先使用 CDN 加速的高清透明 PNG，或直接使用 iOS SF Symbol 名称（如 `shippingbox.fill`）。
* **`#!author`**：仓库内统一署名为 `ReLIFE-1`。
* **`#!date`**：每次重大规则更新时同步更新日期，便于排查版本。

### 3. Loon `.plugin` 元数据

```ini
#!name = 模块中文名称
#!desc = 功能说明（支持 \n 换行）
#!openUrl = https://apps.apple.com/app/idXXXXXXXXX
#!author = ReLIFE-1
#!tag = 去广告, 功能增强
#!system = iOS
#!homepage = https://github.com/ReLIFE-1/egern-modules
#!icon = https://cdn.jsdelivr.net/gh/.../icon.png
#!date = 2026-12-19

[Argument]
Feature_Switch = switch, true, false, tag = 功能开关, desc = 开关说明
```

---

## 三、 分层处理架构与语法规范

编写模块应遵循**从轻到重、最小侵入**的原则：能用规则/Header 阻断的不用 Rewrite，能用 Map Local / Body Rewrite 的不启动 JS 脚本。

### 第 1 层：`[Rule]` / `rules`（协议、HTTPDNS 与广告域防御）

#### 1) 定向阻断 QUIC / HTTP/3 绕过（关键）

国内大厂 App（如菜鸟、京东、淘宝系等）普遍支持 HTTP/3（QUIC / UDP 443），直接走 UDP 会绕过 TCP HTTPS MITM 解密，导致重写与脚本彻底失效。

* **正确做法**：仅对**目标 App 的核心域名**组合拦截 `QUIC` 与 `UDP/443`，强制其回退到标准 TCP HTTPS：

  ```ini
  # .sgmodule / .plugin 写法
  [Rule]
  AND,((DOMAIN-SUFFIX,example.com),(PROTOCOL,QUIC)),REJECT
  AND,((DOMAIN-SUFFIX,example.com),(PROTOCOL,UDP),(DEST-PORT,443)),REJECT
  ```

  ```yaml
  # Egern 原生 .yaml 写法
  rules:
    - and:
        match:
          - domain_suffix:
              match: example.com
          - protocol:
              match: QUIC
        policy: REJECT
    - and:
        match:
          - domain_suffix:
              match: example.com
          - protocol:
              match: UDP
          - dest_port:
              match: "443"
        policy: REJECT
  ```

* **严禁全局粗暴阻断 `UDP/443`**：否则会导致依赖 QUIC/UDP 的代理节点（如 Hysteria 2、TUIC）直接断连，或影响正常音视频通话。（若用户自身需要全局控 QUIC，应在主配置/策略组/节点级使用 Egern 的 `block_quic` 选项，而非写死在功能模块里。）
* **跨客户端提醒**：将包含 `AND` 复合规则的 `.sgmodule` 迁移至其他轻量解析器时，需确认对方是否支持 `PROTOCOL,QUIC` 与复合逻辑规则。

#### 2) 全面击穿 HTTPDNS / DoH 与直连 VIP IP

仅拦截 `amdc.m.taobao.com` 往往不够，现代 App 还会回退到公共 HTTPDNS、硬编码直连 IP（IPv4/IPv6）甚至带参数特征的 IP URL：

* **域名拦截**：如阿里 `amdc.m.taobao.com` / `httpdns.alicdn.com` / `httpdns-api.aliyuncs.com`、京东 `dns.jd.com`、公共 `dns.alidns.com` / `doh.pub` / `httpdns.push.qq.com` / `httpdns.baidubce.com`。
* **直连 IP 段 / VIP 拦截**：如阿里 HTTPDNS `203.107.1.0/24`、DNSPod `119.29.29.29/32`、目标 App 硬编码 VIP（IPv4/IPv6），**务必附加 `no_resolve: true`（`.sgmodule` 为 `no-resolve`）**，避免规则匹配时额外触发 DNS 解析造成延迟或泄露。
* **带特征参数的 IP 直连 HTTPDNS URL**：如拦截 DNSPod 指定 `id` 参数的请求（例：`^http:\/\/119\.29\.29\.98\/d\?(?:.*&)?id=6192(?:&|$)`），避免误伤其他 App。
* **注意 `url_regex` 边界**：`url_regex` 仅对 HTTP/HTTPS 流量生效；若路径为 HTTPS，必须先完成 MITM 解密才能命中。

#### 3) 精准拦截第三方广告 SDK 与打点域

* 针对内嵌开屏 SDK（如优量汇 GDT、穿山甲 Pangolin、快手广告、聚合竞价 RTB 等）与日志打点域名定向 `REJECT`。
* **避免误杀公共 CDN / 图片 / 登录风控域**，以免导致商品图裂开、验证码无法加载或账号风控异常。

---

### 第 2 层：`[Header Rewrite]` / `header_rewrites`（防止再次升级 HTTP/3）

仅在 `[Rule]` 层拦截 `UDP/443` 有时会触发 App 短暂重试；在响应头中直接移除 **`alt-svc`**，可彻底阻止客户端在首次 HTTPS 握手后再次协商升级到 HTTP/3 (QUIC)：

```ini
# .sgmodule
[Header Rewrite]
http-response ^https?:\/\/api\.example\.com\/ header-del alt-svc
```

```yaml
# Egern 原生 .yaml（支持 add / replace / delete，type 为 request 或 response）
header_rewrites:
  - delete:
      match: '^https?:\/\/api\.example\.com\/'
      name: alt-svc
      type: response
```

> **提示**：Egern 原生 `header_rewrites` 中，`add` 和 `replace` 在目标 Header 已存在时都会覆盖其原值；修改 HTTPS 流量同样依赖 `mitm` 生效。

---

### 第 3 层：`[URL Rewrite]` / `url_rewrites`（轻量重定向与阻断）

Egern 的 `url_rewrites` 支持三种模式：

1. **Redirect 模式**：指定 `status_code`（`301`/`302`/`307`/`308`）与 `location`，返回重定向。
2. **Header 模式**：省略 `status_code`，透明改写请求 URI 与 Host。
3. **Reject 模式**：直接阻断并返回预设空响应，常见内置地址（`.yaml` 中写为 `location`）：

| `.yaml` 的 `location` | `.sgmodule` / `.plugin` 动作 | 返回内容 | 常见用途 |
| :--- | :--- | :--- | :--- |
| `http://reject/` | `reject` | `404` 空响应 / 断开 | 静态资源、强制更新、诊断上报 |
| `http://reject-200/` | `reject-200` | `200` 空响应 | 接受空体的开屏图、广告位接口 |
| `http://reject-dict/` | `reject-dict` | `{}` 空 JSON 对象 | 大部分返回 JSON 对象的 API |
| `http://reject-array/` | `reject-array` | `[]` 空 JSON 数组 | 返回 JSON 数组的列表接口 |
| `http://reject-img/` | `reject-img` | `1×1` 透明 GIF | 追踪像素、纯图片广告 |
| `http://reject-video/` | `reject-video` | 空 MP4 视频 | 视频类贴片/开屏广告 |

---

### 第 4 层：`[Map Local]` / `map_locals`（更稳妥的本地 Mock）

对于校验 `Content-Type` 或状态码极严的接口（如阿里 MTOP、京东 `client.action` 等），直接 `reject` 可能导致客户端持续重试或弹出网络异常；推荐使用 **Map Local** 显式返回合法状态码、响应头与响应体：

```ini
# .sgmodule
[Map Local]
^https?:\/\/api\.example\.com\/ads\.get data-type=json data="{}" status-code=200
^https?:\/\/img\.example\.com\/splash\/ data-type=text data="" status-code=200
```

```yaml
# Egern 原生 .yaml
map_locals:
  - match: '^https?:\/\/api\.example\.com\/ads\.get'
    status_code: 200
    headers:
      Content-Type: application/json
    body: "{}"
```

> **提示**：Loon `.plugin` 无完全对等的 `[Map Local]` 语法时，通常放在 `[Rewrite]` 中使用 `reject-dict` / `reject-200` / `reject` 替代。

---

### 第 5 层：`body_rewrites`（免脚本正则 / `jq` 改写，Egern 原生）

在 Egern 原生 `.yaml` 模块中，如果只需要做简单的文本替换或 JSON 字段增删改，优先使用 `body_rewrites`，无需启动 JS 引擎，性能与省电表现更好：

```yaml
body_rewrites:
  # 正则替换（request_regex / response_regex，支持 $1 / $2 捕获组）
  - response_regex:
      match: '^https?:\/\/api\.example\.com\/config'
      find: '"adEnabled":\s*true'
      replace: '"adEnabled": false'

  # jq 结构化修改 JSON（request_jq / response_jq）
  - response_jq:
      match: '^https?:\/\/api\.example\.com\/data'
      filter: 'del(.tracking, .data.banner) | .data.vip = true'
```

只有涉及多分支复杂业务筛选、数组递归过滤、异步请求（如比价查接口）或持久化存储时，才进入下一层 JavaScript 脚本。

---

### 第 6 层：`[Script]` / `scriptings`（JavaScript 深度处理）

#### 1) 三种格式参数对照

```yaml
# Egern 原生 .yaml
scriptings:
  - http_response:
      name: "[App] 响应体净化"
      match: '^https?:\/\/api\.example\.com\/home'
      script_url: "https://cdn.jsdelivr.net/gh/ReLIFE-1/egern-modules@main/scripts/app/app.js?v=1.0.0"
      body_required: true      # 默认 false；读写 body 时必须设为 true
      # binary_body: false     # 处理图片/Protobuf 等二进制体时设为 true
      update_interval: 86400   # 默认 86400 秒（24 小时）
      timeout: 60              # 默认 10 秒，上限 600 秒
      # disabled: {{{APP_DISABLED}}}
```

```ini
# Surge .sgmodule
[Script]
app_clean = type=http-response, pattern=^https?:\/\/api\.example\.com\/home, script-path=https://cdn.jsdelivr.net/gh/ReLIFE-1/egern-modules@main/scripts/app/app.js?v=1.0.0, requires-body=true, max-size=-1, timeout=60
```

```ini
# Loon .plugin
[Script]
http-response ^https?:\/\/api\.example\.com\/home script-path=https://cdn.jsdelivr.net/gh/ReLIFE-1/egern-modules@main/scripts/app/app.js?v=1.0.0, requires-body=true, timeout=60, tag=[App]响应体净化, enable={App_Enable}
```

#### 2) 防止双脚本冲突与互斥模式设计

* **捕获规则必须唯一**：例如 Cookie/Token 捕获探针（如慢慢买抓 CK），不要在同一域名上同时挂宽泛探针规则与精确规则两条脚本，以免重复触发通知或写脏存储。
* **多选一展示模式必须互斥**：如果多个脚本匹配同一个 URL（例如详情页的表格图、折线图、通知版）：
  * `.yaml`：通过 `compat_arguments` 控制各自 `disabled: {{{...}}}`，默认仅开启一个。
  * `.plugin`：通过 `[Argument]` 控制各自 `enable={...}`，默认仅开启一个。
  * `.sgmodule`：将非默认模式整行注释，并在注释中明确提示“先注释当前模式，再取消目标模式注释”。

---

### 第 7 层：`[MITM]` / `mitm`（精确解密范围）

* **`.sgmodule` 必须带 `%APPEND%`**：写成 `hostname = %APPEND% host1.com, host2.com`，防止覆盖用户原本配置的 MITM 主机名。
* **精确枚举域名，慎用大通配符**：例如不要图省事写 `*.cainiao.com` 或 `*.jd.com`，应精确列出实际命中的 API 子域（如 `cn-acs.m.cainiao.com`、`guide-acs.m.taobao.com`、`api.m.jd.com` 等）。大通配符不仅增加解密开销，还容易误伤带 **Certificate Pinning（证书绑定）** 的登录、支付、安全风控接口导致断网。
* **Egern 原生 `.yaml` 结构注意**：
  * Egern **主配置**官方文档中 `mitm.hostnames` 使用 `includes` / `excludes` 对象结构；而本仓库当前模块文件（`cainiao.yaml`、`jingdong.yaml`）采用扁平 `hostnames:` 列表。在新增或修改 `.yaml` 模块的 `mitm` 段后，**务必在目标 Egern 版本实机确认是否正常追加生效**。
  * **严禁在公开模块中写入 `ca_p12` 或 `ca_passphrase`**，避免泄露个人私钥或覆盖用户的 CA 证书。

---

## 四、 JavaScript 脚本编写规范

### 1. 分清两套运行模型：Egern 原生 `ctx` vs 跨端兼容全局 API

* **Egern 原生模型**（推荐仅面向 Egern 时使用）：采用 ES Module `export default async function(ctx)`，不再依赖全局 `$done()`。
* **跨平台兼容模型**（本仓库多格式模块通用）：同时兼容 Surge / Loon / Quantumult X / Shadowrocket 的全局 API 与 Egern 的 `ctx` 上下文。

| 能力 | Egern 原生 API（`ctx`） | 跨端兼容全局 API（Surge/Loon/QX） |
| :--- | :--- | :--- |
| 请求 / 响应对象 | `ctx.request` / `ctx.response` | `$request` / `$response` |
| 结束并放行/修改 | `return { request }` / `return { response }` | `$done({ body })` / `$done({})` |
| 中止请求 | `return ctx.abort()` | `$done()` / Rewrite `reject` |
| 持久化存储 | `ctx.storage.get/set/getJSON/setJSON/delete` | `$persistentStore.read/write`（QX 为 `$prefs`） |
| HTTP 请求 | `ctx.http.get/post/put/delete/head/options/patch` | `$httpClient`（QX 为 `$task.fetch`） |
| 系统通知 | `ctx.notify({ title, subtitle, body, sound, ... })` | `$notification.post(title, subtitle, body, opts)` |
| 外部参数/环境变量 | `ctx.env` | `$argument` |

### 2. 跨端防御性代码骨架

如果脚本需要同时服务 `.yaml`、`.sgmodule` 和 `.plugin`，建议采用如下兼容与容错封装（参考本仓库 `scripts/jingdong/jingdong.js` 与 `scripts/jingdong/jd_price_*.js`）：

```javascript
(function () {
  const req = typeof $request !== "undefined"
    ? $request
    : (typeof ctx !== "undefined" && ctx?.request ? ctx.request : null);
  const resp = typeof $response !== "undefined"
    ? $response
    : (typeof ctx !== "undefined" && ctx?.response ? ctx.response : null);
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

    // 修改 body 后，通常不要透传陈旧的 headers（原因见下方避坑铁律）
    done({ body: JSON.stringify(obj) });
  } catch (e) {
    console.log("Purge error: " + e);
    done({ body });
  }
})();
```

> 若脚本**仅**用于 Egern 原生 `.yaml` 且使用 `export default async function(ctx)`，请勿混用未定义的 `$done`；可直接使用 `ctx.request`、`ctx.response`、`ctx.storage`、`ctx.http`、`ctx.notify`。

### 3. 脚本实战避坑铁律

1. **禁止回传陈旧 `headers`（防 `Content-Length` 截断）**：
   * 修改或注入 HTML / JSON 响应体后，如果把原 `$response.headers` 原样传回 `$done({ headers, body })`，旧的 `Content-Length`、`Content-Encoding` 或 `ETag` 会导致客户端**截断新内容、白屏或 JSON 解析报错**。
   * 除非明确需要改写且已剔除 `Content-Length` / `Content-Encoding` 等冲突头，否则统一只传 `{ body }`。
2. **强容错与必退出**：
   * 网络响应可能是 HTML 错误页、空字符串或非标准 JSON。务必用 `try-catch` 包裹 `JSON.parse`，配合可选链 `?.` 与 `Array.isArray()` 访问属性。
   * 无论是正常返回、异常捕获还是提前退出，都必须执行 `done(...)`（兼容模式）或 `return`（原生模式），避免请求挂起直至超时。
3. **异步请求必须带超时保护**：
   * 在脚本内发起外部 HTTP 请求（如查比价接口）时，使用 `Promise` + `setTimeout` 双重兜底，防止上游卡死拖满脚本总 `timeout`。
4. **安全解析 URL Query 参数**：
   * 正则匹配参数时不要假设它一定紧跟 `?` 后，应使用 `(?:[^#]*&)?functionId=...` 兼容任意参数顺序；提取后用 `try { decodeURIComponent(...) } catch (_) {}` 解码，避免非法百分号序列抛异常。
5. **精准剔除，保留核心业务**：
   * 采用针对性过滤（`filter`）或定向 `delete`，绝不粗暴清空整个 `data` 数组或覆盖根对象，确保取件码、包裹信息、订单详情、用户信息等完整无损。

---

## 五、 仓库托管、CDN 缓存与分发规范

1. **100% 独立自托管**
   * 所有模块文件（`.yaml` / `.sgmodule` / `.plugin`）与脚本（`scripts/<module>/*.js`）统一托管在 [`ReLIFE-1/egern-modules`](https://github.com/ReLIFE-1/egern-modules)。
   * **禁止直接引用第三方仓库 raw 链接**作为核心功能脚本，避免对方删库、重命名或改版导致模块失效。
2. **CDN 镜像与强制缓存刷新（`?v=` 版本戳）**
   * GitHub `raw.githubusercontent.com` 在中国大陆网络环境下常不稳定，分发时推荐使用 **jsDelivr CDN**：
     * 主链接：`https://cdn.jsdelivr.net/gh/ReLIFE-1/egern-modules@main/<filename>.sgmodule`
     * 备选镜像：`https://fastly.jsdelivr.net/gh/ReLIFE-1/egern-modules@main/<filename>.sgmodule`
   * **⚠️ 强缓存避坑**：jsDelivr 对 `@main` 分支存在较长缓存周期（更新后可能延迟数小时至一天）。**每次修改 `scripts/<module>/*.js` 后，必须同步更新所有模块引用 URL 末尾的版本号查询参数**（如 `?v=2.0.0` → `?v=2.0.1`），确保用户更新模块后立刻拉取到最新脚本。
3. **URL Scheme 与 Universal Link 一键导入**
   * Egern 支持以下两种一键添加链接（`url` 参数必须经过完整 URL 编码）：
     * 自定义 Scheme：`egern:/modules/new?url=https%3A%2F%2Fcdn.jsdelivr.net%2Fgh%2FReLIFE-1%2Fegern-modules%40main%2F<filename>.sgmodule`
     * Universal Link：`https://egernapp.com/modules/new?url=https%3A%2F%2Fcdn.jsdelivr.net%2Fgh%2FReLIFE-1%2Fegern-modules%40main%2F<filename>.sgmodule`
     * 可选附带 `&name=<URL编码后的显示名>`。

---

## 六、 标准开发工作流与排查清单

### 开发流程

1. **抓包与逆向分析**：梳理目标 App 核心 API 域名、HTTPDNS 调度域名及硬编码 IP、是否走 QUIC/HTTP/3、是否存在 Certificate Pinning。
2. **按层分配规则**：
   * QUIC / HTTPDNS / 纯广告 SDK 域 → `[Rule]`
   * `alt-svc` 响应头 → `[Header Rewrite]`
   * 静态广告/强更/诊断 URL → `[URL Rewrite]`
   * 要求 `200` + JSON 响应体的纯广告 API → `[Map Local]`
   * 简单字段删改 → Egern `body_rewrites`（正则 / `jq`）
   * 混合业务数据流 / 异步逻辑 → `[Script]`
3. **编写与同步多格式**：按需求维护 `.yaml` / `.sgmodule` / `.plugin`，同步脚本 `?v=` 版本戳与 `README.md` 说明。
4. **真机验证与排查**（见下方清单）。

### 真机排查指南

当模块看似“没生效”时，按以下顺序排查：

1. **证书与 MITM 开关**：确认 Egern CA 证书已在 iOS **设置 → 通用 → 关于本机 → 证书信任设置** 开启完全信任，且 Egern MITM 总开关处于开启状态。
2. **清理 App 缓存**：彻底划掉目标 App 后台并重开（开屏广告普遍有本地预缓存，旧素材会继续展示数次）。
3. **看抓包日志判断流量去向**：
   * 看到纯 IP 连接且未走域名规则 → 检查是否漏拦 **HTTPDNS 域名、IP 段或硬编码 VIP**。
   * 看到 `UDP / 443` 或 `QUIC` → 检查是否漏配针对该域名的 **QUIC 阻断**与 **`alt-svc` 删除**。
   * 看到 HTTPS 请求显示为未解密密文 → 检查 **`MITM` 主机名**是否遗漏（含 `%APPEND%`）。
   * 出现 TLS 握手失败或页面断网 → 目标域名可能启用了 **Certificate Pinning**，立即从 `MITM` 列表中剔除。
4. **检查脚本层问题**：查看 Egern 脚本日志，确认是否因旧 `Content-Length` 截断、双脚本冲突、超时或 jsDelivr `?v=` 未刷新导致异常。

### 发布前检查清单

* [ ] 文件编码为 **UTF-8（无 BOM）**，YAML 使用 **2 空格缩进**且语法校验通过
* [ ] 模块内**无全局 `UDP/443` 阻断**，**无硬编码 `ca_p12` / 私钥 / 个人凭证**
* [ ] 所有 `ip_cidr` / `ip_cidr6` / `geoip` / `asn` 规则均已添加 `no_resolve: true` / `no-resolve`
* [ ] `.sgmodule` 的 `[MITM]` 使用了 `%APPEND%`，域名列表精确且未误伤 Pinning 接口
* [ ] 同一 URL 无冲突双脚本；多选一模式默认仅开启一个
* [ ] 修改响应体的脚本未透传陈旧 `Content-Length` / `Content-Encoding` 头
* [ ] 所有远程脚本 URL 已自托管、使用 jsDelivr CDN 并同步更新 `?v=x.y.z` 版本戳
* [ ] `README.md` 中的订阅链接、一键导入链接（已 URL 编码）与使用说明已同步更新
