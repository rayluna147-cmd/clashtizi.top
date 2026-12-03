/**
 * 套餐计算与透明排行榜算法
 * 公式完全公开，严格区分周期重置套餐与一次性/不限时流量包。
 */

import { BRANDS, type BrandRecord } from '../data/brands';
import { PLANS, type PlanRecord, BILLING_CYCLE_LABELS } from '../data/plans';

export interface EnrichedPlan extends PlanRecord {
  brand: BrandRecord;
  cycleLabel: string;
  isOneTime: boolean;
  /** 周期套餐月均成本 = 套餐价格 / 对应月数；一次性套餐为 null */
  monthlyCost: number | null;
  /** 单位流量成本（元 / 100GB）：周期套餐 = (月均价格 / 每月流量) * 100；一次性套餐 = (总价 / 总流量) * 100 */
  costPer100GB: number | null;
  /** 展示用主流量数值（GB） */
  effectiveTrafficGB: number;
}

export function isOneTimeCycle(cycle: PlanRecord['billingCycle']): boolean {
  return cycle === 'one_time' || cycle === 'unlimited_time';
}

export function enrichPlan(plan: PlanRecord): EnrichedPlan | null {
  const brand = BRANDS.find((b) => b.id === plan.brandId);
  if (!brand) return null;

  const oneTime = isOneTimeCycle(plan.billingCycle);
  const monthlyCost =
    !oneTime && plan.cycleMonths && plan.cycleMonths > 0
      ? Number((plan.price / plan.cycleMonths).toFixed(2))
      : null;

  let costPer100GB: number | null = null;
  if (!oneTime && monthlyCost !== null && plan.monthlyTraffic && plan.monthlyTraffic > 0) {
    costPer100GB = Number(((monthlyCost / plan.monthlyTraffic) * 100).toFixed(2));
  } else if (oneTime && plan.totalTraffic && plan.totalTraffic > 0) {
    costPer100GB = Number(((plan.price / plan.totalTraffic) * 100).toFixed(2));
  }

  return {
    ...plan,
    brand,
    cycleLabel: BILLING_CYCLE_LABELS[plan.billingCycle],
    isOneTime: oneTime,
    monthlyCost,
    costPer100GB,
    effectiveTrafficGB: oneTime ? (plan.totalTraffic ?? 0) : (plan.monthlyTraffic ?? 0),
  };
}

export function getAllEnrichedPlans(): EnrichedPlan[] {
  return PLANS.map(enrichPlan).filter((p): p is EnrichedPlan => p !== null);
}

export function getBrandMinMonthlyPrice(brandId: string): number | null {
  const brandPlans = getAllEnrichedPlans().filter(
    (p) => p.brandId === brandId && !p.isOneTime && p.monthlyCost !== null
  );
  if (brandPlans.length === 0) return null;
  return Math.min(...brandPlans.map((p) => p.monthlyCost!));
}

export function getBrandLowestPlan(brandId: string): EnrichedPlan | null {
  const brandPlans = getAllEnrichedPlans().filter((p) => p.brandId === brandId);
  if (brandPlans.length === 0) return null;
  return brandPlans.sort((a, b) => (a.monthlyCost ?? a.price) - (b.monthlyCost ?? b.price))[0];
}

export function formatYuan(val: number | null): string {
  if (val === null || Number.isNaN(val)) return '—';
  return `¥${val.toFixed(2).replace(/\.00$/, '')}`;
}

export function formatTraffic(plan: Pick<EnrichedPlan, 'isOneTime' | 'monthlyTraffic' | 'totalTraffic'>): string {
  if (plan.isOneTime) {
    const gb = plan.totalTraffic ?? 0;
    return gb >= 1000 ? `${(gb / 1000).toFixed(gb % 1000 === 0 ? 0 : 1)}TB 总量` : `${gb}GB 总量`;
  }
  const gb = plan.monthlyTraffic ?? 0;
  return gb >= 1000 ? `${(gb / 1000).toFixed(gb % 1000 === 0 ? 0 : 1)}TB / 月` : `${gb}GB / 月`;
}

/**
 * 透明数据完整度评估（基于客观字段，不虚构评分，不因推广加分）
 */
export function getBrandTransparencySummary(brand: BrandRecord) {
  const plans = getAllEnrichedPlans().filter((p) => p.brandId === brand.id);
  const nativeClashCount = [
    brand.clients.clashVergeRev,
    brand.clients.mihomo,
    brand.clients.flClash,
  ].filter((v) => v === '原生支持').length;

  const hasMonthly = plans.some((p) => p.billingCycle === 'monthly');
  const hasOneTime = plans.some((p) => p.isOneTime);

  return {
    planCount: plans.length,
    nativeClashLabel: `${nativeClashCount}/3 核心客户端原生支持`,
    hasMonthly,
    hasOneTime,
    minMonthlyCost: getBrandMinMonthlyPrice(brand.id),
    bestUnitCost: plans.length
      ? Math.min(...plans.map((p) => p.costPer100GB ?? Infinity))
      : null,
  };
}
