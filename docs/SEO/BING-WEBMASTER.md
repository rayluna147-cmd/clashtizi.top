# Bing Webmaster Tools 接入与运营监控清单

- **目标域名**：`https://clashtizi.top`
- **当前状态**：**尚未完成验证**（需站长部署上线并绑定域名后，在 Bing Webmaster Tools 控制台手动完成验证）

## 一、上线后接入步骤

1. **域名验证**：登录 Bing Webmaster Tools，添加 `https://clashtizi.top`，优先采用 Cloudflare DNS TXT 记录验证（或放置 `BingSiteAuth.xml` 至 `public/`）。
2. **提交 XML Sitemap**：提交 `https://clashtizi.top/sitemap-index.xml`。
3. **配置 IndexNow**：在 `public/<YOUR_KEY>.txt` 放置密钥文件，使用 `scripts/indexnow/submit.ps1` 或 `submit.py` 通知更新。
4. **URL Inspection**：对首页、`/recommend/`、`/ranking/`、`/brands/guangsuyun/` 等核心着陆页执行抓取与渲染检查。

## 二、周期监控指标（月度运营表）

| 指标 | 来源模块 | 记录频率 | 当前值 |
|---|---|---|---|
| URL 发现数 / 已抓取 / 正式收录 | Site Explorer & Sitemaps | 每周 | 待上线采集 |
| 搜索曝光、点击、CTR、平均排名 | Search Performance | 每周 | 待上线采集 |
| 高价值查询词与着陆页表现 | Search Performance | 每月 | 待上线采集 |
| 技术性 SEO 告警（重复标题/404/Canonical） | SEO Site Scan | 每月 | 待上线采集 |
| Copilot / AI 搜索引用与展示 | AI Performance（若已开放） | 每月 | 待上线采集 |
