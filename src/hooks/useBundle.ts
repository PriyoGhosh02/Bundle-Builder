import { createContext, useContext } from 'react';
import type { BundlePlan, BundleProduct, StepId } from '../types/bundle';

export interface BundleContextValue {
  products: BundleProduct[];
  plans: BundlePlan[];
  expandedSteps: Record<StepId, boolean>;
  quantities: Record<string, number>;
  selectedVariants: Record<string, string>;
  selectedPlanId: string | null;
  activeInfoProduct: BundleProduct | null;
  statusMessage: string | null;
  totals: {
    total: number;
    compareAtTotal: number;
    savings: number;
    monthlyEstimate: number;
  };
  toggleStep: (stepId: StepId) => void;
  openStep: (stepId: StepId) => void;
  incrementQuantity: (productId: string) => void;
  decrementQuantity: (productId: string) => void;
  selectVariant: (productId: string, variantId: string) => void;
  selectPlan: (planId: string) => void;
  setActiveInfoProduct: (product: BundleProduct | null) => void;
  triggerActionMessage: (message: string) => void;
  getSelectedCountForStep: (stepId: StepId) => number;
}

export const BundleContext = createContext<BundleContextValue | null>(null);

export function useBundle(): BundleContextValue {
  const ctx = useContext(BundleContext);
  if (!ctx) {
    throw new Error('useBundle must be used inside a BundleProvider');
  }
  return ctx;
}
