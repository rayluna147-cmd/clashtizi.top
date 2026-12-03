---
title: Clash Verge Rev 如何使用机场订阅？导入、分流与防漏流配置
description: 全面详解桌面端主流客户端 Clash Verge Rev（内置 Mihomo 内核）的订阅导入、系统代理与 TUN 模式选型、全局覆写（Merge/Script）防漏流与 DNS 防泄露配置，以及 7 步系统排障指南。
slug: clash-verge-rev-subscription-guide
category: Clash 知识
tags: ["Clash Verge Rev", "Mihomo", "订阅导入", "TUN模式", "防漏流"]
pubDate: "2026-12-02"
updatedDate: "2026-12-02"
keywords: ["Clash Verge Rev 怎么用", "Clash 订阅导入", "Clash 规则模式", "Clash Verge Rev TUN模式", "Clash Verge Rev 覆写教程"]
directAnswer: "在 Clash Verge Rev 中使用机场订阅只需四步：① 从机场后台复制 Clash/Mihomo 专用 YAML 订阅链接；② 在「订阅（Profiles）」页粘贴链接并点击导入；③ 选中该订阅，并在「代理（Proxies）」页确认模式为「规则（Rule）」且为日常与 AI 服务选定合适节点；④ 在「设置（Settings）」中按需开启「系统代理」（常规浏览器）或安装服务模式后开启「TUN 模式」（终端/全接管）。"
readingMinutes: 24
relatedBrands: ["guangnianti", "jilianyun", "sujie", "bianyuan"]
faq:
  - q: "Clash Verge Rev 应该开「系统代理」还是「TUN 模式」？可以同时开吗？"
    a: "普通浏览器上网、查资料、看网页视频，仅开「系统代理」就足够且最省资源；如果你使用终端命令行（Git/npm/pip/curl）、不支持系统代理的桌面软件或需要全系统接管，则应安装服务模式后开启「TUN 模式」。一般建议二选一，尤其开启 TUN 模式后可以关闭系统代理，避免部分软件出现代理链路冲突或重复封装。"
  - q: "为什么导入机场订阅时报错「Invalid YAML」或「不支持的协议类型」？"
    a: "常见原因有两个：第一，复制错了链接——把 V2Ray/Base64 通用订阅或网页登录地址粘贴进了 Clash 客户端，而非机场后台专门提供的 Clash/Mihomo 订阅；第二，极少数老版本客户端未切换到最新的 Mihomo 内核，无法解析 VLESS-Reality、Hysteria2 或 TUIC 节点。切换至最新 Mihomo 内核并核对订阅格式即可解决。"
  - q: "每次更新机场订阅后，我自己手改的分流规则就被覆盖清空了怎么办？"
    a: "切勿直接修改机场下发的原始订阅文件。Clash Verge Rev 提供了「全局扩展覆写配置（Merge）」和「全局扩展脚本（Script）」功能，将你的自定义直连白名单、AI 分流规则或 DNS 参数写在覆写文件里，每次更新机场订阅时客户端会自动合并注入，永不丢失。"
  - q: "开启 Clash Verge Rev 后，为什么 Chrome 浏览器还是打不开海外网站，或者国内网站反而变慢了？"
    a: "如果打开外网失败，请检查浏览器是否安装了 SwitchyOmega、ZeroOmega 等代理插件与系统代理冲突，或检查当前节点是否超时；如果国内网站变慢，90% 是误开「Global（全局）」模式或开启了浏览器的安全 DNS（DoH）绕过了 Clash 的域名分流识别。"
  - q: "关闭 Clash Verge Rev 后电脑彻底断网（所有网页打不开）是怎么回事？"
    a: "这是典型的「异常退出未清理系统代理」现象。当客户端被强制结束进程或电脑突然断电时，Windows/macOS 系统设置里仍残留着指向 127.0.0.1:7897 的代理配置。重新打开 Clash Verge Rev 正常关闭系统代理，或手动进入系统网络设置关闭「使用代理服务器」即可立刻恢复。"
  - q: "开启 TUN 模式后，局域网里的 NAS、打印机或公司内网访问不了怎么办？"
    a: "因为 TUN 模式默认接管了底层虚拟网卡流量，如果路由排除列表或规则中未将局域网私有 IP 段（10.0.0.0/8、172.16.0.0/12、192.168.0.0/16）和本地后缀设为直连，内网包会被送进代理隧道。在 TUN 配置中开启 auto-route 并在规则顶部添加 IP-CIDR 局域网直连或配置 route-exclude-address 即可解决。"
  - q: "把机场订阅链接放进第三方网页「在线订阅转换」工具安全吗？"
    a: "存在明显的隐私与节点泄露风险。订阅链接本质上等同于你的账户访问凭证，提交给来路不明的第三方在线转换后端，对方可以直接记录你的订阅地址并盗用你的流量。主流机场如今均已原生提供 Clash/Mihomo 订阅，应尽量直接导入，非必要不使用陌生在线转换站。"
