import React, { useState } from 'react';
import { usePortfolio } from '../../context/PortfolioContext';
import { Plus, X, Star } from 'lucide-react';
import './SkillsStep.css';

const commonSkills = [
  'JavaScript', 'Python', 'React', 'Node.js', 'HTML/CSS', 'TypeScript',
  'Vue.js', 'Angular', 'PHP', 'Java', 'C++', 'C#', 'Swift', 'Kotlin',
  'MongoDB', 'PostgreSQL', 'MySQL', 'Redis', 'Docker', 'Kubernetes',
  'AWS', 'Azure', 'Google Cloud', 'Git', 'Linux', 'Figma', 'Photoshop'
];

function SkillsStep() {
  const { state, dispatch } = usePortfolio();
  const { skills } = state;
  const [customSkill, setCustomSkill] = useState('');
  const [showCustomInput, setShowCustomInput] = useState(false);

  const handleAddSkill = (skillName, proficiency = 3) => {
    const existingSkill = skills.find(skill => skill.name.toLowerCase() === skillName.toLowerCase());
    if (!existingSkill) {
      dispatch({
        type: 'ADD_SKILL',
        payload: { name: skillName, proficiency }
      });
    }
  };

  const handleRemoveSkill = (index) => {
    dispatch({ type: 'REMOVE_SKILL', index });
  };

  const handleProficiencyChange = (index, proficiency) => {
    dispatch({
      type: 'UPDATE_SKILL',
      index,
      payload: { proficiency }
    });
  };

  const handleCustomSkillAdd = () => {
    if (customSkill.trim()) {
      handleAddSkill(customSkill.trim());
      setCustomSkill('');
      setShowCustomInput(false);
    }
  };

  const renderStars = (rating, onChange, skillIndex) => {
    return (
      <div className="star-rating">
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            type="button"
            onClick={() => onChange(skillIndex, star)}
            className={`star ${star <= rating ? 'filled' : ''}`}
          >
            <Star size={16} />
          </button>
        ))}
      </div>
    );
  };

  return (
    <div className="skills-step">
      <div className="skills-section">
        <h3>Your Skills</h3>
        {skills.length > 0 ? (
          <div className="skills-list">
            {skills.map((skill, index) => (
              <div key={index} className="skill-item">
                <div className="skill-info">
                  <span className="skill-name">{skill.name}</span>
                  {renderStars(skill.proficiency, handleProficiencyChange, index)}
                </div>
                <button
                  type="button"
                  onClick={() => handleRemoveSkill(index)}
                  className="remove-skill"
                >
                  <X size={16} />
                </button>
              </div>
            ))}
          </div>
        ) : (
          <p className="no-skills">No skills added yet. Select from the list below or add custom skills.</p>
        )}
      </div>

      <div className="add-skills-section">
        <h3>Add Skills</h3>
        
        <div className="common-skills">
          <h4>Popular Skills</h4>
          <div className="skills-grid">
            {commonSkills.map((skill) => {
              const isAdded = skills.some(s => s.name.toLowerCase() === skill.toLowerCase());
              return (
                <button
                  key={skill}
                  type="button"
                  onClick={() => handleAddSkill(skill)}
                  disabled={isAdded}
                  className={`skill-button ${isAdded ? 'added' : ''}`}
                >
                  {skill}
                  {isAdded && <span className="checkmark">✓</span>}
                </button>
              );
            })}
          </div>
        </div>

        <div className="custom-skill-section">
          {!showCustomInput ? (
            <button
              type="button"
              onClick={() => setShowCustomInput(true)}
              className="add-custom-button"
            >
              <Plus size={16} />
              Add Custom Skill
            </button>
          ) : (
            <div className="custom-skill-input">
              <input
                type="text"
                value={customSkill}
                onChange={(e) => setCustomSkill(e.target.value)}
                placeholder="Enter skill name"
                onKeyPress={(e) => {
                  if (e.key === 'Enter') {
                    handleCustomSkillAdd();
                  }
                }}
              />
              <div className="custom-skill-actions">
                <button
                  type="button"
                  onClick={() => {
                    setShowCustomInput(false);
                    setCustomSkill('');
                  }}
                  className="cancel-button"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleCustomSkillAdd}
                  className="add-button"
                  disabled={!customSkill.trim()}
                >
                  Add
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="proficiency-guide">
        <h4>Proficiency Guide</h4>
        <div className="guide-items">
          <div className="guide-item">
            <div className="stars">★☆☆☆☆</div>
            <span>Beginner - Basic understanding</span>
          </div>
          <div className="guide-item">
            <div className="stars">★★☆☆☆</div>
            <span>Novice - Limited experience</span>
          </div>
          <div className="guide-item">
            <div className="stars">★★★☆☆</div>
            <span>Intermediate - Practical application</span>
          </div>
          <div className="guide-item">
            <div className="stars">★★★★☆</div>
            <span>Advanced - Extensive experience</span>
          </div>
          <div className="guide-item">
            <div className="stars">★★★★★</div>
            <span>Expert - Recognized authority</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SkillsStep;