export async function professionalTemplateGenerator(data) {
  const files = {};
  
  // Generate HTML
  files['index.html'] = generateHTML(data);
  
  // Generate CSS
  files['styles.css'] = generateCSS(data);
  
  // Generate JavaScript
  files['script.js'] = generateJS(data);
  
  // Handle images
  if (data.personal.photo) {
    files['images/profile.jpg'] = data.personal.photo;
  }
  
  // Handle project images
  data.projects.forEach((project, index) => {
    if (project.image) {
      files[`images/project-${index + 1}.jpg`] = project.image;
    }
  });
  
  return files;
}

function generateHTML(data) {
  const { personal, projects, skills, experience, contact, template } = data;
  
  return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${personal.name || 'Portfolio'} - ${personal.title || 'Professional Portfolio'}</title>
    <meta name="description" content="${personal.bio || 'Professional portfolio website'}">
    <link rel="stylesheet" href="styles.css">
</head>
<body class="${template.theme}">
    <!-- Header -->
    <header class="header">
        <div class="container">
            <div class="header-content">
                <div class="header-info">
                    <h1>${personal.name || 'Your Name'}</h1>
                    <h2>${personal.title || 'Your Professional Title'}</h2>
                    <div class="contact-info">
                        ${contact.email ? `<span class="contact-item">${contact.email}</span>` : ''}
                        ${personal.phone ? `<span class="contact-item">${personal.phone}</span>` : ''}
                        ${personal.location ? `<span class="contact-item">${personal.location}</span>` : ''}
                    </div>
                </div>
                ${personal.photo ? `<div class="header-image">
                    <img src="images/profile.jpg" alt="${personal.name}">
                </div>` : ''}
            </div>
        </div>
    </header>

    <!-- About Section -->
    <section class="about">
        <div class="container">
            <h2>Professional Summary</h2>
            <div class="about-content">
                <p>${personal.bio || 'Your professional bio will appear here...'}</p>
            </div>
        </div>
    </section>

    ${experience.length > 0 ? `<!-- Experience Section -->
    <section class="experience">
        <div class="container">
            <h2>Professional Experience</h2>
            <div class="experience-list">
                ${experience.map(exp => `
                <div class="experience-item">
                    <div class="experience-header">
                        <div class="experience-title">
                            <h3>${exp.position}</h3>
                            <div class="experience-company">
                                <span>${exp.company}</span>
                                ${exp.location ? `<span class="location">• ${exp.location}</span>` : ''}
                            </div>
                        </div>
                        <div class="experience-date">
                            <span>
                                ${new Date(exp.startDate).toLocaleDateString('en-US', { year: 'numeric', month: 'long' })} - 
                                ${exp.current ? 'Present' : new Date(exp.endDate).toLocaleDateString('en-US', { year: 'numeric', month: 'long' })}
                            </span>
                        </div>
                    </div>
                    ${exp.description ? `<div class="experience-description">
                        <p>${exp.description}</p>
                    </div>` : ''}
                    ${exp.achievements && exp.achievements.length > 0 ? `
                    <div class="experience-achievements">
                        <h4>Key Achievements:</h4>
                        <ul>
                            ${exp.achievements.map(achievement => `<li>${achievement}</li>`).join('')}
                        </ul>
                    </div>` : ''}
                </div>
                `).join('')}
            </div>
        </div>
    </section>` : ''}

    ${projects.length > 0 ? `<!-- Projects Section -->
    <section class="projects">
        <div class="container">
            <h2>Key Projects</h2>
            <div class="projects-list">
                ${projects.map((project, index) => `
                <div class="project-item">
                    <div class="project-header">
                        <h3>${project.title}</h3>
                        <div class="project-links">
                            ${project.liveUrl ? `<a href="${project.liveUrl}" target="_blank" class="project-link">Live Demo</a>` : ''}
                            ${project.githubUrl ? `<a href="${project.githubUrl}" target="_blank" class="project-link">Source Code</a>` : ''}
                        </div>
                    </div>
                    <p class="project-description">${project.description}</p>
                    ${project.technologies.length > 0 ? `<div class="project-technologies">
                        <strong>Technologies:</strong>
                        <div class="tech-list">
                            ${project.technologies.map(tech => `<span class="tech-item">${tech}</span>`).join('')}
                        </div>
                    </div>` : ''}
                    ${project.image ? `<div class="project-image">
                        <img src="images/project-${index + 1}.jpg" alt="${project.title}">
                    </div>` : ''}
                </div>
                `).join('')}
            </div>
        </div>
    </section>` : ''}

    ${skills.length > 0 ? `<!-- Skills Section -->
    <section class="skills">
        <div class="container">
            <h2>Technical Skills</h2>
            <div class="skills-categories">
                <div class="skills-grid">
                    ${skills.map(skill => `
                    <div class="skill-item">
                        <div class="skill-header">
                            <span class="skill-name">${skill.name}</span>
                            <div class="skill-proficiency">
                                <div class="skill-rating">
                                    ${[1, 2, 3, 4, 5].map(star => `
                                        <span class="star ${star <= skill.proficiency ? 'filled' : ''}">★</span>
                                    `).join('')}
                                </div>
                                <span class="proficiency-text">
                                    ${skill.proficiency === 1 ? 'Beginner' : 
                                      skill.proficiency === 2 ? 'Novice' :
                                      skill.proficiency === 3 ? 'Intermediate' :
                                      skill.proficiency === 4 ? 'Advanced' : 'Expert'}
                                </span>
                            </div>
                        </div>
                    </div>
                    `).join('')}
                </div>
            </div>
        </div>
    </section>` : ''}

    <!-- Contact Section -->
    <section class="contact">
        <div class="container">
            <h2>Contact Information</h2>
            <div class="contact-content">
                <div class="contact-methods">
                    ${contact.email ? `<div class="contact-method">
                        <div class="contact-details">
                            <span class="contact-label">Email</span>
                            <a href="mailto:${contact.email}">${contact.email}</a>
                        </div>
                    </div>` : ''}
                    ${personal.phone ? `<div class="contact-method">
                        <div class="contact-details">
                            <span class="contact-label">Phone</span>
                            <a href="tel:${personal.phone}">${personal.phone}</a>
                        </div>
                    </div>` : ''}
                </div>
                <div class="social-links">
                    <h3>Professional Networks</h3>
                    <div class="social-grid">
                        ${contact.social.linkedin ? `<a href="${contact.social.linkedin}" target="_blank" class="social-link">
                            <span>LinkedIn</span>
                        </a>` : ''}
                        ${contact.social.github ? `<a href="${contact.social.github}" target="_blank" class="social-link">
                            <span>GitHub</span>
                        </a>` : ''}
                        ${contact.social.website ? `<a href="${contact.social.website}" target="_blank" class="social-link">
                            <span>Website</span>
                        </a>` : ''}
                        ${contact.social.twitter ? `<a href="${contact.social.twitter}" target="_blank" class="social-link">
                            <span>Twitter</span>
                        </a>` : ''}
                    </div>
                </div>
            </div>
        </div>
    </section>

    <script src="script.js"></script>
</body>
</html>`;
}

function generateCSS(data) {
  const { template } = data;
  const isLight = template.theme === 'light';
  
  return `/* Professional Portfolio Template */
:root {
  --primary: ${isLight ? '#1e40af' : '#3b82f6'};
  --secondary: ${isLight ? '#64748b' : '#94a3b8'};
  --accent: ${isLight ? '#dc2626' : '#ef4444'};
  --bg: ${isLight ? '#ffffff' : '#1e293b'};
  --bg-alt: ${isLight ? '#f8fafc' : '#334155'};
  --text: ${isLight ? '#1e293b' : '#f1f5f9'};
  --text-alt: ${isLight ? '#64748b' : '#cbd5e1'};
  --border: ${isLight ? '#e2e8f0' : '#475569'};
}

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: 'Georgia', serif;
  line-height: 1.6;
  color: var(--text);
  background: var(--bg);
}