references:
  - "Clash Verge Rev 开源项目公开文档"
  - "Mihomo（原 Clash.Meta）官方配置规范与 DNS/TUN 技术说明"
  - "本站 Clash 客户端兼容性与故障排查知识库（/clash/troubleshooting/）"
featured: true
---

> **技术说明与透明披露**：本文基于 Clash Verge Rev 与 Mihomo（原 Clash.Meta）公开开源文档及标准网络协议机制编写，所有 YAML 与 JavaScript 覆写示例均遵循 Mihomo 现行配置规范，可直接作为配置模板按需调整。文中提及的机场品牌仅作为原生 Clash/Mihomo 订阅兼容场景的公开参考；其中 [光速云](/brands/guangnianti/) 为本站合作推广品牌，完整商业披露详见 [合作披露页](/disclosure/)。

## 一、为什么桌面端首选 Clash Verge Rev？先看核心架构与模式选型

自原版 Clash 内核停止维护后，桌面端代理生态全面转向由 **Mihomo（原 Clash.Meta）** 驱动的现代化客户端。在 Windows、macOS 与 Linux 三大桌面平台上，**Clash Verge Rev** 凭借原生 Rust + Tauri 轻量架构、对最新传输协议（VLESS-Reality、Hysteria2、TUIC、AnyTLS 等）的完整支持，以及极度好用的**配置覆写（Merge / Script）系统**，已经成为当前中文用户最稳妥的主力桌面客户端之一。关于它与跨平台客户端 FlClash 的详细对比，可延伸阅读 [Mihomo 与 FlClash 兼容性指南](/articles/mihomo-flclash-compatibility/)。

在动手配置之前，先花 30 秒看懂 Clash Verge Rev 最核心的**两种接管模式选型矩阵**，避免从第一步就用错方式：

| 对比维度 | 系统代理（System Proxy） | 虚拟网卡（TUN 模式） |
|---|---|---|
| **工作原理** | 在系统网络设置中写入本地代理端口（默认 `127.0.0.1:7897`），仅接管主动遵守系统代理的 HTTP/SOCKS5 应用 | 创建一张虚拟网卡接管操作系统网络层（Layer 3）的 TCP/UDP 流量，对应用完全透明 |
| **是否需要管理员/服务权限** | 不需要，开箱即用 | **需要**安装 Clash Verge Service（服务模式）或以管理员权限运行 |
| **适用软件范围** | Chrome/Edge/Firefox 浏览器、Telegram、支持系统代理的常规桌面 App | 终端命令行（Git/npm/pip/curl/SSH）、WSL2、桌面游戏、不认系统代理的客户端、UWP 应用 |
| **漏流风险** | 较低（仅走代理的应用受影响） | **较高**（系统更新、网盘、BT 下载若未在规则中直连，极易偷跑代理流量） |
| **DNS 行为** | 由浏览器或客户端按域名发起代理请求，极少干扰内网 | 强依赖 Mihomo 内置 DNS 模块（通常配合 `fake-ip`），配置不当易引发内网或 DNS 冲突 |
| **推荐策略** | **90% 普通用户日常首选** | 开发者、终端重度用户或需要全接管时按需开启 |

---

## 二、安装前安全核验与内核确认

在导入机场订阅前，务必做好两项基础核验，避免因下载到“李鬼”安装包或使用过旧内核而引发安全与兼容性问题：

