const portfolioSeedData = {
  slug: 'nagesha-h',
  owner: {
    name: 'Nagesha H',
    role: 'Full-Stack MERN & Python Developer',
    tagline: 'Crafting scalable REST APIs, interactive web engines, and clean full-stack software.',
    location: 'Bangalore, Karnataka, India',
    email: 'nageshnagesh43790@gmail.com',
    linkedin: 'https://www.linkedin.com/in/nagesh-h',
    github: 'https://github.com/Magzzz-ctrl',
    availability: 'Open to Software Developer Roles & Internships',
    targetRole: 'Software Developer (MERN Stack & Python)',
  },
  summary:
    'Computer Science and Engineering undergraduate (CGPA: 8.62/10) with strong hands-on experience in Full-Stack Web Development (MERN Stack), Python, Object-Oriented Programming, and Relational Databases (MySQL). Skilled in building RESTful APIs, implementing JWT authentication, and deploying responsive web applications with clean, high-performance architecture.',
  stats: [
    { label: 'B.E. CSE CGPA', value: '8.62 / 10', detail: 'M S Engineering College (VTU)' },
    { label: 'Core Stack', value: 'MERN + Python', detail: 'MongoDB, Express, React, Node.js' },
    { label: 'Certifications', value: '3 Verified', detail: 'MERN, Python & Data Science' },
  ],
  skills: [
    {
      category: 'Programming & Core CS',
      icon: 'terminal',
      items: [
        'Python',
        'JavaScript (ES6+)',
        'HTML5',
        'CSS3',
        'Object-Oriented Programming (OOP)',
        'Data Structures & Algorithms (DSA)',
      ],
    },
    {
      category: 'Web & Backend Development',
      icon: 'layers',
      items: [
        'React.js',
        'Node.js',
        'Express.js',
        'REST APIs',
        'JWT Authentication',
        'Tailwind CSS',
        'JSON',
      ],
    },
    {
      category: 'Databases',
      icon: 'database',
      items: ['MongoDB', 'MySQL (Joins, Normalization, CRUD)'],
    },
    {
      category: 'Data Science & Analytics',
      icon: 'bar-chart',
      items: [
        'NumPy',
        'Pandas',
        'Matplotlib',
        'Data Cleaning',
        'Exploratory Data Analysis (EDA)',
      ],
    },
    {
      category: 'Tools & Platforms',
      icon: 'wrench',
      items: ['Git', 'GitHub', 'VS Code', 'Netlify', 'Jupyter Notebook'],
    },
  ],
  projects: [
    {
      title: 'I Am Astronaut — Space Mission 2026',
      subtitle: 'Interactive 2D Space Simulation Web App',
      category: 'Frontend & Canvas',
      description:
        'An interactive 2D space mission simulation built from scratch with a custom HTML5 Canvas physics and rendering engine, sci-fi HUD, and real-time collision physics.',
      highlights: [
        'Engineered a custom 2D physics and rendering engine using HTML5 Canvas and modular OOP JavaScript running at a locked 60 FPS with real-time collision detection and particle emitters.',
        'Designed a responsive sci-fi interface using CSS3 and Tailwind CSS without heavy external libraries, ensuring fast browser load times across devices.',
        'Deployed and tested the production build on Netlify with structured Git version control.',
      ],
      techStack: ['HTML5 Canvas', 'JavaScript (ES6+)', 'Modular OOP', 'Tailwind CSS', 'CSS3', 'Netlify'],
      liveUrl: 'https://space-mission2026.netlify.app',
      repoUrl: 'https://github.com/Magzzz-ctrl',
      featured: true,
      year: '2026',
    },
    {
      title: 'Developer Portfolio & Smiley AI Assistant',
      subtitle: 'Hardened MERN Stack Portfolio with Read-Only Groq AI Agent',
      category: 'Full Stack & AI',
      description:
        'A security-hardened MERN portfolio featuring dynamic MongoDB content delivery, a rate-limited contact pipeline, and Smiley—a strictly read-only Groq-powered portfolio assistant.',
      highlights: [
        'Architected an Express + MongoDB backend hardened with Helmet, strict CORS, 10kb JSON body limits, express-mongo-sanitize, and tiered IP rate limiting.',
        'Built Smiley, a read-only Groq AI agent guarded by XML prompt-injection delimiters, 500-character input caps, server-clamped token budgets, and DOMPurify output sanitization.',
        'Crafted a responsive Figma-inspired dark glassmorphic React + Tailwind UI with zero secrets exposed on the client.',
      ],
      techStack: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'Groq SDK', 'Tailwind CSS', 'Helmet'],
      liveUrl: '',
      repoUrl: 'https://github.com/Magzzz-ctrl',
      featured: true,
      year: '2026',
    },
  ],
  education: [
    {
      degree: 'Bachelor of Engineering in Computer Science and Engineering',
      institution: 'M S Engineering College',
      universityOrBoard: 'Visvesvaraya Technological University (VTU)',
      location: 'Bangalore, Karnataka',
      period: 'Expected Graduation: March 2027',
      score: 'CGPA: 8.62 / 10',
    },
    {
      degree: 'Pre-University Course (Class XII – Science)',
      institution: 'Shree Sharadamba Independent PU Science College',
      universityOrBoard: 'Karnataka Pre-University Board',
      location: 'Tumkur, Karnataka',
      period: '2021',
      score: 'Percentage: 90.83%',
    },
    {
      degree: 'Secondary School Leaving Certificate (SSLC / Class X)',
      institution: 'Government High School',
      universityOrBoard: 'Karnataka Secondary Education Examination Board',
      location: 'Gollahalli, Karnataka',
      period: '2019',
      score: 'Percentage: 91.68%',
    },
  ],
  certifications: [
    {
      title: 'MERN Stack Development',
      issuer: 'Simplilearn',
      year: '2026',
      focus: 'Full-stack MongoDB, Express.js, React.js, Node.js, REST APIs & JWT Auth',
    },
    {
      title: 'Python Programming',
      issuer: 'SAP Training Program',
      year: '2026',
      focus: 'Python fundamentals, OOP design, data structures & problem solving',
    },
    {
      title: 'Data Science',
      issuer: 'Unlox Academy',
      year: '2026',
      focus: 'NumPy, Pandas, Matplotlib, Data Cleaning & Exploratory Data Analysis',
    },
  ],
  additionalInfo: {
    coreStrengths: ['Problem-solving', 'Teamwork', 'Communication', 'Quick adaptability'],
    languages: ['English', 'Kannada'],
    areasOfInterest: ['Full Stack Development', 'Python Development', 'Data Analysis'],
  },
};

module.exports = portfolioSeedData;
