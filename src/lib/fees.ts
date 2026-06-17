// BAZUclothes 手数料設定（ローンチ期 / 通常期）
// Stripe の決済手数料は別途。ここはプラットフォーム手数料(application_fee)のみ。

export type FeeKind = "single" | "look" | "request" | "exchange";

export const LAUNCH_FEES: Record<FeeKind, number> = {
  single: 0.05,
  look: 0.06,
  request: 0.06,
  exchange: 0.03,
};

export const STANDARD_FEES: Record<FeeKind, number> = {
  single: 0.08,
  look: 0.08,
  request: 0.08,
  exchange: 0.05,
};

// 現在はローンチ期
export const CURRENT_FEES = LAUNCH_FEES;

export function platformFee(amountJpy: number, kind: FeeKind): number {
  return Math.round(amountJpy * CURRENT_FEES[kind]);
}

export function feeLabel(kind: FeeKind): string {
  const pct = Math.round(CURRENT_FEES[kind] * 100);
  return `${pct}%`;
}
