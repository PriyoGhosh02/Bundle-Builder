import {
  Camera,
  Check,
  ChevronDown,
  ChevronUp,
  Radio,
  Shield,
  ShieldPlus,
} from 'lucide-react';
import { useBundle } from '../../hooks/useBundle';
import { BUNDLE_STEPS } from '../../data/bundleData';
import type { StepConfig, StepId } from '../../types/bundle';
import { formatCurrency } from '../../utils/pricing';
import { ProductCard } from '../products/ProductCard';

function StepIcon({ stepId }: { stepId: StepId }) {
  const iconClass = 'h-5 w-5 text-slate-400';
  switch (stepId) {
    case 'cameras':
      return <Camera className={iconClass} aria-hidden="true" />;
    case 'plan':
      return <Shield className={iconClass} aria-hidden="true" />;
    case 'sensors':
      return <Radio className={iconClass} aria-hidden="true" />;
    case 'protection':
      return <ShieldPlus className={iconClass} aria-hidden="true" />;
  }
}

function StepSection({
  step,
  isLast,
}: {
  step: StepConfig;
  isLast: boolean;
}) {
  const {
    products,
    plans,
    expandedSteps,
    selectedPlanId,
    toggleStep,
    openStep,
    selectPlan,
    getSelectedCountForStep,
  } = useBundle();

  const isExpanded = expandedSteps[step.id];
  const selectedCount = getSelectedCountForStep(step.id);
  const stepProducts = products.filter((item) => item.stepId === step.id);

  return (
    <section
      className={
        isExpanded
          ? 'rounded-2xl bg-[#eef1ff] px-5 py-4 transition-colors'
          : `border-t border-slate-300/80 px-2 py-3 ${isLast ? 'border-b' : ''}`
      }
      aria-labelledby={`step-heading-${step.id}`}
    >
      <button
        type="button"
        onClick={() => toggleStep(step.id)}
        aria-expanded={isExpanded}
        className="flex w-full items-end justify-between gap-4 text-left"
      >
        <div>
          <span className="block text-[10px] font-semibold uppercase tracking-wider text-slate-500">
            Step {step.stepNumber} of {step.totalSteps}
          </span>
          <span
            id={`step-heading-${step.id}`}
            className="mt-1 flex items-center gap-2.5 text-[19px] font-semibold tracking-tight text-slate-900 sm:text-[21px]"
          >
            <StepIcon stepId={step.id} />
            {step.title}
          </span>
        </div>

        <span className="inline-flex shrink-0 items-center gap-1.5 text-xs font-semibold text-[#4f46e5]">
          {selectedCount > 0 ? <span>{selectedCount} selected</span> : null}
          {isExpanded ? (
            <ChevronUp className="h-4 w-4" aria-hidden="true" />
          ) : (
            <ChevronDown className="h-4 w-4" aria-hidden="true" />
          )}
        </span>
      </button>

      {isExpanded ? (
        <div className="mt-4">
          {step.id === 'plan' ? (
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {plans.map((plan) => {
                const isPlanSelected = selectedPlanId === plan.id;
                return (
                  <button
                    key={plan.id}
                    type="button"
                    onClick={() => selectPlan(plan.id)}
                    className={`flex flex-col justify-between rounded-xl bg-white p-4 text-left transition-all ${
                      isPlanSelected
                        ? 'border-2 border-[#5b50ec] shadow-sm'
                        : 'border border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-base font-bold text-slate-900">
                            {plan.brandPrefix}{' '}
                            <span className="text-[#4f46e5]">{plan.brandHighlight}</span>
                          </span>
                          {plan.badgeText ? (
                            <span className="rounded-full bg-[#4f46e5] px-2 py-0.5 text-[10px] font-semibold text-white">
                              {plan.badgeText}
                            </span>
                          ) : null}
                        </div>
                        <p className="mt-1 text-xs leading-relaxed text-slate-500">
                          {plan.description}
                        </p>
                      </div>
                      <span
                        className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
                          isPlanSelected
                            ? 'border-[#4f46e5] bg-[#4f46e5] text-white'
                            : 'border-slate-300 bg-white'
                        }`}
                      >
                        {isPlanSelected ? <Check className="h-3 w-3" aria-hidden="true" /> : null}
                      </span>
                    </div>

                    <div className="mt-4 flex items-baseline gap-2 tabular-nums">
                      <span className="text-xs text-rose-500 line-through">
                        {formatCurrency(plan.compareAtMonthlyPrice)}/mo
                      </span>
                      <span className="text-sm font-bold text-slate-900">
                        {formatCurrency(plan.monthlyPrice)}/mo
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
              {stepProducts.map((product, index) => {
                const isOddLastItem =
                  stepProducts.length % 2 === 1 && index === stepProducts.length - 1;
                return (
                  <ProductCard
                    key={product.id}
                    product={product}
                    className={
                      isOddLastItem
                        ? 'md:col-span-2 md:mx-auto md:w-[calc(50%-0.375rem)]'
                        : ''
                    }
                  />
                );
              })}
            </div>
          )}

          {step.nextButtonLabel && step.nextStepId ? (
            <div className="mt-4 flex justify-center">
              <button
                type="button"
                onClick={() => openStep(step.nextStepId as StepId)}
                className="rounded-lg border border-[#5b50ec] bg-white px-5 py-2 text-xs font-semibold text-[#4f46e5] transition-colors hover:bg-[#4f46e5] hover:text-white"
              >
                {step.nextButtonLabel}
              </button>
            </div>
          ) : null}
        </div>
      ) : null}
    </section>
  );
}

export function StepAccordion() {
  return (
    <div className="space-y-2">
      {BUNDLE_STEPS.map((step, index) => (
        <StepSection
          key={step.id}
          step={step}
          isLast={index === BUNDLE_STEPS.length - 1}
        />
      ))}
    </div>
  );
}