1. **认准官方开源发布渠道**：中文搜索引擎结果中充斥着大量高仿的“Clash 中文网”和捆绑木马的第三方下载站。请务必通过 Clash Verge Rev 官方 GitHub Releases 渠道获取对应系统的安装包（Windows 常用 `x64-setup.exe`，macOS 区分 Apple Silicon `aarch64.dmg` 与 Intel `x64.dmg`）。
2. **核验 Mihomo 内核版本**：
   - 安装并启动后，进入左侧菜单 **「设置（Settings）」→「Clash 设置（Clash Setting）」→「Clash 内核（Clash Core）」**。
   - 确认当前选中并运行的是 **Clash Meta (Mihomo)** 稳定版或 Alpha 版（具体版本号以官方最新稳定版为准）。
   - 如果后续导入机场订阅时出现“无法识别的协议类型”提示，第一反应就是回到此处检查内核是否为最新版。

---

## 三、标准配置四步法（从零到稳定分流）

### 第一步：在机场后台精准复制「Clash 专用订阅」

登录你购买的机场用户面板（如 [青云梯](/brands/jilianyun/)、[优途](/brands/sujie/)、[WgetCloud](/brands/bianyuan/)、[光速云](/brands/guangnianti/)（合作推广，见 [披露页](/disclosure/)）等支持原生 Clash 订阅的服务商），在「仪表盘 / 一键订阅」区域找到 **「复制 Clash 订阅」** 或 **「复制 Mihomo 订阅」**。

- **避坑提醒 1**：不要复制成「通用/V2Ray/Base64 订阅」或「Shadowrocket 订阅」。虽然部分机场后端会根据客户端的 `User-Agent` 自动识别并下发 YAML，但也有不少机场通过 URL 参数（例如 `&flag=clash` 或 `&flag=meta`）区分格式，选错参数会导致导入报错。
- **避坑提醒 2**：不要顺手复制浏览器地址栏里的“机场官网首页链接”，那不是订阅地址。订阅链接通常包含一长串随机 `token` 字符串。

### 第二步：在「订阅（Profiles）」页导入并配置更新策略

1. 打开 Clash Verge Rev 左侧的 **「订阅（Profiles）」** 页面。
2. 将复制好的订阅 URL 粘贴到顶部输入框，点击 **「导入（Import）」**。
3. 导入成功后，下方会出现一张新的订阅卡片，卡片上通常会通过机场返回的 `Subscription-Userinfo` 响应头自动显示：**已用流量 / 总流量** 与 **套餐到期时间**（部分未返回该 Header 的机场则只显示卡片名称）。
4. **点击选中该卡片**（卡片左侧或边框出现高亮激活状态才算真正启用）。
5. 右键该订阅卡片 → **「编辑信息（Edit Info）」**，建议将 **「更新间隔（Update Interval）」** 设置为 `1440` 分钟（即每 24 小时自动更新一次节点列表），并按需勾选「使用系统代理更新」（当你所在网络直连无法拉取订阅时非常有用）。

### 第三步：在「代理（Proxies）」页锁定 Rule 模式与精细选点

进入左侧 **「代理（Proxies）」** 页面，这是防止流量偷跑和提升体验的最关键一步：

1. **检查顶部路由模式**：确保选中的是 **「规则（Rule）」**，而不是 **「全局（Global）」** 或 **「直连（Direct）」**。
   - **Rule 模式**：依据分流规则表判断，国内网站/国内 IP 直连（不扣机场流量、延迟最低），海外网站走代理。
   - **Global 模式**：所有流量（包括 B 站、微信、百度网盘、系统更新）全部绕道海外节点，既慢又疯狂烧流量（详见 [100GB 流量防漏流测算](/articles/is-100gb-enough-per-month/)）。
2. **为不同策略组挑选合适节点**：
   - **日常主力组（如 `节点选择` / `Proxy`）**：优先选择延迟较低且标明 `1x` 倍率的香港、日本、新加坡或台湾节点。
   - **AI 专用组（如 `OpenAI` / `AI` / `ChatGPT`）**：**切忌选香港节点**（OpenAI、Anthropic Claude、Google Gemini 等主流 AI 服务目前均对香港 IP 限制访问）。请手动将其锁定为干净的**日本、新加坡、台湾或美国节点**。
   - **流媒体组（如 `YouTube` / `Netflix` / `Disney+`）**：优先选择明确标注 `1x` 倍率的解锁节点，避免连上 `2x`/`3x` 高倍率专线看视频导致流量翻倍扣除。
