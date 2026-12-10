export interface Project {
  id: string;
  title: string;
  headline: string;
  category: 'Full-Stack' | 'AI / ML' | 'Systems' | 'All';
  description: string;
  longDescription: string;
  tags: string[];
  metrics: string[];
  architectureNotes: string[];
  demoUrl?: string;
  githubUrl?: string;
  imageUrl?: string;
  secondaryImageUrl?: string;
  status: 'Production Ready' | 'Active Development' | 'Prototype' | 'Planning Phase';
  featured: boolean;
}

export interface Skill {
  name: string;
  category: 'Languages' | 'Frontend' | 'Backend & Database' | 'AI / Machine Learning' | 'DevOps & Tools';
  level: string;
  context: string;
}

export interface ExperienceItem {
  id: string;
  period: string;
  title: string;
  organization: string;
  location: string;
  roleType: 'Education' | 'Project Leadership' | 'Hackathon' | 'Open Source';
  description: string;
  achievements: string[];
  technologies: string[];
}

export const PERSONAL_INFO = {
  name: 'Shrishail Dothri',
  title: 'B.Tech CSE (Artificial Intelligence & Machine Learning) | Aspiring Software Developer',
  institution: 'REVA University',
  degree: 'Bachelor of Technology – Computer Science and Engineering (Artificial Intelligence & Machine Learning)',
  location: 'Bengaluru, Karnataka, India',
  email: '25010800693@reva.edu.in',
  tagline: 'Interested in software development, full-stack development, machine learning and data science.',
  bio: 'Motivated Computer Science and Engineering undergraduate specializing in Artificial Intelligence and Machine Learning at REVA University. Possesses practical knowledge of Python, JavaScript, SQL and web technologies, with experience developing personal projects and exploring real-world software applications. Passionate about continuous learning and building innovative technology solutions.',
  status: 'Aspiring Software Developer',
  github: 'https://github.com/shrishaildothri123-sys',
  linkedin: 'https://www.linkedin.com/in/shrishail-dothri-36b347384/',
  vercel: 'https://vercel.com/shrishaildothri123-sys',
  portfolio: 'https://portfolio-web-qszt-seven.vercel.app/',
  fitforge: 'https://github.com/shrishaildothri123-sys/Fitforge2',
  studyPeriod: '2025 – 2029',
};

