/**
 * CLASHTIZI.TOP 统一套餐数据库（6 家实录品牌折前月付基准套餐）
 * 严格按用户实录数据：
 * 1. 光年梯：折前 ¥18/月 · 120GB · 优惠码 GNT80
 * 2. 极连云：折前 ¥18/月 · 100GB · 优惠码 JLY888
 * 3. 快狸：折前 ¥15/月 · 50GB · 优惠码 kl888
 * 4. 速界：折前 ¥15/月 · 50GB · 优惠码 sujie888
 * 5. 边缘节点：折前 ¥25/月 · 100GB · 优惠码 xk808
 * 6. 可信云：折前 ¥15/月 · 60GB · 优惠码 kxy80
 */

import type { SourceCategory } from '../brand-sources';

export type BillingCycle =
  | 'monthly'
  | 'quarterly'
  | 'semiannual'
  | 'yearly'
  | 'one_time'
  | 'unlimited_time';

export const BILLING_CYCLE_LABELS: Record<BillingCycle, string> = {
  monthly: '月付',
  quarterly: '季付',
  semiannual: '半年付',
  yearly: '年付',
  one_time: '一次性套餐',
  unlimited_time: '不限时流量包',
};

export interface PlanRecord {
  brandId: string;
  planId: string;
  planName: string;
  billingCycle: BillingCycle;
  /** 套餐打折前标价（人民币元） */
  price: number;
  cycleMonths: number | null;
  monthlyTraffic: number | null;
  totalTraffic: number | null;
  validity: string;
  deviceLimit: string;
  deviceLimitNum: number | null;
  features: string[];
  originalNote: string;
  couponNote: string;
  source: SourceCategory;
  updatedAt: string;
}

export const PLANS: PlanRecord[] = [
  {
    brandId: 'guangnianti',
    planId: 'gnt-monthly-120',
    planName: '光年梯 · 标准月付 120GB',
    billingCycle: 'monthly',
    price: 18,
    cycleMonths: 1,
    monthlyTraffic: 120,
    totalTraffic: null,
    validity: '30 天（按月重置）',
    deviceLimit: '以官网实时套餐说明为准',
    deviceLimitNum: null,
    features: ['综合第 1 名', '每 100GB 折前 ¥15.00', '优惠码 GNT80'],
    originalNote: '打折前 ¥18/月，含 120GB 月流量；下单输入优惠码 GNT80 可享折扣，实付以结算页为准。',
    couponNote: '专属优惠码：GNT80',
    source: 'third_party_public',
    updatedAt: '2026-12-03',
  },
  {
    brandId: 'jilianyun',
    planId: 'jly-monthly-100',
    planName: '极连云 · 标准月付 100GB',
    billingCycle: 'monthly',
    price: 18,
    cycleMonths: 1,
    monthlyTraffic: 100,
    totalTraffic: null,
    validity: '30 天（按月重置）',
    deviceLimit: '以官网实时套餐说明为准',
    deviceLimitNum: null,
    features: ['综合第 2 名', '每 100GB 折前 ¥18.00', '优惠码 JLY888'],
    originalNote: '打折前 ¥18/月，含 100GB 月流量；下单输入优惠码 JLY888 可享折扣，实付以结算页为准。',
    couponNote: '专属优惠码：JLY888',
    source: 'third_party_public',
    updatedAt: '2026-12-03',
  },
  {
    brandId: 'kuaili',
    planId: 'kl-monthly-50',
    planName: '快狸 · 轻量月付 50GB',
    billingCycle: 'monthly',
    price: 15,
    cycleMonths: 1,
    monthlyTraffic: 50,
    totalTraffic: null,
    validity: '30 天（按月重置）',
    deviceLimit: '以官网实时套餐说明为准',
    deviceLimitNum: null,
    features: ['综合第 3 名', '¥15 低门槛月付', '优惠码 kl888'],
    originalNote: '打折前 ¥15/月，含 50GB 月流量；下单输入优惠码 kl888 可享折扣，实付以结算页为准。',
    couponNote: '专属优惠码：kl888',
    source: 'third_party_public',
    updatedAt: '2026-12-03',
  },
  {
    brandId: 'sujie',
    planId: 'sj-monthly-50',
    planName: '速界 · 轻量月付 50GB',
    billingCycle: 'monthly',
    price: 15,
    cycleMonths: 1,
    monthlyTraffic: 50,
    totalTraffic: null,
    validity: '30 天（按月重置）',
    deviceLimit: '以官网实时套餐说明为准',
    deviceLimitNum: null,
    features: ['综合第 4 名', '¥15 低门槛月付', '优惠码 sujie888'],
    originalNote: '打折前 ¥15/月，含 50GB 月流量；下单输入优惠码 sujie888 可享折扣，实付以结算页为准。',
    couponNote: '专属优惠码：sujie888',
    source: 'third_party_public',
    updatedAt: '2026-12-03',
  },
  {
    brandId: 'bianyuan',
    planId: 'by-monthly-100',
    planName: '边缘节点 · 标准月付 100GB',
    billingCycle: 'monthly',
    price: 25,
    cycleMonths: 1,
    monthlyTraffic: 100,
    totalTraffic: null,
    validity: '30 天（按月重置）',
    deviceLimit: '以官网实时套餐说明为准',
    deviceLimitNum: null,
    features: ['综合第 5 名', '100GB 月流量', '优惠码 xk808'],
    originalNote: '打折前 ¥25/月，含 100GB 月流量；下单输入优惠码 xk808 可享折扣，实付以结算页为准。',
    couponNote: '专属优惠码：xk808',
    source: 'third_party_public',
    updatedAt: '2026-12-03',
  },
  {
    brandId: 'kexinyun',
    planId: 'kxy-monthly-60',
    planName: '可信云 · 轻量月付 60GB',
    billingCycle: 'monthly',
    price: 15,
    cycleMonths: 1,
    monthlyTraffic: 60,
    totalTraffic: null,
    validity: '30 天（按月重置）',
    deviceLimit: '以官网实时套餐说明为准',
    deviceLimitNum: null,
    features: ['综合第 6 名', '¥15 档 60GB', '优惠码 kxy80'],
    originalNote: '打折前 ¥15/月，含 60GB 月流量；下单输入优惠码 kxy80 可享折扣，实付以结算页为准。',
    couponNote: '专属优惠码：kxy80',
    source: 'third_party_public',
    updatedAt: '2026-12-03',
  },
];

export function getPlansByBrand(brandId: string): PlanRecord[] {
  return PLANS.filter((p) => p.brandId === brandId);
}
