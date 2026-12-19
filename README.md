# 📦 Egern Modules

个人自用的 Egern 远程模块集合仓库。

---

## 📌 模块列表

### 1. 菜鸟 App 去广告净化 (`cainiao.sgmodule`)

<img src="https://fastly.jsdelivr.net/gh/zirawell/R-Store@main/Res/Icon/App/cainiao.png" width="48" height="48" alt="菜鸟" />

* **模块说明**：去除菜鸟 App 开屏广告、首页大横幅与瀑布流、搜索栏热词、个人中心营销推广、问卷弹窗等，完整保留包裹查询与取件码功能。
* **作者**：`ReLIFE-1`
* **CDN 订阅链接（推荐）**：
  ```text
  https://cdn.jsdelivr.net/gh/ReLIFE-1/egern-modules@main/cainiao.sgmodule
  ```
* **GitHub 原始链接**：
  ```text
  https://raw.githubusercontent.com/ReLIFE-1/egern-modules/main/cainiao.sgmodule
  ```
* **一键安装链接**：
  [📱 在 iOS Safari 中点击一键导入 Egern](egern:/modules/new?url=https%3A%2F%2Fcdn.jsdelivr.net%2Fgh%2FReLIFE-1%2Fegern-modules%40main%2Fcainiao.sgmodule)

---

### 2. 京东 App 去广告与比价 (`jingdong.sgmodule`)

<img src="https://cdn.jsdelivr.net/gh/sooyaaabo/IconLibrary@main/App/JingDong.png" width="48" height="48" alt="京东" />

* **模块说明**（`v3.0.0`）：过滤京东开屏广告、首页营销与通栏推广、订单/物流中心广告、个人中心横幅与红点，拦截京东内置 HTTPDNS 与 QUIC/HTTP3 绕过；支持历史价格比价（默认详情表格图，可切换零外部依赖的原生 SVG 折线图 / 弹窗通知 / 标题嵌入）。
* **比价模式（4 选 1，互斥启用）**：
  * `[京东比价]获取慢慢买 Cookie`（默认开启，必须保持开启直到成功捕获）
  * `[京东比价]详情嵌入版（表格图）`（默认开启）
  * `[京东比价]详情嵌入版（折线图）`（默认关闭，纯内联 SVG 交互式走势图）
  * `[京东比价]详情通知版`（默认关闭）
  * `[京东比价]标题嵌入版`（默认关闭）
  * 切换方式：注释 `jd_price_embed` 后取消对应模式行注释即可切换。
* **⚠️ 获取慢慢买 Cookie 详细步骤**：
  1. 确保 Egern CA 证书已在 iOS **设置 -> 通用 -> 关于本机 -> 证书信任设置** 中开启完全信任，且 Egern MITM 已启用。
  2. 彻底划掉杀掉后台的【慢慢买】App 与【京东】App，重新打开【慢慢买】并点击底栏最右侧的**【我的】**，系统将弹出通知提示：
     > `🎉 慢慢买：获取CK成功`（同时显示设备 ID 与已捕获的完整设备指纹参数项数）
  3. 提示成功后，直接打开京东 App 进入任意商品详情页即可查看历史价格（若页面提示异常，会直接展示原因并提供一键跳转慢慢买按钮）。
* **CDN 订阅链接（推荐）**：
  ```text
  https://cdn.jsdelivr.net/gh/ReLIFE-1/egern-modules@main/jingdong.sgmodule
  ```
* **GitHub 原始链接**：
  ```text
  https://raw.githubusercontent.com/ReLIFE-1/egern-modules/main/jingdong.sgmodule
  ```
* **一键安装链接**：
  [📱 在 iOS Safari 中点击一键导入 Egern](egern:/modules/new?url=https%3A%2F%2Fcdn.jsdelivr.net%2Fgh%2FReLIFE-1%2Fegern-modules%40main%2Fjingdong.sgmodule)

---

### 3. YouTube & YouTube Music 增强去广告 (`youtube.sgmodule`)

<img src="https://cdn.jsdelivr.net/gh/sooyaaabo/IconLibrary@main/App/YouTube.png" width="48" height="48" alt="YouTube" />

