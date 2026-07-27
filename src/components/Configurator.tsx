import React, { useState } from 'react';
import { LuCamera, LuLayoutGrid, LuShield, LuWifi } from 'react-icons/lu';

import { mockProducts } from '../constants/data';
import type { CartItem, StepData } from '../types';
import { CheckoutSummary } from './CheckoutSummary';
import { ProductCard } from './ProductCard';
import { StepAccordionItem } from './StepAccordionItem';

const steps: StepData[] = [
  { id: 'cameras', title: 'Choose your cameras', icon: LuCamera },
  { id: 'plan', title: 'Choose your plan', icon: LuShield },
  { id: 'sensors', title: 'Choose your sensors', icon: LuWifi },
  { id: 'extra', title: 'Add extra protection', icon: LuLayoutGrid },
];

export const Configurator: React.FC = () => {
  const [activeStep, setActiveStep] = useState<string>('cameras');
  const [cart, setCart] = useState<Record<string, CartItem>>({});

  const handleQuantityChange = (productId: string, quantity: number) => {
    setCart((prev) => {
      if (quantity === 0) {
        const newCart = { ...prev };
        delete newCart[productId];
        return newCart;
      }

      return {
        ...prev,
        [productId]: {
          ...(prev[productId] || {
            productId,
            quantity,
            color: mockProducts.find((p) => p.id === productId)?.colors?.[0]
              ?.name,
          }),
          quantity,
        },
      };
    });
  };

  const handleColorChange = (productId: string, color: string) => {
    setCart((prev) => ({
      ...prev,
      [productId]: {
        ...(prev[productId] || { productId, quantity: 1 }),
        color,
      },
    }));
  };

  const selectedCamerasCount = Object.values(cart).reduce(
    (acc, item) => acc + item.quantity,
    0
  );

  return (
    <div className="mx-auto py-0 md:py-12 w-full flex flex-col xl:flex-row justify-between items-start gap-7.25">
      {/* <div className="w-full flex flex-col">
        <h1 className="block md:hidden text-3xl font-bold text-slate-900 text-center">
          Let&nbsp;s get started!
        </h1>
        {steps.map((step, index) => (
          <StepAccordionItem
            key={step.id}
            step={step}
            stepNumber={index + 1}
            totalSteps={steps.length}
            isOpen={activeStep === step.id}
            onToggle={() =>
              setActiveStep(activeStep === step.id ? '' : step.id)
            }
            summary={
              step.id === 'cameras' && selectedCamerasCount > 0
                ? `${selectedCamerasCount} selected`
                : undefined
            }
          >
            {step.id === 'cameras' && (
              <div className="bg-indigo-50/30 -mx-6 sm:-mx-8 px-6 sm:px-8 py-6 rounded-b-2xl border-t border-slate-100">
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
                  {mockProducts.map((product) => (
                    <div key={product.id} className="w-full">
                      <ProductCard
                        product={product}
                        quantity={cart[product.id]?.quantity || 0}
                        selectedColor={cart[product.id]?.color}
                        onQuantityChange={handleQuantityChange}
                        onColorChange={handleColorChange}
                      />
                    </div>
                  ))}
                </div>

                <div className="mt-6 flex justify-center">
                  <button
                    onClick={() => setActiveStep('plan')}
                    className="px-6 py-2.5 border border-indigo-600 text-indigo-700 bg-white hover:bg-indigo-50 font-medium rounded-lg transition-colors flex items-center justify-center min-w-[250px]"
                  >
                    Next: Choose your {steps[index + 1]?.id || 'next step'}
                  </button>
                </div>
              </div>
            )}

            {step.id !== 'cameras' && (
              <div className="py-8 text-center text-slate-500">
                Content for {step.title} goes here.
              </div>
            )}
          </StepAccordionItem>
        ))}
      </div> */}

      <div className="mt-8">
        <CheckoutSummary cart={cart} onQuantityChange={handleQuantityChange} />
      </div>
    </div>
  );
};
