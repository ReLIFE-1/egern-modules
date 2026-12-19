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

### 2. 京东 App 去广告与比价 (`jingdong.sgmodule` / `jingdong.plugin` / `jingdong.yaml`)

<img src="https://cdn.jsdelivr.net/gh/sooyaaabo/IconLibrary@main/App/JingDong.png" width="48" height="48" alt="京东" />

* **模块说明**（`v3.0.0`）：过滤京东开屏广告、首页营销与通栏推广、订单/物流中心广告、个人中心横幅与红点，拦截京东内置 HTTPDNS 与 QUIC/HTTP3 绕过；支持历史价格比价（默认详情表格图，可切换零外部依赖的原生 SVG 折线图 / 弹窗通知 / 标题嵌入）。
* **比价模式（4 选 1，互斥启用）**：
  * `[京东比价]获取慢慢买 Cookie`（默认开启，必须保持开启直到成功捕获）
  * `[京东比价]详情嵌入版（表格图）`（默认开启）
  * `[京东比价]详情嵌入版（折线图）`（默认关闭，纯内联 SVG 交互式走势图）
  * `[京东比价]详情通知版`（默认关闭）
  * `[京东比价]标题嵌入版`（默认关闭）
  * `.sgmodule` 用户：注释 `jd_price_embed` 后取消对应模式行注释即可切换；`.plugin` / `.yaml` 用户可直接使用开关/参数切换。
* **⚠️ 获取慢慢买 Cookie 详细步骤**：
  1. 确保 Egern CA 证书已在 iOS **设置 -> 通用 -> 关于本机 -> 证书信任设置** 中开启完全信任，且 Egern MITM 已启用。
  2. 彻底划掉杀掉后台的【慢慢买】App 与【京东】App，重新打开【慢慢买】并点击底栏最右侧的**【我的】**，系统将弹出通知提示：
     > `🎉 慢慢买：获取CK成功`（同时显示设备 ID 与已捕获的完整设备指纹参数项数）
  3. 提示成功后，直接打开京东 App 进入任意商品详情页即可查看历史价格（若页面提示异常，会直接展示原因并提供一键跳转慢慢买按钮）。
* **CDN 订阅链接（推荐）**：
  ```text
  https://cdn.jsdelivr.net/gh/ReLIFE-1/egern-modules@main/jingdong.sgmodule
  ```
* **Loon Plugin 格式订阅（兼容 Egern）**：
  ```text
  https://cdn.jsdelivr.net/gh/ReLIFE-1/egern-modules@main/jingdong.plugin
  ```
* **GitHub 原始链接**：
  ```text
  https://raw.githubusercontent.com/ReLIFE-1/egern-modules/main/jingdong.sgmodule
  ```
* **一键安装链接**：
  [📱 在 iOS Safari 中点击一键导入 Egern](egern:/modules/new?url=https%3A%2F%2Fcdn.jsdelivr.net%2Fgh%2FReLIFE-1%2Fegern-modules%40main%2Fjingdong.sgmodule)

---

### 3. YouTube & YouTube Music 增强去广告 (`youtube.sgmodule` / `youtube.plugin` / `youtube.yaml`)

<img src="https://cdn.jsdelivr.net/gh/sooyaaabo/IconLibrary@main/App/YouTube.png" width="48" height="48" alt="YouTube" />

* **模块说明**（`v1.1.0`，移植并优化自 `Maasea/sgmodule`）：去除 YouTube & YouTube Music 开屏/信息流/播放前/中插 (`player/ad_break`)/Shorts 广告，解锁画中画与后台播放，支持视频字幕翻译与 YouTube Music 歌词翻译。
* **相比上游的核心优化**：
  * **100% 本地自托管，零第三方 Worker 依赖**：移除上游对 `init-stream.maasea.workers.dev` 的重定向，恢复本地 AES-CTR/HMAC/gzip UMP 解密（`scripts/youtube/youtube_ump.js`），修复自动连播报错（#111）并支持 `compressionAlgorithm`（NONE/GZIP）安全解析。
  * **拦截新版中插广告**：在 `Map Local` / `Rewrite` 层直接拦截 `/youtubei/v1/player/ad_break` 返回合法 0 字节空响应（#110），节省流量与脚本耗时。
  * **补充 `youtubei-att.googleapis.com` 覆盖与 QUIC/HTTP3 防绕过**：阻止相关域名走 QUIC/UDP 443 并剔除 `alt-svc` 响应头，拦截纯 Google 广告域；`MITM` 不含 `*.youtube.com` 避免证书校验异常。
  * **可配置参数全面适配与翻译修复（`v1.1.0`）**：`.yaml` 原生模块补齐 `compat_arguments_schema` 开关/下拉 UI、`max_size: -1` 与 `env._compat.$argument` 传参桥接；`.sgmodule` 移除逗号空格确保 `#!arguments` 准确注入；`.plugin` 改为 `query-string` 传参；自动将 `zh-CN`/`zh-TW`/`简体中文`/`繁体中文` 归一为 YouTube 标准代码 `zh-Hans`/`zh-Hant`，修复 `tlang` 参数拼接与歌词分段翻译对齐。
  * **性能与健壮性修复**：`log_event` 请求脚本改为 `requires-body=0`；保留 Shorts `adClientParams.isAd` 精准判定（#100）；修复空 `User-Agent`/`playabilityStatus`/`captionTracks` 崩溃（#87/#103）；广告缓存升级 `v1.1`（禁止缓存空 `eml` 并限制单表上限 200 条）；恢复 YouTube Music 歌词翻译。
* **可配置参数**：
  * `屏蔽上传按钮` / `BLOCK_UPLOAD`：隐藏底栏上传按钮（默认 `true`）
  * `屏蔽选段按钮` / `BLOCK_IMMERSIVE`：隐藏 YouTube Music 选段按钮（默认 `true`）
  * `屏蔽Shorts按钮` / `BLOCK_SHORTS`：隐藏底栏 Shorts 按钮（默认 `false`）
  * `字幕翻译语言` / `CAPTION_LANG`：Google 翻译语言代码（如 `zh-Hans` / `zh-Hant` / `en`），`off` 为关闭（默认 `off`）
  * `歌词翻译语言` / `LYRIC_LANG`：YouTube Music 歌词翻译语言代码，`off` 为关闭（默认 `off`）
  * `UMP解密模式` / `UMP_MODE`：`local`（本地解密，推荐）或 `fallback`（轻量回落 `v1/player`）
  * `启用调试模式` / `DEBUG`：输出详细调试日志（默认 `false`）
* **CDN 订阅链接（推荐）**：
  ```text
  https://cdn.jsdelivr.net/gh/ReLIFE-1/egern-modules@main/youtube.sgmodule
  ```
* **Loon Plugin 格式订阅（兼容 Egern）**：
  ```text
  https://cdn.jsdelivr.net/gh/ReLIFE-1/egern-modules@main/youtube.plugin
  ```
* **Egern 原生 YAML 模块订阅**：
  ```text
  https://cdn.jsdelivr.net/gh/ReLIFE-1/egern-modules@main/youtube.yaml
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
