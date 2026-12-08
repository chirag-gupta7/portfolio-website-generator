import React, { createContext, useContext, useReducer, useEffect } from 'react';

const PortfolioContext = createContext();

const initialState = {
  currentStep: 0,
  personal: {
    name: '',
    title: '',
    bio: '',
    photo: null,
    email: '',
    phone: '',
    location: ''
  },
  projects: [],
  skills: [],
  experience: [],
  contact: {
    email: '',
    social: {
      github: '',
      linkedin: '',
      twitter: '',
      website: ''
    }
  },
  template: {
    selectedTemplate: 'modern',
    theme: 'light'
  }
};

function portfolioReducer(state, action) {
  switch (action.type) {
    case 'SET_CURRENT_STEP':
      return { ...state, currentStep: action.payload };
    case 'UPDATE_PERSONAL':
      return { ...state, personal: { ...state.personal, ...action.payload } };
    case 'ADD_PROJECT':
      return { ...state, projects: [...state.projects, action.payload] };
    case 'UPDATE_PROJECT':
      return {
        ...state,
        projects: state.projects.map((project, index) =>
          index === action.index ? { ...project, ...action.payload } : project
        )
      };
    case 'REMOVE_PROJECT':
      return {
        ...state,
        projects: state.projects.filter((_, index) => index !== action.index)
      };
    case 'ADD_SKILL':
      return { ...state, skills: [...state.skills, action.payload] };
    case 'UPDATE_SKILL':
      return {
        ...state,
        skills: state.skills.map((skill, index) =>
          index === action.index ? { ...skill, ...action.payload } : skill
        )
      };
    case 'REMOVE_SKILL':
      return {
        ...state,
        skills: state.skills.filter((_, index) => index !== action.index)
      };
    case 'ADD_EXPERIENCE':
      return { ...state, experience: [...state.experience, action.payload] };
    case 'UPDATE_EXPERIENCE':
      return {
        ...state,
        experience: state.experience.map((exp, index) =>
          index === action.index ? { ...exp, ...action.payload } : exp
        )
      };
    case 'REMOVE_EXPERIENCE':
      return {
        ...state,
        experience: state.experience.filter((_, index) => index !== action.index)
      };
    case 'UPDATE_CONTACT':
      return { ...state, contact: { ...state.contact, ...action.payload } };
    case 'UPDATE_TEMPLATE':
      return { ...state, template: { ...state.template, ...action.payload } };
    case 'LOAD_FROM_STORAGE':
      return { ...state, ...action.payload };
    case 'RESET_FORM':
      return initialState;
    default:
      return state;
  }
}

export function PortfolioProvider({ children }) {
  const [state, dispatch] = useReducer(portfolioReducer, initialState);

  // Save to localStorage whenever state changes
  useEffect(() => {
    localStorage.setItem('portfolioData', JSON.stringify(state));
  }, [state]);

  // Load from localStorage on mount
  useEffect(() => {
    const savedData = localStorage.getItem('portfolioData');
    if (savedData) {
      try {
        const parsedData = JSON.parse(savedData);
        dispatch({ type: 'LOAD_FROM_STORAGE', payload: parsedData });
      } catch (error) {
        console.error('Failed to load saved data:', error);
      }
    }
  }, []);

  return (
    <PortfolioContext.Provider value={{ state, dispatch }}>
      {children}
    </PortfolioContext.Provider>
  );
}

export function usePortfolio() {
  const context = useContext(PortfolioContext);
  if (!context) {
    throw new Error('usePortfolio must be used within a PortfolioProvider');
  }
  return context;
}