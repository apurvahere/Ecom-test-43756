import React from 'react';
import { LuMinus, LuPlus } from 'react-icons/lu';

import type { Product } from '../types';

interface ProductCardProps {
  product: Product;
  quantity: number;
  selectedColor?: string;
  onQuantityChange: (productId: string, newQuantity: number) => void;
  onColorChange: (productId: string, colorName: string) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  quantity,
  selectedColor,
  onQuantityChange,
  onColorChange,
}) => {
  const isSelected = quantity > 0;

  return (
    <div
      className={`relative flex flex-col p-4 rounded-xl border-2 transition-all duration-200 bg-white ${
        isSelected
          ? 'border-indigo-600 shadow-[0_0_15px_rgba(79,70,229,0.1)]'
          : 'border-slate-200 hover:border-slate-300'
      }`}
    >
      {/* Badge */}
      {product.discountBadge && (
        <span className="absolute top-3 left-3 bg-indigo-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-full z-10 tracking-wide">
          {product.discountBadge}
        </span>
      )}

      {/* Image container */}
      <div className="h-32 w-full flex items-center justify-center mb-4 mt-2">
        <img
          src={product.image}
          alt={product.name}
          className="max-h-full max-w-full object-contain"
        />
      </div>

      {/* Details */}
      <div className="flex-1 flex flex-col">
        <h3 className="text-slate-900 font-semibold text-[15px] mb-1">
          {product.name}
        </h3>
        <p className="text-slate-500 text-[11px] leading-relaxed mb-4 flex-1">
          {product.description}{' '}
          <a href="#" className="text-indigo-600 font-medium hover:underline">
            Learn More
          </a>
        </p>

        {/* Color selection */}
        {product.colors && product.colors.length > 0 && (
          <div className="flex items-center gap-2 mb-4">
            {product.colors.map((color) => (
              <button
                key={color.name}
                onClick={() => onColorChange(product.id, color.name)}
                className={`flex items-center gap-1.5 px-2 py-1 rounded-md border text-[10px] font-medium transition-colors ${
                  selectedColor === color.name
                    ? 'border-slate-300 bg-slate-50 text-slate-900'
                    : 'border-transparent text-slate-500 hover:bg-slate-50'
                }`}
                aria-label={`Select color ${color.name}`}
              >
                <span
                  className="w-3 h-3 rounded-full border border-slate-200"
                  style={{ backgroundColor: color.hex }}
                />
                {color.name}
              </button>
            ))}
          </div>
        )}

        {/* Bottom actions and price */}
        <div className="flex items-center justify-between mt-auto pt-2">
          <div className="flex items-center border border-slate-200 rounded-lg overflow-hidden bg-slate-50">
            <button
              onClick={() =>
                onQuantityChange(product.id, Math.max(0, quantity - 1))
              }
              className="p-1.5 text-slate-500 hover:text-slate-700 hover:bg-slate-100 transition-colors"
              aria-label="Decrease quantity"
            >
              <LuMinus size={14} />
            </button>
            <span className="w-6 text-center text-xs font-semibold text-slate-700">
              {quantity}
            </span>
            <button
              onClick={() => onQuantityChange(product.id, quantity + 1)}
              className="p-1.5 text-slate-500 hover:text-slate-700 hover:bg-slate-100 transition-colors"
              aria-label="Increase quantity"
            >
              <LuPlus size={14} />
            </button>
          </div>

          <div className="flex flex-col items-end">
            <div className="flex items-center gap-1.5">
              {product.originalPrice && (
                <span className="text-red-500 text-[11px] line-through decoration-red-500/50">
                  ${product.originalPrice.toFixed(2)}
                </span>
              )}
              <span className="text-slate-900 font-bold text-sm">
                ${product.price.toFixed(2)}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
