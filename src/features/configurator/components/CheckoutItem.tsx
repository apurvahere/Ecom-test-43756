import clsx from 'clsx';
import React from 'react';

import type { Product } from '../../../shared/types';
import { QuantitySelector } from './QuantitySelector';

interface CheckoutItemProps {
  product: Product;
  quantity: number;
  color?: string;
  onQuantityChange: (productId: string, newQuantity: number) => void;
}

export function ProductTitle({
  title,
  type,
  color,
}: {
  title: string;
  type: string;
  color?: string;
}) {
  const [firstWord, ...rest] = title.split(' ');
  const isPlan = type === 'plan';
  const displayTitle = color ? `${title} (${color})` : title;

  return (
    <p className="font-medium text-xs sm:text-base md:text-lg lg:text-base leading-[100%]">
      {isPlan ? (
        <>
          <span className="text-slate-800">{firstWord}</span>{' '}
          <span className="text-indigo-600">{rest.join(' ')}</span>
        </>
      ) : (
        <span className="text-slate-800">{displayTitle}</span>
      )}
    </p>
  );
}

export const CheckoutItem: React.FC<CheckoutItemProps> = ({
  product,
  quantity,
  color,
  onQuantityChange,
}) => {
  const itemTotal = product.price * quantity;
  const originalTotal = product.originalPrice
    ? product.originalPrice * quantity
    : undefined;
  const isPlan = product.category === 'plan';

  return (
    <div className="flex items-center justify-between">
      <div
        className={clsx(
          'flex items-center flex-1',
          product.imageType === 'Icon' ? 'gap-1' : 'gap-3 sm:gap-4'
        )}
      >
        {product.imageType === 'Icon' ? (
          <div className="w-8 h-12 flex items-center justify-center">
            <product.image size={30} />
          </div>
        ) : (
          <div className="w-12 h-12 bg-white rounded-lg border border-slate-100 flex items-center justify-center overflow-hidden shrink-0">
            <img
              src={
                color
                  ? product.colors?.find((c) => c.name === color)?.image ||
                    (product.image as string)
                  : (product.image as string)
              }
              alt={product.name}
              className="max-w-[80%] max-h-[80%] object-contain"
            />
          </div>
        )}

        <ProductTitle
          title={product.name}
          type={product.category as string}
          color={color}
        />
      </div>

      <div className="flex items-center gap-4">
        {/* Compact Quantity Selector */}
        {!isPlan && (
          <QuantitySelector
            quantity={quantity}
            onDecrease={() =>
              onQuantityChange(product.id, Math.max(0, quantity - 1))
            }
            onIncrease={() => onQuantityChange(product.id, quantity + 1)}
            decreaseDisabled={quantity === 0}
            increaseDisabled={quantity > 0 && product.price === 0}
            maxQuantity={
              product.colors?.find((c) => c.name === color)?.stock ??
              product.stock
            }
            variant="compact"
          />
        )}

        {/* Pricing */}
        <div className="flex flex-col md:flex-row lg:flex-col items-center gap-0.5 md:gap-2 lg:gap-0 min-w-12 sm:min-w-22.5 md:min-w-30 lg:min-w-12 justify-end">
          {originalTotal !== undefined && originalTotal > itemTotal && (
            <span className="text-slate-400 text-sm md:text-base lg:text-sm leading-4 line-through font-medium">
              ${originalTotal.toFixed(2)}
              {isPlan && '/mo'}
            </span>
          )}

          <span
            className={clsx(
              'font-semibold text-sm md:text-base lg:text-sm leading-4',
              product.price === 0 ? 'text-indigo-600' : 'text-indigo-600'
            )}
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
