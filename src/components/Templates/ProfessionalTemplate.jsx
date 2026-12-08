import React from 'react';
import { Mail, Phone, MapPin, Github, Linkedin, Twitter, Globe, ExternalLink, Star, Calendar, Building } from 'lucide-react';

function ProfessionalTemplate({ data }) {
  const { personal, projects, skills, experience, contact } = data;

  const renderStars = (rating) => {
    return (
      <div className="skill-rating">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            size={12}
            className={star <= rating ? 'filled' : ''}
          />
        ))}
      </div>
    );
  };

  const formatDate = (dateString) => {
    if (!dateString) return '';
    return new Date(dateString).toLocaleDateString('en-US', { year: 'numeric', month: 'long' });
  };

  return (
    <div className="professional-template">
      {/* Header Section */}
      <header className="header">
        <div className="container">
          <div className="header-content">
            <div className="header-info">
              <h1>{personal.name || 'Your Name'}</h1>
              <h2>{personal.title || 'Your Professional Title'}</h2>
              <div className="contact-info">
                {contact.email && (
                  <span className="contact-item">
                    <Mail size={14} />
                    {contact.email}
                  </span>
                )}
                {personal.phone && (
                  <span className="contact-item">
                    <Phone size={14} />
                    {personal.phone}
                  </span>
                )}
                {personal.location && (
                  <span className="contact-item">
                    <MapPin size={14} />
                    {personal.location}
                  </span>
                )}
              </div>
            </div>
            {personal.photo && (
              <div className="header-image">
                <img src={personal.photo} alt={personal.name} />
              </div>
            )}
          </div>
        </div>
      </header>

      {/* About Section */}
      <section className="about">
        <div className="container">
          <h2>Professional Summary</h2>
          <div className="about-content">
            <p>{personal.bio || 'Your professional bio will appear here...'}</p>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      {experience.length > 0 && (
        <section className="experience">
          <div className="container">
            <h2>Professional Experience</h2>
            <div className="experience-list">
              {experience.map((exp, index) => (
                <div key={index} className="experience-item">
                  <div className="experience-header">
                    <div className="experience-title">
                      <h3>{exp.position}</h3>
                      <div className="experience-company">
                        <Building size={16} />
                        <span>{exp.company}</span>
                        {exp.location && <span className="location">• {exp.location}</span>}
                      </div>
                    </div>
                    <div className="experience-date">
                      <Calendar size={16} />
                      <span>
                        {formatDate(exp.startDate)} - {exp.current ? 'Present' : formatDate(exp.endDate)}
                      </span>
                    </div>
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
          </div>
        </section>
      )}

      {/* Projects Section */}
      {projects.length > 0 && (
        <section className="projects">
          <div className="container">
            <h2>Key Projects</h2>
            <div className="projects-list">
              {projects.map((project, index) => (
                <div key={index} className="project-item">
                  <div className="project-header">
                    <h3>{project.title}</h3>
                    <div className="project-links">
                      {project.liveUrl && (
                        <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="project-link">
                          <ExternalLink size={14} />
                          Live Demo
                        </a>
                      )}
                      {project.githubUrl && (
                        <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="project-link">
                          <Github size={14} />
                          Source Code
                        </a>
                      )}
                    </div>
                  </div>
                  <p className="project-description">{project.description}</p>
                  {project.technologies.length > 0 && (
                    <div className="project-technologies">
                      <strong>Technologies:</strong>
                      <div className="tech-list">
                        {project.technologies.map((tech, techIndex) => (
                          <span key={techIndex} className="tech-item">{tech}</span>
                        ))}
                      </div>
                    </div>
                  )}
                  {project.image && (
                    <div className="project-image">
                      <img src={project.image} alt={project.title} />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Skills Section */}
      {skills.length > 0 && (
        <section className="skills">
          <div className="container">
            <h2>Technical Skills</h2>
            <div className="skills-categories">
              <div className="skills-grid">
                {skills.map((skill, index) => (
                  <div key={index} className="skill-item">
                    <div className="skill-header">
                      <span className="skill-name">{skill.name}</span>
                      <div className="skill-proficiency">
                        {renderStars(skill.proficiency)}
                        <span className="proficiency-text">
                          {skill.proficiency === 1 && 'Beginner'}
                          {skill.proficiency === 2 && 'Novice'}
                          {skill.proficiency === 3 && 'Intermediate'}
                          {skill.proficiency === 4 && 'Advanced'}
                          {skill.proficiency === 5 && 'Expert'}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Contact Section */}
      <section className="contact">
        <div className="container">
          <h2>Contact Information</h2>
          <div className="contact-content">
            <div className="contact-methods">
              {contact.email && (
                <div className="contact-method">
                  <Mail size={20} />
                  <div className="contact-details">
                    <span className="contact-label">Email</span>
                    <a href={`mailto:${contact.email}`}>{contact.email}</a>
                  </div>
                </div>
              )}
              {personal.phone && (
                <div className="contact-method">
                  <Phone size={20} />
                  <div className="contact-details">
                    <span className="contact-label">Phone</span>
                    <a href={`tel:${personal.phone}`}>{personal.phone}</a>
                  </div>
                </div>
              )}
            </div>
            <div className="social-links">
              <h3>Professional Networks</h3>
              <div className="social-grid">
                {contact.social.linkedin && (
                  <a href={contact.social.linkedin} target="_blank" rel="noopener noreferrer" className="social-link">
                    <Linkedin size={20} />
                    <span>LinkedIn</span>
                  </a>
                )}
                {contact.social.github && (
                  <a href={contact.social.github} target="_blank" rel="noopener noreferrer" className="social-link">
                    <Github size={20} />
                    <span>GitHub</span>
                  </a>
                )}
                {contact.social.website && (
                  <a href={contact.social.website} target="_blank" rel="noopener noreferrer" className="social-link">
                    <Globe size={20} />
                    <span>Website</span>
                  </a>
                )}
                {contact.social.twitter && (
                  <a href={contact.social.twitter} target="_blank" rel="noopener noreferrer" className="social-link">
                    <Twitter size={20} />
                    <span>Twitter</span>
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default ProfessionalTemplate;