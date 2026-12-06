export type StepId = 'cameras' | 'plan' | 'sensors' | 'protection';

export type ReviewCategory = 'CAMERAS' | 'SENSORS' | 'ACCESSORIES' | 'PLAN';

export type ProductVisualId =
  | 'cam-v4'
  | 'cam-pan-v3'
  | 'cam-floodlight-v2'
  | 'duo-cam-doorbell'
  | 'battery-cam-pro'
  | 'motion-sensor'
  | 'sense-hub'
  | 'microsd-256';

export interface ProductVariant {
  id: string;
  label: string;
  swatchHex: string;
  imageSrc?: string;
}

export interface BundleProduct {
  id: string;
  stepId: StepId;
  reviewCategory: ReviewCategory;
  name: string;
  description: string;
  visualId: ProductVisualId;
  imageSrc?: string;
  discountLabel?: string;
  unitPrice: number;
  compareAtUnitPrice?: number;
  /** Optional bundle unit price used in the review summary when multiple units are selected. */
  bundleUnitPrice?: number;
  bundleCompareAtUnitPrice?: number;
  isFree?: boolean;
  isRequired?: boolean;
  variants?: ProductVariant[];
  defaultVariantId?: string;
  initialQuantity: number;
  minQuantity?: number;
  maxQuantity?: number;
}

export interface BundlePlan {
  id: string;
  name: string;
  brandPrefix: string;
  brandHighlight: string;
  description: string;
  monthlyPrice: number;
  compareAtMonthlyPrice: number;
  badgeText?: string;
}

export interface StepConfig {
  id: StepId;
  stepNumber: number;
  totalSteps: number;
  title: string;
  nextButtonLabel?: string;
  nextStepId?: StepId;
}