3. **善用测速按钮（但别迷信单一延迟数字）**：点击策略组右侧的闪电/测速图标可发起一次延迟检测（URL-Test）。需明白这里的数字只是 HTTP 204 握手延迟，不能直接等同于晚高峰吞吐带宽；如果延迟显示 `Timeout`（超时），说明该节点当前不可用或入口波动，应切换同地区其他冗余节点。

### 第四步：开启「系统代理」或配置「TUN 模式」

进入左侧 **「设置（Settings）」**：

- **方案 A：仅开「系统代理（System Proxy）」（推荐绝大多数用户）**
  - 直接打开「系统代理」开关即可。此时 Clash Verge Rev 会在本地 `127.0.0.1:7897`（可在设置中查看或修改混合端口 `mixed-port`）提供 HTTP 与 SOCKS5 混合代理。
  - 若需要终端命令行（PowerShell / Bash / Zsh）临时走代理，无需开 TUN，直接设置环境变量即可：
    ```powershell
    # Windows PowerShell 临时走 Clash Verge Rev 混合端口示例
    $env:HTTP_PROXY="http://127.0.0.1:7897"
    $env:HTTPS_PROXY="http://127.0.0.1:7897"
    ```
    ```bash
    # macOS / Linux 终端临时走 Clash Verge Rev 混合端口示例
    export http_proxy=http://127.0.0.1:7897
    export https_proxy=http://127.0.0.1:7897
    ```
- **方案 B：开启「TUN 虚拟网卡模式」（适合全系统接管与终端重度用户）**
  1. 在「设置」中找到 **「服务模式（Service Mode）」**，点击右侧小盾牌图标完成安装（Windows 会弹出 UAC 权限确认，macOS 需输入开机密码）。
  2. 服务模式状态变为已启用后，回到设置页打开 **「虚拟网卡模式（TUN Mode）」**。
  3. 开启 TUN 后，建议将「系统代理」开关关闭，让所有流量统一走 TUN 虚拟网卡，避免部分应用（如 Electron 软件或浏览器）既读系统代理又过 TUN 引发异常。

---

## 四、进阶实战：用「全局覆写」彻底解决防漏流、防 DNS 泄露与规则被覆盖

很多用户用了一段时间 Clash Verge Rev 后会遇到一个痛点：**每次机场更新节点列表，自己辛辛苦苦在 YAML 里手写的直连规则、AI 分流规则就全被重置清空了。**

Clash Verge Rev 专门为此设计了 **全局扩展覆写配置（Merge）** 和 **全局扩展脚本（Script）**。它的工作机制是在内核加载最终配置前，把你的自定义规则动态合并到机场原始订阅上——**机场更新它的节点，你保留你的规则，互不干扰**。

### 1. 全局扩展覆写配置（Merge YAML）实战模板

在左侧 **「订阅（Profiles）」** 页底部，找到 **「全局扩展覆写配置（Global Merge）」**，右键选择「编辑文件」，填入以下经过精简优化的 Mihomo 覆写模板：

