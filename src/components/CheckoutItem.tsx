import React from 'react';
import { LuMinus, LuPlus } from 'react-icons/lu';

import type { Product } from '../types';

interface CheckoutItemProps {
  product: Product;
  quantity: number;
  onQuantityChange: (productId: string, newQuantity: number) => void;
}

export const CheckoutItem: React.FC<CheckoutItemProps> = ({
  product,
  quantity,
  onQuantityChange,
}) => {
  const itemTotal = product.price * quantity;
  const originalTotal = product.originalPrice
    ? product.originalPrice * quantity
    : undefined;
  const isPlan = product.category === 'plan';

  return (
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-4 flex-1">
        <div className="w-12 h-12 bg-white rounded-lg border border-slate-100 flex items-center justify-center overflow-hidden shrink-0">
          <img
            src={product.image}
            alt={product.name}
            className="max-w-[80%] max-h-[80%] object-contain"
          />
        </div>
        <span className="font-medium text-slate-800 text-[15px]">
          {product.name}
        </span>
      </div>

      <div className="flex items-center gap-4">
        {/* Compact Quantity Selector */}
        {!isPlan && (
          <div className="flex items-center gap-2">
            <button
              onClick={() =>
                onQuantityChange(product.id, Math.max(0, quantity - 1))
              }
              disabled={quantity === 0}
              className={`w-5 h-5 rounded flex items-center justify-center transition-colors shrink-0 ${
                quantity === 0
                  ? 'border-2 border-slate-100 bg-transparent text-slate-300 cursor-not-allowed'
                  : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
              }`}
              aria-label="Decrease quantity"
            >
              <LuMinus size={12} strokeWidth={2.5} />
            </button>
            <span className="w-3 text-center text-sm leading-4 font-medium text-slate-900 shrink-0">
              {quantity}
            </span>
            <button
              onClick={() => onQuantityChange(product.id, quantity + 1)}
              className="w-5 h-5 rounded bg-white border border-slate-200 flex items-center justify-center text-slate-600 hover:bg-slate-50 transition-colors shrink-0"
              aria-label="Increase quantity"
            >
              <LuPlus size={12} strokeWidth={2.5} />
            </button>
          </div>
        )}

        {/* Pricing */}
        <div className="flex flex-col md:flex-row lg:flex-col items-center gap-0.5 md:gap-2 lg:gap-0 min-w-10 md:min-w-22.5 lg:min-w-10 justify-end">
          {originalTotal !== undefined && originalTotal > itemTotal && (
            <span className="text-slate-400 text-sm md:text-base lg:text-sm leading-4 line-through font-medium">
              ${originalTotal.toFixed(2)}
              {isPlan && '/mo'}
            </span>
          )}

          <span
            className={`font-semibold text-sm md:text-base lg:text-sm leading-4 ${product.price === 0 ? 'text-indigo-600' : 'text-indigo-600'}`}
          >
            {product.price === 0
              ? 'FREE'
              : `$${itemTotal.toFixed(2)}${isPlan ? '/mo' : ''}`}
          </span>
        </div>
      </div>
    </div>
  );
};
