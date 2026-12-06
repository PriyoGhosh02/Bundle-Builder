import { useBundle } from '../../hooks/useBundle';
import type { BundleProduct } from '../../types/bundle';
import { formatCurrency } from '../../utils/pricing';
import { getProductImageSrc } from '../../utils/product';
import { QuantityStepper } from '../common/QuantityStepper';
import { ProductThumbnail } from './ProductThumbnail';

interface ProductCardProps {
  product: BundleProduct;
  className?: string;
}

export function ProductCard({ product, className = '' }: ProductCardProps) {
  const {
    quantities,
    selectedVariants,
    incrementQuantity,
    decrementQuantity,
    selectVariant,
    setActiveInfoProduct,
  } = useBundle();

  const quantity = quantities[product.id] ?? 0;
  const activeVariantId = selectedVariants[product.id] ?? product.defaultVariantId;
  const isSelected = quantity > 0;

  return (
    <article
      className={`relative flex flex-col gap-3 rounded-xl bg-white p-3.5 transition-all sm:flex-row sm:items-center ${
        isSelected
          ? 'border-2 border-[#5b50ec] shadow-sm'
          : 'border border-slate-200/90 hover:border-slate-300'
      } ${className}`}
    >
      {product.discountLabel ? (
        <span className="absolute left-3 top-3 z-10 rounded-full bg-[#4f46e5] px-2.5 py-0.5 text-[10px] font-semibold leading-tight text-white">
          {product.discountLabel}
        </span>
      ) : null}

      <div className="flex h-28 shrink-0 items-center justify-center pt-3 sm:h-28 sm:w-28 sm:pt-0">
        <ProductThumbnail
          visualId={product.visualId}
          imageSrc={getProductImageSrc(product, activeVariantId)}
          alt={product.name}
          variantId={activeVariantId}
          className="h-24 w-24 sm:h-26 sm:w-26"
        />
      </div>

      <div className="flex min-w-0 flex-1 flex-col">
        <h3 className="text-[14px] font-semibold leading-snug text-slate-900">
          {product.name}
        </h3>

        <p className="mt-1 text-[11px] leading-[1.45] text-slate-500">
          {product.description}{' '}
          <button
            type="button"
            onClick={() => setActiveInfoProduct(product)}
            className="inline font-medium text-[#4f46e5] underline underline-offset-2 hover:text-[#4338ca]"
          >
            Learn More
          </button>
        </p>

        {product.variants && product.variants.length > 0 ? (
          <div
            className="mt-2.5 flex flex-wrap gap-1.5"
            role="radiogroup"
            aria-label={`${product.name} color`}
          >
            {product.variants.map((variant) => {
              const isVariantActive = activeVariantId === variant.id;
              return (
                <button
                  key={variant.id}
                  type="button"
                  role="radio"
                  aria-checked={isVariantActive}
                  onClick={() => selectVariant(product.id, variant.id)}
                  className={`inline-flex items-center gap-1.5 rounded border px-2 py-1 text-[11px] font-medium transition-colors ${
                    isVariantActive
                      ? 'border-emerald-600/70 bg-emerald-50/40 text-slate-900'
                      : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                  }`}
                >
                  {variant.imageSrc ? (
                    <img
                      src={variant.imageSrc}
                      alt=""
                      className="h-4 w-4 shrink-0 object-contain"
                      aria-hidden="true"
                    />
                  ) : (
                    <span
                      className="h-3 w-3 shrink-0 rounded-sm border border-slate-300"
                      style={{ backgroundColor: variant.swatchHex }}
                      aria-hidden="true"
                    />
                  )}
                  {variant.label}
                </button>
              );
            })}
          </div>
        ) : null}

        <div className="mt-auto flex items-end justify-between gap-2 pt-3">
          <QuantityStepper
            quantity={quantity}
            minQuantity={product.minQuantity}
            maxQuantity={product.maxQuantity}
            onDecrement={() => decrementQuantity(product.id)}
            onIncrement={() => incrementQuantity(product.id)}
            productName={product.name}
          />

          <div className="flex flex-col items-end leading-tight tabular-nums">
            {product.compareAtUnitPrice !== undefined ? (
              <span className="text-[11px] font-medium text-rose-500 line-through">
                {formatCurrency(product.compareAtUnitPrice)}
              </span>
            ) : null}
            <span className="text-[13px] font-semibold text-slate-900">
              {product.isFree ? 'FREE' : formatCurrency(product.unitPrice)}
            </span>
          </div>
        </div>
      </div>
    </article>
  );
}