.container {
  max-width: 1000px;
  margin: 0 auto;
  padding: 0 2rem;
}

/* Header */
.header {
  background: var(--bg-alt);
  border-bottom: 2px solid var(--border);
  padding: 3rem 0;
}

.header-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 2rem;
}

.header-info h1 {
  font-size: 2.5rem;
  color: var(--text);
  margin-bottom: 0.5rem;
}

.header-info h2 {
  font-size: 1.5rem;
  color: var(--primary);
  font-weight: 400;
  margin-bottom: 1rem;
}

.contact-info {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
}

.contact-item {
  color: var(--text-alt);
  font-size: 0.9rem;
}

.header-image {
  width: 150px;
  height: 150px;
  border-radius: 8px;
  overflow: hidden;
  border: 3px solid var(--primary);
}

.header-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

/* Sections */
section {
  padding: 3rem 0;
  border-bottom: 1px solid var(--border);
}

section:last-child {
  border-bottom: none;
}

section h2 {
  font-size: 2rem;
  color: var(--text);
  margin-bottom: 2rem;
  padding-bottom: 0.5rem;
  border-bottom: 2px solid var(--primary);
  display: inline-block;
}

/* About */
.about-content p {
  font-size: 1.1rem;
  color: var(--text-alt);
  line-height: 1.8;
  max-width: 800px;
}

/* Experience */
.experience {
  background: var(--bg-alt);
}

.experience-list {
  display: flex;
  flex-direction: column;
  gap: 2rem;
}

.experience-item {
  background: var(--bg);
  padding: 2rem;
  border-radius: 8px;
  border-left: 4px solid var(--primary);
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.experience-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 1rem;
  flex-wrap: wrap;
  gap: 1rem;
}

.experience-title h3 {
  font-size: 1.3rem;
  color: var(--text);
  margin-bottom: 0.5rem;
}

.experience-company {
  color: var(--primary);
  font-weight: 600;
}

.location {
  color: var(--text-alt);
  font-weight: 400;
}

.experience-date {
  color: var(--text-alt);
  font-size: 0.9rem;
  font-style: italic;
}

.experience-description p {
  color: var(--text-alt);
  margin-bottom: 1rem;
}

