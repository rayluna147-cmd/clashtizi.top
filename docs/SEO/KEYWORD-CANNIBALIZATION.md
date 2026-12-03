# 关键词内耗（Cannibalization）治理规范

## 一、核心防内耗原则

1. **一意一页（One Intent, One Primary Page）**：
   - `Clash 机场推荐` / `梯子推荐` 归属 `/recommend/`；
   - `机场排行榜` 归属 `/ranking/`；
   - `10 元 / 20 元 / 30 元 / 50 元` 预算意图归属 `/budget/under-XX/`，不在 `/articles/` 重复撰写同标题榜单。
2. **禁止低价值程序化扩页**：不自动生成无实质数据支撑的城市词、空套餐词或重复品牌词页面。
3. **定期巡检**：每次新增文章前先检索 `docs/SEO/KEYWORD-MAPPING.md`，确认新文的目标主关键词不与现有专题重叠；构建后检查所有页面 `<title>` 与 `<h1>` 的唯一性。
