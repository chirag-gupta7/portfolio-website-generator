import React from 'react';
import { usePortfolio } from '../../context/PortfolioContext';
import { Monitor, Palette, Zap, Sun, Moon } from 'lucide-react';
import './TemplateStep.css';

const templates = [
  {
    id: 'modern',
    name: 'Modern',
    description: 'Clean, minimalist design with focus on typography and whitespace',
    icon: <Monitor size={24} />,
    preview: '/previews/modern-preview.jpg',
    features: ['Minimalist design', 'Typography focus', 'Mobile-first', 'Fast loading']
  },
  {
    id: 'creative',
    name: 'Creative',
    description: 'Bold, artistic layout perfect for designers and creative professionals',
    icon: <Palette size={24} />,
    preview: '/previews/creative-preview.jpg',
    features: ['Bold layouts', 'Creative animations', 'Portfolio showcase', 'Visual impact']
  },
  {
    id: 'professional',
    name: 'Professional',
    description: 'Traditional, corporate-friendly design ideal for business professionals',
    icon: <Zap size={24} />,
    preview: '/previews/professional-preview.jpg',
    features: ['Corporate design', 'Professional layout', 'Business-ready', 'Classic styling']
  }
];

function TemplateStep() {
  const { state, dispatch } = usePortfolio();
  const { template } = state;

  const handleTemplateSelect = (templateId) => {
    dispatch({
      type: 'UPDATE_TEMPLATE',
      payload: { selectedTemplate: templateId }
    });
  };

  const handleThemeChange = (theme) => {
    dispatch({
      type: 'UPDATE_TEMPLATE',
      payload: { theme }
    });
  };

  return (
    <div className="template-step">
      <div className="template-selection">
        <h3>Choose Your Template</h3>
        <p className="section-description">
          Select a template that best represents your style and profession
        </p>
        
        <div className="templates-grid">
          {templates.map((tmpl) => (
            <div
              key={tmpl.id}
              className={`template-card ${template.selectedTemplate === tmpl.id ? 'selected' : ''}`}
              onClick={() => handleTemplateSelect(tmpl.id)}
            >
              <div className="template-preview">
                <div className="template-icon">
                  {tmpl.icon}
                </div>
                <div className="template-mockup">
                  {/* Simple mockup representation */}
                  <div className={`mockup ${tmpl.id}`}>
                    <div className="mockup-header"></div>
                    <div className="mockup-content">
                      <div className="mockup-text"></div>
                      <div className="mockup-text short"></div>
                      <div className="mockup-cards">
                        <div className="mockup-card"></div>
                        <div className="mockup-card"></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="template-info">
                <h4>{tmpl.name}</h4>
                <p>{tmpl.description}</p>
                
                <div className="template-features">
                  {tmpl.features.map((feature, index) => (
                    <span key={index} className="feature-tag">{feature}</span>
                  ))}
                </div>
              </div>
              
              {template.selectedTemplate === tmpl.id && (
                <div className="selected-indicator">
                  <div className="checkmark">✓</div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="theme-selection">
        <h3>Theme Preference</h3>
        <p className="section-description">
          Choose between light and dark theme for your portfolio
        </p>
        
        <div className="theme-options">
          <div
            className={`theme-option ${template.theme === 'light' ? 'selected' : ''}`}
            onClick={() => handleThemeChange('light')}
          >
            <div className="theme-preview light">
              <Sun size={24} />
            </div>
            <div className="theme-info">
              <h4>Light Theme</h4>
              <p>Clean and professional with light backgrounds</p>
            </div>
          </div>
          
          <div
            className={`theme-option ${template.theme === 'dark' ? 'selected' : ''}`}
            onClick={() => handleThemeChange('dark')}
          >
            <div className="theme-preview dark">
              <Moon size={24} />
            </div>
            <div className="theme-info">
              <h4>Dark Theme</h4>
              <p>Modern and sleek with dark backgrounds</p>
            </div>
          </div>
        </div>
      </div>

      <div className="template-summary">
        <h3>Your Selection</h3>
        <div className="selection-summary">
          <div className="selected-template">
            <strong>Template:</strong> {templates.find(t => t.id === template.selectedTemplate)?.name || 'None selected'}
          </div>
          <div className="selected-theme">
            <strong>Theme:</strong> {template.theme === 'light' ? 'Light' : 'Dark'}
          </div>
        </div>
      </div>
    </div>
  );
}

export default TemplateStep;