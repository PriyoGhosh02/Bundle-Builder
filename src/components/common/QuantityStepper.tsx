import { Minus, Plus } from 'lucide-react';

interface QuantityStepperProps {
  quantity: number;
  minQuantity?: number;
  maxQuantity?: number;
  onDecrement: () => void;
  onIncrement: () => void;
  productName: string;
  size?: 'sm' | 'md';
}

export function QuantityStepper({
  quantity,
  minQuantity = 0,
  maxQuantity = 20,
  onDecrement,
  onIncrement,
  productName,
  size = 'sm',
}: QuantityStepperProps) {
  const isAtMin = quantity <= minQuantity;
  const isAtMax = quantity >= maxQuantity;

  const buttonClass =
    size === 'sm'
      ? 'flex h-5 w-5 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-500 transition-colors hover:border-indigo-400 hover:text-indigo-600 disabled:cursor-not-allowed disabled:opacity-40'
      : 'flex h-6 w-6 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 transition-colors hover:border-indigo-400 hover:text-indigo-600 disabled:cursor-not-allowed disabled:opacity-40';

  return (
    <div className="inline-flex items-center gap-1.5" role="group" aria-label={`Quantity for ${productName}`}>
      <button
        type="button"
        onClick={onDecrement}
        disabled={isAtMin}
        aria-label={`Decrease ${productName} quantity`}
        className={buttonClass}
      >
        <Minus className="h-2.5 w-2.5 stroke-[2.25]" aria-hidden="true" />
      </button>
      <span className="min-w-[14px] text-center text-xs font-semibold tabular-nums text-slate-800">
        {quantity}
      </span>
      <button
        type="button"
        onClick={onIncrement}
        disabled={isAtMax}
        aria-label={`Increase ${productName} quantity`}
        className={buttonClass}
      >
        <Plus className="h-2.5 w-2.5 stroke-[2.25]" aria-hidden="true" />
      </button>
    </div>
  );
}
