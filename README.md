# SkillTree 🌳

**Interactive Portfolio Visualization - Transform Your Journey into a Living Tree**

*Author: Michael Semera*

---

## 🎯 Project Overview

SkillTree is an innovative, interactive portfolio platform that visualizes your professional journey as a dynamic, expandable tree. Each branch represents a domain of expertise (Frontend, Backend, Data Science, Security), and each leaf represents specific skills and projects. It's designed to **show, not tell** your capabilities through an engaging, exploratory experience.

### The Concept

Traditional portfolios are static lists. SkillTree is different:
- **🌱 Organic Growth**: Your skills evolve and grow like a living tree
- **🔍 Exploratory**: Visitors discover your journey by exploring branches
- **📊 Data-Driven**: Visual progress bars and metrics show proficiency
- **🎨 Interactive**: Hover, click, expand - engage with your story
- **📱 Responsive**: Beautiful on desktop, tablet, and mobile

---

## ✨ Key Features

### 🌳 Tree Structure
- **Domain Branches**: Major areas of expertise (Frontend, Backend, Data, Security)
- **Skill Leaves**: Individual technologies and competencies
- **Project Fruits**: Tangible work showcasing each skill
- **Growth Metrics**: Visual progress bars showing proficiency levels

### 🎨 Interactive Elements
- **Expandable Branches**: Click to reveal skills and details
- **Skill Selection**: Click skills to view associated projects
- **Search Functionality**: Find skills or projects instantly
- **Smooth Animations**: Polished transitions and hover effects
- **Color-Coded Domains**: Each branch has unique visual identity

### 📊 Visual Feedback
- **Progress Bars**: Show skill proficiency (0-100%)
- **Experience Indicators**: Years of experience per skill
- **Project Counters**: Number of projects per domain
- **Stats Dashboard**: Total projects, domains, years of experience

### 🎯 Project Showcase
- **Detailed Cards**: Rich project descriptions
- **Technology Tags**: Tech stack for each project
- **Timeline Information**: When projects were completed
- **External Links**: Direct links to live demos or repos

---

## 🛠️ Technologies Used

### Frontend Stack
- **React 18+**: Component-based UI framework
- **Tailwind CSS**: Utility-first styling
- **Lucide React**: Beautiful icon library
- **CSS Animations**: Smooth transitions and effects

### Design Principles
- **Glassmorphism**: Frosted glass effects with backdrop blur
- **Gradient Backgrounds**: Dynamic, engaging color schemes
- **Responsive Design**: Mobile-first approach
- **Accessibility**: Keyboard navigation and ARIA labels

---

## 📦 Installation

### Prerequisites

```bash
# Node.js 16+ and npm required
node --version
npm --version
```

### Quick Start

```bash
# Clone the repository
git clone https://github.com/yourusername/skilltree.git
cd skilltree

# Install dependencies
npm install

# Start development server
npm start

# Open http://localhost:3000
```

### Build for Production

```bash
# Create optimized build
npm run build

# The build folder will contain production-ready files
```

---

## 🎨 Customization Guide

### 1. Update Your Information

Edit the `skillTreeData` object in the main component:

```javascript
const skillTreeData = {
  name: "Your Name",
  title: "Your Title",
  totalProjects: 15,
  yearsExperience: 3,
  branches: [
    // Add your domains here
  ]
};
```

### 2. Add Your Domains (Branches)

```javascript
{
  id: 'your-domain',
  name: 'Your Domain Name',
  icon: '🚀', // Choose an emoji
  color: '#3B82F6', // Hex color code
  level: 85, // Overall proficiency (0-100)
  projects: 5, // Number of projects
  skills: [
    // Add skills here
  ]
}
```

### 3. Add Skills (Leaves)

```javascript
{
  name: 'Your Skill',
  level: 90, // Proficiency (0-100)
  yearsExp: 2.5, // Years of experience
  projects: [
    // Add projects here
  ]
}
```

### 4. Add Projects

```javascript
{
  name: 'Project Name',
  description: 'What it does',
  tech: ['React', 'Node.js', 'MongoDB'],
  date: '2024',
  link: 'https://github.com/...'
}
```

### 5. Customize Colors

Update branch colors to match your brand:

```javascript
// Popular color schemes
const colors = {
  blue: '#3B82F6',
  green: '#10B981',
  purple: '#8B5CF6',
  red: '#EF4444',
  orange: '#F59E0B',
  pink: '#EC4899'
};
```

---

## 🏗️ Project Structure

```
skilltree/
│
├── public/
│   ├── index.html
│   └── favicon.ico
│
├── src/
│   ├── components/
│   │   ├── SkillTree.jsx        # Main component
│   │   ├── Branch.jsx           # Domain component
│   │   ├── Skill.jsx            # Skill component
│   │   └── ProjectCard.jsx      # Project display
│   │
│   ├── data/
│   │   └── skillTreeData.js     # Your data
│   │
│   ├── styles/
│   │   └── custom.css           # Additional styles
│   │
│   ├── utils/
│   │   └── helpers.js           # Utility functions
│   │
│   ├── App.jsx
│   └── index.js
│
├── package.json
├── tailwind.config.js
└── README.md
```

