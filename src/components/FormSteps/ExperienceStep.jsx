import React, { useState } from 'react';
import { usePortfolio } from '../../context/PortfolioContext';
import { Plus, X, Calendar, Building } from 'lucide-react';
import './ExperienceStep.css';

function ExperienceStep() {
  const { state, dispatch } = usePortfolio();
  const { experience } = state;
  const [showAddForm, setShowAddForm] = useState(false);
  const [currentExperience, setCurrentExperience] = useState({
    company: '',
    position: '',
    location: '',
    startDate: '',
    endDate: '',
    current: false,
    description: '',
    achievements: []
  });

  const handleAddExperience = () => {
    if (currentExperience.company && currentExperience.position && currentExperience.startDate) {
      dispatch({ type: 'ADD_EXPERIENCE', payload: currentExperience });
      setCurrentExperience({
        company: '',
        position: '',
        location: '',
        startDate: '',
        endDate: '',
        current: false,
        description: '',
        achievements: []
      });
      setShowAddForm(false);
    }
  };

  const handleRemoveExperience = (index) => {
    dispatch({ type: 'REMOVE_EXPERIENCE', index });
  };

  const handleCurrentToggle = (checked) => {
    setCurrentExperience({
      ...currentExperience,
      current: checked,
      endDate: checked ? '' : currentExperience.endDate
    });
  };

  const handleAchievementAdd = (achievement) => {
    if (achievement.trim() && !currentExperience.achievements.includes(achievement.trim())) {
      setCurrentExperience({
        ...currentExperience,
        achievements: [...currentExperience.achievements, achievement.trim()]
      });
    }
  };

  const handleAchievementRemove = (achievementToRemove) => {
    setCurrentExperience({
      ...currentExperience,
      achievements: currentExperience.achievements.filter(achievement => achievement !== achievementToRemove)
    });
  };

  const handleAchievementKeyPress = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleAchievementAdd(e.target.value);
      e.target.value = '';
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short' });
  };

  return (
    <div className="experience-step">
      <div className="experience-list">
        {experience.map((exp, index) => (
          <div key={index} className="experience-card">
            <div className="experience-header">
              <div className="experience-info">
                <h3>{exp.position}</h3>
                <div className="company-info">
                  <Building size={16} />
                  <span>{exp.company}</span>
                  {exp.location && <span className="location">• {exp.location}</span>}
                </div>
                <div className="date-range">
                  <Calendar size={16} />
                  <span>
                    {formatDate(exp.startDate)} - {exp.current ? 'Present' : formatDate(exp.endDate)}
                  </span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => handleRemoveExperience(index)}
                className="remove-button"
              >
                <X size={16} />
              </button>
            </div>
            
            {exp.description && (
              <div className="experience-description">
                <p>{exp.description}</p>
              </div>
            )}
            
            {exp.achievements && exp.achievements.length > 0 && (
              <div className="experience-achievements">
                <h4>Key Achievements:</h4>
                <ul>
                  {exp.achievements.map((achievement, achIndex) => (
                    <li key={achIndex}>{achievement}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        ))}
      </div>

      {!showAddForm ? (
        <button
          type="button"
          onClick={() => setShowAddForm(true)}
          className="add-experience-button"
        >
          <Plus size={20} />
          Add Experience
        </button>
      ) : (
        <div className="add-experience-form">
          <h3>Add Work Experience</h3>
          
          <div className="form-fields">
            <div className="field-row">
              <div className="field-group">
                <label>Company *</label>
                <input
                  type="text"
                  value={currentExperience.company}
                  onChange={(e) => setCurrentExperience({ ...currentExperience, company: e.target.value })}
                  placeholder="Company name"
                  required
                />
              </div>

              <div className="field-group">
                <label>Position *</label>
                <input
                  type="text"
                  value={currentExperience.position}
                  onChange={(e) => setCurrentExperience({ ...currentExperience, position: e.target.value })}
                  placeholder="Job title"
                  required
                />
              </div>
            </div>

            <div className="field-group">
              <label>Location</label>
              <input
                type="text"
                value={currentExperience.location}
                onChange={(e) => setCurrentExperience({ ...currentExperience, location: e.target.value })}
                placeholder="City, Country"
              />
            </div>

            <div className="field-row">
              <div className="field-group">
                <label>Start Date *</label>
                <input
                  type="month"
                  value={currentExperience.startDate}
                  onChange={(e) => setCurrentExperience({ ...currentExperience, startDate: e.target.value })}
                  required
                />
              </div>

              <div className="field-group">
                <label>End Date</label>
                <input
                  type="month"
                  value={currentExperience.endDate}
                  onChange={(e) => setCurrentExperience({ ...currentExperience, endDate: e.target.value })}
                  disabled={currentExperience.current}
                />
              </div>
            </div>

            <div className="field-group">
              <label className="checkbox-label">
                <input
                  type="checkbox"
                  checked={currentExperience.current}
                  onChange={(e) => handleCurrentToggle(e.target.checked)}
                />
                I currently work here
              </label>
            </div>

            <div className="field-group">
              <label>Description</label>
              <textarea
                value={currentExperience.description}
                onChange={(e) => setCurrentExperience({ ...currentExperience, description: e.target.value })}
                placeholder="Describe your role and responsibilities..."
                rows={3}
              />
            </div>

            <div className="field-group">
              <label>Key Achievements</label>
              <div className="achievements-input">
                <input
                  type="text"
                  placeholder="Type achievement and press Enter"
                  onKeyPress={handleAchievementKeyPress}
                />
                <div className="achievements-list">
                  {currentExperience.achievements.map((achievement, index) => (
                    <div key={index} className="achievement-tag">
                      {achievement}
                      <button
                        type="button"
                        onClick={() => handleAchievementRemove(achievement)}
                        className="remove-achievement"
                      >
                        <X size={12} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="form-actions">
              <button
                type="button"
                onClick={() => setShowAddForm(false)}
                className="cancel-button"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleAddExperience}
                className="add-button"
                disabled={!currentExperience.company || !currentExperience.position || !currentExperience.startDate}
              >
                Add Experience
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default ExperienceStep;