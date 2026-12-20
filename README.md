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

* **模块说明**（`v1.3.0`，移植并优化自 `Maasea/sgmodule`）：去除 YouTube & YouTube Music 开屏/信息流/播放前/中插 (`player/ad_break`)/Shorts/赞助内容广告，解锁画中画与后台播放，内置客户端代理字幕翻译与 YouTube Music 歌词翻译。
* **相比上游的核心优化**：
  * **Egern 零前瞻正则与 MITM 兼容重构**：全面移除 `.sgmodule` 内所有正则前瞻断言（`(?!)`/`(?=)`），将 `initplayback` 探测帧跳过逻辑迁入脚本层；移除与 Onesie `&oad` 冲突的旧拦截规则与 `[MITM]` `-redirector` 排除前缀；将 `/player/ad_break` 改由 `[URL Rewrite] reject-200` 返回 0 字节合法空 Protobuf（规避 `[Map Local] data=""` 导入风险）；对核心域名定向拦截 `QUIC` 与 `UDP/443` 并覆盖 `[\w.-]+\.googlevideo\.com` 多级子域与 `youtubei-att.googleapis.com`。
  * **100% 本地自托管，修复密钥捕获与多片 UMP 解密**：移除上游 `init-stream.maasea.workers.dev` 依赖；修复空消息 Protobuf 解码偏移导致的 `config` 密钥捕获异常及 `log_event`/`config` 请求误删 `content-encoding` 的问题（按需剔除 `x-youtube-hot-hash-data`）；支持多片连续 `ONESIE_DATA` 聚合、三种 `OnesieInnertubeResponse` 载荷形态、`Uint8Array` 紧致切片与多密钥轮换环。
  * **2026 多容器广告深度覆盖**：补齐 `adSlotRenderer`（`424701016`）与多容器（`richItemContents`、`sectionListSupportedRenderers` 直出项、`itemSectionRenderer`、`richGridRenderer` 及续载动作）线格式安全裁剪，移除动态缓存误白名单；补全播放器 `playerAds`/`adBreakParams`/`adBreakHeartbeatParams` 剔除、Shorts `reel/reel_item_watch` 与 `adClientParams` 检测，并修复 `blockShorts:false` 隔离。
  * **客户端代理字幕翻译（修复 SRV3 XML 与 `timedtext` 报错）**：`youtube_subtitle.js` 修复自闭合 `<p .../>` 标签与 `<s>` 间距破坏；Google 翻译升级为分片 `POST` 并支持分片重试与单片容错；无状态 `302` 透传 `&yt_tl=` 保留 `pot=` 与 Cookie，优雅处理 `tlang=und` 原字幕切换并覆盖 `youtubei(?:-att)?\.googleapis\.com/api/timedtext`；歌词翻译同步升级为 `POST`。
  * **参数注入与可观测性增强**：`.sgmodule` `[Script]` 行零空格确保 `#!arguments` 准确注入；兼容 `zh-CN`/`zh-TW` 语言代码与 iOS Music 平台识别；开启 `启用调试模式:true` 输出全链路结构化排查日志。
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
