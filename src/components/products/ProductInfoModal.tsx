import { X } from 'lucide-react';
import { useBundle } from '../../hooks/useBundle';
import { formatCurrency } from '../../utils/pricing';
import { getProductImageSrc } from '../../utils/product';
import { ProductThumbnail } from './ProductThumbnail';

export function ProductInfoModal() {
  const { activeInfoProduct, selectedVariants, setActiveInfoProduct } = useBundle();

  if (!activeInfoProduct) {
    return null;
  }

  const activeVariantId =
    selectedVariants[activeInfoProduct.id] ?? activeInfoProduct.defaultVariantId;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
      onClick={() => setActiveInfoProduct(null)}
    >
      <div
        className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            {activeInfoProduct.discountLabel ? (
              <span className="inline-block rounded-full bg-[#4f46e5] px-2.5 py-0.5 text-[10px] font-semibold text-white">
                {activeInfoProduct.discountLabel}
              </span>
            ) : null}
            <h2
              id="product-modal-title"
              className="mt-1.5 text-lg font-semibold text-slate-900"
            >
              {activeInfoProduct.name}
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setActiveInfoProduct(null)}
            aria-label="Close product details"
            className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="my-4 flex justify-center rounded-xl bg-slate-50 py-6">
          <ProductThumbnail
            visualId={activeInfoProduct.visualId}
            imageSrc={getProductImageSrc(activeInfoProduct, activeVariantId)}
            alt={activeInfoProduct.name}
            variantId={activeVariantId}
            className="h-28 w-28"
          />
        </div>

        <p className="text-sm leading-relaxed text-slate-600">
          {activeInfoProduct.description}
        </p>

        <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
          <div className="flex items-baseline gap-2 tabular-nums">
            {activeInfoProduct.compareAtUnitPrice !== undefined ? (
              <span className="text-sm text-rose-500 line-through">
                {formatCurrency(activeInfoProduct.compareAtUnitPrice)}
              </span>
            ) : null}
            <span className="text-base font-bold text-slate-900">
              {activeInfoProduct.isFree
                ? 'FREE'
                : formatCurrency(activeInfoProduct.unitPrice)}
            </span>
          </div>

          <button
            type="button"
            onClick={() => setActiveInfoProduct(null)}
            className="rounded-lg bg-[#4f46e5] px-4 py-2 text-xs font-semibold text-white hover:bg-[#4338ca]"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
}
