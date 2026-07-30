import { useState } from 'react';

import {
  AppsIcon,
  CamIcon,
  ShieldIcon,
  WifiIcon,
} from '../../../shared/components/icons';
import type { StepData } from '../../../shared/types';

export const steps: StepData[] = [
  { id: 'cameras', title: 'Choose your cameras', icon: CamIcon },
  { id: 'plan', title: 'Choose your plan', icon: ShieldIcon },
  { id: 'sensors', title: 'Choose your sensors', icon: WifiIcon },
  { id: 'extra', title: 'Add extra protection', icon: AppsIcon },
];

export const useSteps = () => {
  const [activeStep, setActiveStep] = useState<string>('cameras');

  const toggleStep = (stepId: string) => {
    setActiveStep((prev) => (prev === stepId ? '' : stepId));
  };

  const goToNextStep = (currentIndex: number) => {
    if (currentIndex < steps.length - 1) {
      setActiveStep(steps[currentIndex + 1].id);
    }
  };

  return {
    steps,
    activeStep,
    toggleStep,
    goToNextStep,
  };
};
