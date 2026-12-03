# CLASHTIZI.TOP｜Clash 梯子优选

面向中文用户的独立机场品牌数据库、套餐价格分析、预算/流量选型工具与 Clash 兼容性消费决策平台。

- **正式域名**：`https://clashtizi.top`
- **技术栈**：Astro + TypeScript + Markdown（SSG 静态生成）+ 原生 CSS + Pagefind
- **推荐托管**：GitHub + Cloudflare Pages

## 本地开发命令

```bash
npm install        # 安装依赖
npm run dev        # 启动本地开发服务器
npm run check      # 运行 Astro / TypeScript 类型检查
npm run build      # 构建静态站点并生成 Pagefind 索引
npm run preview    # 本地预览生产构建结果
```

## 核心目录结构

- `src/data/site-config.ts`：全站配置、主导航与统一推广披露配置（主推品牌「光速云」推广链接在此集中管理）。
- `src/data/brands/`、`src/data/plans/`、`src/data/brand-sources/`：统一品牌数据库、独立计费周期套餐数据库与来源核验记录。
- `src/utils/pricing.ts`：折算月均成本与每 100GB 单位流量成本计算引擎。
- `src/content/`：Markdown 内容集合（`articles`、`guides`、`reviews`、`comparisons`）。
- `scripts/indexnow/`：IndexNow 主动通知脚本（Python / PowerShell / BAT）。
- `docs/`：SEO 研究报告、Bing Webmaster 接入清单、Cloudflare 部署指南与最终交付报告。
