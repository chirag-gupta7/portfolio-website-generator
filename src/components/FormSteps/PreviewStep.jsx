import React, { useState } from 'react';
import { usePortfolio } from '../../context/PortfolioContext';
import { Download, Eye, RefreshCw } from 'lucide-react';
import { generatePortfolioFiles } from '../../utils/portfolioGenerator';
import { downloadAsZip } from '../../utils/zipDownloader';
import PortfolioPreview from '../PortfolioPreview';
import './PreviewStep.css';

function PreviewStep() {
  const { state, dispatch } = usePortfolio();
  const [isGenerating, setIsGenerating] = useState(false);
  const [showPreview, setShowPreview] = useState(true);

  const handleDownload = async () => {
    setIsGenerating(true);
    try {
      const files = await generatePortfolioFiles(state);
      await downloadAsZip(files, `${state.personal.name || 'portfolio'}-website`);
    } catch (error) {
      console.error('Error generating portfolio:', error);
      alert('Error generating portfolio. Please try again.');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleStartOver = () => {
    if (confirm('Are you sure you want to start over? All your data will be lost.')) {
      dispatch({ type: 'RESET_FORM' });
    }
  };

  const isDataComplete = () => {
    return (
      state.personal.name &&
      state.personal.title &&
      state.personal.bio &&
      state.contact.email &&
      state.template.selectedTemplate
    );
  };

  return (
    <div className="preview-step">
      <div className="preview-header">
        <h3>Preview & Download</h3>
        <p>Review your portfolio and download the complete website files</p>
      </div>

      <div className="preview-controls">
        <div className="view-toggle">
          <button
            type="button"
            onClick={() => setShowPreview(true)}
            className={showPreview ? 'active' : ''}
          >
            <Eye size={16} />
            Preview
          </button>
          <button
            type="button"
            onClick={() => setShowPreview(false)}
            className={!showPreview ? 'active' : ''}
          >
            Summary
          </button>
        </div>
      </div>

      {showPreview ? (
        <div className="preview-container">
          <PortfolioPreview data={state} />
        </div>
      ) : (
        <div className="data-summary">
          <div className="summary-section">
            <h4>Personal Information</h4>
            <div className="summary-item">
              <strong>Name:</strong> {state.personal.name || 'Not provided'}
            </div>
            <div className="summary-item">
              <strong>Title:</strong> {state.personal.title || 'Not provided'}
            </div>
            <div className="summary-item">
              <strong>Email:</strong> {state.contact.email || 'Not provided'}
            </div>
            <div className="summary-item">
              <strong>Bio:</strong> {state.personal.bio ? `${state.personal.bio.substring(0, 100)}...` : 'Not provided'}
            </div>
          </div>

          <div className="summary-section">
            <h4>Portfolio Content</h4>
            <div className="summary-item">
              <strong>Projects:</strong> {state.projects.length} project(s)
            </div>
            <div className="summary-item">
              <strong>Skills:</strong> {state.skills.length} skill(s)
            </div>
            <div className="summary-item">
              <strong>Experience:</strong> {state.experience.length} position(s)
            </div>
          </div>

          <div className="summary-section">
            <h4>Design Settings</h4>
            <div className="summary-item">
              <strong>Template:</strong> {state.template.selectedTemplate || 'Not selected'}
            </div>
            <div className="summary-item">
              <strong>Theme:</strong> {state.template.theme || 'Not selected'}
            </div>
          </div>

          {!isDataComplete() && (
            <div className="incomplete-warning">
              <h4>⚠️ Incomplete Information</h4>
              <p>Some required fields are missing. Please complete the following:</p>
              <ul>
                {!state.personal.name && <li>Personal name</li>}
                {!state.personal.title && <li>Professional title</li>}
                {!state.personal.bio && <li>Bio/About section</li>}
                {!state.contact.email && <li>Contact email</li>}
                {!state.template.selectedTemplate && <li>Template selection</li>}
              </ul>
            </div>
          )}
        </div>
      )}

      <div className="preview-actions">
        <button
          type="button"
          onClick={handleStartOver}
          className="start-over-button"
        >
          <RefreshCw size={16} />
          Start Over
        </button>

        <button
          type="button"
          onClick={handleDownload}
          disabled={isGenerating || !isDataComplete()}
          className="download-button"
        >
          {isGenerating ? (
            <>
              <RefreshCw size={16} className="spinning" />
              Generating...
            </>
          ) : (
            <>
              <Download size={16} />
              Download Portfolio
            </>
          )}
        </button>
      </div>

      {isDataComplete() && (
        <div className="download-info">
          <h4>What you'll get:</h4>
          <ul>
            <li>Complete HTML website ready to deploy</li>
            <li>Responsive CSS for all devices</li>
            <li>Optimized images and assets</li>
            <li>Contact form with email integration</li>
            <li>SEO-optimized meta tags</li>
          </ul>
        </div>
      )}
    </div>
  );
}

export default PreviewStep;