---

## 🎓 Usage Examples

### Example 1: Frontend Developer Portfolio

```javascript
{
  branches: [
    {
      id: 'frontend',
      name: 'Frontend Development',
      icon: '🎨',
      color: '#3B82F6',
      level: 90,
      projects: 8,
      skills: [
        {
          name: 'React.js',
          level: 95,
          yearsExp: 3,
          projects: [
            {
              name: 'E-commerce Platform',
              description: 'Full-featured shopping site with cart and checkout',
              tech: ['React', 'Redux', 'Stripe', 'Tailwind'],
              date: '2024',
              link: 'https://...'
            }
          ]
        }
      ]
    }
  ]
}
```

### Example 2: Full Stack Developer

```javascript
{
  branches: [
    {
      id: 'frontend',
      name: 'Frontend',
      // ... frontend skills
    },
    {
      id: 'backend',
      name: 'Backend',
      // ... backend skills
    },
    {
      id: 'devops',
      name: 'DevOps',
      // ... devops skills
    }
  ]
}
```

### Example 3: Data Scientist

```javascript
{
  branches: [
    {
      id: 'ml',
      name: 'Machine Learning',
      icon: '🤖',
      color: '#8B5CF6',
      level: 88,
      skills: [
        {
          name: 'Deep Learning',
          level: 85,
          projects: [
            {
              name: 'Image Classification Model',
              description: 'CNN for medical image analysis',
              tech: ['PyTorch', 'OpenCV', 'CUDA'],
              date: '2024'
            }
          ]
        }
      ]
    }
  ]
}
```

---

## 🎨 Customization Options

### Theme Variants

#### Dark Mode (Default)
```css
background: linear-gradient(to bottom right, 
  rgb(15, 23, 42), 
  rgb(88, 28, 135), 
  rgb(15, 23, 42)
);
```

#### Light Mode
```css
background: linear-gradient(to bottom right, 
  rgb(241, 245, 249), 
  rgb(219, 234, 254), 
  rgb(241, 245, 249)
);
```

#### Custom Gradient
```css
background: linear-gradient(to bottom right, 
  #your-color-1, 
  #your-color-2, 
  #your-color-3
);
```

### Icon Options

Choose from thousands of emojis or use icon libraries:

```javascript
// Emojis
icon: '🚀' // Simple and universal

// Or use Lucide icons in component
import { Rocket } from 'lucide-react';
<Rocket size={24} />
```

### Animation Speed

Adjust transition durations:

```javascript
// In Tailwind config
theme: {
  extend: {
    transitionDuration: {
      '400': '400ms',
      '600': '600ms',
    }
  }
}
```

---

## 🚀 Deployment

### Deploy to Vercel

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Follow prompts
```

### Deploy to Netlify

```bash
# Build
npm run build

# Drag and drop build folder to Netlify
# Or connect GitHub repo for automatic deploys
```

### Deploy to GitHub Pages

```bash
# Install gh-pages
npm install --save-dev gh-pages

# Add to package.json
"homepage": "https://yourusername.github.io/skilltree",
"scripts": {
  "predeploy": "npm run build",
  "deploy": "gh-pages -d build"
}

# Deploy
npm run deploy
```

---

## 📱 Responsive Design

SkillTree is fully responsive across all devices:

### Desktop (1024px+)
- Three-column layout with tree on left, details on right
- Full hover effects and animations
- Maximum visual real estate

### Tablet (768px - 1023px)
- Two-column layout
- Optimized touch interactions
- Readable font sizes

### Mobile (< 768px)
- Single-column layout
- Stacked components
- Touch-friendly tap targets
- Simplified navigation

---

## 🎯 Best Practices

### 1. Keep It Updated
- Add new projects regularly
- Update skill levels as you improve
- Refresh project links

### 2. Quality Over Quantity
- Focus on best 2-3 projects per skill
- Write clear, concise descriptions
- Use high-quality project screenshots

### 3. Accurate Metrics
- Be honest about proficiency levels
- Don't inflate years of experience
- Show genuine growth trajectory

### 4. Performance
- Optimize images (use WebP format)
- Lazy load project details
- Keep bundle size minimal

### 5. Accessibility
- Use semantic HTML
- Add alt text for images
- Ensure keyboard navigation
- Test with screen readers

---

## 🔧 Advanced Features

### Add GitHub Integration

```javascript
// Fetch repos from GitHub API
const fetchGitHubProjects = async (username) => {
  const response = await fetch(
    `https://api.github.com/users/${username}/repos?sort=updated`
  );
  const repos = await response.json();
  return repos.map(repo => ({
    name: repo.name,
    description: repo.description,
    tech: repo.topics,
    date: new Date(repo.updated_at).getFullYear(),
    link: repo.html_url
  }));
};
```

### Add Analytics

```javascript
// Google Analytics
import ReactGA from 'react-ga4';