* **模块说明**（`v1.2.0`，移植并优化自 `Maasea/sgmodule`）：去除 YouTube & YouTube Music 开屏/信息流/播放前/中插 (`player/ad_break`)/Shorts/赞助内容广告，解锁画中画与后台播放，内置客户端代理字幕翻译与 YouTube Music 歌词翻译。
* **相比上游的核心优化**：
  * **100% 本地自托管，多密钥轮换环（零第三方 Worker 依赖）**：移除上游对 `init-stream.maasea.workers.dev` 的重定向；恢复本地 AES-CTR/HMAC/gzip UMP 解密并保留最多 3 组历史轮换密钥防止并发解密失败；放宽 `initplayback` 匹配覆盖不带 `&ack` 的新版请求（跳过 `owc=yes&pai=0&pvi=0` 探测帧）。
  * **2026 新版广告全面拦截**：补齐 5 类 `.eml` 广告模板、赞助/推广 Protobuf 字段（`454362329` / `491441836` / `455507059`）、任意长度 `"/pagead/"` 追踪标识与播放器 `paidPromotion` 字段 `61`；在 `Map Local` 拦截 `/player/ad_break` 返回合法 0 字节空响应（#110），并补充 `&oad`、`(pagead|pcs)/`、`api/stats/ads` 规则。
  * **客户端代理字幕翻译（彻底修复点击 `&tlang=` 报错）**：新增 `youtube_subtitle.js`，在请求阶段记录目标语言并 302 将 `&tlang=` 转为 `&subtype=Translate` 拉取合法原字幕，在响应阶段本地调用 `translate.googleapis.com` 翻译（支持 JSON3 / WebVTT / SRV3 XML / Legacy XML 与 LRU 缓存），异常时自动回落原字幕无报错弹窗；歌词翻译同步升级为免 `tk` 接口。
  * **补充 `youtubei-att.googleapis.com` 覆盖与 QUIC/UDP 防绕过**：阻止 YouTube 核心域走 QUIC/UDP 并剔除 `alt-svc` 响应头，`MITM` 排除 `redirector*.googlevideo.com`。
  * **可配置参数与健壮性优化**：`.sgmodule` `[Script]` 行零空格确保 `#!arguments` 准确注入；自动将 `zh-CN`/`zh-TW`/`简体中文`/`繁体中文` 归一为标准代码；`log_event` 改为 `requires-body=0`；保留 Shorts `adClientParams.isAd`（#100）与空字段安全防护（#87/#103）。
* **可配置参数（`#!arguments`）**：
  * `屏蔽上传按钮`：隐藏底栏上传按钮（默认 `true`）
  * `屏蔽选段按钮`：隐藏 YouTube Music 选段按钮（默认 `true`）
  * `屏蔽Shorts按钮`：隐藏底栏 Shorts 按钮（默认 `false`）
  * `字幕翻译语言`：Google 翻译语言代码（如 `zh-Hans` / `zh-Hant` / `en`），`off` 为关闭（默认 `off`）
  * `字幕显示模式`：`bilingual`（双语，默认）或 `translate`（仅译文）
  * `歌词翻译语言`：YouTube Music 歌词翻译语言代码，`off` 为关闭（默认 `off`）
  * `UMP解密模式`：`local`（本地多密钥解密，推荐）或 `fallback`（轻量回落 `v1/player`）
  * `启用调试模式`：输出详细调试日志（默认 `false`）
* **CDN 订阅链接（推荐）**：
  ```text
  https://cdn.jsdelivr.net/gh/ReLIFE-1/egern-modules@main/youtube.sgmodule
  ```
* **GitHub 原始链接**：
  ```text
  https://raw.githubusercontent.com/ReLIFE-1/egern-modules/main/youtube.sgmodule
  ```
* **一键安装链接**：
  [📱 在 iOS Safari 中点击一键导入 Egern](egern:/modules/new?url=https%3A%2F%2Fcdn.jsdelivr.net%2Fgh%2FReLIFE-1%2Fegern-modules%40main%2Fyoutube.sgmodule)

---

## ⚙️ 使用说明

1. 确保 Egern 已生成并安装 CA 证书，在 iOS **设置 -> 通用 -> 关于本机 -> 证书信任设置** 中开启完全信任。
2. 复制上方 CDN 链接，在 Egern 中点击 **工具 -> 模块 -> + -> 从 URL 安装** 即可添加并启用。
3. 初次使用请彻底杀掉对应 App 后台并重新打开以刷新本地缓存。

---

## 📖 开发与编写规范

本项目的所有模块均严格遵循 [Egern 模块编写规范与注意事项](SPECIFICATION.md)，包含模块格式选型、反 HTTPDNS 策略、轻量化重写与防御性脚本编写标准。

各模块脚本按目录归档于 [`scripts/`](scripts/README.md)（`cainiao/`、`jingdong/`、`youtube/`）。
