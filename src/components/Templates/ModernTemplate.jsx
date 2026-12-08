import React from 'react';
import { Mail, Phone, MapPin, Github, Linkedin, Twitter, Globe, ExternalLink, Star } from 'lucide-react';

function ModernTemplate({ data }) {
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

  return (
    <div className="modern-template">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <div className="hero-text">
            <h1>{personal.name || 'Your Name'}</h1>
            <h2>{personal.title || 'Your Professional Title'}</h2>
            <p>{personal.bio || 'Your professional bio will appear here...'}</p>
            <div className="hero-contact">
              {contact.email && (
                <a href={`mailto:${contact.email}`} className="contact-link">
                  <Mail size={16} />
                  {contact.email}
                </a>
              )}
              {personal.phone && (
                <a href={`tel:${personal.phone}`} className="contact-link">
                  <Phone size={16} />
                  {personal.phone}
                </a>
              )}
              {personal.location && (
                <span className="contact-link">
                  <MapPin size={16} />
                  {personal.location}
                </span>
              )}
            </div>
          </div>
          {personal.photo && (
            <div className="hero-image">
              <img src={personal.photo} alt={personal.name} />
            </div>
          )}
        </div>
      </section>

      {/* Projects Section */}
      {projects.length > 0 && (
        <section className="projects">
          <div className="container">
            <h2>Featured Projects</h2>
            <div className="projects-grid">
              {projects.map((project, index) => (
                <div key={index} className="project-card">
                  {project.image && (
                    <div className="project-image">
                      <img src={project.image} alt={project.title} />
                    </div>
                  )}
                  <div className="project-content">
                    <h3>{project.title}</h3>
                    <p>{project.description}</p>
                    {project.technologies.length > 0 && (
                      <div className="project-tech">
                        {project.technologies.map((tech, techIndex) => (
                          <span key={techIndex} className="tech-tag">{tech}</span>
                        ))}
                      </div>
                    )}
                    <div className="project-links">
                      {project.liveUrl && (
                        <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                          <ExternalLink size={14} />
                          Live Demo
                        </a>
                      )}
                      {project.githubUrl && (
                        <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                          <Github size={14} />
                          Code
                        </a>
                      )}
                    </div>
                  </div>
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
            <h2>Skills & Expertise</h2>
            <div className="skills-grid">
              {skills.map((skill, index) => (
                <div key={index} className="skill-item">
                  <div className="skill-header">
                    <span className="skill-name">{skill.name}</span>
                    {renderStars(skill.proficiency)}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Experience Section */}
      {experience.length > 0 && (
        <section className="experience">
          <div className="container">
            <h2>Work Experience</h2>
            <div className="experience-timeline">
              {experience.map((exp, index) => (
                <div key={index} className="experience-item">
                  <div className="experience-date">
                    {new Date(exp.startDate).getFullYear()} - {exp.current ? 'Present' : new Date(exp.endDate).getFullYear()}
                  </div>
                  <div className="experience-content">
                    <h3>{exp.position}</h3>
                    <h4>{exp.company} {exp.location && `• ${exp.location}`}</h4>
                    {exp.description && <p>{exp.description}</p>}
                    {exp.achievements && exp.achievements.length > 0 && (
                      <ul className="achievements">
                        {exp.achievements.map((achievement, achIndex) => (
                          <li key={achIndex}>{achievement}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Contact Section */}
      <section className="contact">
        <div className="container">
          <h2>Get In Touch</h2>
          <div className="contact-content">
            <div className="contact-info">
              {contact.email && (
                <a href={`mailto:${contact.email}`} className="contact-item">
                  <Mail size={20} />
                  {contact.email}
                </a>
              )}
              <div className="social-links">
                {contact.social.github && (
                  <a href={contact.social.github} target="_blank" rel="noopener noreferrer">
                    <Github size={20} />
                  </a>
                )}
                {contact.social.linkedin && (
                  <a href={contact.social.linkedin} target="_blank" rel="noopener noreferrer">
                    <Linkedin size={20} />
                  </a>
                )}
                {contact.social.twitter && (
                  <a href={contact.social.twitter} target="_blank" rel="noopener noreferrer">
                    <Twitter size={20} />
                  </a>
                )}
                {contact.social.website && (
                  <a href={contact.social.website} target="_blank" rel="noopener noreferrer">
                    <Globe size={20} />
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

export default ModernTemplate;