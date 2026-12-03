/**
 * CLASHTIZI.TOP 全站核心配置与统一推广管理
 */

export interface PromotionConfig {
  brandSlug: string;
  brandName: string;
  affiliateUrl: string | null;
  couponCode: string;
  status: 'verified' | 'pending_link';
  disclosureLabel: string;
  disclosureText: string;
  placements: {
    homeEditorialPick: boolean;
    brandDetailBanner: boolean;
    sidebarRecommendation: boolean;
  };
  affectsObjectiveRanking: false;
}

export const SITE_CONFIG = {
  domain: 'clashtizi.top',
  url: 'https://clashtizi.top',
  brandEn: 'CLASHTIZI TOP',
  brandZh: 'Clash 梯子优选',
  tagline: '面向中文用户的机场品牌数据库、套餐价格分析与 Clash 消费决策平台',
  description:
    'Clash 梯子优选（clashtizi.top）提供结构化机场品牌档案、光年梯/极连云/快狸/速界/边缘节点/可信云套餐价格对比、优惠码汇总及 Clash 客户端兼容性指南。',
  language: 'zh-CN',
  locale: 'zh_CN',
  lastUpdated: '2026-12-03',
  contactEmail: 'editorial@clashtizi.top',
  githubRepo: 'https://github.com/rayluna147-cmd/clashtizi.top',
  primaryPromotion: {
    brandSlug: 'guangnianti',
    brandName: '光年梯',
    affiliateUrl: 'https://gnt001.gntvipaff.cc/#/?code=FRrxGbbY',
    couponCode: 'GNT80',
    status: 'verified',
    disclosureLabel: '含推广链接 · 附专属优惠码',
    disclosureText:
      '本站收录的 6 家品牌跳转入口包含合作推广链接（下单时可使用对应专属优惠码）。所有折前价格、月流量与每 100GB 单位成本均按实录数据透明计算，排名依据已在各评测中写明。',
    placements: {
      homeEditorialPick: true,
      brandDetailBanner: true,
      sidebarRecommendation: true,
    },
    affectsObjectiveRanking: false,
  } satisfies PromotionConfig,
} as const;

export interface NavItem {
  label: string;
  href: string;
  children?: { label: string; href: string; desc?: string }[];
}

export const PRIMARY_NAV: NavItem[] = [
  { label: '首页', href: '/' },
  {
    label: '机场推荐',
    href: '/recommend/',
    children: [
      { label: '推荐总览', href: '/recommend/' },
      { label: '性价比机场', href: '/recommend/value/' },
      { label: '便宜机场推荐', href: '/recommend/cheap/' },
      { label: '稳定专线机场', href: '/recommend/stable/' },
      { label: '新手入门推荐', href: '/recommend/beginner/' },
    ],
  },
  {
    label: '排行榜',
    href: '/ranking/',
    children: [
      { label: '综合排行榜', href: '/ranking/' },
      { label: '月付机场榜', href: '/ranking/monthly/' },
      { label: '年付机场榜', href: '/ranking/yearly/' },
      { label: '一次性不限时榜', href: '/ranking/lifetime/' },
      { label: '大流量机场榜', href: '/ranking/high-traffic/' },
    ],
  },
  {
    label: '预算选型',
    href: '/budget/',
    children: [
      { label: '预算选型中心', href: '/budget/' },
      { label: '10 元以内机场', href: '/budget/under-10/' },
      { label: '20 元以内机场', href: '/budget/under-20/' },
      { label: '30 元以内机场', href: '/budget/under-30/' },
      { label: '50 元以内机场', href: '/budget/under-50/' },
      { label: '按流量档位选型', href: '/traffic/' },
      { label: '预算选型计算器', href: '/tools/budget-calculator/' },
    ],
  },
  { label: '品牌数据库', href: '/brands/' },
  { label: '深度评测', href: '/reviews/' },
  {
    label: '套餐对比',
    href: '/compare/',
    children: [
      { label: '热门套餐对比', href: '/compare/' },
      { label: '交互式套餐比较器', href: '/tools/plan-comparison/' },
      { label: '流量需求计算器', href: '/tools/traffic-calculator/' },
      { label: '按使用场景选择', href: '/scenarios/' },
    ],
  },
  {
    label: 'Clash 专区',
    href: '/clash/',
    children: [
      { label: 'Clash 知识总览', href: '/clash/' },
      { label: '订阅格式与导入', href: '/clash/subscription/' },
      { label: '客户端兼容矩阵', href: '/clash/compatibility/' },
      { label: '主流客户端指南', href: '/clash/clients/' },
      { label: '订阅故障排查', href: '/clash/troubleshooting/' },
    ],
  },
  {
    label: '选购指南',
    href: '/guides/',
    children: [
      { label: '选购指南中心', href: '/guides/' },
      { label: '新手选购方法', href: '/guides/beginner/' },
      { label: '机场价格解析', href: '/guides/airport-pricing/' },
      { label: '流量消耗与计算', href: '/guides/traffic-calculation/' },
      { label: '线路类型详解', href: '/guides/airport-lines/' },
      { label: '系统选型方法论', href: '/guides/selection-method/' },
    ],
  },
  { label: '知识文章', href: '/articles/' },
];