```yaml
# Clash Verge Rev 全局扩展覆写配置（Merge）
# 作用：防 DNS 泄露 + 优化 TUN 局域网兼容 + 强制国内高耗流应用直连

dns:
  enable: true
  ipv6: false
  enhanced-mode: fake-ip
  fake-ip-range: 198.18.0.1/16
  # 以下常见国内域名、本地局域网、认证页面跳过 fake-ip，避免内网设备或校园网认证异常
  fake-ip-filter:
    - "*.lan"
    - "*.local"
    - "*.localhost"
    - "localhost.ptlogin2.qq.com"
    - "+.msftconnecttest.com"
    - "+.msftncsi.com"
    - "time.*.com"
    - "ntp.*.com"
    - "+.pool.ntp.org"
  default-nameserver:
    - 223.5.5.5
    - 119.29.29.29
  nameserver:
    - https://doh.pub/dns-query
    - https://dns.alidns.com/dns-query
  # 针对非国内域名使用海外加密 DNS 解析，防止本地 ISP DNS 污染与泄露
  fallback:
    - https://1.1.1.1/dns-query
    - https://8.8.8.8/dns-query
  fallback-filter:
    geoip: true
    geoip-code: CN
    ipcidr:
      - 240.0.0.0/4

tun:
  enable: true
  stack: mixed # 兼顾性能与稳定性的混合协议栈（Windows/macOS 推荐）
  dns-hijack:
    - any:53
    - tcp://any:53
  auto-route: true
  auto-detect-interface: true
  strict-route: true
  # 排除局域网私有网段，防止开启 TUN 后连不上 NAS、路由器后台或公司内网
  route-exclude-address:
    - 192.168.0.0/16
    - 10.0.0.0/8
    - 172.16.0.0/12

# 前置规则：优先级高于机场订阅自带的所有规则
prepend-rules:
  # 1. 局域网与本地回环强制直连
  - IP-CIDR,192.168.0.0/16,DIRECT,no-resolve
  - IP-CIDR,10.0.0.0/8,DIRECT,no-resolve
  - IP-CIDR,172.16.0.0/12,DIRECT,no-resolve

  # 2. 防止大体积软件更新、网盘同步与 BT 下载在 TUN 模式下偷跑代理流量
  - PROCESS-NAME,OneDrive.exe,DIRECT
  - PROCESS-NAME,BaiduNetdisk.exe,DIRECT
  - PROCESS-NAME,qbittorrent.exe,DIRECT
  - PROCESS-NAME,Thunder.exe,DIRECT
  - DOMAIN-SUFFIX,steamcontent.com,DIRECT
  - DOMAIN-SUFFIX,dl.steam.clngaa.com,DIRECT
  - DOMAIN-SUFFIX,windowsupdate.com,DIRECT
  - DOMAIN-SUFFIX,delivery.mp.microsoft.com,DIRECT
  - DOMAIN-SUFFIX,swcdn.apple.com,DIRECT

  # 3. 屏蔽 QUIC (UDP 443) 绕过问题或按需拦截 HTTP/3（可选，若部分视频站走代理异常可取消注释）
  # - AND,((NETWORK,UDP),(DST-PORT,443)),REJECT
```

### 2. 全局扩展脚本（JavaScript Script）实战：自动剥离高倍率节点 & 精准分流 AI

如果你的机场订阅里**没有**专门的 `AI 专用` 策略组，或者总把香港节点和美国节点混在一起导致 ChatGPT 频繁报错，可以在 **「全局扩展脚本（Global Script）」** 中写入下面这段轻量 JavaScript 代码。它会在每次加载订阅时自动筛选出非香港/非中国大陆的日/新/美/台节点，生成一个独立的 `AI_Clean` 策略组，并把 OpenAI / Anthropic / Gemini 核心域名全部定向过去：

```javascript
// Clash Verge Rev 全局扩展脚本（Script）示例
// 功能：自动创建干净的 AI 专用策略组（自动剔除香港与高倍率节点）并注入前置规则

function main(config) {
  const proxies = config.proxies || [];
  const groups = config["proxy-groups"] || [];

  // 1. 筛选适合 AI 工具的节点：匹配 日本/新加坡/美国/台湾，且排除 香港/HK 以及 3x 以上超高倍率
  const aiNodes = proxies
    .map((p) => p.name)
    .filter((name) => {
      const isTargetRegion = /(日本|JP|新加坡|SG|美国|US|台湾|TW)/i.test(name);
      const isExcluded = /(香港|HK|3x|4x|5x|到期|剩余|官网|重置)/i.test(name);
      return isTargetRegion && !isExcluded;
    });

  // 2. 只有当筛选出可用节点时，才注入独立策略组与 AI 域名规则
  if (aiNodes.length > 0) {
    groups.unshift({
      name: "AI_Clean",
      type: "select",
      proxies: aiNodes,
    });

    const aiRules = [
      "DOMAIN-SUFFIX,openai.com,AI_Clean",
      "DOMAIN-SUFFIX,chatgpt.com,AI_Clean",
      "DOMAIN-SUFFIX,oaistatic.com,AI_Clean",
      "DOMAIN-SUFFIX,oaiusercontent.com,AI_Clean",
      "DOMAIN-SUFFIX,anthropic.com,AI_Clean",
      "DOMAIN-SUFFIX,claude.ai,AI_Clean",
      "DOMAIN-SUFFIX,gemini.google.com,AI_Clean",
      "DOMAIN-SUFFIX,generativelanguage.googleapis.com,AI_Clean",
      "DOMAIN-SUFFIX,perplexity.ai,AI_Clean",
    ];

    config.rules = [...aiRules, ...(config.rules || [])];
  }

  return config;
}
```

