import { ShieldCheck, Truck } from 'lucide-react';
import { useBundle } from '../../hooks/useBundle';
import { SHIPPING_COMPARE_AT_PRICE } from '../../data/bundleData';
import type { ReviewCategory } from '../../types/bundle';
import { formatCurrency, getProductReviewPrices } from '../../utils/pricing';
import { QuantityStepper } from '../common/QuantityStepper';
import { ProductThumbnail } from '../products/ProductThumbnail';

const CATEGORY_ORDER: ReviewCategory[] = ['CAMERAS', 'SENSORS', 'ACCESSORIES'];

function SatisfactionSeal() {
  return (
    <div className="relative flex h-24 w-24 shrink-0 items-center justify-center">
      <svg viewBox="0 0 100 100" className="h-full w-full text-[#4f46e5]" aria-hidden="true">
        <path
          fill="currentColor"
          d="M50 3 L57 10 L67 6 L71 15 L81 14 L82 24 L92 26 L89 36 L97 42 L91 50 L97 58 L89 64 L92 74 L82 76 L81 86 L71 85 L67 94 L57 90 L50 97 L43 90 L33 94 L29 85 L19 86 L18 76 L8 74 L11 64 L3 58 L9 50 L3 42 L11 36 L8 26 L18 24 L19 14 L29 15 L33 6 L43 10 Z"
        />
        <circle cx="50" cy="50" r="35" fill="none" stroke="#ffffff" strokeWidth="1" strokeDasharray="2 2" opacity="0.55" />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center px-3 text-center text-white">
        <span className="text-[7px] font-medium opacity-90">Try worry-free</span>
        <span className="text-sm font-bold leading-tight">100%</span>
        <span className="text-[8px] font-semibold leading-[1.1]">
          Wyze satisfaction guarantee
        </span>
      </div>
    </div>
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
      className="rounded-2xl bg-[#eef2ff] px-5 py-7 sm:px-9 sm:py-8"
    >
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
        {/* Left column: Itemized breakdown */}
        <div className="lg:col-span-7">
          <div className="border-b border-slate-300/70 pb-4">
            <h2
              id="review-system-heading"
              className="text-[22px] font-medium tracking-tight text-slate-900"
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
                  <div className="space-y-2.5">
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
                          className="flex flex-wrap items-center justify-between gap-3"
                        >
                          <div className="flex min-w-0 items-center gap-3">
                            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-white p-0.5 shadow-2xs">
                              <ProductThumbnail
                                visualId={product.visualId}
                                imageSrc={product.imageSrc}
                                alt={product.name}
                                variantId={variantId}
                                className="h-7 w-7"
                              />
                            </div>
                            <span className="truncate text-xs font-medium text-slate-800">
                              {product.name}
                            </span>
                          </div>

                          <div className="ml-auto flex items-center gap-4">
                            <QuantityStepper
                              quantity={qty}
                              minQuantity={product.minQuantity}
                              maxQuantity={product.maxQuantity}
                              onDecrement={() => decrementQuantity(product.id)}
                              onIncrement={() => incrementQuantity(product.id)}
                              productName={product.name}
                            />

                            <div className="flex min-w-[92px] items-baseline justify-end gap-1.5 tabular-nums">
                              {compareAtTotal !== undefined ? (
                                <span className="text-[11px] text-slate-400 line-through">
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
                  PLAN
                </h3>
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-7 w-7 items-center justify-center rounded-md bg-white text-[#4f46e5] shadow-2xs">
                      <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span className="text-sm font-bold text-slate-900">
                      {selectedPlan.brandPrefix}{' '}
                      <span className="text-[#4f46e5]">{selectedPlan.brandHighlight}</span>
                    </span>
                  </div>

                  <div className="flex items-baseline gap-1.5 tabular-nums">
                    <span className="text-[11px] text-slate-400 line-through">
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
                <div className="flex items-center gap-3">
                  <span className="flex h-8 w-8 items-center justify-center rounded-md bg-white text-emerald-700 shadow-2xs">
                    <Truck className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="text-xs font-medium text-slate-800">Fast Shipping</span>
                </div>

                <div className="flex items-baseline gap-1.5 tabular-nums">
                  <span className="text-[11px] text-slate-400 line-through">
                    {formatCurrency(SHIPPING_COMPARE_AT_PRICE)}
                  </span>
                  <span className="text-xs font-semibold text-[#4f46e5]">FREE</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right column: Guarantee, Totals, Checkout */}
        <div className="flex flex-col justify-center lg:col-span-5">
          <div className="flex items-center gap-4">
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

          <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
            <span className="rounded bg-[#4f46e5] px-2.5 py-1 text-[11px] font-semibold text-white tabular-nums">
              as low as {formatCurrency(totals.monthlyEstimate)}/mo
            </span>

            <div className="flex items-baseline gap-2 tabular-nums">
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

          {totals.savings > 0 ? (
            <p className="mt-3 text-center text-[11px] font-semibold text-emerald-700">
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
