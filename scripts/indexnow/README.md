# IndexNow 主动通知工具（CLASHTIZI.TOP）

IndexNow 用于在页面新增、更新或删除后，主动向支持协议的搜索引擎（如 Bing、Yandex 等）发送抓取通知。

> **重要认知区分**：
> 1. **脚本执行成功** ≠ API 接受；
> 2. **API 返回 200/202** 仅代表协议已受理通知，不代表已抓取；
> 3. **搜索引擎抓取** ≠ 正式索引或排名提升。IndexNow 是发现与更新通知机制，并非排名保证。

## 使用前配置（严禁将 Key 暴露至前端 JS）

1. 生成一个 32 位十六进制随机字符串作为 Key（例如在 PowerShell 中运行 `[guid]::NewGuid().ToString("N")`）。
2. 在 `public/<YOUR_KEY>.txt` 放置与文件名内容完全一致的纯文本验证文件，并部署到 `https://clashtizi.top/<YOUR_KEY>.txt`。
3. 设置环境变量 `INDEXNOW_KEY`（或在本地 `scripts/indexnow/.env` 中保存，已列入 `.gitignore`）。

## 运行方式

- **PowerShell**：`.\scripts\indexnow\submit.ps1`
- **Python**：`python scripts/indexnow/submit.py`
- **Windows BAT**：双击或运行 `scripts\indexnow\submit.bat`
