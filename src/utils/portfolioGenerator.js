import { modernTemplateGenerator } from './templates/modernTemplateGenerator';
import { creativeTemplateGenerator } from './templates/creativeTemplateGenerator';
import { professionalTemplateGenerator } from './templates/professionalTemplateGenerator';

export async function generatePortfolioFiles(portfolioData) {
  const { template } = portfolioData;
  
  let templateGenerator;
  switch (template.selectedTemplate) {
    case 'modern':
      templateGenerator = modernTemplateGenerator;
      break;
    case 'creative':
      templateGenerator = creativeTemplateGenerator;
      break;
    case 'professional':
      templateGenerator = professionalTemplateGenerator;
      break;
    default:
      templateGenerator = modernTemplateGenerator;
  }

  const files = await templateGenerator(portfolioData);
  
  // Add common files
  files['README.md'] = generateReadme(portfolioData);
  files['package.json'] = generatePackageJson(portfolioData);
  
  return files;
}

function generateReadme(data) {
  return `# ${data.personal.name || 'Portfolio'} Website

This is a portfolio website generated using the Portfolio Website Generator.

## Features

- Responsive design that works on all devices
- Modern ${data.template.selectedTemplate} template with ${data.template.theme} theme
- Contact form integration
- Social media links
- SEO optimized

## Deployment

This website is ready to be deployed to any static hosting service:

### GitHub Pages
1. Create a new repository on GitHub
2. Upload all files to the repository
3. Go to Settings > Pages
4. Select "Deploy from a branch" and choose "main"

### Netlify
1. Create account on Netlify
2. Drag and drop the project folder to Netlify dashboard
3. Your site will be live instantly

### Vercel
1. Create account on Vercel
2. Import the GitHub repository or upload files
3. Deploy with one click

## Local Development

To run locally:
1. Open \`index.html\` in your browser
2. For a local server: \`python -m http.server 3000\` or \`npx serve\`

## Contact

Generated for: ${data.personal.name || 'Portfolio Owner'}
Email: ${data.contact.email || 'Not provided'}

---
Created with Portfolio Website Generator`;
}

function generatePackageJson(data) {
  return JSON.stringify({
    "name": `${(data.personal.name || 'portfolio').toLowerCase().replace(/\s+/g, '-')}-website`,
    "version": "1.0.0",
    "description": `Portfolio website for ${data.personal.name || 'Portfolio Owner'}`,
    "main": "index.html",
    "scripts": {
      "start": "npx serve .",
      "dev": "python -m http.server 3000"
    },
    "keywords": ["portfolio", "website", "personal", data.template.selectedTemplate],
    "author": data.personal.name || "Portfolio Owner",
    "license": "MIT",
    "repository": {
      "type": "git",
      "url": "git+https://github.com/username/portfolio.git"
    }
  }, null, 2);
}