export const PROJECTS: Project[] = [
  {
    id: 'smart-campus',
    title: 'Smart Campus Analytics',
    headline: 'Full-Stack Web Development · IoT · Academic Analytics',
    category: 'Full-Stack',
    description: 'An intelligent campus analytics platform combining academic performance, IoT RFID attendance, LMS engagement, and early-warning student monitoring through interactive dashboards.',
    longDescription: 'Smart Campus Analytics provides an integrated view of student academic performance and physical campus activity. The dashboard combines CGPA, CIE, attendance, LMS engagement, campus zone occupancy, and mentor intervention workflows in a responsive analytics experience.',
    tags: ['HTML5', 'Tailwind CSS', 'JavaScript', 'Chart.js', 'Node.js', 'Express.js', 'Supabase', 'PostgreSQL'],
    metrics: [
      'Live KPI monitoring for cohort size, attendance, CGPA, occupancy, and risk alerts',
      'Interactive RFID attendance, LMS engagement, and department performance visualizations',
      'Student directory with search, department, semester, mentor, and risk-level filtering',
      'Backend REST endpoints supporting student management, RFID simulation, and mentor alerts'
    ],
    architectureNotes: [
      'Node.js and Express.js REST endpoints, including POST /api/students and POST /api/students/:usn/alert',
      'Supabase and PostgreSQL support student records, zone occupancy, and RFID check-in data; scan simulation uses a Supabase RPC function',
      'Chart.js dashboards for weekly attendance, LMS engagement, and department comparisons',
      'CSV export generated from the currently filtered and searched student directory'
    ],
    demoUrl: 'https://smart-campus-analytics-seven.vercel.app',
    githubUrl: 'https://github.com/shrishaildothri123-sys/smart-campus-analytics',
    imageUrl: '/assets/smart-campus/dashboard-overview.png',
    secondaryImageUrl: '/assets/smart-campus/student-directory.png',
    status: 'Production Ready',
    featured: true
  },
  {
    id: 'fitforge',
    title: 'FitForge – Fitness & Bodybuilding Tracker',
    headline: 'Fitness and bodybuilding tracking platform',
    category: 'Full-Stack',
    description: 'Developing a fitness and bodybuilding tracking platform. Planned features include personalized workout planning, an exercise library, workout logging and personal record tracking.',
    longDescription: 'FitForge is a personal project focused on fitness and bodybuilding tracking. Its planned feature set includes personalized workout planning, an exercise library, workout logging, personal record tracking, calorie and macronutrient tracking, progress charts and transformation tracking.',
    tags: [],
    metrics: ['Personalized workout planning and exercise library', 'Workout logging and personal record tracking', 'Planned calorie, macronutrient, progress-chart and transformation tracking'],
    architectureNotes: ['Project is in development; planned features are described as planned, not completed.'],
    githubUrl: 'https://github.com/shrishaildothri123-sys/Fitforge2',
    status: 'Active Development',
    featured: true
  },
  {
    id: 'portfolio',
    title: 'Personal Portfolio Website',
    headline: 'Personal website for professional information and development work',
    category: 'Full-Stack',
    description: 'Developed and deployed a personal portfolio website using Vercel. It showcases technical skills, personal projects and professional information.',
    longDescription: 'A personal portfolio website deployed using Vercel. It provides a centralized platform to present development work, technical interests and professional information.',
    tags: ['Vercel'],
    metrics: ['Developed and deployed using Vercel', 'Showcases technical skills, personal projects and professional information'],
    architectureNotes: ['Live portfolio: https://portfolio-web-qszt-seven.vercel.app/'],
    demoUrl: 'https://portfolio-web-qszt-seven.vercel.app/',
    status: 'Production Ready',
    featured: true
  },
  {
    id: 'ai-chatbot',
    title: 'AI Chatbot',
    headline: 'Personal project exploring AI-powered conversation',
    category: 'AI / ML',
    description: 'Personal project exploring AI-powered conversational interaction, focusing on chatbot functionality and improving user interaction.',
    longDescription: 'A personal project exploring AI-powered conversational interaction. The resume does not specify the programming language, AI model/API or implemented feature set.',
    tags: [],
    metrics: ['Explores chatbot functionality', 'Focuses on improving user interaction'],
    architectureNotes: ['Implementation details and model/API are not specified in the resume.'],
    status: 'Prototype',
    featured: true
  },
  {
    id: 'student-performance',
    title: 'Student Performance Predictor',
    headline: 'Machine learning project concept for academic performance analysis',
    category: 'AI / ML',
    description: 'Machine learning project concept for analysing student-related data and predicting academic performance using relevant data patterns.',
    longDescription: 'A machine learning project concept that aims to analyse student-related data and predict academic performance. The resume does not specify the dataset, algorithms or evaluation results.',
    tags: [],
    metrics: ['Analyses student-related data', 'Aims to predict academic performance using relevant data patterns'],
    architectureNotes: ['Dataset, algorithms and evaluation results are not specified in the resume.'],
    status: 'Prototype',
    featured: true
  },
  {
    id: 'ipl-ticket-booking',
    title: 'IPL Ticket Booking Website',
    headline: 'Web development project exploring an online booking interface',
    category: 'Full-Stack',
    description: 'Web development project focused on cricket match ticket booking, exploring user-friendly navigation and an online booking interface.',
    longDescription: 'A web development project focused on cricket match ticket booking. The resume describes its focus as user-friendly navigation and an online booking interface; technologies and implemented features are not specified.',
    tags: [],
    metrics: ['Cricket match ticket-booking concept', 'Explores user-friendly navigation and an online booking interface'],
    architectureNotes: ['Technology stack and implemented features are not specified in the resume.'],
    status: 'Prototype',
    featured: false
  },
  {
    id: 'skillbridge-ai',
    title: 'SkillBridge AI – Intelligent Career & Skill Gap Analyzer',
    headline: 'AI-powered career development and personalized skill-gap analysis platform',
    category: 'AI / ML',
    description: 'Planning an AI-powered career development platform that evaluates students’ technical skills, compares them with industry-specific job requirements, identifies skill gaps and proposes personalized learning roadmaps.',
    longDescription: 'SkillBridge AI is a proposed full-stack web application with AI integration, designed for college students and fresh graduates. The planned platform includes student profiles, career-role selection, skill-gap analysis, personalized learning roadmaps, learning-resource recommendations and progress tracking. Resume analysis and an AI career assistant are identified as future-scope features.',
    tags: ['React', 'TypeScript', 'Tailwind CSS', 'Node.js', 'Express.js', 'Python', 'FastAPI', 'Scikit-learn', 'Gemini API', 'PostgreSQL', 'Prisma', 'JWT', 'Vercel', 'Render', 'Neon'],
    metrics: ['Compares existing student skills with career-role requirements', 'Identifies missing and improvable skills', 'Plans personalized learning roadmaps and progress tracking'],
    architectureNotes: ['Frontend: React.js, TypeScript, Tailwind CSS and shadcn/ui', 'Backend: Node.js and Express.js; AI service: Python and FastAPI', 'AI/ML: Scikit-learn and Gemini API; Database: PostgreSQL with Prisma', 'Authentication: JWT and bcrypt; resume parsing planned with PyMuPDF', 'Deployment plan: Vercel frontend, Render backend and AI service, Neon database', 'Project status: planning and requirements definition, version 1.0'],
    status: 'Planning Phase',
    featured: true
  }
];

