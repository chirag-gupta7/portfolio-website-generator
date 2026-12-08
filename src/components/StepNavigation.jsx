import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import './StepNavigation.css';

function StepNavigation({ currentStep, totalSteps, onNext, onPrevious }) {
  const isFirstStep = currentStep === 0;
  const isLastStep = currentStep === totalSteps - 1;

  return (
    <div className="step-navigation">
      <button
        type="button"
        onClick={onPrevious}
        disabled={isFirstStep}
        className="nav-button prev-button"
      >
        <ChevronLeft size={20} />
        Previous
      </button>

      <button
        type="button"
        onClick={onNext}
        disabled={isLastStep}
        className="nav-button next-button"
      >
        Next
        <ChevronRight size={20} />
      </button>
    </div>
  );
}

export default StepNavigation;