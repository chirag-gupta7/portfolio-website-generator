import React from 'react';
import { Mail, Phone, MapPin, Github, Linkedin, Twitter, Globe, ExternalLink, Star } from 'lucide-react';

function CreativeTemplate({ data }) {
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
    <div className="creative-template">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-background">
          <div className="floating-shapes">
            <div className="shape shape-1"></div>
            <div className="shape shape-2"></div>
            <div className="shape shape-3"></div>
          </div>
        </div>
        <div className="hero-content">
          {personal.photo && (
            <div className="hero-image">
              <div className="image-frame">
                <img src={personal.photo} alt={personal.name} />
              </div>
            </div>
          )}
          <div className="hero-text">
            <h1 className="animated-text">{personal.name || 'Your Name'}</h1>
            <h2 className="title-gradient">{personal.title || 'Your Professional Title'}</h2>
            <p className="bio-text">{personal.bio || 'Your professional bio will appear here...'}</p>
            <div className="hero-contact">
              {contact.email && (
                <a href={`mailto:${contact.email}`} className="contact-link">
                  <Mail size={16} />
                  {contact.email}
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
        </div>
      </section>

      {/* Projects Section */}
      {projects.length > 0 && (
        <section className="projects">
          <div className="container">
            <h2 className="section-title">
              <span className="title-decoration">✦</span>
              Featured Work
              <span className="title-decoration">✦</span>
            </h2>
            <div className="projects-masonry">
              {projects.map((project, index) => (
                <div key={index} className={`project-card card-${(index % 3) + 1}`}>
                  {project.image && (
                    <div className="project-image">
                      <img src={project.image} alt={project.title} />
                      <div className="image-overlay">
                        <div className="overlay-links">
                          {project.liveUrl && (
                            <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                              <ExternalLink size={18} />
                            </a>
                          )}
                          {project.githubUrl && (
                            <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                              <Github size={18} />
                            </a>
                          )}
                        </div>
                      </div>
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
            <h2 className="section-title">
              <span className="title-decoration">●</span>
              Skills & Expertise
              <span className="title-decoration">●</span>
            </h2>
            <div className="skills-cloud">
              {skills.map((skill, index) => (
                <div key={index} className={`skill-bubble skill-level-${skill.proficiency}`}>
                  <span className="skill-name">{skill.name}</span>
                  {renderStars(skill.proficiency)}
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
            <h2 className="section-title">
              <span className="title-decoration">▲</span>
              Journey
              <span className="title-decoration">▲</span>
            </h2>
            <div className="experience-flow">
              {experience.map((exp, index) => (
                <div key={index} className={`experience-node node-${(index % 2) + 1}`}>
                  <div className="experience-marker">
                    <div className="marker-dot"></div>
                  </div>
                  <div className="experience-content">
                    <div className="experience-period">
                      {new Date(exp.startDate).toLocaleDateString('en-US', { year: 'numeric', month: 'short' })} - 
                      {exp.current ? ' Present' : ` ${new Date(exp.endDate).toLocaleDateString('en-US', { year: 'numeric', month: 'short' })}`}
                    </div>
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
          <h2 className="section-title">
            <span className="title-decoration">♦</span>
            Let's Connect
            <span className="title-decoration">♦</span>
          </h2>
          <div className="contact-content">
            <div className="contact-card">
              {contact.email && (
                <a href={`mailto:${contact.email}`} className="contact-item">
                  <div className="contact-icon">
                    <Mail size={24} />
                  </div>
                  <span>{contact.email}</span>
                </a>
              )}
              <div className="social-constellation">
                {contact.social.github && (
                  <a href={contact.social.github} target="_blank" rel="noopener noreferrer" className="social-star">
                    <Github size={24} />
                  </a>
                )}
                {contact.social.linkedin && (
                  <a href={contact.social.linkedin} target="_blank" rel="noopener noreferrer" className="social-star">
                    <Linkedin size={24} />
                  </a>
                )}
                {contact.social.twitter && (
                  <a href={contact.social.twitter} target="_blank" rel="noopener noreferrer" className="social-star">
                    <Twitter size={24} />
                  </a>
                )}
                {contact.social.website && (
                  <a href={contact.social.website} target="_blank" rel="noopener noreferrer" className="social-star">
                    <Globe size={24} />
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

export default CreativeTemplate;