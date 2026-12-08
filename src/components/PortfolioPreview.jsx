import React from 'react';
import ModernTemplate from './Templates/ModernTemplate';
import CreativeTemplate from './Templates/CreativeTemplate';
import ProfessionalTemplate from './Templates/ProfessionalTemplate';
import './PortfolioPreview.css';

function PortfolioPreview({ data }) {
  const { template } = data;

  const getTemplateComponent = () => {
    switch (template.selectedTemplate) {
      case 'modern':
        return <ModernTemplate data={data} />;
      case 'creative':
        return <CreativeTemplate data={data} />;
      case 'professional':
        return <ProfessionalTemplate data={data} />;
      default:
        return <ModernTemplate data={data} />;
    }
  };

  return (
    <div className={`portfolio-preview ${template.theme}`}>
      <div className="preview-frame">
        <div className="preview-header">
          <div className="browser-controls">
            <div className="control red"></div>
            <div className="control yellow"></div>
            <div className="control green"></div>
          </div>
          <div className="url-bar">
            {data.personal.name ? `${data.personal.name.toLowerCase().replace(/\s+/g, '')}.com` : 'yourportfolio.com'}
          </div>
        </div>
        <div className="preview-content">
          {getTemplateComponent()}
        </div>
      </div>
    </div>
  );
}

export default PortfolioPreview;