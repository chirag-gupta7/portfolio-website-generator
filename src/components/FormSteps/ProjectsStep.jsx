import React, { useState, useRef } from 'react';
import { usePortfolio } from '../../context/PortfolioContext';
import { Plus, X, ExternalLink, Github, Image as ImageIcon } from 'lucide-react';
import './ProjectsStep.css';

function ProjectsStep() {
  const { state, dispatch } = usePortfolio();
  const { projects } = state;
  const [showAddForm, setShowAddForm] = useState(false);
  const [currentProject, setCurrentProject] = useState({
    title: '',
    description: '',
    image: null,
    technologies: [],
    liveUrl: '',
    githubUrl: '',
    featured: false
  });

  const fileInputRef = useRef(null);

  const handleAddProject = () => {
    if (currentProject.title && currentProject.description) {
      dispatch({ type: 'ADD_PROJECT', payload: currentProject });
      setCurrentProject({
        title: '',
        description: '',
        image: null,
        technologies: [],
        liveUrl: '',
        githubUrl: '',
        featured: false
      });
      setShowAddForm(false);
    }
  };

  const handleRemoveProject = (index) => {
    dispatch({ type: 'REMOVE_PROJECT', index });
  };

  const handleImageUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setCurrentProject({ ...currentProject, image: e.target.result });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleTechnologyAdd = (tech) => {
    if (tech && !currentProject.technologies.includes(tech)) {
      setCurrentProject({
        ...currentProject,
        technologies: [...currentProject.technologies, tech]
      });
    }
  };

  const handleTechnologyRemove = (techToRemove) => {
    setCurrentProject({
      ...currentProject,
      technologies: currentProject.technologies.filter(tech => tech !== techToRemove)
    });
  };

  const handleTechnologyKeyPress = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleTechnologyAdd(e.target.value);
      e.target.value = '';
    }
  };

  return (
    <div className="projects-step">
      <div className="projects-list">
        {projects.map((project, index) => (
          <div key={index} className="project-card">
            {project.image && (
              <div className="project-image">
                <img src={project.image} alt={project.title} />
              </div>
            )}
            <div className="project-content">
              <div className="project-header">
                <h3>{project.title}</h3>
                <button
                  type="button"
                  onClick={() => handleRemoveProject(index)}
                  className="remove-button"
                >
                  <X size={16} />
                </button>
              </div>
              <p>{project.description}</p>
              {project.technologies.length > 0 && (
                <div className="project-technologies">
                  {project.technologies.map((tech, techIndex) => (
                    <span key={techIndex} className="tech-tag">{tech}</span>
                  ))}
                </div>
              )}
              <div className="project-links">
                {project.liveUrl && (
                  <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                    <ExternalLink size={16} /> Live Demo
                  </a>
                )}
                {project.githubUrl && (
                  <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                    <Github size={16} /> GitHub
                  </a>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {!showAddForm ? (
        <button
          type="button"
          onClick={() => setShowAddForm(true)}
          className="add-project-button"
        >
          <Plus size={20} />
          Add Project
        </button>
      ) : (
        <div className="add-project-form">
          <h3>Add New Project</h3>
          
          <div className="form-fields">
            <div className="field-group">
              <label>Project Title *</label>
              <input
                type="text"
                value={currentProject.title}
                onChange={(e) => setCurrentProject({ ...currentProject, title: e.target.value })}
                placeholder="Enter project title"
                required
              />
            </div>

            <div className="field-group">
              <label>Description *</label>
              <textarea
                value={currentProject.description}
                onChange={(e) => setCurrentProject({ ...currentProject, description: e.target.value })}
                placeholder="Describe your project..."
                rows={3}
                required
              />
            </div>

            <div className="field-group">
              <label>Project Image</label>
              <div className="image-upload">
                {currentProject.image ? (
                  <div className="image-preview">
                    <img src={currentProject.image} alt="Project preview" />
                    <button
                      type="button"
                      onClick={() => setCurrentProject({ ...currentProject, image: null })}
                      className="remove-image"
                    >
                      <X size={16} />
                    </button>
                  </div>
                ) : (
                  <div className="image-placeholder" onClick={() => fileInputRef.current?.click()}>
                    <ImageIcon size={24} />
                    <p>Click to upload image</p>
                  </div>
                )}
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  style={{ display: 'none' }}
                />
              </div>
            </div>

            <div className="field-group">
              <label>Technologies</label>
              <div className="technologies-input">
                <input
                  type="text"
                  placeholder="Type technology and press Enter"
                  onKeyPress={handleTechnologyKeyPress}
                />
                <div className="technologies-list">
                  {currentProject.technologies.map((tech, index) => (
                    <span key={index} className="tech-tag">
                      {tech}
                      <button
                        type="button"
                        onClick={() => handleTechnologyRemove(tech)}
                        className="remove-tech"
                      >
                        <X size={12} />
                      </button>
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="field-row">
              <div className="field-group">
                <label>Live Demo URL</label>
                <input
                  type="url"
                  value={currentProject.liveUrl}
                  onChange={(e) => setCurrentProject({ ...currentProject, liveUrl: e.target.value })}
                  placeholder="https://your-project.com"
                />
              </div>

              <div className="field-group">
                <label>GitHub URL</label>
                <input
                  type="url"
                  value={currentProject.githubUrl}
                  onChange={(e) => setCurrentProject({ ...currentProject, githubUrl: e.target.value })}
                  placeholder="https://github.com/username/repo"
                />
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
                onClick={handleAddProject}
                className="add-button"
                disabled={!currentProject.title || !currentProject.description}
              >
                Add Project
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default ProjectsStep;