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

      <div className="flex items-center gap-6">
        {/* Compact Quantity Selector */}
        <div className="flex items-center bg-white border border-slate-200 rounded overflow-hidden shadow-sm h-7">
          <button
            onClick={() =>
              onQuantityChange(product.id, Math.max(0, quantity - 1))
            }
            className="px-2 text-slate-500 hover:text-slate-800 hover:bg-slate-50 transition-colors h-full flex items-center justify-center"
            aria-label="Decrease quantity"
          >
            <LuMinus size={12} strokeWidth={3} />
          </button>
          <span className="w-6 text-center text-[13px] font-semibold text-slate-700">
            {quantity}
          </span>
          <button
            onClick={() => onQuantityChange(product.id, quantity + 1)}
            className="px-2 text-slate-500 hover:text-slate-800 hover:bg-slate-50 transition-colors h-full flex items-center justify-center"
            aria-label="Increase quantity"
          >
            <LuPlus size={12} strokeWidth={3} />
          </button>
        </div>

        {/* Pricing */}
        <div className="flex flex-col md:flex-row items-center gap-0.5 md:gap-2 min-w-11.25 md:min-w-22.5 justify-end">
          {originalTotal !== undefined && originalTotal > itemTotal && (
            <span className="text-slate-400 text-[13px] line-through font-medium">
              ${originalTotal.toFixed(2)}
            </span>
          )}

          <span
            className={`font-bold text-[15px] ${product.price === 0 ? 'text-indigo-600' : 'text-indigo-600'}`}
          >
            {product.price === 0 ? 'FREE' : `$${itemTotal.toFixed(2)}`}
          </span>
        </div>
      </div>
    </div>
  );
};
