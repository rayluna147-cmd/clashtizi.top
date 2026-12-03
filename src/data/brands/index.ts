/**
 * CLASHTIZI.TOP 品牌数据库（按指定综合排名 1–6 严格排序）
 * 第 1 名：光年梯 | 第 2 名：极连云 | 第 3 名：快狸 | 第 4 名：速界 | 第 5 名：边缘节点 | 第 6 名：可信云
 */

import type { SourceCategory } from '../brand-sources';

export type LineType = 'IEPL专线' | 'IPLC专线' | 'BGP中转' | 'CN2 GIA直连' | '混合中转/专线' | '待核验';

export interface ClientSupport {
  clashVergeRev: '原生支持' | '需订阅转换' | '待核验';
  mihomo: '原生支持' | '需订阅转换' | '待核验';
  flClash: '原生支持' | '需订阅转换' | '待核验';
  others: string[];
  protocols: string[];
}

export interface BrandRecord {
  id: string;
  slug: string;
  rank: number;
  rankReason: string;
  name: string;
  englishName: string;
  monogram: string;
  summary: string;
  positioning: string;
  officialDomainNote: string;
  registerUrl: string;
  affiliateUrl: string;
  couponCode: string;
  isSponsored: boolean;
  foundedNote: string;
  updatedAt: string;
  dataSource: SourceCategory;
  verificationStatus: '已核验实录套餐' | '部分字段待核验' | '持续跟踪中';
  stabilityEvidence: '公开口碑参考（暂无本站独立实测）' | '待验证';
  lineInfo: {
    primaryType: LineType;
    regions: string[];
    characteristics: string;
    sourceNote: string;
  };
  clients: ClientSupport;
  scenarios: ('ai' | 'streaming' | 'multi-device' | 'backup' | 'beginner' | 'budget')[];
  editorial: {
    pros: string[];
    limitations: string[];
    suitableFor: string[];
    priceAnalysis: string;
    trafficAnalysis: string;
  };
  hasReview: boolean;
  reviewSlug: string;
}