> **排错提示**：编辑完 Merge 或 Script 后，如果 Clash Verge Rev 弹出语法报错，请检查是否误用了中文引号或缩进空格不一致（YAML 严格要求使用空格而非 Tab 键缩进）。生效后在「代理」页最顶部就能看到新增的 `AI_Clean` 分组。

---

## 五、四大典型桌面场景的最佳配置组合表

不同用户对代理的诉求完全不同，直接套用下面这张场景配置表即可省去大量折腾时间：

| 使用场景 | 推荐接管模式 | DNS 模式建议 | 节点与分流关键点 | 防漏流重点 |
|---|---|---|---|---|
| **日常办公 / 学术查资料 / AI 对话** | 仅开「系统代理」 | 默认或 `fake-ip` | 网页走常规 1x 节点；AI 单独锁日本/新加坡/美国 | 禁用浏览器自带第三方代理插件冲突 |
| **全栈开发（Git/Docker/WSL2/SSH）** | 开启「TUN 模式」（关系统代理） | `fake-ip` + 排除内网后缀 | 为 GitHub / Docker Hub 配置稳定 1x 节点 | 将清华/阿里等国内镜像源设为 `DIRECT` |
| **4K 影音与跨境下载** | 仅开「系统代理」 | 默认 | 锁 1x 流媒体解锁节点或 0.5x 下载节点 | 严防误入 2x/3x 专线；关闭 BT 软件代理 |
| **混合环境（公司内网 + 远程协作）** | 「系统代理」+ 浏览器按需分流 | `fake-ip-filter` 放行公司内网域名 | 公司内网 IP/域名全部写入 `prepend-rules` 直连 | 严禁开启全局模式；防止敏感内网域名泄露 |

---

## 六、7 步系统排障流程：遇到导入失败或连上没网怎么办？

遇到故障不要盲目重装软件或反复退款，按下面这 7 个步骤自上而下排查，95% 的桌面端问题都能在 5 分钟内定位根因（更完整的报错代码速查可前往 [Clash 订阅故障排查中心](/clash/troubleshooting/)）：

| 排查步骤 | 典型故障现象 | 核心根因 | 精准解决方法 |
|---|---|---|---|
| **Step 1：校对系统时间** | 节点全部超时、TLS 握手失败、能连上但所有 HTTPS 网页报错 | VLESS/Trojan/VMess 等现代协议对本地时间误差极度敏感（超过 60–90 秒即拒绝握手） | 开启 Windows/macOS「自动设置时间」并手动点击立即同步 NTP |
| **Step 2：验证订阅格式与拉取** | 点击导入提示 `Invalid YAML`、`Network Error` 或节点列表为空 | 复制了非 Clash 格式链接，或本地网络屏蔽了机场默认订阅域名 | 确认复制的是 Clash/Mihomo 链接；在机场后台切换备用订阅域名；或在已有网络下勾选「使用系统代理更新」 |
| **Step 3：核查端口与软件冲突** | 系统代理开关打不开，或浏览器提示 `ERR_PROXY_CONNECTION_FAILED` | 同时运行了 v2rayN、Clash for Windows 旧版、Fiddler、Charles 或浏览器 SwitchyOmega 插件抢占端口 | 彻底退出其他代理/抓包软件；关闭浏览器代理插件；在 Clash Verge Rev 设置中确认混合端口（默认 `7897`）未被占用 |
| **Step 4：核查流量余额与到期日** | 订阅能导入，节点延迟正常或全红，所有网页打不开 | 套餐已到期、当月流量已耗尽，或超过最大在线设备数被机场临时限制 | 登录机场网页后台查看剩余流量与到期时间，并检查是否被其他闲置设备占满了并发数 |
| **Step 5：检查连接日志（Connections）** | 国内网站打不开/变慢，或特定 App 没走代理 | 规则未命中预期策略组，或 App 忽略了系统代理 | 打开左侧「连接（Connections）」输入目标域名搜索，观察其命中的 `Rule` 与 `Chain`（出站节点），据此补充前置规则或改用 TUN |
| **Step 6：排查浏览器 DoH / QUIC** | 规则明明写了代理，但 Chrome 访问特定网站仍直连或报错 | 浏览器开启了安全 DNS（DoH）或 HTTP/3 (QUIC) 绕过了系统代理分流 | 在 Chrome 设置 → 隐私和安全 → 安全中暂时关闭「使用安全 DNS」，由 Mihomo 统一接管 DNS 解析 |
| **Step 7：验证节点落地纯净度** | 能正常打开 Google，但 ChatGPT/Claude 报 `Access Denied` 或无限弹 Cloudflare 验证码 | 当前节点地区受限（如香港），或该落地 IP 被上游风控拉黑 | 在 `AI_Clean` 或对应分组切换至其他日本/新加坡/美国节点，必要时清除浏览器 Cookie 或使用无痕窗口重试 |

