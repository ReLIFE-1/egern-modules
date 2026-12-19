# Scripts 目录说明

本目录按所属模块划分子目录，统一托管于 [`ReLIFE-1/egern-modules`](https://github.com/ReLIFE-1/egern-modules)，并通过 jsDelivr CDN 分发。

## 目录结构

```text
scripts/
├── cainiao/
│   └── cainiao.js          # 菜鸟 App 响应体去广告净化
├── jingdong/
│   ├── jingdong.js         # 京东 App 响应体净化与反 HTTPDNS
│   ├── jd_price_cookie.js  # 慢慢买 CK/设备指纹捕获 & 详情通知版比价
│   ├── jd_price_embed.js   # 京东比价（详情表格图嵌入 & 标题嵌入）
│   └── jd_price_chart.js   # 京东比价（详情原生 SVG 交互式折线图）
└── youtube/
    ├── youtube_request.js  # YouTube 请求处理（log_event / initplayback）
    ├── youtube_response.js # YouTube 响应体去广告增强与字幕/歌词翻译
    └── youtube_ump.js      # YouTube UMP initplayback 本地解密净化
```

## 脚本清单

| 目录 | 脚本文件 | 版本 | 职责 | 对应模块文件 |
| :--- | :--- | :--- | :--- | :--- |
| `cainiao/` | `cainiao.js` | `v2.0.0` | 菜鸟开屏、首页、发现页、取件空页及消息中心广告净化 | `cainiao.sgmodule`, `cainiao.yaml` |
| `jingdong/` | `jingdong.js` | `v3.0.0` | 京东开屏/首页/订单/物流/个人中心去广告，禁用 HTTPDNS 与直连 VIP | `jingdong.sgmodule`, `jingdong.plugin`, `jingdong.yaml` |
| `jingdong/` | `jd_price_cookie.js` | `v3.0.0` | 捕获慢慢买 Cookie 与设备指纹；提供详情通知版比价（互斥模式） | `jingdong.sgmodule`, `jingdong.plugin`, `jingdong.yaml` |
| `jingdong/` | `jd_price_embed.js` | `v3.0.0` | 详情表格图嵌入版（默认）与标题嵌入版比价（互斥模式） | `jingdong.sgmodule`, `jingdong.plugin`, `jingdong.yaml` |
| `jingdong/` | `jd_price_chart.js` | `v3.0.0` | 详情原生 SVG 交互式折线图比价（零外部依赖，互斥模式） | `jingdong.sgmodule`, `jingdong.plugin`, `jingdong.yaml` |
| `youtube/` | `youtube_request.js` | `v1.1.0` | 处理 `log_event` 与 `initplayback` 请求（支持 `local` / `fallback` 模式与 `_compat.$argument`） | `youtube.sgmodule`, `youtube.plugin`, `youtube.yaml` |
| `youtube/` | `youtube_response.js` | `v1.1.0` | 响应体去广告、后台播放/画中画解锁、字幕与歌词翻译（兼容中文语言别名与 `tlang` 修复） | `youtube.sgmodule`, `youtube.plugin`, `youtube.yaml` |
| `youtube/` | `youtube_ump.js` | `v1.1.0` | UMP `initplayback` 本地 AES-CTR/HMAC/gzip 解密净化与字幕翻译 | `youtube.sgmodule`, `youtube.plugin`, `youtube.yaml` |

## 维护说明

1. **单文件自托管**：远程脚本经 jsDelivr 独立加载，不支持跨文件 `import`/`require`，因此同一模块内的公共逻辑需内嵌在各自脚本中。
2. **目录约定**：新增模块时，在 `scripts/<module>/` 下存放对应脚本；脚本规范见根目录 [SPECIFICATION.md](../SPECIFICATION.md)。
3. **CDN 缓存刷新**：修改脚本内容后，需同步更新所有引用模块 URL 末尾的版本号查询参数（如 `?v=2.0.0` → `?v=2.0.1`）。