ReactGA.initialize('YOUR-GA-ID');

// Track page views
ReactGA.send({ hitType: "pageview", page: window.location.pathname });

// Track skill clicks
const handleSkillClick = (skill) => {
  ReactGA.event({
    category: 'Skill',
    action: 'Click',
    label: skill.name
  });
};
```

### Add Animation Library

```bash
npm install framer-motion
```

```javascript
import { motion } from 'framer-motion';

<motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.5 }}
>
  {/* Your content */}
</motion.div>
```

---

## 💡 Pro Tips

### 1. Storytelling
- Organize skills chronologically to show growth
- Highlight career transitions
- Include learning journey in descriptions

### 2. Visual Hierarchy
- Most important skills at top
- Largest projects prominently displayed
- Use color to guide attention

### 3. Interactivity
- Add tooltips with extra info
- Include project screenshots on hover
- Implement smooth scroll to project details

### 4. SEO Optimization
- Add meta tags with keywords
- Use semantic HTML structure
- Include project descriptions in meta
- Generate sitemap

### 5. Performance
- Code split by route
- Lazy load images
- Minimize re-renders
- Use React.memo for components

---

## 🐛 Troubleshooting

### Issue: Icons not showing

**Solution:**
```bash
npm install lucide-react
```

### Issue: Tailwind styles not working

**Solution:**
```javascript
// tailwind.config.js
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  // ...
}
```

### Issue: Build fails

**Solution:**
```bash
# Clear cache
rm -rf node_modules
rm package-lock.json
npm install
npm run build
```

### Issue: Animations laggy

**Solution:**
```css
/* Add to CSS */
* {
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

/* Use transform instead of position changes */
.animate {
  transform: translateX(0);
  transition: transform 0.3s ease;
}
```

---

## 🎨 Showcase Examples

### Portfolio Use Cases

1. **Software Engineer**
   - Branches: Frontend, Backend, DevOps, Mobile
   - Skills: 20-30 technical skills
   - Projects: 10-15 major projects

2. **Designer**
   - Branches: UI/UX, Graphic Design, Motion, Branding
   - Skills: Figma, Adobe Suite, Prototyping
   - Projects: Case studies with images

3. **Data Scientist**
   - Branches: ML, Data Analysis, Visualization, Big Data
   - Skills: Python, R, TensorFlow, SQL
   - Projects: Research papers, Kaggle competitions

4. **Product Manager**
   - Branches: Strategy, Analytics, Design, Technical
   - Skills: Product thinking, Metrics, Tools
   - Projects: Product launches, Features shipped

---

## 📊 Metrics & Analytics

### Track Engagement

```javascript
// Track which skills get most views
const trackSkillView = (skillName) => {
  // Send to analytics
  console.log(`Skill viewed: ${skillName}`);
};

// Track project link clicks
const trackProjectClick = (projectName) => {
  // Send to analytics
  console.log(`Project clicked: ${projectName}`);
};
```

### A/B Testing

```javascript
// Test different layouts
const useABTest = () => {
  const [variant, setVariant] = useState('A');
  
  useEffect(() => {
    // Randomly assign variant
    setVariant(Math.random() > 0.5 ? 'A' : 'B');
  }, []);
  
  return variant;
};
```

---

## 🤝 Contributing

This is a portfolio project, but suggestions are welcome!

### How to Contribute
1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📄 License

This project is open source and available under the MIT License.

---

## 👤 Author

**Michael Semera**

*Full Stack Developer | Interactive Design Enthusiast*

---

## 🙏 Acknowledgments

- React team for amazing framework
- Tailwind CSS for utility-first styling
- Lucide for beautiful icons
- Portfolio inspiration from creative developers worldwide

---

## 📞 Contact & Support

Have questions? Want to showcase your SkillTree?

For questions, suggestions, or collaboration opportunities, please reach out!
- 💼 LinkedIn: [Michael Semera](https://www.linkedin.com/in/michael-semera-586737295/)
- 🐙 GitHub: [@MichaelKS123](https://github.com/MichaelKS123)
- 📧 Email: michaelsemera15@gmail.com


---

**Built with ❤️ by Michael Semera**

*Transform your skills into a living, breathing visualization*

---

## 🎉 Quick Start Checklist

- [ ] Install Node.js and npm
- [ ] Clone repository
- [ ] Run `npm install`
- [ ] Update `skillTreeData` with your info
- [ ] Customize colors and icons
- [ ] Add your projects
- [ ] Test responsiveness
- [ ] Deploy to hosting platform
- [ ] Share with the world! 🚀

**Your journey as a tree. Your growth, visualized.** 🌳✨