export const BRANDS: BrandRecord[] = [
  {
    id: 'guangnianti',
    slug: 'guangnianti',
    rank: 1,
    rankReason: '折前 ¥18/月 给到 120GB 月流量（每 100GB 仅 ¥15.00），在 6 家收录品牌里单位流量成本最低、月流量最充裕，叠优惠码 GNT80 后性价比优势最直接，综合排第 1。',
    name: '光年梯',
    englishName: 'GuangNianTi',
    monogram: '光年',
    summary: '综合排名第 1：折前 ¥18/月 含 120GB 流量，每 100GB 折前仅 ¥15，叠加优惠码 GNT80 后单月主力性价比在 6 家中最均衡。',
    positioning: '综合第 1 · 性价比主力首选',
    officialDomainNote: '已核验专属直达入口，支持注册后直接选购月付档位',
    registerUrl: 'https://gnt001.gntvipaff.cc/#/?code=FRrxGbbY',
    affiliateUrl: 'https://gnt001.gntvipaff.cc/#/?code=FRrxGbbY',
    couponCode: 'GNT80',
    isSponsored: true,
    foundedNote: '2026 年实录核验在营品牌',
    updatedAt: '2026-12-03',
    dataSource: 'third_party_public',
    verificationStatus: '已核验实录套餐',
    stabilityEvidence: '公开口碑参考（暂无本站独立实测）',
    lineInfo: {
      primaryType: '混合中转/专线',
      regions: ['香港', '日本', '新加坡', '台湾', '美国'],
      characteristics: '常规多地区节点配置，适合日常办公、AI 工具访问与 1080P 流媒体观看（具体线路拓扑以官网实时面板为准）。',
      sourceNote: '站长实录套餐资料，晚高峰表现建议先月付在本地运营商实测',
    },
    clients: {
      clashVergeRev: '原生支持',
      mihomo: '原生支持',
      flClash: '原生支持',
      others: ['Shadowrocket', 'Stash', 'v2rayN'],
      protocols: ['Clash / Mihomo 标准订阅（具体协议以实际下发为准）'],
    },
    scenarios: ['ai', 'streaming', 'multi-device', 'beginner', 'budget'],
    editorial: {
      pros: [
        '6 款里唯一在 18 元档把月流量做到 120GB 的品牌，折前每 100GB 只要 ¥15.00。',
        '叠加专属优惠码 GNT80 后，首次月付试错成本进一步降低。',
        '120GB 流量足够应付日常办公 + AI 对话 + 适量 1080P 视频，不用整天盯着流量条算计。',
      ],
      limitations: [
        '属于高性价比主力档，若每天长时间看 4K 视频或挂大文件下载，120GB 仍需按需升级更高档位。',
        '具体节点倍率与设备上限以官网实时结算页条款为准。',
      ],
      suitableFor: [
        '预算控制在 20 元以内、想一步到位找个顺手主力的个人用户',
        '既要用 ChatGPT/Claude/Gemini 查资料，平时又会刷 YouTube 的用户',
      ],
      priceAnalysis: '折前 ¥18/月、120GB，每 100GB 成本 ¥15.00，比同价位 100GB 档多出 20% 流量余量，叠加优惠码 GNT80 后实付更低。',
      trafficAnalysis: '120GB 按 1x 常规节点估算，扣除日常网页与 AI 消耗后，还能支撑约 40–50 小时 1080P 视频。',
    },
    hasReview: true,
    reviewSlug: 'guangnianti-review',
  },
  {
    id: 'jilianyun',
    slug: 'jilianyun',
    rank: 2,
    rankReason: '折前 ¥18/月 含 100GB 月流量（每 100GB ¥18.00），紧贴 20 元以内主力甜点区，叠加优惠码 JLY888 后实付很香；仅因同价位流量比光年梯少 20GB，综合排第 2。',
    name: '极连云',
    englishName: 'JiLianYun',
    monogram: '极连',
    summary: '综合排名第 2：折前 ¥18/月 含 100GB 流量，优惠码 JLY888。单位流量成本仅次于光年梯，是非常稳妥的同价位主力备选。',
    positioning: '综合第 2 · 18 元百 G 主力',
    officialDomainNote: '已核验专属直达入口，结账时可填写优惠码 JLY888',
    registerUrl: 'https://haozevpn02.jlyvipaff.com/#/?code=6aTAi9bW',
    affiliateUrl: 'https://haozevpn02.jlyvipaff.com/#/?code=6aTAi9bW',
    couponCode: 'JLY888',
    isSponsored: true,
    foundedNote: '2026 年实录核验在营品牌',
    updatedAt: '2026-12-03',
    dataSource: 'third_party_public',
    verificationStatus: '已核验实录套餐',
    stabilityEvidence: '公开口碑参考（暂无本站独立实测）',
    lineInfo: {
      primaryType: '混合中转/专线',
      regions: ['香港', '日本', '新加坡', '台湾', '美国'],
      characteristics: '面向个人主力日常与 AI/影音需求（具体节点列表与线路架构以官网面板实时展示为准）。',
      sourceNote: '站长实录套餐资料，建议月付测试所在地区运营商晚高峰体验',
    },
    clients: {
      clashVergeRev: '原生支持',
      mihomo: '原生支持',
      flClash: '原生支持',
      others: ['Shadowrocket', 'Stash', 'v2rayN'],
      protocols: ['Clash / Mihomo 标准订阅'],
    },
    scenarios: ['ai', 'streaming', 'beginner', 'budget'],
    editorial: {
      pros: [
        '18 元给 100GB，折前每 100GB 成本 ¥18.00，在 6 款中稳居第二梯队最前排。',
        '支持优惠码 JLY888，适合作为光年梯的同价位横向对照或第二主力。',
        '100GB 是单人日常最经典的“不浪费也不捉襟见肘”档位。',
      ],
      limitations: [
        '同为折前 ¥18/月，月流量比第 1 名光年梯少 20GB。',
        '重度 4K 影音用户需关注更高流量套餐。',
      ],
      suitableFor: [
        '月耗流量在 60–100GB 之间、追求 20 元以内均衡主力体验的用户',
        '想配“两家 18 元档互为备份”的理性用户',
      ],
      priceAnalysis: '折前 ¥18/100GB，单价清晰好算，配合 JLY888 优惠码实付门槛进一步下探。',
      trafficAnalysis: '100GB 足够日常查资料、代码同步、AI 对话加每天约 1 小时 1080P 视频。',
    },
    hasReview: true,
    reviewSlug: 'jilianyun-review',
  },
  {
    id: 'kuaili',
    slug: 'kuaili',
    rank: 3,
    rankReason: '折前 ¥15/月 含 50GB 月流量（配优惠码 kl888），把单月绝对支出压到最低入门线，适合轻度办公与学生党低成本试水，综合排第 3。',
    name: '快狸',
    englishName: 'KuaiLi',
    monogram: '快狸',
    summary: '综合排名第 3：折前 ¥15/月 含 50GB 流量，优惠码 kl888。入门绝对支出低，适合轻度上网、查资料与低预算尝鲜。',
    positioning: '综合第 3 · 15 元轻度入门',
    officialDomainNote: '已核验专属直达入口，结账时可填写优惠码 kl888',
    registerUrl: 'https://aolaiyun01.kuailiaff.com/#/?code=AFR8PsiY',
    affiliateUrl: 'https://aolaiyun01.kuailiaff.com/#/?code=AFR8PsiY',
    couponCode: 'kl888',
    isSponsored: true,
    foundedNote: '2026 年实录核验在营品牌',
    updatedAt: '2026-12-03',
    dataSource: 'third_party_public',
    verificationStatus: '已核验实录套餐',
    stabilityEvidence: '公开口碑参考（暂无本站独立实测）',
    lineInfo: {
      primaryType: 'BGP中转',
      regions: ['香港', '日本', '新加坡', '美国', '台湾'],
      characteristics: '定位轻度日常浏览与低门槛月付体验（具体线路详情以官网实时公告为准）。',
      sourceNote: '站长实录套餐资料',
    },
    clients: {
      clashVergeRev: '原生支持',
      mihomo: '原生支持',
      flClash: '原生支持',
      others: ['Shadowrocket', 'v2rayN'],
      protocols: ['Clash / Mihomo 标准订阅'],
    },
    scenarios: ['budget', 'beginner', 'backup', 'ai'],
    editorial: {
      pros: [
        '折前 ¥15/月 加上优惠码 kl888，单月绝对支出非常轻，新手试错毫无心理负担。',
        '对只刷网页、看文档、聊 AI、不怎么看高清视频的轻度用户，50GB 刚好够用不浪费。',
      ],
      limitations: [
        '按每 100GB 折算（¥30/100GB），单位流量单价高于 18 元的百 G 档。',
        '50GB 不适合高频看 1080P/4K 视频，看视频多的用户加 3 元买前两名更划算。',
      ],
      suitableFor: [
        '每月流量消耗在 20–45GB 以内的轻度查询、学生党或纯文字 AI 用户',
        '预算卡死在 15 元以内、想先低价体验月付的新手',
      ],
      priceAnalysis: '赢在“绝对月费低”而不是“单 GB 便宜”。如果你压根用不完 50GB，选 15 元档能直接省下闲置预算。',
      trafficAnalysis: '50GB 对应纯文字和 AI 对话非常充裕，但如果每天看 1 小时 1080P 视频会在月底见底。',
    },
    hasReview: true,
    reviewSlug: 'kuaili-review',
  },
  {
    id: 'sujie',
    slug: 'sujie',
    rank: 4,
    rankReason: '折前 ¥15/月 含 50GB 月流量（优惠码 sujie888），与快狸同属 15 元轻度入门梯队，适合作为低门槛备选或备用月付线，综合排第 4。',
    name: '速界',
    englishName: 'SuJie / SpeedWorld',
    monogram: '速界',
    summary: '综合排名第 4：折前 ¥15/月 含 50GB 流量，优惠码 sujie888。低门槛轻度月付方案，适合作为 15 元档的备选或备用线路。',
    positioning: '综合第 4 · 15 元轻度备选',
    officialDomainNote: '已核验专属直达入口，结账时可填写优惠码 sujie888',
    registerUrl: 'https://pygllc.speedworldaff.cc/#/?code=7s0EsI7w',
    affiliateUrl: 'https://pygllc.speedworldaff.cc/#/?code=7s0EsI7w',
    couponCode: 'sujie888',
    isSponsored: true,
    foundedNote: '2026 年实录核验在营品牌',
    updatedAt: '2026-12-03',
    dataSource: 'third_party_public',
    verificationStatus: '已核验实录套餐',
    stabilityEvidence: '公开口碑参考（暂无本站独立实测）',
    lineInfo: {
      primaryType: 'BGP中转',
      regions: ['香港', '日本', '新加坡', '美国', '台湾'],
      characteristics: '定位 15 元级平价月付入口，满足轻度办公、文档检索与备用切换需求。',
      sourceNote: '站长实录套餐资料',
    },
    clients: {
      clashVergeRev: '原生支持',
      mihomo: '原生支持',
      flClash: '原生支持',
      others: ['Shadowrocket', 'v2rayN'],
      protocols: ['Clash / Mihomo 标准订阅'],
    },
    scenarios: ['budget', 'beginner', 'backup'],
    editorial: {
      pros: [
        '同样是 ¥15/月 折前低门槛，配合优惠码 sujie888 实付轻松。',
        '适合和快狸放在同一预算段横向对比，或作为主力之外的低价月付备份。',
      ],
      limitations: [
        '50GB 流量上限偏轻度，折前单价 ¥30/100GB，不适合视频重度用户。',
        '加 3 元即可升级到光年梯（120GB）或极连云（100GB），流量翻倍。',
      ],
      suitableFor: [
        '轻度上网用户或需要一条 15 元以内备用月付线路的人',
      ],
      priceAnalysis: '和快狸完全同档定价（¥15/50GB），核心价值是控制单月最低支出，适合轻量刚需。',
      trafficAnalysis: '50GB 建议配合 Clash 规则模式（Rule），避免国内流量误走代理。',
    },
    hasReview: true,
    reviewSlug: 'sujie-review',
  },
  {
    id: 'bianyuan',
    slug: 'bianyuan',
    rank: 5,
    rankReason: '折前 ¥25/月 含 100GB 月流量（每 100GB ¥25.00，优惠码 xk808）。流量够用但折前起步价比同为 100GB+ 的光年梯、极连云贵了 7 元/月，性价比靠后，综合排第 5。',
    name: '边缘节点',
    englishName: 'EdgeNova',
    monogram: '边缘',
    summary: '综合排名第 5：折前 ¥25/月 含 100GB 流量，优惠码 xk808。月流量达标但折前门槛在 6 家中最高，适合叠加折扣后作为百 G 备选。',
    positioning: '综合第 5 · 25 元百 G 档',
    officialDomainNote: '已核验专属直达入口，结账时可填写优惠码 xk808',
    registerUrl: 'https://wep.edgenovaaff.com/#/?code=4wmwcLDL',
    affiliateUrl: 'https://wep.edgenovaaff.com/#/?code=4wmwcLDL',
    couponCode: 'xk808',
    isSponsored: true,
    foundedNote: '2026 年实录核验在营品牌',
    updatedAt: '2026-12-03',
    dataSource: 'third_party_public',
    verificationStatus: '已核验实录套餐',
    stabilityEvidence: '公开口碑参考（暂无本站独立实测）',
    lineInfo: {
      primaryType: 'IEPL专线',
      regions: ['香港', '日本', '新加坡', '台湾', '美国'],
      characteristics: '定位 25 元档中端百 G 月付，具体线路与节点倍率以官网实时面板为准。',
      sourceNote: '站长实录套餐资料',
    },
    clients: {
      clashVergeRev: '原生支持',
      mihomo: '原生支持',
      flClash: '原生支持',
      others: ['Shadowrocket', 'Stash', 'v2rayN'],
      protocols: ['Clash / Mihomo 标准订阅'],
    },
    scenarios: ['ai', 'streaming', 'multi-device'],
    editorial: {
      pros: [
        '单月 100GB 流量能够满足大多数主力日常需求，不会像 50GB 档那样捉襟见肘。',
        '支持优惠码 xk808，实际结算价低于折前 25 元。',
      ],
      limitations: [
        '折前 ¥25/100GB 的价格放在本次 6 家对比里明显偏高：比极连云（¥18/100GB）贵 7 元，比光年梯（¥18/120GB）不仅贵 7 元还少 20GB。',
        '预算敏感型用户很难优先选它，更多用于多梯轮换或特定地区体验。',
      ],
      suitableFor: [
        '预算在 25 元左右、愿意用优惠码 xk808 额外多试一家百 G 档位服务的用户',
      ],
      priceAnalysis: '25 元起步在 6 家中最高，这也是它排在第 5 名的最直接原因——不是 100GB 不够用，而是同流量档位前面两家便宜了将近 28%。',
      trafficAnalysis: '100GB 月流量适合主力日常、AI 办公加常规 1080P 流媒体。',
    },
    hasReview: true,
    reviewSlug: 'bianyuan-review',
  },
  {
    id: 'kexinyun',
    slug: 'kexinyun',
    rank: 6,
    rankReason: '折前 ¥15/月 含 60GB 月流量（每 100GB ¥25.00，优惠码 kxy80）。在 15 元档里比 50GB 多 10GB 余量，但绝对流量仍偏小、综合顺位列第 6，适合低预算轻度用户或备用。',
    name: '可信云',
    englishName: 'KeXinYun / Kosing',
    monogram: '可信',
    summary: '综合排名第 6：折前 ¥15/月 含 60GB 流量，优惠码 kxy80。15 元档提供 60GB 流量，适合轻度查资料与小额备用。',
    positioning: '综合第 6 · 15 元 60G 轻量档',
    officialDomainNote: '已核验专属直达入口，结账时可填写优惠码 kxy80',
    registerUrl: 'https://everett7623.kosingaff.com//#/?code=4PQnpXx6',
    affiliateUrl: 'https://everett7623.kosingaff.com//#/?code=4PQnpXx6',
    couponCode: 'kxy80',
    isSponsored: true,
    foundedNote: '2026 年实录核验在营品牌',
    updatedAt: '2026-12-03',
    dataSource: 'third_party_public',
    verificationStatus: '已核验实录套餐',
    stabilityEvidence: '公开口碑参考（暂无本站独立实测）',
    lineInfo: {
      primaryType: 'BGP中转',
      regions: ['香港', '日本', '新加坡', '美国', '台湾'],
      characteristics: '定位 15 元级轻量月付方案，满足日常文档查阅、基础 AI 对话与备用线路需求。',
      sourceNote: '站长实录套餐资料',
    },
    clients: {
      clashVergeRev: '原生支持',
      mihomo: '原生支持',
      flClash: '原生支持',
      others: ['Shadowrocket', 'v2rayN'],
      protocols: ['Clash / Mihomo 标准订阅'],
    },
    scenarios: ['budget', 'beginner', 'backup'],
    editorial: {
      pros: [
        '折前 ¥15/月 就能拿到 60GB，在 15 元价位里比 50GB 档多出 10GB 缓冲空间，叠优惠码 kxy80 后实付更低。',
        '每 100GB 折前 ¥25.00，单位成本略优于 15 元 50GB 档。',
      ],
      limitations: [
        '60GB 月流量对视频用户依然偏紧，而只要多加 3 元就能上 120GB 的光年梯或 100GB 的极连云。',
        '在本次 6 家综合排序中位列第 6，更适合作为低预算补充选项。',
      ],
      suitableFor: [
        '预算严格锁在 15 元内、又希望比 50GB 多留一点流量余量的轻度用户',
      ],
      priceAnalysis: '¥15/60GB 的性价比卡在“比 50G 档多 10G，但离 18 元百 G 档只差 3 块钱”的微妙位置。',
      trafficAnalysis: '60GB 足够应付文字办公、查资料、日常 AI 对话和少量 1080P 视频。',
    },
    hasReview: true,
    reviewSlug: 'kexinyun-review',
  },
];

export function getBrandBySlug(slug: string): BrandRecord | undefined {
  return BRANDS.find((b) => b.slug === slug);
}

export function getBrandById(id: string): BrandRecord | undefined {
  return BRANDS.find((b) => b.id === id);
}
