import wyzeCamV4Image from '../assets/Wyze Cam Pan v3.png';
import type { BundlePlan, BundleProduct, StepConfig } from '../types/bundle';

export const BUNDLE_STEPS: StepConfig[] = [
  {
    id: 'cameras',
    stepNumber: 1,
    totalSteps: 4,
    title: 'Choose your cameras',
    nextButtonLabel: 'Next: Choose your sensors',
    nextStepId: 'sensors',
  },
  {
    id: 'plan',
    stepNumber: 2,
    totalSteps: 4,
    title: 'Choose your plan',
    nextButtonLabel: 'Next: Choose your sensors',
    nextStepId: 'sensors',
  },
  {
    id: 'sensors',
    stepNumber: 3,
    totalSteps: 4,
    title: 'Choose your sensors',
    nextButtonLabel: 'Next: Add extra protection',
    nextStepId: 'protection',
  },
  {
    id: 'protection',
    stepNumber: 4,
    totalSteps: 4,
    title: 'Add extra protection',
  },
];

export const BUNDLE_PRODUCTS: BundleProduct[] = [
  // Step 1: Cameras
  {
    id: 'wyze-cam-v4',
    stepId: 'cameras',
    reviewCategory: 'CAMERAS',
    name: 'Wyze Cam v4',
    description: 'The clearest Wyze Cam ever made.',
    visualId: 'cam-v4',
    imageSrc: wyzeCamV4Image,
    discountLabel: 'Save 22%',
    unitPrice: 27.98,
    compareAtUnitPrice: 35.98,
    variants: [
      { id: 'white', label: 'White', swatchHex: '#f1f5f9' },
      { id: 'gray', label: 'Gray', swatchHex: '#64748b' },
      { id: 'black', label: 'Black', swatchHex: '#1e293b' },
    ],
    defaultVariantId: 'white',
    initialQuantity: 1,
  },
  {
    id: 'wyze-cam-pan-v3',
    stepId: 'cameras',
    reviewCategory: 'CAMERAS',
    name: 'Wyze Cam Pan v3',
    description: '360° pan and 180° tilt security camera.',
    visualId: 'cam-pan-v3',
    discountLabel: 'Save 12%',
    unitPrice: 34.98,
    compareAtUnitPrice: 39.98,
    bundleUnitPrice: 23.99,
    bundleCompareAtUnitPrice: 28.99,
    variants: [
      { id: 'white', label: 'White', swatchHex: '#f1f5f9' },
      { id: 'black', label: 'Black', swatchHex: '#1e293b' },
    ],
    defaultVariantId: 'white',
    initialQuantity: 2,
  },
  {
    id: 'wyze-cam-floodlight-v2',
    stepId: 'cameras',
    reviewCategory: 'CAMERAS',
    name: 'Wyze Cam Floodlight v2',
    description: '2K floodlight camera with a 160° wide-angle view for your garage.',
    visualId: 'cam-floodlight-v2',
    discountLabel: 'Save 22%',
    unitPrice: 69.98,
    compareAtUnitPrice: 89.98,
    variants: [
      { id: 'white', label: 'White', swatchHex: '#f1f5f9' },
      { id: 'black', label: 'Black', swatchHex: '#1e293b' },
    ],
    defaultVariantId: 'white',
    initialQuantity: 0,
  },
  {
    id: 'wyze-duo-cam-doorbell',
    stepId: 'cameras',
    reviewCategory: 'CAMERAS',
    name: 'Wyze Duo Cam Doorbell',
    description: 'Two cameras. Two views. Double the porch protection.',
    visualId: 'duo-cam-doorbell',
    unitPrice: 69.98,
    initialQuantity: 0,
  },
  {
    id: 'wyze-battery-cam-pro',
    stepId: 'cameras',
    reviewCategory: 'CAMERAS',
    name: 'Wyze Battery Cam Pro',
    description:
      'Protect anywhere. See everything in 2.5K HDR. No power outlet or electrician needed.',
    visualId: 'battery-cam-pro',
    unitPrice: 89.98,
    variants: [
      { id: 'white', label: 'White', swatchHex: '#f1f5f9' },
      { id: 'black', label: 'Black', swatchHex: '#1e293b' },
    ],
    defaultVariantId: 'white',
    initialQuantity: 0,
  },

  // Step 3: Sensors
  {
    id: 'wyze-sense-motion-sensor',
    stepId: 'sensors',
    reviewCategory: 'SENSORS',
    name: 'Wyze Sense Motion Sensor',
    description: 'Detect motion across rooms and hallways with instant alerts.',
    visualId: 'motion-sensor',
    unitPrice: 29.99,
    initialQuantity: 2,
  },
  {
    id: 'wyze-sense-hub',
    stepId: 'sensors',
    reviewCategory: 'SENSORS',
    name: 'Wyze Sense Hub (Required)',
    description: 'Central hub connecting your sensors to your Wyze security system.',
    visualId: 'sense-hub',
    unitPrice: 0,
    compareAtUnitPrice: 29.92,
    isFree: true,
    isRequired: true,
    initialQuantity: 1,
    minQuantity: 1,
    maxQuantity: 1,
  },

  // Step 4: Accessories / Extra Protection
  {
    id: 'wyze-microsd-256gb',
    stepId: 'protection',
    reviewCategory: 'ACCESSORIES',
    name: 'Wyze MicroSD Card (256GB)',
    description: 'Continuous 24/7 local video recording for your Wyze cameras.',
    visualId: 'microsd-256',
    unitPrice: 20.98,
    initialQuantity: 2,
  },
];

export const BUNDLE_PLANS: BundlePlan[] = [
  {
    id: 'cam-unlimited',
    name: 'Cam Unlimited',
    brandPrefix: 'Cam',
    brandHighlight: 'Unlimited',
    description: 'Unlimited cameras, 24/7 cloud recording, smart AI alerts, and priority support.',
    monthlyPrice: 9.99,
    compareAtMonthlyPrice: 12.99,
    badgeText: 'Most Popular',
  },
  {
    id: 'cam-plus-single',
    name: 'Cam Plus',
    brandPrefix: 'Cam',
    brandHighlight: 'Plus',
    description: 'Full-length motion recordings and person/package detection for a single camera.',
    monthlyPrice: 2.99,
    compareAtMonthlyPrice: 3.99,
  },
];

export const SHIPPING_COMPARE_AT_PRICE = 5.99;
