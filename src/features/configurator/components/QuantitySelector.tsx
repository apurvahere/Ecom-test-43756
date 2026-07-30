import clsx from 'clsx';
import React from 'react';
import { LuMinus, LuPlus } from 'react-icons/lu';

interface QuantitySelectorProps {
  quantity: number;
  onDecrease: () => void;
  onIncrease: () => void;
  decreaseDisabled?: boolean;
  increaseDisabled?: boolean;
  variant?: 'compact' | 'default';
}

export const QuantitySelector: React.FC<QuantitySelectorProps> = ({
  quantity,
  onDecrease,
  onIncrease,
  decreaseDisabled = false,
  increaseDisabled = false,
  variant = 'default',
}) => {
  const isCompact = variant === 'compact';

  return (
    <div className="flex items-center gap-2">
      <button
        onClick={onDecrease}
        disabled={decreaseDisabled}
        className={clsx(
          'w-5 h-5 rounded flex items-center justify-center transition-colors shrink-0',
          isCompact
            ? decreaseDisabled
              ? 'border-2 border-slate-100 bg-transparent text-slate-300 cursor-not-allowed'
              : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50 cursor-pointer'
            : decreaseDisabled
              ? 'border-2 border-ui-slate-200 text-slate-300 cursor-not-allowed disabled:bg-white disabled:border-ui-slate-300'
              : 'bg-ui-slate-100 text-ui-slate-600 hover:bg-slate-200 cursor-pointer'
        )}
        aria-label="Decrease quantity"
      >
        <LuMinus size={12} strokeWidth={2.5} />
      </button>
      <span
        className={clsx(
          'text-center font-medium text-slate-900 shrink-0',
          isCompact ? 'text-sm leading-4 w-3' : 'text-base leading-5 w-4'
        )}
      >
        {quantity}
      </span>
      <button
        onClick={onIncrease}
        disabled={increaseDisabled}
        className={clsx(
          'w-5 h-5 rounded flex items-center justify-center transition-colors shrink-0',
          isCompact
            ? clsx(
                'text-slate-600 hover:bg-slate-50',
                increaseDisabled
                  ? 'border border-ui-slate-300 bg-ui-gray-100 text-ui-gray-600 cursor-not-allowed'
                  : 'border border-slate-200 bg-white cursor-pointer'
              )
            : increaseDisabled
              ? 'border-2 border-ui-slate-200 text-slate-300 cursor-not-allowed disabled:bg-white disabled:border-ui-slate-300'
              : 'bg-ui-slate-100 text-ui-slate-600 hover:bg-slate-200 cursor-pointer'
        )}
        aria-label="Increase quantity"
      >
        <LuPlus size={12} strokeWidth={2.5} />
      </button>
    </div>
  );
};
