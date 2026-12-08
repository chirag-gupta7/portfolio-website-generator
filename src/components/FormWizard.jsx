import React from 'react';
import { usePortfolio } from '../context/PortfolioContext';
import PersonalInfoStep from './FormSteps/PersonalInfoStep';
import ProjectsStep from './FormSteps/ProjectsStep';
import SkillsStep from './FormSteps/SkillsStep';
import ExperienceStep from './FormSteps/ExperienceStep';
import ContactStep from './FormSteps/ContactStep';
import TemplateStep from './FormSteps/TemplateStep';
import PreviewStep from './FormSteps/PreviewStep';
import StepNavigation from './StepNavigation';
import ProgressBar from './ProgressBar';
import './FormWizard.css';

const steps = [
  { component: PersonalInfoStep, title: 'Personal Info', description: 'Tell us about yourself' },
  { component: ProjectsStep, title: 'Projects', description: 'Showcase your work' },
  { component: SkillsStep, title: 'Skills', description: 'Your technical abilities' },
  { component: ExperienceStep, title: 'Experience', description: 'Your work history' },
  { component: ContactStep, title: 'Contact', description: 'How to reach you' },
  { component: TemplateStep, title: 'Template', description: 'Choose your design' },
  { component: PreviewStep, title: 'Preview & Download', description: 'Final review' }
];

function FormWizard() {
  const { state, dispatch } = usePortfolio();
  const { currentStep } = state;
  
  const CurrentStepComponent = steps[currentStep].component;

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      dispatch({ type: 'SET_CURRENT_STEP', payload: currentStep + 1 });
    }
  };

  const handlePrevious = () => {
    if (currentStep > 0) {
      dispatch({ type: 'SET_CURRENT_STEP', payload: currentStep - 1 });
    }
  };

  const handleStepClick = (stepIndex) => {
    dispatch({ type: 'SET_CURRENT_STEP', payload: stepIndex });
  };

  return (
    <div className="form-wizard">
      <div className="wizard-header">
        <h1>Portfolio Website Generator</h1>
        <p>Create your professional portfolio in minutes</p>
        <ProgressBar currentStep={currentStep} totalSteps={steps.length} />
      </div>

      <div className="wizard-content">
        <div className="step-sidebar">
          {steps.map((step, index) => (
            <div
              key={index}
              className={`step-item ${index === currentStep ? 'active' : ''} ${
                index < currentStep ? 'completed' : ''
              }`}
              onClick={() => handleStepClick(index)}
            >
              <div className="step-number">{index + 1}</div>
              <div className="step-info">
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="step-content">
          <div className="step-header">
            <h2>{steps[currentStep].title}</h2>
            <p>{steps[currentStep].description}</p>
          </div>
          
          <div className="step-form">
            <CurrentStepComponent />
          </div>

          <StepNavigation
            currentStep={currentStep}
            totalSteps={steps.length}
            onNext={handleNext}
            onPrevious={handlePrevious}
          />
        </div>
      </div>
    </div>
  );
}

export default FormWizard;