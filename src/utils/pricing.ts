import type { BundlePlan, BundleProduct } from '../types/bundle';

export function formatCurrency(amount: number): string {
  return `$${amount.toFixed(2)}`;
}

export function getProductReviewPrices(
  product: BundleProduct,
  quantity: number,
): { currentTotal: number; compareAtTotal?: number } {
  if (quantity <= 0) {
    return { currentTotal: 0 };
  }

  if (product.isFree) {
    return {
      currentTotal: 0,
      compareAtTotal: product.compareAtUnitPrice
        ? product.compareAtUnitPrice * quantity
        : undefined,
    };
  }

  const effectiveUnitPrice =
    quantity >= 2 && product.bundleUnitPrice !== undefined
      ? product.bundleUnitPrice
      : product.unitPrice;

  const effectiveCompareAtUnitPrice =
    quantity >= 2 && product.bundleCompareAtUnitPrice !== undefined
      ? product.bundleCompareAtUnitPrice
      : product.compareAtUnitPrice;

  return {
    currentTotal: Number((effectiveUnitPrice * quantity).toFixed(2)),
    compareAtTotal:
      effectiveCompareAtUnitPrice !== undefined
        ? Number((effectiveCompareAtUnitPrice * quantity).toFixed(2))
        : undefined,
  };
}

export function calculateBundleTotals(
  products: BundleProduct[],
  quantities: Record<string, number>,
  selectedPlan: BundlePlan | null,
): {
  total: number;
  compareAtTotal: number;
  savings: number;
  monthlyEstimate: number;
} {
  let productTotal = 0;
  let productCompareAtTotal = 0;

  for (const product of products) {
    const qty = quantities[product.id] ?? 0;
    if (qty <= 0) continue;

    const { currentTotal, compareAtTotal } = getProductReviewPrices(product, qty);
    productTotal += currentTotal;
    productCompareAtTotal += compareAtTotal ?? currentTotal;
  }

  const planCurrent = selectedPlan ? selectedPlan.monthlyPrice : 0;
  const planCompareAt = selectedPlan ? selectedPlan.compareAtMonthlyPrice : 0;

  const total = Number((productTotal + planCurrent).toFixed(2));
  const compareAtTotal = Number((productCompareAtTotal + planCompareAt).toFixed(2));
  const savings = Number(Math.max(0, compareAtTotal - total).toFixed(2));

  // Matches the ~10-month installment ratio shown in the design ($187.89 -> $19.19/mo)
  const monthlyEstimate = total > 0 ? Number((total * 0.102134).toFixed(2)) : 0;

  return {
    total,
    compareAtTotal,
    savings,
    monthlyEstimate,
  };
}
