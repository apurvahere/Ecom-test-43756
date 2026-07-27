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
      <div className="pt-3.75 border-t border-b border-[#CED6DE]">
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
    <div className="bg-[#EDF4FF] md:rounded-2xl p-3.75 sm:p-10 text-slate-900 w-full mx-auto max-w-7xl">
      <p className="uppercase text-slate-500 font-normal mb-4">Review</p>
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_400px] gap-12 lg:gap-24">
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
            <div className="flex items-center justify-between py-4">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-white rounded-lg border border-slate-100 flex items-center justify-center text-teal-600">
                  <LuTruck size={24} />
                </div>
                <span className="font-medium text-slate-800 text-[15px]">
                  Fast Shipping
                </span>
              </div>
              <div className="flex flex-col md:flex-row items-center gap-2">
                <span className="text-slate-400 text-[13px] line-through font-medium">
                  $5.99
                </span>
                <span className="font-bold text-[15px] text-indigo-600">
                  FREE
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column - Summary */}
        <div className="flex flex-col">
          <div className="flex items-start gap-4 mb-10">
            {/* Guarantee Badge */}
            <img
              src={SatisfactionBadge}
              alt="100% Wyze satisfaction guarantee"
              className="w-[78px] h-[78px] lg:w-[130px] lg:h-[130px] shrink-0 object-contain"
            />

            <div className="pt-2">
              <h3 className="text-[17px] font-bold mb-2">
                30-day hassle-free returns
              </h3>
              <p className="text-slate-600 text-[14.5px] leading-relaxed">
                If you're not totally in love with the product, we will refund
                you 100%.
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-4 mt-auto">
            <div className="flex items-end justify-between">
              <div className="bg-indigo-600 text-white text-[13px] font-medium px-3 py-1 rounded">
                as low as ${(totalFinal / 12).toFixed(2)}/mo
              </div>

              <div className="flex items-baseline gap-2">
                {savings > 0 && (
                  <span className="text-slate-500 line-through text-lg font-medium">
                    ${totalOriginal.toFixed(2)}
                  </span>
                )}
                <span className="text-indigo-700 font-bold text-4xl">
                  ${totalFinal.toFixed(2)}
                </span>
              </div>
            </div>

            {savings > 0 && (
              <p className="text-teal-500 font-semibold text-[13px] text-center mt-2">
                Congrats! You're saving ${savings.toFixed(2)} on your security
                bundle!
              </p>
            )}

            <button className="w-full bg-[#4f46e5] hover:bg-[#4338ca] text-white font-bold py-4 rounded-xl text-lg transition-colors shadow-sm mt-2">
              Checkout
            </button>

            <a
              href="#"
              className="text-center text-slate-500 text-sm hover:text-slate-700 hover:underline italic mt-2"
            >
              Save my system for later
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
