import clsx from 'clsx';
import React from 'react';

import { mockProducts } from '../../../shared/constants/data';
import { useCart } from '../hooks/useCart';
import { useSteps } from '../hooks/useSteps';
import { CheckoutSummary } from './CheckoutSummary';
import { ProductCard } from './ProductCard';
import { StepAccordionItem } from './StepAccordionItem';

export const Configurator: React.FC = () => {
  const { steps, activeStep, toggleStep, goToNextStep } = useSteps();
  const {
    // activeVariants,
    getActiveVariant,
    getVariantQuantity,
    getProductTotalQuantity,
    handleQuantityChange,
    handleColorChange,
    saveForLater,
    getStepCategoryCount,
    groupedItems,
    totals,
  } = useCart();

  return (
    <div className="mx-auto py-0 md:py-0 w-full flex flex-col xl:flex-row justify-between items-start md:gap-7.25 max-w-[1735px] sm:my-2.5">
      <div className="w-full flex flex-col">
        <h1 className="block sm:hidden text-3xl font-bold text-slate-900 text-center leading-[100%] my-2.5">
          Let&nbsp;s get started!
        </h1>
        {steps.map((step, index) => (
          <StepAccordionItem
            key={step.id}
            step={step}
            stepNumber={index + 1}
            totalSteps={steps.length}
            isOpen={activeStep === step.id}
            onToggle={() => toggleStep(step.id)}
            summary={
              getStepCategoryCount(step.id) > 0
                ? `${getStepCategoryCount(step.id)} selected`
                : undefined
            }
          >
            <div className="bg-indigo-50/30 rounded-b-2xl border-t border-slate-100">
              <div className="grid grid-cols-1 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-4 2xl:grid-cols-6 gap-3.75">
                {(() => {
                  const stepProducts = mockProducts.filter((product) => {
                    if (step.id === 'cameras')
                      return product.category === 'camera';
                    if (step.id === 'sensors')
                      return product.category === 'sensor';
                    if (step.id === 'extra')
                      return product.category === 'accessory';
                    if (step.id === 'plan') return product.category === 'plan';
                    return false;
                  });
                  const count = stepProducts.length;

                  return stepProducts.map((product, index) => {
                    const isLast = index === count - 1;
                    const orphan2 = isLast && count % 2 === 1;
                    const orphan3 = isLast && count % 3 === 1;

                    return (
                      <div
                        key={product.id}
                        className={clsx(
                          'w-full sm:col-span-2 md:col-span-2 lg:col-span-2 2xl:col-span-2',
                          orphan2
                            ? 'sm:col-start-2 lg:col-start-2'
                            : 'sm:col-start-auto lg:col-start-auto',
                          orphan3
                            ? 'md:col-start-3 2xl:col-start-3'
                            : 'md:col-start-auto 2xl:col-start-auto'
                        )}
                      >
                        <ProductCard
                          product={product}
                          quantity={getVariantQuantity(
                            product.id,
                            getActiveVariant(product.id)
                          )}
                          totalQuantity={getProductTotalQuantity(product.id)}
                          selectedColor={getActiveVariant(product.id)}
                          onQuantityChange={(id, qty) =>
                            handleQuantityChange(id, qty, getActiveVariant(id))
                          }
                          onColorChange={handleColorChange}
                        />
                      </div>
                    );
                  });
                })()}
              </div>

              {index < steps.length - 1 && (
                <div className="mt-6 flex justify-center">
                  <button
                    onClick={() => goToNextStep(index)}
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
        <CheckoutSummary
          groupedItems={groupedItems}
          totals={totals}
          onQuantityChange={handleQuantityChange}
          onSaveForLater={saveForLater}
        />
      </div>
    </div>
  );
};