export const SKILLS: Skill[] = [
  { name: 'Python', category: 'Languages', level: 'Listed', context: 'Programming language' },
  { name: 'JavaScript', category: 'Languages', level: 'Listed', context: 'Programming language' },
  { name: 'C', category: 'Languages', level: 'Listed', context: 'Programming language' },
  { name: 'HTML', category: 'Frontend', level: 'Listed', context: 'Web technology' },
  { name: 'CSS', category: 'Frontend', level: 'Listed', context: 'Web technology' },
  { name: 'React', category: 'Frontend', level: 'Listed', context: 'Web technology' },
  { name: 'Vite', category: 'Frontend', level: 'Listed', context: 'Development tool' },
  { name: 'SQL', category: 'Backend & Database', level: 'Listed', context: 'Database language' },
  { name: 'Database Management Systems', category: 'Backend & Database', level: 'Listed', context: 'Core concept' },
  { name: 'Machine Learning', category: 'AI / Machine Learning', level: 'Listed', context: 'Core concept' },
  { name: 'Data Science', category: 'AI / Machine Learning', level: 'Listed', context: 'Area of knowledge' },
  { name: 'Data Structures', category: 'AI / Machine Learning', level: 'Listed', context: 'Core concept' },
  { name: 'Visual Studio Code', category: 'DevOps & Tools', level: 'Listed', context: 'Development environment' },
  { name: 'Git', category: 'DevOps & Tools', level: 'Listed', context: 'Version control' },
  { name: 'GitHub', category: 'DevOps & Tools', level: 'Listed', context: 'Code hosting and collaboration' },
  { name: 'Vercel', category: 'DevOps & Tools', level: 'Listed', context: 'Deployment platform' }
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'reva-education',
    period: '2025 – 2029',
    title: 'B.Tech – Computer Science and Engineering (Artificial Intelligence & Machine Learning)',
    organization: 'REVA University',
    location: 'Bengaluru, Karnataka, India',
    roleType: 'Education',
    description: 'Pursuing a Bachelor of Technology in Computer Science and Engineering, specializing in Artificial Intelligence and Machine Learning.',
    achievements: ['Undergraduate degree in progress. Current CGPA: 8.3.'],
    technologies: ['Python', 'JavaScript', 'C', 'SQL', 'React', 'HTML', 'CSS']
  }
];

export const ACHIEVEMENTS = [
  'Developed and maintained multiple personal software project repositories on GitHub.',
  'Created and deployed a personal portfolio website using Vercel.',
  'Built practical programming and development experience through hands-on projects.',
  'Continuously developing knowledge in Python, JavaScript, SQL, machine learning and data science.'
];

export const CERTIFICATIONS = [
  'Certification details will be added when the certificates are provided.'
];

export const AREAS_OF_INTEREST = [
  'Artificial Intelligence',
  'Machine Learning',
  'Full-Stack Development',
  'Data Science',
  'Software Development',
  'Problem Solving'
];

export const PHILOSOPHY = [
  {
    title: 'Continuous Learning',
    summary: 'Continuously developing technical knowledge through hands-on projects and learning.',
    icon: 'Layers'
  },
  {
    title: 'Building Practical Solutions',
    summary: 'Exploring real-world software applications across software development, machine learning and data science.',
    icon: 'Cpu'
  },
  {
    title: 'Project-Based Development',
    summary: 'Applying programming and development concepts through personal projects.',
    icon: 'Zap'
  }
];
