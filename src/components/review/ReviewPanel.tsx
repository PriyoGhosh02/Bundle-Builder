import { ShieldCheck, Truck } from 'lucide-react';
import satisfactionBadgeImage from '../../assets/satisfaction-guarantee-100.png';
import { SHIPPING_COMPARE_AT_PRICE } from '../../data/bundleData';
import { useBundle } from '../../hooks/useBundle';
import type { ReviewCategory } from '../../types/bundle';
import { formatCurrency, getProductReviewPrices } from '../../utils/pricing';
import { getProductImageSrc } from '../../utils/product';
import { QuantityStepper } from '../common/QuantityStepper';
import { ProductThumbnail } from '../products/ProductThumbnail';

const CATEGORY_ORDER: ReviewCategory[] = ['CAMERAS', 'SENSORS', 'ACCESSORIES'];

function SatisfactionSeal() {
  return (
    <img
      src={satisfactionBadgeImage}
      alt="100% Wyze satisfaction guarantee"
      className="h-20 w-20 shrink-0 object-contain sm:h-22 sm:w-22"
    />
  );
}

export function ReviewPanel() {
  const {
    products,
    plans,
    quantities,
    selectedVariants,
    selectedPlanId,
    totals,
    statusMessage,
    incrementQuantity,
    decrementQuantity,
    triggerActionMessage,
  } = useBundle();

  const selectedPlan = plans.find((plan) => plan.id === selectedPlanId) ?? null;

  return (
    <section
      aria-labelledby="review-system-heading"
      className="rounded-2xl bg-[#eef2ff] px-5 py-6 sm:px-6"
    >
      <div className="md:grid md:grid-cols-12 md:gap-8 lg:block">
        {/* Itemized breakdown */}
        <div className="md:col-span-7 lg:col-span-12">
          <div className="border-b border-slate-300/70 pb-4">
            <span className="block text-[12px] font-semibold uppercase tracking-wider text-slate-500">
              Review
            </span>
            <h2
              id="review-system-heading"
              className="mt-1 text-[22px] font-semibold tracking-tight text-slate-900"
            >
              Your security system
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-slate-600">
              Review your personalized protection system designed to keep what matters most safe.
            </p>
          </div>

          <div className="divide-y divide-slate-300/60">
            {CATEGORY_ORDER.map((category) => {
              const categoryProducts = products.filter(
                (product) =>
                  product.reviewCategory === category && (quantities[product.id] ?? 0) > 0,
              );

              if (categoryProducts.length === 0) {
                return null;
              }

              return (
                <div key={category} className="py-3.5">
                  <h3 className="mb-2.5 text-[9px] font-semibold uppercase tracking-wider text-slate-400">
                    {category}
                  </h3>
                  <div className="space-y-3">
                    {categoryProducts.map((product) => {
                      const qty = quantities[product.id] ?? 0;
                      const variantId =
                        selectedVariants[product.id] ?? product.defaultVariantId;
                      const { currentTotal, compareAtTotal } = getProductReviewPrices(
                        product,
                        qty,
                      );

                      return (
                        <div
                          key={product.id}
                          className="flex items-center justify-between gap-2.5"
                        >
                          <div className="flex min-w-0 flex-1 items-center gap-2.5">
                            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-white p-0.5 shadow-2xs">
                              <ProductThumbnail
                                visualId={product.visualId}
                                imageSrc={getProductImageSrc(product, variantId)}
                                alt={product.name}
                                variantId={variantId}
                                className="h-7 w-7"
                              />
                            </div>
                            <span className="text-sm font-medium leading-snug text-slate-800">
                              {product.name}
                            </span>
                          </div>

                          <div className="flex shrink-0 items-center gap-3">
                            <QuantityStepper
                              quantity={qty}
                              minQuantity={product.minQuantity}
                              maxQuantity={product.maxQuantity}
                              onDecrement={() => decrementQuantity(product.id)}
                              onIncrement={() => incrementQuantity(product.id)}
                              productName={product.name}
                            />

                            <div className="flex min-w-[46px] flex-col items-end leading-tight tabular-nums">
                              {compareAtTotal !== undefined ? (
                                <span className="text-[10px] text-slate-400 line-through">
                                  {formatCurrency(compareAtTotal)}
                                </span>
                              ) : null}
                              <span className="text-xs font-semibold text-[#4f46e5]">
                                {product.isFree ? 'FREE' : formatCurrency(currentTotal)}
                              </span>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}

            {selectedPlan ? (
              <div className="py-3.5">
                <h3 className="mb-2.5 text-[9px] font-semibold uppercase tracking-wider text-slate-400">
                  <span className="md:hidden">HOME MONITORING PLAN</span>
                  <span className="hidden md:inline">PLAN</span>
                </h3>
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <span className="flex h-7 w-7 items-center justify-center rounded-md bg-white text-[#4f46e5] shadow-2xs">
                      <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span className="text-sm font-bold text-slate-900">
                      {selectedPlan.brandPrefix}{' '}
                      <span className="text-[#4f46e5]">{selectedPlan.brandHighlight}</span>
                    </span>
                  </div>

                  <div className="flex flex-col items-end leading-tight tabular-nums">
                    <span className="text-[10px] text-slate-400 line-through">
                      {formatCurrency(selectedPlan.compareAtMonthlyPrice)}/mo
                    </span>
                    <span className="text-xs font-semibold text-[#4f46e5]">
                      {formatCurrency(selectedPlan.monthlyPrice)}/mo
                    </span>
                  </div>
                </div>
              </div>
            ) : null}

            <div className="py-3.5">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-8 w-8 items-center justify-center rounded-md bg-white text-emerald-700 shadow-2xs">
                    <Truck className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="text-xs font-medium text-slate-800">Fast Shipping</span>
                </div>

                <div className="flex flex-col items-end leading-tight tabular-nums">
                  <span className="text-[10px] text-slate-400 line-through">
                    {formatCurrency(SHIPPING_COMPARE_AT_PRICE)}
                  </span>
                  <span className="text-xs font-semibold text-[#4f46e5]">FREE</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Summary & Checkout */}
        <div className="mt-4 border-t border-slate-300/60 pt-5 md:col-span-5 md:mt-0 md:flex md:flex-col md:justify-center md:border-t-0 md:pt-0 lg:mt-4 lg:border-t lg:pt-5">
          {/* Tablet (md only) guarantee copy */}
          <div className="hidden md:mb-5 md:flex md:items-center md:gap-4 lg:hidden">
            <SatisfactionSeal />
            <div>
              <h3 className="text-sm font-semibold text-slate-900">
                30-day hassle-free returns
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">
                If you&apos;re not totally in love with the product, we will refund you 100%.
              </p>
            </div>
          </div>

          <div className="flex items-center justify-between gap-3">
            <div className="md:hidden lg:block">
              <SatisfactionSeal />
            </div>

            <div className="flex flex-col items-end md:w-full md:flex-row md:items-center md:justify-between lg:w-auto lg:flex-col lg:items-end">
              <span className="rounded bg-[#4f46e5] px-2.5 py-1 text-[10px] font-semibold text-white tabular-nums">
                as low as {formatCurrency(totals.monthlyEstimate)}/mo
              </span>

              <div className="mt-2 flex items-baseline gap-2 tabular-nums md:mt-0 lg:mt-2">
                {totals.compareAtTotal > totals.total ? (
                  <span className="text-sm text-slate-400 line-through">
                    {formatCurrency(totals.compareAtTotal)}
                  </span>
                ) : null}
                <span className="text-[22px] font-bold tracking-tight text-[#4f46e5]">
                  {formatCurrency(totals.total)}
                </span>
              </div>
            </div>
          </div>

          {totals.savings > 0 ? (
            <p className="mt-3 text-center text-[12px] font-semibold text-[#0AA288]">
              Congrats! You&apos;re saving {formatCurrency(totals.savings)} on your security bundle!
            </p>
          ) : null}

          <button
            type="button"
            onClick={() =>
              triggerActionMessage(
                `Proceeding to checkout with bundle total ${formatCurrency(totals.total)}.`,
              )
            }
            className="mt-2.5 w-full rounded-lg bg-[#4f46e5] py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#4338ca]"
          >
            Checkout
          </button>

          <button
            type="button"
            onClick={() =>
              triggerActionMessage('Your security system configuration has been saved.')
            }
            className="mt-2.5 w-full text-center text-[11px] text-slate-500 underline underline-offset-2 hover:text-slate-800"
          >
            Save my system for later
          </button>

          {statusMessage ? (
            <p
              role="status"
              className="mt-3 rounded-lg bg-white/90 px-3 py-2 text-center text-xs font-medium text-[#4f46e5] shadow-2xs"
            >
              {statusMessage}
            </p>
          ) : null}
        </div>
      </div>
    </section>
  );
}
