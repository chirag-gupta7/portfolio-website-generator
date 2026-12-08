import React from 'react';
import { PortfolioProvider } from './context/PortfolioContext';
import FormWizard from './components/FormWizard';
import './App.css';

function App() {
  console.log('App component is rendering');
  
  return (
    <PortfolioProvider>
      <div className="App">
        <FormWizard />
      </div>
    </PortfolioProvider>
  );
}

export default App;
