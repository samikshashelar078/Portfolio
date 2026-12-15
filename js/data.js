/**
 * Portfolio Content & Configuration (Single Source of Truth)
 * ---------------------------------------------------------------------------
 * Edit this file alongside /content/knowledge.json to update portfolio items.
 * All facts below are extracted strictly from Samiksha Shelar's resume and
 * provided GitHub/LinkedIn profile links.
 */

export const PROFILE = {
  fullName: 'Samiksha Sushant Shelar',
  displayName: 'Samiksha Shelar',
  initials: 'SS',
  role: 'MCA Student | Software Developer | Web Developer',
  valueProposition:
    'Building practical web applications and explainable AI solutions with clean, maintainable code.',
  summary:
    'Motivated and detail-oriented MCA student with a strong academic background and hands-on experience in software and web application development. Proficient in Python, Java, C, C++, C#, ASP.NET, SQL Server, HTML, CSS, and JavaScript. Passionate about solving real-world problems and eager to begin a career as a Software Developer.',
  location: 'Maharashtra, India',
  // TODO: Verify whether the resume email domain should be @gmail.com instead of @email.com
  email: 'samikshashelar078@email.com',
  phone: '+91-7448205405',
  github: 'https://github.com/samikshashelar078',
  linkedin: 'https://www.linkedin.com/in/samiksha-shelar-688359367/',
  // TODO: Copy your resume PDF file to /assets/resume.pdf
  resumePath: 'assets/resume.pdf',
  languages: ['English', 'Hindi', 'Marathi'],
  quickFacts: [
    { label: 'Location', value: 'Maharashtra, India', meta: 'Open to software roles' },
    { label: 'Current Degree', value: 'MCA (2025–Present)', meta: 'FAMT, Ratnagiri · Mumbai University' },
    { label: 'B.Sc. IT Score', value: '9.88 CGPA', meta: 'ICSIT Sawarde · 2025' },
    { label: 'Languages', value: 'EN · HI · MR', meta: 'English, Hindi, Marathi' },
  ],
  softSkills: [
    'Communication',
    'Teamwork',
    'Leadership',
    'Problem Solving',
    'Critical Thinking',
    'Adaptability',
    'Time Management',
    'Creativity',
    'Quick Learner',
  ],
};

export const SKILL_CATEGORIES = [
  {
    id: 'languages',
    title: 'Programming Languages',
    icon: 'code',
    items: ['Python', 'Java', 'C', 'C++', 'C#'],
  },
  {
    id: 'web',
    title: 'Web Technologies',
    icon: 'globe',
    items: ['HTML5', 'CSS3', 'JavaScript', 'ASP.NET Web Forms'],
  },
  {
    id: 'databases',
    title: 'Databases',
    icon: 'database',
    items: ['SQL Server', 'MySQL'],
  },
  {
    id: 'frameworks',
    title: 'Frameworks & AI / ML',
    icon: 'cpu',
    items: ['.NET Framework', 'AI Basics', 'Machine Learning Basics'],
  },
  {
    id: 'tools',
    title: 'Developer Tools',
    icon: 'wrench',
    items: ['Visual Studio', 'VS Code', 'Android'],
  },
  {
    id: 'os',
    title: 'Operating Systems',
    icon: 'terminal',
    items: ['Windows', 'Linux'],
  },
];

export const EDUCATION = [
  {
    period: '2025 – Present',
    badge: 'Pursuing',
    degree: 'Master of Computer Applications (MCA)',
    institution: 'FAMT, Ratnagiri',
    university: 'Mumbai University',
  },
  {
    period: '2025',
    badge: '9.88 CGPA',
    degree: 'B.Sc. Information Technology',
    institution: 'ICSIT Sawarde',
    university: 'Mumbai University',
  },
];

/**
 * Projects rendered dynamically in the Projects section.
 * TODO placeholders: Replace null githubUrl / liveUrl and SVG preview images
 * with real repository URLs, live deployment links, and screenshots when ready.
 */
export const PROJECTS = [
  {
    id: 'glow-guide',
    title: 'Glow Guide',
    category: 'Web & Full Stack',
    description:
      'Beauty and skincare recommendation website featuring an admin panel and structured product management.',
    technologies: ['ASP.NET', 'SQL Server', 'HTML', 'CSS', 'JavaScript'],
    screenshot: 'assets/images/project-glow-guide.svg',
    screenshotAlt: 'Glow Guide skincare recommendation web interface preview',
    githubUrl: null, // TODO: Add GitHub repository URL for Glow Guide
    liveUrl: null,   // TODO: Add live demo URL (optional)
  },
  {
    id: 'emotional-support-chatai',
    title: 'Emotional Support ChatAI',
    category: 'AI & Web',
    description:
      'Conversational emotional support chatbot web application powered by the DeepSeek API.',
    technologies: ['Node.js', 'HTML', 'CSS', 'DeepSeek API'],
    screenshot: 'assets/images/project-emotional-chatai.svg',
    screenshotAlt: 'Emotional Support ChatAI conversational interface preview',
    githubUrl: null, // TODO: Add GitHub repository URL for Emotional Support ChatAI
    liveUrl: null,   // TODO: Add live demo URL (optional)
  },
  {
    id: 'microplastic-prediction',
    title: 'AI-Based Prediction of Microplastic Contamination in Water Bodies',
    category: 'AI & ML',
    description:
      'Machine learning system that predicts water contamination risk using explainable AI (SHAP) and environmental datasets.',
    technologies: ['Python', 'XGBoost', 'Random Forest', 'SHAP', 'Streamlit'],
    screenshot: 'assets/images/project-microplastic-ai.svg',
    screenshotAlt: 'Explainable AI dashboard preview for microplastic water contamination prediction',
    githubUrl: null, // TODO: Add GitHub repository URL for Microplastic Prediction project
    liveUrl: null,   // TODO: Add live demo URL (optional)
  },
];

export const CREDENTIALS = {
  certifications: [
    {
      title: 'NPTEL Certification in Cloud Computing',
      description:
        'Completed online course covering cloud computing concepts, virtualization, cloud service models, and deployment models.',
    },
  ],
  achievements: [
    'Achieved 9.88 CGPA in B.Sc. Information Technology.',
    'Developed multiple academic software projects across web development and explainable AI.',
    'Strong interest in AI, web development, and software engineering.',
    'Active participant in technical learning and coding practice.',
  ],
};

export const CONTACT_CONFIG = {
  // TODO: Add your Formspree endpoint (e.g. 'https://formspree.io/f/your_form_id').
  // When empty, submitting the form opens a pre-filled mailto: draft as fallback.
  formspreeEndpoint: '',
};

export const CHATBOT_CONFIG = {
  // Recommended production setup: set proxyUrl to your deployed Cloudflare Worker / Netlify function.
  // Example: 'https://portfolio-gemini-proxy.yourname.workers.dev'
  proxyUrl: '',
  // Verified active model in Gemini API docs (replaces deprecated gemini-2.5-flash).
  // Can be switched to 'gemini-3.8-flash' if higher reasoning is needed.
  model: 'gemini-3.5-flash-lite',
  knowledgeUrl: 'content/knowledge.json',
  maxInputChars: 500,
  cooldownMs: 2500,
  maxSessionMessages: 20,
  maxHistoryTurns: 8,
  starterQuestions: [
    'What projects has Samiksha built?',
    'What is her tech stack?',
    'Tell me about her education',
    'How can I contact her?',
  ],
};
