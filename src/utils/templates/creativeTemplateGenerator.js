export async function creativeTemplateGenerator(data) {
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
    <title>${personal.name || 'Portfolio'} - ${personal.title || 'Creative Portfolio'}</title>
    <meta name="description" content="${personal.bio || 'Creative portfolio website'}">
    <link rel="stylesheet" href="styles.css">
</head>
<body class="${template.theme}">
    <!-- Hero Section -->
    <section class="hero">
        <div class="hero-background">
            <div class="floating-shapes">
                <div class="shape shape-1"></div>
                <div class="shape shape-2"></div>
                <div class="shape shape-3"></div>
            </div>
        </div>
        <div class="hero-content">
            ${personal.photo ? `<div class="hero-image">
                <div class="image-frame">
                    <img src="images/profile.jpg" alt="${personal.name}">
                </div>
            </div>` : ''}
            <div class="hero-text">
                <h1 class="animated-text">${personal.name || 'Your Name'}</h1>
                <h2 class="title-gradient">${personal.title || 'Your Professional Title'}</h2>
                <p class="bio-text">${personal.bio || 'Your professional bio will appear here...'}</p>
            </div>
        </div>
    </section>

    ${projects.length > 0 ? `<!-- Projects Section -->
    <section class="projects">
        <div class="container">
            <h2 class="section-title">
                <span class="title-decoration">✦</span>
                Featured Work
                <span class="title-decoration">✦</span>
            </h2>
            <div class="projects-masonry">
                ${projects.map((project, index) => `
                <div class="project-card card-${(index % 3) + 1}">
                    ${project.image ? `<div class="project-image">
                        <img src="images/project-${index + 1}.jpg" alt="${project.title}">
                        <div class="image-overlay">
                            <div class="overlay-links">
                                ${project.liveUrl ? `<a href="${project.liveUrl}" target="_blank">Live</a>` : ''}
                                ${project.githubUrl ? `<a href="${project.githubUrl}" target="_blank">Code</a>` : ''}
                            </div>
                        </div>
                    </div>` : ''}
                    <div class="project-content">
                        <h3>${project.title}</h3>
                        <p>${project.description}</p>
                        ${project.technologies.length > 0 ? `<div class="project-tech">
                            ${project.technologies.map(tech => `<span class="tech-tag">${tech}</span>`).join('')}
                        </div>` : ''}
                    </div>
                </div>
                `).join('')}
            </div>
        </div>
    </section>` : ''}

    ${skills.length > 0 ? `<!-- Skills Section -->
    <section class="skills">
        <div class="container">
            <h2 class="section-title">Skills & Expertise</h2>
            <div class="skills-cloud">
                ${skills.map((skill, index) => `
                <div class="skill-bubble skill-level-${skill.proficiency}">
                    <span class="skill-name">${skill.name}</span>
                </div>
                `).join('')}
            </div>
        </div>
    </section>` : ''}

    <!-- Contact Section -->
    <section class="contact">
        <div class="container">
            <h2 class="section-title">Let's Connect</h2>
            <div class="contact-content">
                <div class="contact-card">
                    ${contact.email ? `<a href="mailto:${contact.email}" class="contact-item">
                        <span>${contact.email}</span>
                    </a>` : ''}
                    <div class="social-constellation">
                        ${contact.social.github ? `<a href="${contact.social.github}" target="_blank">GitHub</a>` : ''}
                        ${contact.social.linkedin ? `<a href="${contact.social.linkedin}" target="_blank">LinkedIn</a>` : ''}
                        ${contact.social.twitter ? `<a href="${contact.social.twitter}" target="_blank">Twitter</a>` : ''}
                        ${contact.social.website ? `<a href="${contact.social.website}" target="_blank">Website</a>` : ''}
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
  
  return `/* Creative Portfolio Template */
:root {
  --primary: ${isLight ? '#6366f1' : '#818cf8'};
  --secondary: ${isLight ? '#f59e0b' : '#fbbf24'};
  --accent: ${isLight ? '#ec4899' : '#f472b6'};
  --bg: ${isLight ? '#ffffff' : '#0f0f23'};
  --bg-alt: ${isLight ? '#f8fafc' : '#1e1e3f'};
  --text: ${isLight ? '#1e293b' : '#f1f5f9'};
  --text-alt: ${isLight ? '#64748b' : '#94a3b8'};
}

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: 'Arial', sans-serif;
  background: var(--bg);
  color: var(--text);
  overflow-x: hidden;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 2rem;
}

/* Hero Section */
.hero {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  background: linear-gradient(135deg, var(--primary) 0%, var(--accent) 100%);
}

.floating-shapes {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  overflow: hidden;
}

.shape {
  position: absolute;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 50%;
  animation: float 6s ease-in-out infinite;
}

.shape-1 {
  width: 100px;
  height: 100px;
  top: 20%;
  left: 10%;
  animation-delay: 0s;
}

.shape-2 {
  width: 150px;
  height: 150px;
  top: 60%;
  right: 10%;
  animation-delay: 2s;
}

.shape-3 {
  width: 80px;
  height: 80px;
  bottom: 20%;
  left: 60%;
  animation-delay: 4s;
}

@keyframes float {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-20px); }
}

.hero-content {
  text-align: center;
  z-index: 2;
}

.hero-image {
  margin-bottom: 2rem;
}

.image-frame {
  width: 200px;
  height: 200px;
  margin: 0 auto;
  border-radius: 50%;
  overflow: hidden;
  border: 4px solid rgba(255, 255, 255, 0.3);
  position: relative;
}

.image-frame::before {
  content: '';
  position: absolute;
  top: -4px;
  left: -4px;
  right: -4px;
  bottom: -4px;
  border-radius: 50%;
  background: linear-gradient(45deg, var(--secondary), var(--accent));
  z-index: -1;
}

.image-frame img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.animated-text {
  font-size: 4rem;
  color: white;
  margin-bottom: 1rem;
  animation: slideInUp 1s ease;
}

.title-gradient {
  font-size: 2rem;
  background: linear-gradient(45deg, var(--secondary), white);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  margin-bottom: 2rem;
  animation: slideInUp 1s ease 0.2s both;
}

.bio-text {
  font-size: 1.2rem;
  color: rgba(255, 255, 255, 0.9);
  max-width: 600px;
  margin: 0 auto;
  animation: slideInUp 1s ease 0.4s both;
}

@keyframes slideInUp {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* Projects Section */
.projects {
  padding: 5rem 0;
  background: var(--bg-alt);
}

.section-title {
  text-align: center;
  font-size: 3rem;
  margin-bottom: 3rem;
  position: relative;
}

.title-decoration {
  color: var(--primary);
  margin: 0 1rem;
}

.projects-masonry {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
  gap: 2rem;
}

.project-card {
  background: var(--bg);
  border-radius: 20px;
  overflow: hidden;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s ease;
}

.project-card:hover {
  transform: translateY(-10px) rotate(2deg);
}

.project-image {
  position: relative;
  height: 250px;
  overflow: hidden;
}

.project-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s ease;
}

.project-card:hover .project-image img {
  transform: scale(1.1);
}

.image-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.7);
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  transition: opacity 0.3s ease;
}

.project-card:hover .image-overlay {
  opacity: 1;
}

.overlay-links {
  display: flex;
  gap: 1rem;
}

.overlay-links a {
  color: white;
  background: var(--primary);
  padding: 0.5rem 1rem;
  border-radius: 25px;
  text-decoration: none;
  transition: background 0.3s ease;
}

.overlay-links a:hover {
  background: var(--secondary);
}

.project-content {
  padding: 2rem;
}

.project-content h3 {
  font-size: 1.5rem;
  margin-bottom: 1rem;
  color: var(--text);
}

.project-content p {
  color: var(--text-alt);
  margin-bottom: 1rem;
}

.project-tech {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.tech-tag {
  background: linear-gradient(45deg, var(--primary), var(--accent));
  color: white;
  padding: 0.25rem 0.75rem;
  border-radius: 15px;
  font-size: 0.8rem;
  font-weight: 500;
}

/* Skills Section */
.skills {
  padding: 5rem 0;
}

.skills-cloud {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 1rem;
  max-width: 800px;
  margin: 0 auto;
}

.skill-bubble {
  background: var(--bg-alt);
  border: 2px solid var(--primary);
  border-radius: 50px;
  padding: 1rem 2rem;
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;
}

.skill-bubble::before {
  content: '';
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.2), transparent);
  transition: left 0.5s ease;
}

.skill-bubble:hover::before {
  left: 100%;
}

.skill-bubble:hover {
  transform: scale(1.1);
  background: var(--primary);
  color: white;
}

.skill-level-5 {
  border-color: var(--secondary);
  background: linear-gradient(45deg, var(--primary), var(--secondary));
  color: white;
}

/* Contact Section */
.contact {
  padding: 5rem 0;
  background: var(--bg-alt);
}

.contact-card {
  background: var(--bg);
  border-radius: 30px;
  padding: 3rem;
  text-align: center;
  max-width: 600px;
  margin: 0 auto;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
}

.contact-item {
  display: inline-block;
  color: var(--text);
  font-size: 1.2rem;
  margin-bottom: 2rem;
  text-decoration: none;
  padding: 1rem 2rem;
  border: 2px solid var(--primary);
  border-radius: 50px;
  transition: all 0.3s ease;
}

.contact-item:hover {
  background: var(--primary);
  color: white;
  transform: translateY(-5px);
}

.social-constellation {
  display: flex;
  justify-content: center;
  gap: 1rem;
  flex-wrap: wrap;
}

.social-constellation a {
  display: inline-block;
  padding: 0.75rem 1.5rem;
  background: linear-gradient(45deg, var(--primary), var(--accent));
  color: white;
  text-decoration: none;
  border-radius: 25px;
  transition: transform 0.3s ease;
}

.social-constellation a:hover {
  transform: translateY(-5px) scale(1.05);
}

/* Responsive */
@media (max-width: 768px) {
  .animated-text {
    font-size: 2.5rem;
  }
  
  .title-gradient {
    font-size: 1.5rem;
  }
  
  .projects-masonry {
    grid-template-columns: 1fr;
  }
  
  .skills-cloud {
    justify-content: center;
  }
  
  .social-constellation {
    flex-direction: column;
    align-items: center;
  }
}`;
}

function generateJS(data) {
  return `// Creative Portfolio JavaScript
document.addEventListener('DOMContentLoaded', function() {
    // Add entrance animations
    const cards = document.querySelectorAll('.project-card');
    cards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(50px)';
        setTimeout(() => {
            card.style.transition = 'all 0.6s ease';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, index * 200);
    });

    // Skill bubbles animation
    const skills = document.querySelectorAll('.skill-bubble');
    skills.forEach((skill, index) => {
        skill.style.opacity = '0';
        skill.style.transform = 'scale(0)';
        setTimeout(() => {
            skill.style.transition = 'all 0.5s ease';
            skill.style.opacity = '1';
            skill.style.transform = 'scale(1)';
        }, index * 100 + 1000);
    });

    // Floating shapes animation enhancement
    const shapes = document.querySelectorAll('.shape');
    shapes.forEach(shape => {
        shape.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.5)';
        });
        shape.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
    });

    console.log('Creative portfolio loaded!');
});`;
}