---

## 七、安全与隐私边界：使用 Clash Verge Rev 必须避开的 5 个误区

1. **误区一：随意在公共 Wi-Fi 下勾选「允许局域网连接（Allow LAN）」**
   - 在机场、咖啡馆、酒店等公共局域网开启「允许局域网连接」且未设密码时，同一 Wi-Fi 下的任何人都可以扫描并蹭用你的 `7897` 代理端口，不仅盗刷你的机场流量，还可能带来安全隐患。非家庭可信局域网环境，务必保持该开关处于关闭状态。
2. **误区二：把订阅链接丢给陌生“在线订阅转换”网站**
   - 很多教程仍沿用五年前的习惯让你去第三方网页做“订阅转换”。如今几乎所有主流机场都原生下发 Mihomo/Clash 订阅（详见 [Clash 订阅兼容矩阵](/clash/compatibility/)）。如果你真的需要自建转换，也应只在自己掌控的服务器或本地运行 `subconverter`。
3. **误区三：把旧版 Clash for Windows 的陈旧配置照搬过来**
   - 原版 Clash 已停更多年，其部分过时的 `fallback-filter`、`experimental` 字段与新内核不完全一致。新装 Clash Verge Rev 建议从干净的默认设置起步，再按需叠加本文的 Mihomo 覆写模板。
4. **误区四：开启 TUN 后忘记排除网盘与 BT 下载**
   - TUN 模式接管的是整机网卡，开着 TUN 挂百度网盘、迅雷或 qBittorrent，不仅会在几小时内把月付流量烧光，还可能因为 BT 协议特征触发机场的审计封号。
5. **误区五：电脑关机或退出软件时强杀进程**
   - 养成从系统托盘右键「退出（Quit）」的习惯，让客户端自动清理系统代理注册表项，避免下次开机遇到“莫名其妙断网”的尴尬。

---

## 八、新手配置完成后的 5 分钟验收清单

配置完毕后，按以下 5 项逐一验证，全部打勾即代表你的桌面端代理环境已经达到“长期免维护”状态：

1. **直连验证**：访问国内测速或 IP 查询网站（如 `ip.cn` / `cip.cc`），确认显示的仍是你本地宽带运营商 IP（证明 Rule 规则生效，未误开全局）。
2. **代理验证**：访问海外 IP 检测站（如 `ipinfo.io` 或 `whoer.net`），确认显示为所选节点所在地区的 IP，且无明显本地运营商 DNS 泄露。
3. **AI 独立分流验证**：打开 ChatGPT / Claude / Gemini，在 Clash Verge Rev 的「连接」面板确认请求命中了非香港的干净节点。
4. **防漏流验证**：打开 B 站或国内云盘，在「连接」面板确认其出站链为 `DIRECT`（直连），不消耗代理流量。
5. **备用方案检查**：确认你已保存机场官方防失联通知渠道，并在客户端中备好了第二家不限时备用订阅（参考 [新手入门完整指南](/guides/beginner/) 与 [一次性 vs 月付双活方案](/articles/one-time-vs-monthly-plan/)）。
