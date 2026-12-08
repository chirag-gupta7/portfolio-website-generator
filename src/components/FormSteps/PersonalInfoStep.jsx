import React, { useRef } from 'react';
import { usePortfolio } from '../../context/PortfolioContext';
import { User, Mail, Phone, MapPin, Camera } from 'lucide-react';
import './PersonalInfoStep.css';

function PersonalInfoStep() {
  const { state, dispatch } = usePortfolio();
  const { personal } = state;
  const fileInputRef = useRef(null);

  const handleInputChange = (field, value) => {
    dispatch({
      type: 'UPDATE_PERSONAL',
      payload: { [field]: value }
    });
  };

  const handlePhotoUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        handleInputChange('photo', e.target.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const triggerPhotoUpload = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="personal-info-step">
      <div className="photo-section">
        <div className="photo-container" onClick={triggerPhotoUpload}>
          {personal.photo ? (
            <img src={personal.photo} alt="Profile" className="profile-photo" />
          ) : (
            <div className="photo-placeholder">
              <Camera size={48} />
              <p>Click to upload photo</p>
            </div>
          )}
        </div>
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handlePhotoUpload}
          style={{ display: 'none' }}
        />
      </div>

      <div className="form-fields">
        <div className="field-group">
          <label htmlFor="name">
            <User size={20} />
            Full Name *
          </label>
          <input
            id="name"
            type="text"
            value={personal.name}
            onChange={(e) => handleInputChange('name', e.target.value)}
            placeholder="Enter your full name"
            required
          />
        </div>

        <div className="field-group">
          <label htmlFor="title">
            Professional Title *
          </label>
          <input
            id="title"
            type="text"
            value={personal.title}
            onChange={(e) => handleInputChange('title', e.target.value)}
            placeholder="e.g., Full Stack Developer, UX Designer"
            required
          />
        </div>

        <div className="field-group">
          <label htmlFor="bio">
            Bio/About Me *
          </label>
          <textarea
            id="bio"
            value={personal.bio}
            onChange={(e) => handleInputChange('bio', e.target.value)}
            placeholder="Write a brief description about yourself..."
            rows={4}
            required
          />
        </div>

        <div className="field-row">
          <div className="field-group">
            <label htmlFor="email">
              <Mail size={20} />
              Email *
            </label>
            <input
              id="email"
              type="email"
              value={personal.email}
              onChange={(e) => handleInputChange('email', e.target.value)}
              placeholder="your.email@example.com"
              required
            />
          </div>

          <div className="field-group">
            <label htmlFor="phone">
              <Phone size={20} />
              Phone
            </label>
            <input
              id="phone"
              type="tel"
              value={personal.phone}
              onChange={(e) => handleInputChange('phone', e.target.value)}
              placeholder="+1 (555) 123-4567"
            />
          </div>
        </div>

        <div className="field-group">
          <label htmlFor="location">
            <MapPin size={20} />
            Location
          </label>
          <input
            id="location"
            type="text"
            value={personal.location}
            onChange={(e) => handleInputChange('location', e.target.value)}
            placeholder="City, Country"
          />
        </div>
      </div>
    </div>
  );
}

export default PersonalInfoStep;