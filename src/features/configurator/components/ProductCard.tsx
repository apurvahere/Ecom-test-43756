import clsx from 'clsx';
import React from 'react';

import type { Product } from '../../../shared/types';
import { QuantitySelector } from './QuantitySelector';

interface ProductCardProps {
  product: Product;
  quantity: number;
  totalQuantity?: number;
  selectedColor?: string;
  onQuantityChange: (productId: string, newQuantity: number) => void;
  onColorChange: (productId: string, colorName: string) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  quantity,
  totalQuantity = quantity,
  selectedColor,
  onQuantityChange,
  onColorChange,
}) => {
  const isSelected = totalQuantity > 0;
  const isPlan = product.category === 'plan';
  const maxStock =
    product.colors?.find((c) => c.name === selectedColor)?.stock ??
    product.stock;

  return (
    <div
      className={clsx(
        'relative h-full flex flex-col md:flex-col lg:flex-row items-center gap-4.75 p-4 md:p-2.75 rounded-xl border-2 transition-all duration-200 bg-white',
        isSelected
          ? 'border-indigo-600 shadow-[0_0_15px_rgba(79,70,229,0.1)]'
          : 'border-slate-200 hover:border-slate-300'
      )}
    >
      {/* Badge */}
      {product.discountBadge && (
        <span className="absolute top-5 left-3 bg-indigo-600 text-white text-xxs font-bold px-2 py-0.5 rounded-full z-10 tracking-wide">
          {product.discountBadge}
        </span>
      )}

      {/* Image container */}
      <div className="h-64 md:h-32 w-max min-w-50 md:min-w-25 flex items-center justify-center">
        {product.imageType === 'Icon' ? (
          <product.image size={100} />
        ) : (
          <img
            src={product.image as string}
            // {---- Other color products images are not good quality, so we fallback to the default image.----}
            // src={
            //   selectedColor
            //     ? product.colors?.find((c) => c.name === selectedColor)
            //         ?.image || (product.image as string)
            //     : (product.image as string)
            // }
            alt={product.name}
            className="max-h-full max-w-full object-contain"
          />
        )}
      </div>

      {/* Details */}
      <div className="flex-1 flex flex-col gap-2.5 h-max">
        <div className="flex flex-col gap-2">
          <h3 className="text-slate-900 font-semibold text-sm md:text-lg lg:text-base">
            {product.name}
          </h3>
          <p className="text-slate-500 text-xxs md:text-xs leading-relaxed flex-1">
            {product.description}{' '}
            <a href="#" className="text-indigo-600 font-medium underline">
              Learn More
            </a>
          </p>
        </div>

        {/* Color selection */}
        {product.colors && product.colors.length > 0 && (
          <div className="flex flex-nowrap items-center gap-1.5">
            {product.colors.map((color) => (
              <button
                key={color.name}
                onClick={() => onColorChange(product.id, color.name)}
                className={clsx(
                  'flex items-center h-6.5 px-2 py-1 rounded border transition-colors overflow-hidden',
                  selectedColor === color.name
                    ? 'border-teal-500 bg-teal-50/50'
                    : 'border-slate-200 hover:border-slate-300 bg-white'
                )}
                aria-label={`Select color ${color.name}`}
              >
                {color.image && (
                  <img
                    src={color.image}
                    alt={color.name}
                    className="w-5 h-5 object-contain"
                  />
                )}
                <span className="text-xs font-medium text-slate-800">
                  {color.name}
                </span>
              </button>
            ))}
          </div>
        )}

        {/* Bottom actions and price */}
        <div className="flex flex-col gap-1 mt-auto pt-2">
          <div className="flex items-center justify-between">
            <QuantitySelector
              quantity={quantity}
              onDecrease={() =>
                onQuantityChange(product.id, Math.max(0, quantity - 1))
              }
              onIncrease={() => onQuantityChange(product.id, quantity + 1)}
              decreaseDisabled={
                quantity === 0 || (product.price === 0 && quantity < 0)
              }
              increaseDisabled={
                (quantity > 0 && product.price === 0) ||
                (isPlan && quantity >= 1)
              }
              maxQuantity={maxStock}
            />

            <div className="flex flex-col items-end">
              <div className="flex lg:flex-col items-center gap-1.5 lg:gap-0.75">
                {product.originalPrice && (
                  <span className="text-red-500 text-sm md:text-base leading-[100%] line-through decoration-red-500/50">
                    ${product.originalPrice.toFixed(2)}
                    {isPlan ? '/mo' : ''}
                  </span>
                )}
                <span className="text-slate-900 text-sm leading-[100%] md:text-base">
                  {product.price === 0
                    ? 'FREE'
                    : `$${product.price.toFixed(2)}${isPlan ? '/mo' : ''}`}
                </span>
              </div>
            </div>
          </div>
          {/* to show out of stock or quantity left in stock.  */}
          {/* {maxStock !== undefined && (
            <span
              className={clsx(
                'text-xss font-medium leading-none',
                quantity >= maxStock ? 'text-red-500' : 'text-slate-400'
              )}
            >
              {quantity >= maxStock
                ? 'Out of stock'
                : `${maxStock - quantity} left in stock`}
            </span>
          )} */}
        </div>
      </div>
    </div>
  );
};
