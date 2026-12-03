# 页面与关键词映射表（Keyword-to-URL Mapping）

本表定义了 `clashtizi.top` 所有核心 URL 的唯一主搜索意图，防止站内关键词内耗（Cannibalization）。

| URL 路径 | 页面类型 | 主目标关键词 | 辅助覆盖词 | 索引策略 |
|---|---|---|---|---|
| `/` | 首页 | Clash 梯子优选、Clash 梯子推荐 | 机场推荐、性价比机场、机场套餐对比 | index, follow |
| `/recommend/` | 推荐总览 | Clash 机场推荐、梯子推荐 | 机场怎么选、机场精选 | index, follow |
| `/recommend/value/` | 推荐专题 | 性价比机场、高性价比机场 | 性价比梯子推荐 | index, follow |
| `/recommend/cheap/` | 推荐专题 | 便宜机场推荐、低预算机场推荐 | 平价机场、入门机场 | index, follow |
| `/recommend/stable/` | 推荐专题 | 稳定机场推荐、专线机场推荐 | 晚高峰稳定机场 | index, follow |
| `/recommend/beginner/` | 推荐专题 | 新手机场推荐、学生机场推荐 | 第一次买机场怎么选 | index, follow |
| `/ranking/` | 排行榜总览 | 机场排行榜 | Clash 机场榜单 | index, follow |
| `/ranking/monthly/` | 周期榜 | 月付机场推荐 | 支持月付的机场 | index, follow |
| `/ranking/yearly/` | 周期榜 | 年付机场推荐 | 长期年付机场 | index, follow |
| `/ranking/lifetime/` | 周期榜 | 不限时机场推荐、一次性套餐机场 | 按量计费机场、备用流量包 | index, follow |
| `/ranking/high-traffic/` | 流量榜 | 大流量机场 | 500GB/1TB 机场 | index, follow |
| `/budget/` | 预算中心 | 机场预算选择 | 不同预算怎么选机场 | index, follow |
| `/budget/under-10/` | 预算专题 | 10 元机场推荐 | 10元以内机场 | index, follow |
| `/budget/under-20/` | 预算专题 | 20 元机场推荐 | 20元以内机场 | index, follow |
| `/budget/under-30/` | 预算专题 | 30 元以内机场 | 30元机场推荐 | index, follow |
| `/budget/under-50/` | 预算专题 | 50 元以内机场 | 中高端预算机场 | index, follow |
| `/traffic/` | 流量中心 | 机场流量选择 | 机场流量怎么算 | index, follow |
| `/traffic/60gb/` | 流量专题 | 60GB 机场推荐 | 轻度流量机场 | index, follow |
| `/traffic/100gb/` | 流量专题 | 100GB 机场推荐 | 100G流量够用吗 | index, follow |
| `/traffic/200gb/` | 流量专题 | 200GB 机场推荐 | 200G主力套餐 | index, follow |
| `/traffic/500gb/` | 流量专题 | 500GB 机场推荐 | 重度影音机场 | index, follow |
| `/traffic/1tb/` | 流量专题 | 1TB 机场推荐 | 超大流量机场 | index, follow |
| `/brands/` | 品牌数据库 | 机场品牌数据库、机场列表 | 机场资料库 | index, follow |
| `/brands/[slug]/` | 品牌档案 | `[品牌名]` 套餐价格与资料 | `[品牌名]` 官网、线路、兼容 | index, follow |
| `/reviews/` | 评测中心 | 机场品牌评测 | 机场深度分析 | index, follow |
| `/reviews/[slug]/` | 评测详情 | `[品牌名]` 评测与套餐分析 | `[品牌名]` 值得买吗 | index, follow |
| `/compare/` | 对比中心 | 机场套餐对比 | 机场横向比较 | index, follow |
| `/compare/[slug]/` | 对比详情 | `[A] vs [B]` 机场套餐对比 | 价格与流量对比 | index, follow |
| `/scenarios/` | 场景总览 | 机场使用场景选择 | 按用途选机场 | index, follow |
| `/scenarios/ai/` | 场景专题 | AI 梯子推荐、ChatGPT/Claude/Gemini 机场 | AI 工具节点要求 | index, follow |
| `/scenarios/streaming/` | 场景专题 | 流媒体机场、Netflix/YouTube 机场 | 4K 流媒体机场 | index, follow |
| `/scenarios/multi-device/` | 场景专题 | 多设备机场 | 不限设备数机场 | index, follow |
| `/clash/` | Clash 专区 | Clash 机场订阅与兼容指南 | Mihomo 生态 | index, follow |
| `/clash/subscription/` | Clash 专题 | Clash 订阅格式与导入 | YAML 与 Base64 订阅 | index, follow |
| `/clash/compatibility/` | Clash 专题 | Clash 订阅兼容性 | 内核协议兼容矩阵 | index, follow |
| `/clash/clients/` | Clash 专题 | Clash Verge Rev / Mihomo / FlClash 客户端 | 现代化 Clash 客户端 | index, follow |
| `/clash/troubleshooting/` | Clash 专题 | Clash 订阅为什么无法使用 | 订阅报错排查 | index, follow |
| `/guides/` | 指南中心 | 机场选购指南 | 机场消费知识 | index, follow |
| `/guides/beginner/` | 指南 | 新手如何选择机场服务 | 机场入门避坑 | index, follow |
| `/guides/airport-pricing/` | 指南 | 机场价格为什么不同 | 机场定价机制 | index, follow |
| `/guides/traffic-calculation/` | 指南 | 机场流量如何计算 | 流量倍率与消耗 | index, follow |
| `/guides/airport-lines/` | 指南 | IEPL、IPLC 与 BGP 中转区别 | 机场线路类型 | index, follow |
| `/guides/selection-method/` | 指南 | 机场套餐怎么选 | 机场性价比比较方法 | index, follow |
| `/tools/` | 工具中心 | 机场选型工具 | 消费决策计算器 | index, follow |
| `/tools/budget-calculator/` | 交互工具 | 机场预算计算器 | 按预算筛套餐 | index, follow |
| `/tools/traffic-calculator/` | 交互工具 | 机场流量计算器 | 月度流量估算 | index, follow |
| `/tools/plan-comparison/` | 交互工具 | 机场套餐比较工具 | 多套餐并排对比 | index, follow |
| `/articles/` & `/articles/[slug]/` | 知识文章 | 具体问题词与长尾词 | 消费决策/教程/对比 | index, follow |
| `/about/`, `/editorial-policy/`, `/disclosure/`, `/privacy/`, `/contact/`, `/sitemap/` | 政策与信任 | 品牌信息与网站地图 | 编辑政策、推广披露 | index, follow |
