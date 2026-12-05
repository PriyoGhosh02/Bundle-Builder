import { useMemo, useState, type ReactNode } from 'react';
import { BUNDLE_PLANS, BUNDLE_PRODUCTS } from '../data/bundleData';
import { BundleContext, type BundleContextValue } from '../hooks/useBundle';
import type { BundleProduct, StepId } from '../types/bundle';
import { calculateBundleTotals } from '../utils/pricing';

function createInitialQuantities(): Record<string, number> {
  const initial: Record<string, number> = {};
  for (const product of BUNDLE_PRODUCTS) {
    initial[product.id] = product.initialQuantity;
  }
  return initial;
}

function createInitialVariants(): Record<string, string> {
  const initial: Record<string, string> = {};
  for (const product of BUNDLE_PRODUCTS) {
    if (product.defaultVariantId) {
      initial[product.id] = product.defaultVariantId;
    }
  }
  return initial;
}

export function BundleProvider({ children }: { children: ReactNode }) {
  const [expandedSteps, setExpandedSteps] = useState<Record<StepId, boolean>>({
    cameras: true,
    plan: false,
    sensors: false,
    protection: false,
  });

  const [quantities, setQuantities] = useState<Record<string, number>>(
    createInitialQuantities,
  );
  const [selectedVariants, setSelectedVariants] = useState<Record<string, string>>(
    createInitialVariants,
  );
  const [selectedPlanId, setSelectedPlanId] = useState<string | null>(
    BUNDLE_PLANS[0]?.id ?? null,
  );
  const [activeInfoProduct, setActiveInfoProduct] = useState<BundleProduct | null>(null);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const selectedPlan = useMemo(
    () => BUNDLE_PLANS.find((plan) => plan.id === selectedPlanId) ?? null,
    [selectedPlanId],
  );

  const totals = useMemo(
    () => calculateBundleTotals(BUNDLE_PRODUCTS, quantities, selectedPlan),
    [quantities, selectedPlan],
  );

  const toggleStep = (stepId: StepId) => {
    setExpandedSteps((prev) => ({
      ...prev,
      [stepId]: !prev[stepId],
    }));
  };

  const openStep = (stepId: StepId) => {
    setExpandedSteps({
      cameras: stepId === 'cameras',
      plan: stepId === 'plan',
      sensors: stepId === 'sensors',
      protection: stepId === 'protection',
    });
  };

  const incrementQuantity = (productId: string) => {
    const product = BUNDLE_PRODUCTS.find((item) => item.id === productId);
    const maxQty = product?.maxQuantity ?? 20;
    setQuantities((prev) => {
      const current = prev[productId] ?? 0;
      if (current >= maxQty) return prev;
      return { ...prev, [productId]: current + 1 };
    });
  };

  const decrementQuantity = (productId: string) => {
    const product = BUNDLE_PRODUCTS.find((item) => item.id === productId);
    const minQty = product?.minQuantity ?? 0;
    setQuantities((prev) => {
      const current = prev[productId] ?? 0;
      if (current <= minQty) return prev;
      return { ...prev, [productId]: current - 1 };
    });
  };

  const selectVariant = (productId: string, variantId: string) => {
    setSelectedVariants((prev) => ({
      ...prev,
      [productId]: variantId,
    }));
  };

  const selectPlan = (planId: string) => {
    setSelectedPlanId(planId);
  };

  const triggerActionMessage = (message: string) => {
    setStatusMessage(message);
    window.setTimeout(() => {
      setStatusMessage((current) => (current === message ? null : current));
    }, 3500);
  };

  const getSelectedCountForStep = (stepId: StepId): number => {
    if (stepId === 'plan') {
      return selectedPlanId ? 1 : 0;
    }
    return BUNDLE_PRODUCTS.filter(
      (product) => product.stepId === stepId && (quantities[product.id] ?? 0) > 0,
    ).length;
  };

  const value: BundleContextValue = {
    products: BUNDLE_PRODUCTS,
    plans: BUNDLE_PLANS,
    expandedSteps,
    quantities,
    selectedVariants,
    selectedPlanId,
    activeInfoProduct,
    statusMessage,
    totals,
    toggleStep,
    openStep,
    incrementQuantity,
    decrementQuantity,
    selectVariant,
    selectPlan,
    setActiveInfoProduct,
    triggerActionMessage,
    getSelectedCountForStep,
  };

  return <BundleContext.Provider value={value}>{children}</BundleContext.Provider>;
}
