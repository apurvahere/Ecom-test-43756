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
  const [cart, setCart] = useState<Record<string, CartItem>>({
    'cam-v4': { productId: 'cam-v4', quantity: 1, color: 'White' },
    'cam-pan-v3': { productId: 'cam-pan-v3', quantity: 2, color: 'White' },
    'sense-motion': { productId: 'sense-motion', quantity: 2 },
    'sense-hub': { productId: 'sense-hub', quantity: 1 },
    microsd: { productId: 'microsd', quantity: 2 },
    'cam-unlimited': { productId: 'cam-unlimited', quantity: 1 },
  });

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

  const getCategoryCount = (stepId: string) => {
    let category = '';
    if (stepId === 'cameras') category = 'camera';
    else if (stepId === 'sensors') category = 'sensor';
    else if (stepId === 'extra') category = 'accessory';
    else if (stepId === 'plan') category = 'plan';

    return Object.values(cart).reduce((acc, item) => {
      const product = mockProducts.find((p) => p.id === item.productId);
      if (product?.category === category) return acc + item.quantity;
      return acc;
    }, 0);
  };

  return (
    <div className="mx-auto py-0 md:py-0 w-full flex flex-col xl:flex-row justify-between items-start md:gap-7.25 max-w-[1735px]">
      <div className="w-full flex flex-col">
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
              getCategoryCount(step.id) > 0
                ? `${getCategoryCount(step.id)} selected`
                : undefined
            }
          >
            <div className="bg-indigo-50/30 rounded-b-2xl border-t border-slate-100">
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-2 2xl:grid-cols-3 gap-3.75">
                {mockProducts
                  .filter((product) => {
                    if (step.id === 'cameras')
                      return product.category === 'camera';
                    if (step.id === 'sensors')
                      return product.category === 'sensor';
                    if (step.id === 'extra')
                      return product.category === 'accessory';
                    if (step.id === 'plan') return product.category === 'plan';
                    return false;
                  })
                  .map((product) => (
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

              {index < steps.length - 1 && (
                <div className="mt-6 flex justify-center">
                  <button
                    onClick={() => setActiveStep(steps[index + 1].id)}
                    className="px-6 py-2.5 border border-indigo-600 text-indigo-700 bg-white hover:bg-indigo-50 font-medium rounded-lg transition-colors flex items-center justify-center min-w-[250px]"
                  >
                    Next: {steps[index + 1].title}
                  </button>
                </div>
              )}
            </div>
          </StepAccordionItem>
        ))}
      </div>

      <div className="w-full xl:max-w-100">
        <CheckoutSummary cart={cart} onQuantityChange={handleQuantityChange} />
      </div>
    </div>
  );
};
