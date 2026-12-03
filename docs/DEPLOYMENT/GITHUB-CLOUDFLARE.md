# GitHub 与 Cloudflare Pages 静态部署指南

本项目采用 **Astro SSG 纯静态输出**，输出目录为 `dist/`，天然适配 **Cloudflare Pages** 免费托管与全球边缘加速，无需复杂服务器或 Cloudflare Workers 后端运行时。

## 一、GitHub 仓库初始化与推送

1. 在 GitHub 创建新仓库（例如 `clashtizi.top`）。
2. 在本地项目根目录执行：
   ```bash
   git add .
   git commit -m "feat: initial CLASHTIZI.TOP website build"
   git branch -M main
   git remote add origin https://github.com/<your-username>/clashtizi.top.git
   git push -u origin main
   ```

## 二、Cloudflare Pages 构建配置

登录 Cloudflare Dashboard → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**：

| 配置项 | 推荐值 |
|---|---|
| Framework preset | `Astro` |
| Build command | `npm run build` |
| Build output directory | `dist` |
| Root directory | `/` |
| 环境变量 `NODE_VERSION` | `22`（或 `24`，与本地开发保持一致） |

## 三、自定义域名绑定（clashtizi.top）

1. 在 Cloudflare Pages 项目的 **Custom domains** 中点击 **Set up a custom domain**。
2. 输入 `clashtizi.top`（如需要 `www.clashtizi.top` 跳转主域，可在 Cloudflare Redirect Rules 配置 301 重定向至 `https://clashtizi.top`）。
3. 确认 SSL/TLS 模式为 **Full (strict)**，开启 **Always Use HTTPS**。

> **安全提醒**：严禁将 Cloudflare API Token 或 `INDEXNOW_KEY` 写入前端代码或公开提交至 Git 仓库。
