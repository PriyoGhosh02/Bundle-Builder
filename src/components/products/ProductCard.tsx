import { useBundle } from '../../hooks/useBundle';
import type { BundleProduct } from '../../types/bundle';
import { formatCurrency } from '../../utils/pricing';
import { QuantityStepper } from '../common/QuantityStepper';
import { ProductThumbnail } from './ProductThumbnail';

interface ProductCardProps {
  product: BundleProduct;
}

export function ProductCard({ product }: ProductCardProps) {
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
      className={`relative flex flex-col rounded-xl bg-white p-3.5 transition-all ${
        isSelected
          ? 'border-2 border-[#5b50ec] shadow-sm'
          : 'border border-slate-200/90 hover:border-slate-300'
      }`}
    >
      {product.discountLabel ? (
        <span className="absolute left-3 top-3 z-10 rounded-full bg-[#4f46e5] px-2.5 py-0.5 text-[10px] font-semibold leading-tight text-white">
          {product.discountLabel}
        </span>
      ) : null}

      <div className="flex h-28 items-center justify-center pt-2">
        <ProductThumbnail
          visualId={product.visualId}
          imageSrc={product.imageSrc}
          alt={product.name}
          variantId={activeVariantId}
          className="h-24 w-24"
        />
      </div>

      <div className="mt-2 flex flex-1 flex-col">
        <h3 className="text-[13px] font-semibold leading-snug text-slate-900">
          {product.name}
        </h3>

        <p className="mt-1 text-[11px] leading-[1.4] text-slate-500">
          {product.description}{' '}
          <button
            type="button"
            onClick={() => setActiveInfoProduct(product)}
            className="inline font-medium text-[#4f46e5] underline-offset-2 hover:underline"
          >
            Learn More
          </button>
        </p>

        {product.variants && product.variants.length > 0 ? (
          <div className="mt-3 flex flex-wrap gap-1.5" role="radiogroup" aria-label={`${product.name} color`}>
            {product.variants.map((variant) => {
              const isVariantActive = activeVariantId === variant.id;
              return (
                <button
                  key={variant.id}
                  type="button"
                  role="radio"
                  aria-checked={isVariantActive}
                  onClick={() => selectVariant(product.id, variant.id)}
                  className={`inline-flex items-center gap-1 rounded border px-1.5 py-0.5 text-[10px] font-medium transition-colors ${
                    isVariantActive
                      ? 'border-emerald-600/60 bg-emerald-50/70 text-slate-900'
                      : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300'
                  }`}
                >
                  <span
                    className="h-2.5 w-2.5 rounded-sm border border-slate-300"
                    style={{ backgroundColor: variant.swatchHex }}
                    aria-hidden="true"
                  />
                  {variant.label}
                </button>
              );
            })}
          </div>
        ) : null}

        <div className="mt-auto flex items-center justify-between gap-2 pt-3">
          <QuantityStepper
            quantity={quantity}
            minQuantity={product.minQuantity}
            maxQuantity={product.maxQuantity}
            onDecrement={() => decrementQuantity(product.id)}
            onIncrement={() => incrementQuantity(product.id)}
            productName={product.name}
          />

          <div className="flex items-baseline gap-1.5 text-right tabular-nums">
            {product.compareAtUnitPrice !== undefined ? (
              <span className="text-[11px] font-medium text-rose-500 line-through">
                {formatCurrency(product.compareAtUnitPrice)}
              </span>
            ) : null}
            <span className="text-[12px] font-semibold text-slate-900">
              {product.isFree ? 'FREE' : formatCurrency(product.unitPrice)}
            </span>
          </div>
        </div>
      </div>
    </article>
  );
}
