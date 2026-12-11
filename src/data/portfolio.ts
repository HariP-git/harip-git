const asset = (path: string) =>
  `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`;

export interface NavItem {
  id: string;
  label: string;
  sectionTitle: string;
  keywords: string[];
}

export interface HighlightCategory {
  id: string;
  title: string;
  items: string[];
}

export interface SkillCategory {
  id: string;
  title: string;
  description: string;
  skills: string[];
}

export interface ProjectItem {
  id: string;
  number: string;
  category: string;
  title: string;
  role?: string;
  description: string;
  technologies: string[];
  features: string[];
  image: string;
  imageAlt: string;
  githubUrl?: string;
  liveUrl?: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  duration: string;
  location?: string;
  badge: string;
  responsibilities: string[];
}

export interface AchievementItem {
  id: string;
  title: string;
  subtitle: string;
  organization?: string;
  date?: string;
  prize?: string;
  description: string;
  badgeLabel: string;
  image?: string;
  imageAlt?: string;
}

export interface EducationItem {
  id: string;
  institution: string;
  qualification: string;
  duration: string;
  metricLabel: string;
  metricValue: string;
  location: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  detail: string;
  date: string;
  category: string;
  image?: string;
  imageAlt?: string;
}

export const PORTFOLIO_DATA = {
  brand: {
    logoText: 'HP.',
    fullName: 'HARI PRASATH P',
    shortName: 'Hari Prasath',
    designation: 'Software Developer Intern | AI & Data Science',
    location: 'Pollachi, Tamil Nadu, India',
    email: 'prasath.official.2006@gmail.com',
    phone: '+91 93844 39305',
    currentOrganization: 'Tridots Technologies',
    availability: 'Open to Software & AI Opportunities',
    shortIntro:
      'Building practical software solutions through backend development, AI integration and modern technologies.',
    profileImage: asset('assets/profile/profile_picture.jpeg'),
    resumePath: asset('assets/resume.pdf'),
    resumeDownloadName: 'Hari_Prasath_P_Resume.pdf',
  },
  socials: {
    github: 'https://github.com/HariP-git',
    linkedin: 'https://www.linkedin.com/in/hari-prasath-p-216207294',
    leetcode: 'https://leetcode.com/hari0963',
    email: 'mailto:prasath.official.2006@gmail.com',
  },
  navigation: [
    {
      id: 'home',
      label: 'Home',
      sectionTitle: 'The Beginning',
      keywords: ['home', 'beginning', 'welcome', 'hero', 'intro', 'start'],
    },
    {
      id: 'about',
      label: 'About',
      sectionTitle: 'Behind the Code',
      keywords: ['about', 'behind the code', 'bio', 'impact', 'story', 'interests'],
    },
    {
      id: 'skills',
      label: 'Skills',
      sectionTitle: 'My Arsenal',
      keywords: ['skills', 'arsenal', 'python', 'fastapi', 'frappe', 'docker', 'ai', 'tech'],
    },
    {
      id: 'projects',
      label: 'Projects',
      sectionTitle: "Things I've Built",
      keywords: ['projects', 'built', 'erp', 'news bot', 'student activity', 'chatbot', 'work'],
    },
    {
      id: 'experience',
      label: 'Experience',
      sectionTitle: 'My Journey',
      keywords: ['experience', 'journey', 'intern', 'tridots', 'techvolt', 'career'],
    },
    {
      id: 'awards',
      label: 'Awards',
      sectionTitle: 'Proof of Work',
      keywords: ['awards', 'proof of work', 'hackathon', 'sih', 'quiz', 'tcs', 'achievements'],
    },
    {
      id: 'education',
      label: 'Education',
      sectionTitle: 'Learning Lab',
      keywords: ['education', 'learning lab', 'college', 'degree', 'certifications', 'nptel'],
    },
    {
      id: 'resume',
      label: 'Resume',
      sectionTitle: 'My Resume',
      keywords: ['resume', 'cv', 'pdf', 'download'],
    },
    {
      id: 'contact',
      label: 'Contact',
      sectionTitle: "Let's Connect",
      keywords: ['contact', 'connect', 'email', 'message', 'hire', 'reach out'],
    },
  ] as NavItem[],
  flipCardBack: {
    heading: 'MY HIGHLIGHTS',
    categories: [
      {
        id: 'frontend',
        title: 'FRONTEND DEVELOPMENT',
        items: ['HTML', 'CSS', 'Bootstrap', 'JavaScript', 'Vue.js'],
      },
      {
        id: 'backend',
        title: 'BACKEND DEVELOPMENT',
        items: ['Python', 'FastAPI', 'Frappe Framework', 'REST APIs', 'MariaDB', 'MySQL'],
      },
      {
        id: 'ai-data',
        title: 'AI & DATA',
        items: ['Ollama', 'Gemini API', 'Pandas', 'NumPy', 'Scikit-learn', 'Plotly'],
      },
      {
        id: 'devops-cloud',
        title: 'DEVOPS & CLOUD',
        items: ['Docker', 'AWS', 'GCP', 'Linux', 'Nginx', 'GitHub Actions', 'CI/CD'],
      },
      {
        id: 'achievements',
        title: 'ACHIEVEMENTS',
        items: [
          'Smart India Hackathon 2025 Winner.',
          'Technical Quiz — First Prize.',
          'TCS iON National Qualifier Test.',
        ],
      },
    ] as HighlightCategory[],
  },
  hero: {
    badge: 'The Beginning',
    heading: 'Welcome to My Portfolio!',
    subtitle: 'Explore my journey, projects and achievements.',
    ctaLabel: 'Explore Projects',
    illustration: asset('assets/hero-laptop.jpg'),
  },
  about: {
    badge: 'Behind the Code',
    heading: 'Turning Ideas Into Impact',
    introduction:
      "I'm an Artificial Intelligence and Data Science student and software developer interested in building practical applications, intelligent systems and scalable backend solutions.",
    details: [
      {
        title: 'Development Interests',
        text: 'Designing full-stack software from structured MariaDB schemas and Frappe business logic to clean FastAPI services and responsive frontends.',
      },
      {
        title: 'Problem-Solving Approach',
        text: 'Breaking ambiguous real-world workflows into reliable pipelines—eliminating manual overhead through automation, clean APIs, and measurable logic.',
      },
      {
        title: 'Technical Focus',
        text: 'Combining backend architecture, applied LLM integration (Ollama & Gemini API), data analytics, and containerized CI/CD deployments.',
      },
      {
        title: 'Career Direction',
        text: 'Growing into a Software Developer role shipping production-grade code alongside strong engineering teams.',
      },
    ],
    illustration: asset('assets/behind-the-code.jpg'),
  },
  skills: {
    badge: 'My Arsenal',
    heading: 'Technical Skills & Stack',
    subtitle: 'Core languages, frameworks, AI tooling, databases, and cloud infrastructure I build with.',
    categories: [
      {
        id: 'programming',
        title: 'Programming',
        description: 'Core languages for backend logic, algorithms, and data querying.',
        skills: ['Python', 'Java', 'C', 'JavaScript', 'SQL'],
      },
      {
        id: 'web-backend',
        title: 'Web and Backend',
        description: 'Building business applications, responsive UIs, and RESTful APIs.',
        skills: ['HTML', 'CSS', 'Bootstrap', 'FastAPI', 'Frappe Framework', 'REST APIs'],
      },
      {
        id: 'ai-data',
        title: 'AI and Data',
        description: 'LLM integration, machine learning workflows, and interactive data visualization.',
        skills: [
          'Ollama',
          'Gemini API',
          'Pandas',
          'NumPy',
          'Scikit-learn',
          'Matplotlib',
          'Seaborn',
          'Plotly',
        ],
      },
      {
        id: 'database',
        title: 'Database',
        description: 'Relational data modeling, Doctype schemas, and query optimization.',
        skills: ['MariaDB', 'MySQL'],
      },
      {
        id: 'cloud-devops',
        title: 'Cloud and DevOps',
        description: 'Containerization, reverse proxies, cloud environments, and automated shipping.',
        skills: ['Docker', 'AWS', 'GCP', 'Linux', 'Nginx', 'CI/CD', 'GitHub Actions'],
      },
      {
        id: 'tools',
        title: 'Developer Tools',
        description: 'Version control and collaborative engineering workflows.',
        skills: ['Git', 'GitHub'],
      },
    ] as SkillCategory[],
  },
  projects: [
    {
      id: 'mr-black-erp',
      number: '01',
      category: 'Enterprise ERP & Retail',
      title: 'MR BLACK ERP',
      description:
        'Customized an ERPNext-based solution for clothing retail and custom-order management.',
      technologies: ['Frappe v16', 'ERPNext', 'Python', 'JavaScript', 'Vue.js'],
      features: [
        'Fitting appointments',
        'Supplier quality ratings',
        'Customer-type pricing rules',
        'Customization pricing on Sales Orders',
        'Standalone Vue.js owner dashboard',
        'Frappe REST API integration',
      ],
      image: asset('assets/projects/mrblack_project.jpg'),
      imageAlt: 'MR BLACK owner dashboard and retail custom-order analytics preview',
      githubUrl: 'https://github.com/HariP-git/black',
    },
    {
      id: 'daily-world-news-bot',
      number: '02',
      category: 'AI Automation Pipeline',
      title: 'DAILY WORLD NEWS EMAIL BOT',
      description:
        'An automated news pipeline that collects articles, removes duplicates, selects relevant stories using Gemini and delivers a summarized email digest.',
      technologies: ['Python', 'Gemini API', 'NewsAPI', 'Gmail SMTP', 'GitHub Actions'],
      features: [
        'Retrieves 30–50 candidate articles',
        'Selects 10 articles across technology, economics and world news',
        'Automated daily delivery at 8 AM IST',
        'GitHub Actions scheduling',
      ],
      image: asset('assets/projects/news-bot.jpg'),
      imageAlt: 'Daily World News Email Bot pipeline and digest UI preview',
      githubUrl: 'https://github.com/HariP-git/DailyNews',
    },
    {
      id: 'student-activity-platform',
      number: '03',
      category: 'DevOps & Cloud Infrastructure',
      title: 'CENTRALISED PLATFORM FOR STUDENT ACTIVITY MANAGEMENT',
      role: 'DevOps Engineer — Team Project',
      description:
        'Production-ready centralized platform engineered with automated cloud CI/CD pipelines, Dockerized services, and secure domain routing.',
      technologies: ['Linux', 'Docker', 'GitHub Actions', 'Nginx', 'Cloud'],
      features: [
        'Automated CI/CD pipelines',
        'Docker containerization',
        'HTTPS and SSL configuration',
        'Domain integration',
        'Activity submissions',
        'Dashboard tracking',
        'Automated scoring',
      ],
      image: asset('assets/projects/sih_project_image.jpg'),
      imageAlt: 'CPSAM Centralised Platform for Student Activity Management live web UI screenshots',
      githubUrl: 'https://github.com/HariP-git/CPSAM',
    },
    {
      id: 'ai-viz-chatbot',
      number: '04',
      category: 'AI Analytics & FastAPI',
      title: 'AI-POWERED DATA VISUALIZATION & CHATBOT PLATFORM',
      description:
        'Unified analytics and conversational AI API combining scraped data and Excel inputs with interactive visualizations and hybrid local/cloud LLMs.',
      technologies: ['Python', 'FastAPI', 'Ollama', 'Gemini API', 'Scikit-learn', 'Plotly'],
      features: [
        'FastAPI backend',
        'Data scraping and Excel input integration',
        'Interactive visualizations',
        'Local LLM chatbot using Ollama',
        'Gemini API fallback',
      ],
      image: asset('assets/projects/ai_viz_project.jpg'),
      imageAlt: 'AI-Powered Data Visualization & Chatbot Platform analytics and insights screenshots',
      githubUrl: 'https://github.com/HariP-git/Chatbot-cum-visualization',
    },
  ] as ProjectItem[],
  experience: [
    {
      id: 'tridots',
      role: 'SOFTWARE DEVELOPER INTERN',
      organization: 'Tridots Technologies',
      duration: 'June 2026 – Present',
      badge: 'Current Role',
      responsibilities: [
        'Developing business applications using Frappe Framework.',
        'Writing server-side business logic in Python.',
        'Implementing client-side logic in JavaScript.',
        'Designing data models and MariaDB queries.',
        'Extending and maintaining production application modules.',
      ],
    },
    {
      id: 'techvolt',
      role: 'DATA ANALYST INTERN',
      organization: 'Techvolt Software Private Limited, Coimbatore',
      duration: 'June 2025 — 15 days',
      badge: 'Data Analytics',
      responsibilities: [
        'Cleaned and transformed 5,000+ records using Python, Pandas and NumPy.',
        'Built six dashboards.',
        'Identified useful data trends and patterns.',
      ],
    },
  ] as ExperienceItem[],
  achievements: [
    {
      id: 'sih-2025',
      title: 'SMART INDIA HACKATHON 2025',
      subtitle: 'Winner — Smart Education Track',
      prize: '₹1,50,000',
      date: 'December 2025',
      description:
        'Recognized as national winner in the Smart Education track for engineering an impactful, scalable solution under national competition standards.',
      badgeLabel: 'National Winner',
      image: asset('assets/certificates/sih_winner_image.jpg'),
      imageAlt: 'Smart India Hackathon 2025 Grand Finale winner team photo with ₹1,50,000 prize cheque',
    },
    {
      id: 'tech-quiz',
      title: 'TECHNICAL QUIZ',
      subtitle: 'First Prize',
      organization: 'Coimbatore Institute of Technology',
      date: 'April 2024',
      description:
        'Secured First Place in the inter-collegiate Technical Quiz testing core computer science fundamentals, problem-solving, and analytical speed.',
      badgeLabel: 'First Prize',
      image: asset('assets/certificates/cit_technical_quiz_certificate.jpg'),
      imageAlt: 'Coimbatore Institute of Technology Intellina Tech Trivia First Place Certificate',
    },
    {
      id: 'tcs-nqt',
      title: 'TCS iON NATIONAL QUALIFIER TEST',
      subtitle: 'Qualified Candidate Assessment',
      organization: 'TCS iON',
      date: 'June 2026',
      description:
        'Demonstrated strong cognitive, programming, and software engineering aptitude in the standardized TCS iON National Qualifier Test.',
      badgeLabel: 'National Qualifier',
      image: asset('assets/certificates/tcsion_certificate.jpg'),
      imageAlt: 'TCS iON National Qualifier Test - IT Scorecard',
    },
  ] as AchievementItem[],
  education: [
    {
      id: 'mcet',
      institution: 'Dr. Mahalingam College of Engineering and Technology, Pollachi',
      qualification: 'B.Tech — Artificial Intelligence and Data Science',
      duration: '2023–2027',
      metricLabel: 'CGPA',
      metricValue: '8.96',
      location: 'Pollachi, Tamil Nadu',
    },
    {
      id: 'scmhss',
      institution: 'Swamy Chidbhavandha Matric Higher Secondary School, Pollachi',
      qualification: 'Higher Secondary Certificate',
      duration: '2022–2023',
      metricLabel: 'Score',
      metricValue: '92%',
      location: 'Pollachi, Tamil Nadu',
    },
  ] as EducationItem[],
  certifications: [
    {
      id: 'linguaskills',
      title: 'Linguaskills — Communication',
      issuer: 'Cambridge Linguaskill',
      detail: 'B1 Level',
      date: 'May 2024',
      category: 'Communication',
      image: asset('assets/certificates/linguaskills.jpg'),
      imageAlt: 'Cambridge Linguaskill Business Test Report showing B1 CEFR Level',
    },
    {
      id: 'nptel-soft-skills',
      title: 'NPTEL — Soft Skills',
      issuer: 'NPTEL',
      detail: 'Professional & Soft Skills Certification (Elite)',
      date: 'October 2024',
      category: 'Professional Skills',
      image: asset('assets/certificates/softskill_certificate.jpg'),
      imageAlt: 'NPTEL Elite Online Certification for Soft Skills',
    },
    {
      id: 'tcs-nqt-cert',
      title: 'TCS iON National Qualifier Test',
      issuer: 'TCS iON',
      detail: 'National Qualifier Assessment',
      date: 'June 2026',
      category: 'Industry Assessment',
      image: asset('assets/certificates/tcsion_certificate.jpg'),
      imageAlt: 'TCS iON NQT - IT Official Scorecard',
    },
  ] as CertificationItem[],
  quickOverview: {
    expertise: ['Python', 'AI/ML', 'Data Science', 'Backend', 'DevOps', 'Cloud'],
    latestAchievement: {
      title: 'Smart India Hackathon 2025 Winner',
      track: 'Smart Education Track',
      prize: 'Prize: ₹1,50,000',
    },
    education: {
      degree: 'B.Tech in Artificial Intelligence and Data Science',
      institution: 'Dr. Mahalingam College of Engineering and Technology',
      duration: '2023–2027',
      cgpa: 'CGPA: 8.96',
      bannerImage: asset('assets/college.jpg'),
    },
    connectCard: {
      title: "Let's Connect",
      subtitle: 'Have an engineering role or project in mind?',
      buttonLabel: 'Get in Touch',
    },
  },
};
