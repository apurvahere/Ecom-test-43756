import React from 'react';
import { LuTruck } from 'react-icons/lu';

import SatisfactionBadge from '../assets/Satisfaction-Badge.png';
import { mockProducts } from '../constants/data';
import type { CartItem, Product } from '../types';
import { CheckoutItem } from './CheckoutItem';

interface CheckoutSummaryProps {
  cart: Record<string, CartItem>;
  onQuantityChange: (productId: string, newQuantity: number) => void;
}

export const CheckoutSummary: React.FC<CheckoutSummaryProps> = ({
  cart,
  onQuantityChange,
}) => {
  // Get full product details for items in cart
  const cartItems = Object.values(cart)
    .filter((item) => item.quantity > 0)
    .map((item) => ({
      ...item,
      product: mockProducts.find((p) => p.id === item.productId) as Product,
    }))
    .filter((item) => item.product !== undefined);

  // Group by category
  const groupedItems = cartItems.reduce(
    (acc, item) => {
      const category = item.product.category || 'accessory';
      if (!acc[category]) acc[category] = [];
      acc[category].push(item);
      return acc;
    },
    {} as Record<string, typeof cartItems>
  );

  // Calculate totals
  let totalOriginal = 0;
  let totalFinal = 0;

  cartItems.forEach((item) => {
    const qty = item.quantity;
    const price = item.product.price * qty;
    const original = (item.product.originalPrice || item.product.price) * qty;
    totalFinal += price;
    totalOriginal += original;
  });

  const savings = totalOriginal - totalFinal;

  const renderGroup = (category: string, title: string) => {
    const items = groupedItems[category];
    if (!items || items.length === 0) return null;

    return (
      <div className="pt-3.75 border-t border-[#CED6DE]">
        <h4 className="text-xs leading-4 text-[#A8B2BD] uppercase tracking-wider">
          {title}
        </h4>
        <div className="flex flex-col gap-3 mt-2 mb-2.5">
          {items.map((item) => (
            <CheckoutItem
              key={item.productId}
              product={item.product}
              quantity={item.quantity}
              onQuantityChange={onQuantityChange}
            />
          ))}
        </div>
      </div>
    );
  };

  return (
    <div className="bg-[#EDF4FF] md:rounded-2xl p-3.75 md:px-4 md:py-3 lg:px-5 lg:py-3.75 text-slate-900 w-full mx-auto">
      <p className="uppercase text-slate-500 font-normal mb-3">Review</p>
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_400px] xl:grid-cols-1 gap-2 lg:gap-13 xl:gap-2.5 p-1.25">
        {/* Left Column - Cart Items */}
        <div>
          <h2 className="text-[22px] tracking-wide mb-1.25">
            Your security system
          </h2>
          <p className="text-[#1f1f1fbf] mb-2.5 text-xs tracking-wide max-w-md">
            Review your personalized protection system designed to keep what
            matters most safe.
          </p>

          <div className="flex flex-col">
            {renderGroup('camera', 'Cameras')}
            {renderGroup('sensor', 'Sensors')}
            {renderGroup('accessory', 'Accessories')}
            {renderGroup('plan', 'Plan')}

            {/* Fast Shipping Row */}
            <div className="flex items-center justify-between py-4 border-t border-[#CED6DE]">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-white rounded-lg border border-slate-100 flex items-center justify-center text-teal-600">
                  <LuTruck size={24} />
                </div>
                <span className="font-medium text-slate-800 text-[15px]">
                  Fast Shipping
                </span>
              </div>
              <div className="flex flex-col md:flex-row lg:flex-col items-center gap-0 md:gap-2.5 lg:gap-0">
                <span className="text-slate-400 text-sm md:text-base lg:text-sm leading-4 line-through font-medium">
                  $5.99
                </span>
                <span className="font-semibold text-sm md:text-base lg:text-sm leading-4 text-indigo-600">
                  FREE
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column - Summary */}
        <div className="flex flex-col justify-between md:h-max">
          <div className="flex flex-row md:flex-col xl:flex-row justify-between">
            <div className="flex items-start gap-4">
              {/* Guarantee Badge */}
              <img
                src={SatisfactionBadge}
                alt="100% Wyze satisfaction guarantee"
                className="w-19.5 h-19.5 lg:w-32.5 lg:h-32.5 xl:w-19.5 xl:h-19.5 shrink-0 object-contain"
              />

              <div className="pt-2 hidden md:block xl:hidden">
                <h3 className="text-lg font-bold mb-2 leading-relaxed">
                  30-day hassle-free returns
                </h3>
                <p className="text-slate-600 text-lg leading-relaxed">
                  If you're not totally in love with the product, we will refund
                  you 100%.
                </p>
              </div>
            </div>

            <div className="flex flex-col md:flex-row xl:flex-col items-end justify-evenly md:justify-between xl:justify-evenly gap-2">
              <div className="bg-indigo-600 text-white text-xs md:text-base lg:text-xs leading-[100%] px-2 py-1.25 md:px-3 md:py-1 rounded">
                as low as ${(totalFinal / 12).toFixed(2)}/mo
              </div>

              <div className="flex items-baseline gap-2">
                {savings > 0 && (
                  <span className="text-slate-500 line-through text-lg md:text-[22px] lg:text-lg leading-5 font-medium">
                    ${totalOriginal.toFixed(2)}
                  </span>
                )}
                <span className="text-indigo-700 font-bold text-2xl md:text-[28px] lg:text-2xl leading-8">
                  ${totalFinal.toFixed(2)}
                </span>
              </div>
            </div>
          </div>
          <div className="flex flex-col mt-auto">
            {savings > 0 && (
              <p className="text-teal-500 font-semibold text-xs md:text-[13px] text-center mt-2.5 md:mt-2">
                Congrats! You're saving ${savings.toFixed(2)} on your security
                bundle!
              </p>
            )}
            <button className="w-full bg-[#4f46e5] hover:bg-[#4338ca] text-white font-bold py-3 px-4 rounded text-lg transition-colors shadow-sm mt-1 md:mt-2">
              Checkout
            </button>
            <a
              href="#"
              className="text-center text-slate-500 text-xs md:text-sm hover:text-slate-700 hover:underline italic underline mt-2"
            >
              Save my system for later
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
