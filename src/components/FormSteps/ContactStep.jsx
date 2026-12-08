import React from 'react';
import { usePortfolio } from '../../context/PortfolioContext';
import { Mail, Github, Linkedin, Twitter, Globe, Phone } from 'lucide-react';
import './ContactStep.css';

function ContactStep() {
  const { state, dispatch } = usePortfolio();
  const { contact } = state;

  const handleContactChange = (field, value) => {
    if (field.includes('.')) {
      const [parent, child] = field.split('.');
      dispatch({
        type: 'UPDATE_CONTACT',
        payload: {
          [parent]: {
            ...contact[parent],
            [child]: value
          }
        }
      });
    } else {
      dispatch({
        type: 'UPDATE_CONTACT',
        payload: { [field]: value }
      });
    }
  };

  return (
    <div className="contact-step">
      <div className="contact-section">
        <h3>Contact Information</h3>
        
        <div className="form-fields">
          <div className="field-group">
            <label htmlFor="contact-email">
              <Mail size={20} />
              Email Address *
            </label>
            <input
              id="contact-email"
              type="email"
              value={contact.email}
              onChange={(e) => handleContactChange('email', e.target.value)}
              placeholder="your.email@example.com"
              required
            />
          </div>
        </div>
      </div>

      <div className="social-section">
        <h3>Social Media & Links</h3>
        <p className="section-description">
          Add your professional social media profiles and personal website
        </p>
        
        <div className="form-fields">
          <div className="field-group">
            <label htmlFor="github">
              <Github size={20} />
              GitHub Profile
            </label>
            <input
              id="github"
              type="url"
              value={contact.social.github}
              onChange={(e) => handleContactChange('social.github', e.target.value)}
              placeholder="https://github.com/yourusername"
            />
          </div>

          <div className="field-group">
            <label htmlFor="linkedin">
              <Linkedin size={20} />
              LinkedIn Profile
            </label>
            <input
              id="linkedin"
              type="url"
              value={contact.social.linkedin}
              onChange={(e) => handleContactChange('social.linkedin', e.target.value)}
              placeholder="https://linkedin.com/in/yourusername"
            />
          </div>

          <div className="field-group">
            <label htmlFor="twitter">
              <Twitter size={20} />
              Twitter Profile
            </label>
            <input
              id="twitter"
              type="url"
              value={contact.social.twitter}
              onChange={(e) => handleContactChange('social.twitter', e.target.value)}
              placeholder="https://twitter.com/yourusername"
            />
          </div>

          <div className="field-group">
            <label htmlFor="website">
              <Globe size={20} />
              Personal Website
            </label>
            <input
              id="website"
              type="url"
              value={contact.social.website}
              onChange={(e) => handleContactChange('social.website', e.target.value)}
              placeholder="https://yourwebsite.com"
            />
          </div>
        </div>
      </div>

      <div className="contact-preview">
        <h3>Contact Preview</h3>
        <div className="preview-card">
          <div className="preview-item">
            <Mail size={16} />
            <span>{contact.email || 'Email not provided'}</span>
          </div>
          
          {contact.social.github && (
            <div className="preview-item">
              <Github size={16} />
              <span>{contact.social.github}</span>
            </div>
          )}
          
          {contact.social.linkedin && (
            <div className="preview-item">
              <Linkedin size={16} />
              <span>{contact.social.linkedin}</span>
            </div>
          )}
          
          {contact.social.twitter && (
            <div className="preview-item">
              <Twitter size={16} />
              <span>{contact.social.twitter}</span>
            </div>
          )}
          
          {contact.social.website && (
            <div className="preview-item">
              <Globe size={16} />
              <span>{contact.social.website}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default ContactStep;