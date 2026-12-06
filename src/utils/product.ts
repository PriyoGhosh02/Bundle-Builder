import type { BundleProduct } from '../types/bundle';

export function getProductImageSrc(
  product: BundleProduct,
  variantId?: string,
): string | undefined {
  if (variantId && product.variants) {
    const matchedVariant = product.variants.find((variant) => variant.id === variantId);
    if (matchedVariant?.imageSrc) {
      return matchedVariant.imageSrc;
    }
  }
  return product.imageSrc;
}
