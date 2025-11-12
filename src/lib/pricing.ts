export type PricingRule = {
  marginPercent: number;        // e.g. 20 = +20%
  minProfitCents?: number | null;
  roundingStepCents?: number | null; // e.g. 100 = round to ₪1.00
};

export function computePriceCents(
  supplierCostCents: number,
  rule: PricingRule
): number {
  const margin = Math.max(0, rule.marginPercent || 0);
  let proposed = Math.round(supplierCostCents * (1 + margin / 100));

  if (rule.minProfitCents && proposed - supplierCostCents < rule.minProfitCents) {
    proposed = supplierCostCents + rule.minProfitCents;
  }

  if (rule.roundingStepCents && rule.roundingStepCents > 0) {
    const step = rule.roundingStepCents;
    proposed = Math.round(proposed / step) * step;
  }

  return Math.max(proposed, 0);
}

export function toSlug(s: string): string {
  return s
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)+/g, "");
}