.experience-achievements h4 {
  color: var(--text);
  margin-bottom: 0.5rem;
  font-size: 1rem;
}

.experience-achievements ul {
  list-style: none;
  padding-left: 0;
}

.experience-achievements li {
  color: var(--text-alt);
  margin-bottom: 0.5rem;
  position: relative;
  padding-left: 1.5rem;
}

.experience-achievements li::before {
  content: '▸';
  color: var(--primary);
  position: absolute;
  left: 0;
  font-weight: bold;
}

/* Projects */
.projects-list {
  display: flex;
  flex-direction: column;
  gap: 2rem;
}

.project-item {
  background: var(--bg-alt);
  padding: 2rem;
  border-radius: 8px;
  border: 1px solid var(--border);
}

.project-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 1rem;
  flex-wrap: wrap;
  gap: 1rem;
}

.project-header h3 {
  font-size: 1.3rem;
  color: var(--text);
}

.project-links {
  display: flex;
  gap: 1rem;
}

.project-link {
  color: var(--primary);
  text-decoration: none;
  font-weight: 600;
  font-size: 0.9rem;
  padding: 0.5rem 1rem;
  border: 1px solid var(--primary);
  border-radius: 4px;
  transition: all 0.3s ease;
}

.project-link:hover {
  background: var(--primary);
  color: white;
}

.project-description {
  color: var(--text-alt);
  margin-bottom: 1rem;
  line-height: 1.6;
}

.project-technologies {
  margin-bottom: 1rem;
}

.project-technologies strong {
  color: var(--text);
  display: block;
  margin-bottom: 0.5rem;
}

.tech-list {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.tech-item {
  background: var(--bg);
  color: var(--text-alt);
  padding: 0.25rem 0.75rem;
  border-radius: 4px;
  font-size: 0.8rem;
  border: 1px solid var(--border);
}

.project-image {
  margin-top: 1rem;
  border-radius: 8px;
  overflow: hidden;
}

.project-image img {
  width: 100%;
  height: auto;
  max-height: 300px;
  object-fit: cover;
}

/* Skills */
.skills {
  background: var(--bg-alt);
}

.skills-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 1rem;
}

.skill-item {
  background: var(--bg);
  padding: 1.5rem;
  border-radius: 8px;
  border: 1px solid var(--border);
}

.skill-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.skill-name {
  font-weight: 600;
  color: var(--text);
}

.skill-proficiency {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.skill-rating {
  display: flex;
  gap: 2px;
}

.star {
  color: var(--border);
  font-size: 0.8rem;
}

.star.filled {
  color: var(--accent);
}

.proficiency-text {
  font-size: 0.8rem;
  color: var(--text-alt);
}

/* Contact */
.contact-content {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 3rem;
}

.contact-methods {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.contact-method {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1rem;
  background: var(--bg-alt);
  border-radius: 8px;
  border: 1px solid var(--border);
}

.contact-details {
  display: flex;
  flex-direction: column;
}

.contact-label {
  font-size: 0.8rem;
  color: var(--text-alt);
  text-transform: uppercase;
  letter-spacing: 0.5px;
  margin-bottom: 0.25rem;
}

.contact-details a {
  color: var(--primary);
  text-decoration: none;
  font-weight: 600;
}

.contact-details a:hover {
  text-decoration: underline;
}

.social-links h3 {
  color: var(--text);
  margin-bottom: 1rem;
  font-size: 1.2rem;
}

.social-grid {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.social-link {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.75rem 1rem;
  background: var(--bg-alt);
  border: 1px solid var(--border);
  border-radius: 8px;
  color: var(--text);
  text-decoration: none;
  transition: all 0.3s ease;
}

.social-link:hover {
  background: var(--primary);
  color: white;
  border-color: var(--primary);
}

/* Responsive */
@media (max-width: 768px) {
  .header-content {
    flex-direction: column;
    text-align: center;
  }
  
  .header-info h1 {
    font-size: 2rem;
  }
  
  .experience-header,
  .project-header {
    flex-direction: column;
    align-items: flex-start;
  }
  
  .contact-content {
    grid-template-columns: 1fr;
  }
  
  .skills-grid {
    grid-template-columns: 1fr;
  }
  
  .project-links {
    flex-direction: column;
  }
}

@media (max-width: 480px) {
  .container {
    padding: 0 1rem;
  }
  
  section {
    padding: 2rem 0;
  }
  
  .experience-item,
  .project-item {
    padding: 1.5rem;
  }
}`;
}

function generateJS(data) {
  return `// Professional Portfolio JavaScript
document.addEventListener('DOMContentLoaded', function() {
    // Add professional animations
    const sections = document.querySelectorAll('section');
    
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    sections.forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(20px)';
        section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(section);
    });

    // Professional hover effects
    const experienceItems = document.querySelectorAll('.experience-item');
    experienceItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            this.style.transform = 'translateX(10px)';
            this.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.15)';
        });
        
        item.addEventListener('mouseleave', function() {
            this.style.transform = 'translateX(0)';
            this.style.boxShadow = '0 2px 4px rgba(0, 0, 0, 0.1)';
        });
    });

    console.log('Professional portfolio loaded!');
});`;
}