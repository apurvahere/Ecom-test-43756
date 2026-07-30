import clsx from 'clsx';
import type { ReactNode } from 'react';
import React from 'react';
import { LuChevronDown, LuChevronUp } from 'react-icons/lu';

import type { StepData } from '../../../shared/types';

interface StepAccordionItemProps {
  step: StepData;
  stepNumber: number;
  totalSteps: number;
  isOpen: boolean;
  onToggle: () => void;
  summary?: string;
  children?: ReactNode;
}

export const StepAccordionItem: React.FC<StepAccordionItemProps> = ({
  step,
  stepNumber,
  totalSteps,
  isOpen,
  onToggle,
  summary,
  children,
}) => {
  const Icon = step.icon;

  return (
    <div
      className={clsx(
        'border-b-[0.5px] border-ui-border-dark w-full',
        isOpen ? 'bg-ui-blue-50 rounded-lg border-b-0!' : 'bg-white'
      )}
    >
      <div className="py-1.25 px-3.75 border-b-[0.5px] border-ui-border-dark h-max">
        <span className="text-xxs font-semibold text-ui-gray-800 tracking-wider uppercase">
          Step {stepNumber} of {totalSteps}
        </span>
      </div>

      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between px-3.75 py-5 text-left group"
        aria-expanded={isOpen}
      >
        <div className="flex items-center gap-2">
          <Icon
            className={clsx(
              'h-5 w-5 md:w-6.5 md:h-6.5 lg:h-7.5 lg:w-7.5 transition-colors',
              isOpen
                ? 'text-indigo-600'
                : 'text-ui-gray-500 group-hover:text-slate-600'
            )}
          />
          <h2 className="text-lg md:text-[30px] lg:text-[22px] font-semibold text-slate-900">
            {step.title}
          </h2>
        </div>

        <div className="flex items-center gap-1">
          {summary && (
            <span className="text-sm leading-4.5 font-medium text-indigo-600">
              {summary}
            </span>
          )}
          {isOpen ? (
            <LuChevronUp className="w-4 h-4 text-indigo-600" />
          ) : (
            <LuChevronDown className="w-4 h-4 text-indigo-600" />
          )}
        </div>
      </button>

      {/* Expandable content area */}
      <div
        className={clsx(
          'overflow-hidden transition-all duration-300 ease-in-out',
          isOpen ? 'max-h-[3000px] opacity-100 mb-6' : 'max-h-0 opacity-0 mb-0'
        )}
      >
        <div className="px-3.75">{children}</div>
      </div>
    </div>
  );
};
