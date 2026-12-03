/**
 * 资料来源与核验记录数据库
 */

export type SourceCategory =
  | 'official'
  | 'third_party_public'
  | 'editorial_observation'
  | 'hands_on_test'
  | 'user_feedback'
  | 'unverified';

export const SOURCE_CATEGORY_LABEL: Record<SourceCategory, string> = {
  official: '品牌官方资料',
  third_party_public: '站长实录与公开资料',
  editorial_observation: '本站独立观察',
  hands_on_test: '本站实际测试',
  user_feedback: '用户反馈',
  unverified: '待验证资料',
};

export interface BrandSourceRecord {
  id: string;
  brandId: string;
  category: SourceCategory;
  summary: string;
  referenceNote: string;
  checkedAt: string;
  conflictNote?: string;
}

export const BRAND_SOURCES: BrandSourceRecord[] = [
  {
    id: 'src-guangnianti-2026',
    brandId: 'guangnianti',
    category: 'third_party_public',
    summary: '实录入门月付档位折前 ¥18/月、含 120GB 月流量，专属优惠码 GNT80。单位流量折前 ¥15/100GB，为当前 6 款收录品牌中最优。',
    referenceNote: '站长实录套餐信息与合作入口（2026-12-03 核对）',
    checkedAt: '2026-12-03',
    conflictNote: '实际折后实付价请在结算页输入优惠码 GNT80 后以官网实时显示为准。',
  },
  {
    id: 'src-jilianyun-2026',
    brandId: 'jilianyun',
    category: 'third_party_public',
    summary: '实录入门月付档位折前 ¥18/月、含 100GB 月流量，专属优惠码 JLY888。单位流量折前 ¥18/100GB，位列综合榜第 2 名。',
    referenceNote: '站长实录套餐信息与合作入口（2026-12-03 核对）',
    checkedAt: '2026-12-03',
    conflictNote: '优惠码 JLY888 实际折扣幅度以结账页为准。',
  },
  {
    id: 'src-kuaili-2026',
    brandId: 'kuaili',
    category: 'third_party_public',
    summary: '实录入门月付档位折前 ¥15/月、含 50GB 月流量，专属优惠码 kl888。绝对月费门槛低，适合轻度用户，位列综合榜第 3 名。',
    referenceNote: '站长实录套餐信息与合作入口（2026-12-03 核对）',
    checkedAt: '2026-12-03',
    conflictNote: '优惠码 kl888 实际折后价以官网结账页为准。',
  },
  {
    id: 'src-sujie-2026',
    brandId: 'sujie',
    category: 'third_party_public',
    summary: '实录入门月付档位折前 ¥15/月、含 50GB 月流量，专属优惠码 sujie888。与快狸同属 15 元轻度入门档，位列综合榜第 4 名。',
    referenceNote: '站长实录套餐信息与合作入口（2026-12-03 核对）',
    checkedAt: '2026-12-03',
    conflictNote: '优惠码 sujie888 实际折后价以官网结账页为准。',
  },
  {
    id: 'src-bianyuan-2026',
    brandId: 'bianyuan',
    category: 'third_party_public',
    summary: '实录入门月付档位折前 ¥25/月、含 100GB 月流量，专属优惠码 xk808。折前起步价高于 18 元档两款，位列综合榜第 5 名。',
    referenceNote: '站长实录套餐信息与合作入口（2026-12-03 核对）',
    checkedAt: '2026-12-03',
    conflictNote: '使用优惠码 xk808 后实付将低于折前 25 元，下单前请以结算页为准。',
  },
  {
    id: 'src-kexinyun-2026',
    brandId: 'kexinyun',
    category: 'third_party_public',
    summary: '实录入门月付档位折前 ¥15/月、含 60GB 月流量，专属优惠码 kxy80。低预算 15 元档提供 60GB 流量，位列综合榜第 6 名。',
    referenceNote: '站长实录套餐信息与合作入口（2026-12-03 核对）',
    checkedAt: '2026-12-03',
    conflictNote: '使用优惠码 kxy80 后实际折后价请以结账页实时显示为准。',
  },
];

export function getSourcesByBrand(brandId: string): BrandSourceRecord[] {
  return BRAND_SOURCES.filter((s) => s.brandId === brandId);
}
