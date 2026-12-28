export interface ProjectItem {
  id: string;
  name: string;
  tagline: string;
  category: string;
  outcome: string;
  description: string;
  technologies: string[];
  year: string;
  status: 'Completed' | 'In Progress' | 'Experimental' | 'Coming Soon';
  type: 'Flagship' | 'Minor' | 'Academic' | 'Hackathon';
  image: string;
  video?: string;
  github?: string;
  demo?: string;
  featured?: boolean;
  organization?: string;
  highlights: string[];
  filterTags: string[];
  modelType: 'monolith' | 'crystal' | 'prism' | 'sphere' | 'torus';
}

export type AchievementGroup =
  | 'Hackathons & Innovation'
  | 'Technical Competitions'
  | 'Open Source Contributions'
  | 'Institutional Recognition';

export interface AchievementItem {
  id: string;
  title: string;
  result: string;
  dateOrContext: string;
  category: 'Award' | 'Conference' | 'Hackathon' | 'Open Source';
  group: AchievementGroup;
  highlight: string;
  description: string;
  badgeLabel: string;
  certificateRef: string;
}

export interface SkillNode {
  name: string;
  context: string;
  level: number;
  iconTag: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  skills: SkillNode[];
}

export const studioData = {
  brand: {
    name: 'Harman Sadhwani',
    monogram: 'HS',
    subtitle: 'Creative Systems & Agentic AI',
    headlinePrimary: 'Autonomous AI & creative systems,',
    headlineSecondary: 'engineered for precision.',
    tagline: 'Creative Systems · Full-Stack Architecture · Agentic AI',
    bio: 'Building autonomous AI ecosystems, spatial 3D WebGL interfaces, and resilient full-stack platforms where technical rigor meets uncompromising design.',
    secondaryBio:
      'Operating at the intersection of real-time 3D graphics, multi-agent LLM orchestration, and distributed cloud infrastructure — turning ambitious concepts into production software.',
    status: 'Available for Flagship Engineering & AI Architecture',
    location: 'India · Global Remote',
    portrait: '/portrait.png',
    dossierUrl: '/dossier.pdf',
    portfolioUrl: '/portfolio.pdf',
    stats: [
      { label: 'Featured AI Products', value: '06' },
      { label: 'Public Repositories', value: '10' },
      { label: 'Honors & Awards', value: '14+' },
      { label: 'BCA · CSJMU', value: '2024–27' },
    ],
    pillars: [
      {
        code: '01',
        title: 'Creative WebGL & 3D',
        description:
          'High-frame-rate spatial interfaces engineered with Three.js, React Three Fiber, custom GLSL shaders, and instanced geometry.',
      },
      {
        code: '02',
        title: 'Agentic AI Systems',
        description:
          'Autonomous execution pipelines, local Ollama inference routing, multi-tool orchestration, and semantic RAG architectures.',
      },
      {
        code: '03',
        title: 'Full-Stack Architecture',
        description:
          'End-to-end production platforms powered by React, TypeScript, Python microservices, REST APIs, and cloud SQL backends.',
      },
      {
        code: '04',
        title: 'Competitive Prototyping',
        description:
          'Battle-tested delivery across national hackathons, international research conferences, and rapid technical showcases.',
      },
    ],
    whyCards: [
      {
        title: 'Hybrid Local & Cloud AI',
        description: 'Seamless routing between private on-device Ollama models and frontier cloud LLMs.',
      },
      {
        title: '60fps Spatial Craft',
        description: 'Custom shaders and GPU-light WebGL pipelines tuned for crisp responsiveness.',
      },
      {
        title: 'Production-First Delivery',
        description: 'End-to-end ownership from AST diagnostics and database schemas to edge deployment.',
      },
      {
        title: 'Competition Proven',
        description: '14+ verified honors across national hackathons, tech expos, and research symposia.',
      },
    ],
    processSteps: [
      {
        step: '01',
        title: 'Architecture',
        subtitle: 'SYSTEM DESIGN',
        description: 'Map data flows, API contracts, and agent boundaries before writing code.',
      },
      {
        step: '02',
        title: 'Orchestration',
        subtitle: 'AI & TOOLING',
        description: 'Integrate MCP servers, RAG retrieval, and hybrid local/cloud LLM reasoning.',
      },
      {
        step: '03',
        title: 'Interface',
        subtitle: '3D & FRONTEND',
        description: 'Craft razor-sharp React interfaces with GPU-accelerated motion and WebGL depth.',
      },
      {
        step: '04',
        title: 'Deployment',
        subtitle: 'CLOUD & EDGE',
        description: 'Ship resilient services with automated CI/CD, telemetry, and production monitoring.',
      },
    ],
  },
  milestonesMarquee: [
    'HARMAN SADHWANI',
    'KEYS.AI ECOSYSTEM',
    'CROWN CODE CLI',
    'REVIEWBOT PLATFORM',
    'WEB-KRITI WINNER',
    'EXUBERANCE 26 MEDALIST',
    'SMART INDIA HACKATHON',
    'ICHIS-2026 RESEARCH',
    'HACKTOBERFEST MLH',
    'MSME IDEA 6.0',
  ],
  education: {
    degree: 'Bachelor of Computer Applications (BCA)',
    focus: 'Software Engineering, 3D Web Graphics, Database Architecture, & Autonomous AI Experimentation',
    status: 'Active BCA Scholar & Principal Systems Architect',
    institution: 'Allenhouse Institute of Technology, Kanpur · CSJMU · 2024–2027',
  },
  experience: [
    {
      id: 'exp-fullstack-ai-ml',
      role: 'Full Stack AI/ML Intern',
      organization: 'Technical Department',
      duration: '4 Months (Starting 8 June)',
      track: 'Full-Stack & AI/ML Engineering Track',
      highlights: [
        'Architected full-stack application modules and integrated deep AI/ML model reasoning pipelines into daily development workflows.',
        'Engineered responsive interfaces, backend API services, and exploratory agentic automation protocols.',
        'Collaborated on real-world technical systems synthesizing high-performance web standards with intelligent agent runtimes.',
      ],
    },
  ],
  contact: {
    email: 'sadhwaniharman@gmail.com',
    whatsapp: 'https://wa.me/918318952798',
    whatsappNumber: '+91 8318952798',
    linkedin: 'https://www.linkedin.com/in/harman-sadhwani-a659a6225/',
    github: 'https://github.com/Harman5912',
    instagram: 'https://www.instagram.com/harmansadhwani.07/',
  },
};

export const skillsCategories: SkillCategory[] = [
  {
    id: 'core-languages',
    title: 'Languages & Core Systems',
    subtitle: 'Primary languages powering systems, scripting, and spatial computing',
    skills: [
      { name: 'Python', context: 'AI systems, backend services, agent orchestration & automation scripts', level: 95, iconTag: 'PY' },
      { name: 'TypeScript', context: 'Type-safe full-stack architectures, 3D graphics & UI component systems', level: 92, iconTag: 'TS' },
      { name: 'JavaScript', context: 'Interactive WebGL, asynchronous event loops & modern browser DOM', level: 94, iconTag: 'JS' },
      { name: 'Java', context: 'Object-oriented application architecture & data structures', level: 86, iconTag: 'JV' },
      { name: 'SQL', context: 'Complex queries, schema normalization & cloud relational databases', level: 88, iconTag: 'SQL' },
      { name: 'C', context: 'Low-level computing foundations, pointers & algorithmic optimization', level: 82, iconTag: 'C' },
    ],
  },
  {
    id: 'ai-agents',
    title: 'AI & Agentic Systems',
    subtitle: 'Autonomous agents, local inference, and hybrid LLM orchestration',
    skills: [
      { name: 'Agentic AI', context: 'Goal-driven multi-step execution, tool-use loops & autonomous code agents', level: 96, iconTag: 'AGT' },
      { name: 'AI/ML & RAG', context: 'Retrieval augmented generation, vector search & semantic synthesis', level: 90, iconTag: 'RAG' },
      { name: 'MCP (Model Context Protocol)', context: 'Standardized tool integration and server-agent communication', level: 92, iconTag: 'MCP' },
      { name: 'Local AI & Ollama', context: 'On-device private inference & multi-model local routing', level: 94, iconTag: 'LOC' },
      { name: 'LLM APIs & Cloud Models', context: 'Claude, OpenAI, Gemini integrations with streaming pipelines', level: 95, iconTag: 'API' },
      { name: 'Desktop & Browser Automation', context: 'DOM inspection, OS-level application hooks & VS Code interaction', level: 90, iconTag: 'AUT' },
    ],
  },
  {
    id: 'frontend-3d',
    title: 'Creative 3D & Frontend',
    subtitle: 'Interactive WebGL, component architecture, and responsive UX',
    skills: [
      { name: 'Three.js & WebGL', context: 'Custom geometries, PBR materials, instancing & shader techniques', level: 92, iconTag: '3D' },
      { name: 'React & React Three Fiber', context: 'Declarative 3D scene graphs, hooks, state & virtual DOM', level: 94, iconTag: 'R3F' },
      { name: 'GSAP & ScrollTrigger', context: 'Animation timelines, camera transitions & scroll behaviour', level: 93, iconTag: 'GSAP' },
      { name: 'Angular', context: 'Structured single-page application architecture & reactive templates', level: 84, iconTag: 'NG' },
      { name: 'Tailwind CSS & Modern Styling', context: 'Precision architectural layouts, fluid typography & micro-interactions', level: 96, iconTag: 'CSS' },
      { name: 'HTML5 & Canvas APIs', context: 'Semantic markup, accessible structures & 2D/3D canvas rendering', level: 95, iconTag: 'HTML' },
    ],
  },
  {
    id: 'backend-cloud',
    title: 'Backend, Cloud & Databases',
    subtitle: 'Resilient APIs, real-time data persistence, and cloud hosting',
    skills: [
      { name: 'Node.js & Express', context: 'Scalable REST APIs, websocket streaming & backend services', level: 90, iconTag: 'NODE' },
      { name: 'Firebase', context: 'Real-time database, authentication flows & cloud storage', level: 88, iconTag: 'FB' },
      { name: 'Oracle Cloud & Hosted SQL', context: 'Cloud relational databases, enterprise querying & schemas', level: 85, iconTag: 'ORA' },
      { name: 'REST APIs & Webhooks', context: 'API contract design, payload validation & external integrations', level: 94, iconTag: 'REST' },
      { name: 'Git & GitHub Workflows', context: 'Version control, automated CI/CD, and release management', level: 92, iconTag: 'GIT' },
      { name: 'Netlify & Render Deployment', context: 'Production edge deployments, environment secrets & builds', level: 90, iconTag: 'DEP' },
    ],
  },
];

export const flagshipProjects: ProjectItem[] = [
  {
    id: 'keys-ai',
    name: 'Keys.AI',
    tagline: 'Autonomous Desktop Assistant',
    category: 'Agentic OS',
    outcome: 'GEMINI LIVE · VISION · MEMORY',
    description:
      'Voice-first desktop assistant that sees your screen, controls your PC, remembers context and builds software on its own.',
    technologies: ['Gemini Live', 'Vision', 'Memory', 'Python', 'Local Ollama', 'VS Code'],
    year: '2026',
    status: 'Completed',
    type: 'Flagship',
    image: '/p1.jpeg',
    video: '/p1.mp4',
    github: 'https://github.com/Harman5912/Keys.AI_ascendance_series',
    featured: true,
    organization: 'Harman Sadhwani',
    highlights: [
      'Voice-first desktop assistant with real-time screen vision and contextual memory',
      'Unified inference engine routing dynamically across Gemini Live, cloud LLMs & local Ollama',
      'Direct VS Code workspace control and autonomous PC workflow execution',
      'Repo: Keys.AI_ascendance_series',
    ],
    filterTags: ['AI', 'Python', 'Agentic', 'Automation', 'Flagship'],
    modelType: 'monolith',
  },
  {
    id: 'crown-code',
    name: 'Crown Code',
    tagline: 'Terminal Coding Agent',
    category: 'Developer Tooling',
    outcome: 'CLAUDE + GPT · MULTI-FILE AST',
    description:
      'Terminal coding agent with multi-file edits, test runs, a diff viewer and permission prompts, powered by Claude or GPT.',
    technologies: ['TypeScript', 'Claude + GPT', 'CLI Automation', 'AST Parsing'],
    year: '2026',
    status: 'Completed',
    type: 'Flagship',
    image: '/p3.jpeg',
    video: '/p3.mp4',
    github: 'https://github.com/Harman5912/Crown-Code-Terminal-Agent',
    featured: true,
    organization: 'Harman Sadhwani',
    highlights: [
      'Multi-file edits, automated test runs, and interactive terminal diff viewer',
      'Explicit permission prompts and safety sandboxing before command execution',
      'Powered by both Claude and GPT with hybrid model fallback',
      'Repo: Crown-Code-Terminal-Agent',
    ],
    filterTags: ['AI', 'CLI', 'Agentic', 'TypeScript', 'Flagship'],
    modelType: 'crystal',
  },
  {
    id: 'reviewbot',
    name: 'ReviewBot',
    tagline: 'AI Code Review Assistant',
    category: 'AI Platform',
    outcome: '10 AI PROVIDERS · ONE-CLICK FIXES',
    description:
      'Connect GitHub, pick a repo or pull request, choose an AI model and get a senior-level review with one-click fixes.',
    technologies: ['Firebase', '10 AI providers', 'GitHub API', 'Python', 'REST APIs', 'Render'],
    year: '2026',
    status: 'Completed',
    type: 'Flagship',
    image: '/p2.jpeg',
    video: '/p2.mp4',
    demo: 'https://reviewbot-web.onrender.com/',
    github: 'https://github.com/Harman5912/ReviewBOT_web',
    featured: true,
    highlights: [
      'Connect GitHub repos or PRs and choose from 10 supported AI providers',
      'Senior-level code reviews surfacing bugs, security flaws, and one-click fixes',
      'Firebase cloud persistence for audit history and review sessions',
      'Repo: ReviewBOT_web',
    ],
    filterTags: ['AI', 'Web', 'Python', 'GitHub', 'Flagship'],
    modelType: 'prism',
  },
  {
    id: 'claimradar-ai',
    name: 'ClaimRadar AI',
    tagline: 'Claim Recovery Control Tower',
    category: 'AI SaaS',
    outcome: 'LIVE DEADLINES · 0–100 PRIORITY SCORE',
    description:
      'Helps e-commerce sellers recover vendor-fault returns with live claim deadlines, a 0–100 priority score and claim packages.',
    technologies: ['React 19', 'TypeScript', 'Claim Scoring', 'Workflow Automation'],
    year: '2026',
    status: 'Completed',
    type: 'Flagship',
    image: '/claimradar.svg',
    github: 'https://github.com/Harman5912/Claim-radar.',
    featured: true,
    organization: 'Harman Sadhwani',
    highlights: [
      'Tracks vendor-fault returns with live claim deadline countdowns',
      'Computes a 0–100 priority score to surface highest-value recoveries first',
      'Generates structured claim packages ready for seller submission',
      'Repo: Claim-radar.',
    ],
    filterTags: ['AI', 'Web', 'TypeScript', 'Flagship'],
    modelType: 'sphere',
  },
  {
    id: 'datapilot',
    name: 'DataPilot',
    tagline: 'Autonomous BI Agent',
    category: 'Data & AI',
    outcome: 'PDF & EXCEL VERIFIED REPORTS',
    description:
      'Upload a spreadsheet and state a goal; it plans, calculates, verifies its claims and exports PDF and Excel reports.',
    technologies: ['React 19', 'Gemini', 'SheetJS', 'Autonomous BI'],
    year: '2026',
    status: 'Completed',
    type: 'Flagship',
    image: '/datapilot.svg',
    github: 'https://github.com/Harman5912/datapilot',
    featured: true,
    organization: 'Harman Sadhwani',
    highlights: [
      'Goal-driven spreadsheet planning and multi-step calculation via Gemini',
      'Self-verifies analytical claims before assembling final output',
      'Exports presentation-ready PDF and Excel reports via SheetJS',
      'Repo: datapilot',
    ],
    filterTags: ['AI', 'Data', 'Web', 'Flagship'],
    modelType: 'torus',
  },
  {
    id: 'study-buddy',
    name: 'Study Buddy',
    tagline: 'AI Study Companion',
    category: 'EdTech AI',
    outcome: 'GOOGLE AI STUDIO · GEMINI API',
    description:
      'A friendly study assistant on the Gemini API, built in Google AI Studio so students only need to add an API key.',
    technologies: ['AI Studio', 'Gemini API', 'Prompt Engineering', 'Education'],
    year: '2026',
    status: 'Completed',
    type: 'Flagship',
    image: '/studybuddy.svg',
    github: 'https://github.com/Harman5912/Study-buddy-',
    featured: true,
    organization: 'Harman Sadhwani',
    highlights: [
      'Friendly conversational study assistant built on Google AI Studio',
      'Zero-setup onboarding — students simply add a Gemini API key',
      'Structured tutoring, quick summaries, and concept reinforcement',
      'Repo: Study-buddy-',
    ],
    filterTags: ['AI', 'Education', 'Gemini', 'Flagship'],
    modelType: 'crystal',
  },
];

export const moreOnGitHub = [
  { name: 'harman_sadhwani_portfolio', url: 'https://github.com/Harman5912/harman_sadhwani_portfolio' },
  { name: 'genzlms', url: 'https://github.com/Harman5912/genzlms' },
  { name: 'teamhub_07', url: 'https://github.com/Harman5912/teamhub_07' },
  { name: 'KEYS.AI', url: 'https://github.com/Harman5912/KEYS.AI' },
];

export const additionalProjects: ProjectItem[] = [
  {
    id: 'exuberance-tech-expo-system',
    name: "Exuberance'26 Tech Expo Showcase",
    tagline: '1st Runner-Up Award Winning Live Technical Demonstration',
    category: 'Competition System',
    outcome: '1ST RUNNER-UP · EXUBERANCE 26',
    description:
      'Interactive technical prototype demonstrating real-time software orchestration and AI integration, securing First Runner-Up trophy at Exuberance 26.',
    technologies: ['Python', 'React', 'AI Integration', 'Interactive UI'],
    year: '2026',
    status: 'Completed',
    type: 'Hackathon',
    image: '/c1.jpeg',
    highlights: ['First Runner-Up Trophy & Blue Ribbon Medal', 'Live software demonstration before technical judges'],
    filterTags: ['Hackathon', 'AI', 'Award'],
    modelType: 'sphere',
  },
  {
    id: 'hackathon-2-0-solution',
    name: 'Hackathon 2.0 Runner-Up Solution',
    tagline: '2nd Position Competitive Full-Stack Software Prototype',
    category: 'Competitive Hackathon',
    outcome: '2ND POSITION MEDALIST',
    description:
      'High-speed 48-hour competitive prototype combining responsive UI and backend API pipelines, earning 2nd Position in Hackathon 2.0.',
    technologies: ['JavaScript', 'Python', 'REST APIs', 'Tailwind CSS'],
    year: '2026',
    status: 'Completed',
    type: 'Hackathon',
    image: '/c4.jpeg',
    highlights: ['2nd Position Medalist', 'Full-stack delivery under rapid sprint conditions'],
    filterTags: ['Hackathon', 'Full-Stack'],
    modelType: 'torus',
  },
  {
    id: 'ai-era-education-poster',
    name: 'Why AI Era Breaks Traditional Education?',
    tagline: 'ICHIS-2026 International Conference 2nd Runner-Up Research',
    category: 'Academic Research',
    outcome: '2ND RUNNER-UP · ICHIS-2026',
    description:
      'Analytical research poster examining the paradigm shift from traditional memorization to agentic AI-assisted exploratory education.',
    technologies: ['Generative AI', 'Agentic Systems', 'Data Analysis'],
    year: '2026',
    status: 'Completed',
    type: 'Academic',
    image: '/c2.jpeg',
    highlights: ['International Conference 2nd Runner-Up', 'Presented at ICHIS-2026'],
    filterTags: ['Academic', 'AI', 'Research'],
    modelType: 'crystal',
  },
  {
    id: 'womens-safety-tech',
    name: "Enhancing Women's Safety Using Technology",
    tagline: 'National Conference 1st Position Paper Presentation',
    category: 'Academic Research',
    outcome: '1ST POSITION RESEARCH PAPER',
    description:
      'First-place research framework and connected emergency response application architecture designed for rapid alerts and safety tracking.',
    technologies: ['Application Design', 'Emergency APIs', 'Database Architecture'],
    year: '2025',
    status: 'Completed',
    type: 'Academic',
    image: '/c6.jpeg',
    highlights: ['National Conference 1st Position Paper', 'Real-time emergency signaling model'],
    filterTags: ['Academic', 'Research', 'Security'],
    modelType: 'prism',
  },
  {
    id: 'sih-2025-prototype',
    name: 'Smart India Hackathon 2025 Solution',
    tagline: 'National SIH Evaluation - Qualified for Round 2',
    category: 'National Hackathon',
    outcome: 'ROUND 2 QUALIFIED · SIH 2025',
    description:
      'Architected software solution addressing real-world problem statements, successfully advancing through competitive national SIH rounds.',
    technologies: ['Python', 'JavaScript', 'REST APIs', 'SQL'],
    year: '2025',
    status: 'Completed',
    type: 'Hackathon',
    image: '/c5.jpeg',
    highlights: ['Qualified for Round 2 in SIH 2025', 'Scalable architecture evaluated by panel'],
    filterTags: ['Hackathon', 'National'],
    modelType: 'sphere',
  },
  {
    id: 'msme-idea-hackathon',
    name: 'MSME Idea Hackathon 6.0 Innovation',
    tagline: 'Second Round Qualified Enterprise Solution',
    category: 'Enterprise Innovation',
    outcome: 'SECOND ROUND QUALIFIED',
    description:
      'Software innovation prototype tailored for MSME enterprise automation, advancing into the second competitive stage of MSME Idea Hackathon 6.0.',
    technologies: ['Web Architecture', 'Python', 'Relational DB', 'Automation'],
    year: '2026',
    status: 'Completed',
    type: 'Hackathon',
    image: '/c9.jpeg',
    highlights: ['Second Round Qualification', 'Enterprise workflow optimization'],
    filterTags: ['Hackathon', 'Enterprise'],
    modelType: 'monolith',
  },
  {
    id: 'hackofiesta-6',
    name: 'Hackofiesta 6.0 — AISpire UP Build',
    tagline: 'AISpire UP Hackathon (Supported by Microsoft & Deloitte)',
    category: 'AI Hackathon',
    outcome: 'YELLOW RIBBON MEDALIST',
    description:
      'Competitive AI application developed during Hackofiesta 6.0 AISpire UP Hackathon supported by Microsoft and Deloitte.',
    technologies: ['Generative AI', 'Python', 'React', 'AI APIs'],
    year: '2025',
    status: 'Completed',
    type: 'Hackathon',
    image: '/c8.jpeg',
    highlights: ['Yellow Ribbon Medalist', 'Microsoft & Deloitte sponsored hackathon'],
    filterTags: ['Hackathon', 'AI'],
    modelType: 'torus',
  },
];

export const achievementsList: AchievementItem[] = [
  {
    id: 'exuberance-26',
    title: "Exuberance'26 – Tech Expo",
    result: 'First Runner-Up',
    dateOrContext: '2026 · Technical Exhibition',
    category: 'Award',
    highlight: 'Trophy · Blue Ribbon Medal',
    description:
      "Awarded First Runner-Up at the Exuberance'26 Tech Expo with Trophy and Blue Ribbon Medal for live software demonstration and technical innovation.",
    badgeLabel: '1st Runner-Up',
    certificateRef: '/c1.jpeg',
    group: 'Technical Competitions',
  },
  {
    id: 'ichis-2026-win',
    title: 'ICHIS-2026 International Conference',
    result: 'Second Runner-Up – Research Poster',
    dateOrContext: '2026 · International Conference',
    category: 'Conference',
    highlight: 'Trophy · "Why AI Era Breaks Traditional Education?"',
    description:
      'Secured Second Runner-Up in the Poster Presentation track at ICHIS-2026 with research analyzing the cognitive and pedagogical disruption of AI agents.',
    badgeLabel: '2nd Runner-Up',
    certificateRef: '/c2.jpeg',
    group: 'Institutional Recognition',
  },
  {
    id: 'ichis-2026-part',
    title: 'ICHIS-2026 (International Conference)',
    result: 'Poster Presentation Delegate',
    dateOrContext: '2026 · International Conference',
    category: 'Conference',
    highlight: 'International Conference Poster Track',
    description: 'Official Poster Presentation certificate at the ICHIS-2026 International Conference.',
    badgeLabel: 'Research Paper',
    certificateRef: '/c3.jpeg',
    group: 'Institutional Recognition',
  },
  {
    id: 'hackathon-2-0',
    title: 'Hackathon 2.0 (Mar 2026)',
    result: 'Second Position & Medalist',
    dateOrContext: 'March 2026 · Competitive Hackathon',
    category: 'Hackathon',
    highlight: 'Blue Ribbon Medal · 2nd Position',
    description:
      'Earned Second Position and Blue Ribbon Medal in Hackathon 2.0 through rapid prototyping and robust full-stack execution.',
    badgeLabel: '2nd Position',
    certificateRef: '/c4.jpeg',
    group: 'Hackathons & Innovation',
  },
  {
    id: 'sih-2025',
    title: 'Smart India Hackathon 2025',
    result: 'Qualified for Round 2',
    dateOrContext: '2025 · SIH Internal & Zonal Round',
    category: 'Hackathon',
    highlight: 'National SIH Evaluation · Round 2 Qualified',
    description:
      'Qualified for the Second Round of Smart India Hackathon after competing in the rigorous Internal SIH 2025 evaluation.',
    badgeLabel: 'Round 2 Qualified',
    certificateRef: '/c5.jpeg',
    group: 'Hackathons & Innovation',
  },
  {
    id: 'national-conference',
    title: 'National Conference (Women Skill Development)',
    result: 'First Position / Paper Presentation',
    dateOrContext: 'National Conference Track',
    category: 'Conference',
    highlight: '"Enhancing Women\'s Safety Using Technology"',
    description:
      'Presented research paper exploring digital protective networks and real-time safety automation at the National Conference.',
    badgeLabel: '1st Position Paper',
    certificateRef: '/c6.jpeg',
    group: 'Technical Competitions',
  },
  {
    id: 'hackathon-feb-2025',
    title: 'Hackathon (20–22 Feb 2025)',
    result: 'Sprint Finalist',
    dateOrContext: '20–22 Feb 2025 · Competitive Sprint',
    category: 'Hackathon',
    highlight: 'Participant ID Card · 48h Sprint',
    description:
      'Competed in the 20–22 February 2025 Hackathon sprint building rapid software prototypes under tight time constraints.',
    badgeLabel: 'Hackathon Sprint',
    certificateRef: '/c7.jpeg',
    group: 'Hackathons & Innovation',
  },
  {
    id: 'hackofiesta-6',
    title: 'Hackofiesta 6.0 – AISpire UP Hackathon',
    result: 'Yellow Ribbon Medalist',
    dateOrContext: 'AISpire UP Hackathon',
    category: 'Hackathon',
    highlight: 'Yellow Ribbon Medal · Microsoft & Deloitte',
    description:
      'Participated in Hackofiesta 6.0 (AISpire UP Hackathon) supported by Microsoft & Deloitte, awarded Yellow Ribbon Medal.',
    badgeLabel: 'Yellow Ribbon Medal',
    certificateRef: '/c8.jpeg',
    group: 'Hackathons & Innovation',
  },
  {
    id: 'msme-idea-hackathon-6-gniot',
    title: 'MSME Idea Hackathon 6.0 (GNIOT)',
    result: 'Participant · Certificate of Appreciation',
    dateOrContext: '25–26 Aug 2026 · GNIOT, Greater Noida',
    category: 'Hackathon',
    highlight: 'MSME GNIOT Business Incubation Centre',
    description:
      'Official Certificate of Appreciation for participation in MSME Idea Hackathon 6.0, organised by the Ministry of MSME, Government of India, on 25th & 26th August 2026 at the MSME GNIOT Business Incubation Centre, Greater Noida — representing Allenhouse Business School.',
    badgeLabel: 'MSME Participant',
    certificateRef: '/c9.jpeg',
    group: 'Hackathons & Innovation',
  },
  {
    id: 'bizhack-26-allenhouse',
    title: 'BizHack 26 · Allenhouse Institute of Management',
    result: 'Participant · Certificate of Participation',
    dateOrContext: '26 Sept 2026 · Rooma, Kanpur',
    category: 'Hackathon',
    highlight: 'Allenhouse Startup Foundation · IIC',
    description:
      'Certificate of Participation for participating in BizHack 2026, held on 26 September 2026 at Allenhouse Campus, Rooma, Kanpur, presented with the Allenhouse Startup Foundation, Allen Cooper and the Institution\'s Innovation Council.',
    badgeLabel: 'BizHack Participant',
    certificateRef: '/c10.jpeg',
    group: 'Hackathons & Innovation',
  },
  {
    id: 'web-kriti-2026-winner',
    title: 'Web-Kriti 2026 · Website Development Competition',
    result: 'Winner · First Position',
    dateOrContext: '10 Oct 2026 · Allenhouse Institute of Technology',
    category: 'Award',
    highlight: 'Adjudged Winner · AI-Automated Web Architecture',
    description:
      'Certified winner of Web Kriti 2026, the Website Development Competition at Allenhouse Institute of Technology, Kanpur, held on 10th October 2026 — adjudged First Position by the judging panel for an automated, AI-powered web build (BCA 3rd Year entry).',
    badgeLabel: 'Winner',
    certificateRef: '/c11.jpeg',
    group: 'Technical Competitions',
  },
  {
    id: 'hacktoberfest-2026-ai-club',
    title: 'Hacktoberfest 2026 · Hack Day Kanpur × AI Club',
    result: 'Certificate of Attendance',
    dateOrContext: '30 Oct 2026 · Kanpur',
    category: 'Open Source',
    highlight: 'Powered by MLH × DEV · DigitalOcean',
    description:
      'Certificate of Attendance certifying in-person attendance at Hacktoberfest Hack Day Kanpur hosted with AI Club on October 30, 2026, part of the Hacktoberfest 26 open-source programme powered by Major League Hacking × DEV with DigitalOcean as presenting partner.',
    badgeLabel: 'Open Source',
    certificateRef: '/c12.jpg',
    group: 'Open Source Contributions',
  },
  {
    id: 'hacktoberfest-2026-allenhouse',
    title: 'Hacktoberfest 2026 · Hack Day Kanpur × Allenhouse Institute of Technology',
    result: 'Certificate of Attendance',
    dateOrContext: '31 Oct 2026 · Kanpur',
    category: 'Open Source',
    highlight: "Institution's Innovation Council Host",
    description:
      'Certificate of Attendance certifying in-person attendance at Hacktoberfest Hack Day Kanpur hosted with Allenhouse Institute of Technology on October 31, 2026, as part of the Hacktoberfest 26 open-source programme.',
    badgeLabel: 'Open Source',
    certificateRef: '/c13.jpg',
    group: 'Open Source Contributions',
  },
  {
    id: 'hacktoberfest-2026-gos-community',
    title: 'Hacktoberfest 2026 · Hack Day Kanpur × GOS Community',
    result: 'Certificate of Attendance',
    dateOrContext: '1 Nov 2026 · Kanpur',
    category: 'Open Source',
    highlight: 'Developer Community Hack Day',
    description:
      'Certificate of Attendance certifying in-person attendance at Hacktoberfest Hack Day Kanpur hosted with GOS Community on November 1, 2026, closing the Hacktoberfest 26 open-source celebration alongside the developer community.',
    badgeLabel: 'Open Source',
    certificateRef: '/c14.jpg',
    group: 'Open Source Contributions',
  },
  {
    id: 'iit-kanpur-udghosh-2026-agentic-ai',
    title: "IIT Kanpur · Udghosh'26 × World Technocon — Agentic AI",
    result: 'Certificate of Excellence · Guest Speaker',
    dateOrContext: '15 Oct 2026 · IIT Kanpur',
    category: 'Conference',
    highlight: 'Guest Speaker at IIT Kanpur',
    description:
      "Certificate of Excellence recognizing outstanding contribution as Guest Speaker on Agentic AI at Indian Institute of Technology, Kanpur on October 15, 2026, organized by World Technocon in association with Udghosh'26, IIT Kanpur.",
    badgeLabel: 'Speaker',
    certificateRef: '/c15.png',
    group: 'Institutional Recognition',
  },
];

export const achievementGroups: AchievementGroup[] = [
  'Hackathons & Innovation',
  'Technical Competitions',
  'Open Source Contributions',
  'Institutional Recognition',
];

export const certifications = [
  {
    id: 'cred-agentic-ai',
    title: 'Agentic AI Development',
    provider: 'Claude / Anthropic Architecture',
    domain: 'AI & Autonomous Systems',
    description: 'Agentic workflows, tool-use execution loops, and autonomous developer systems.',
  },
  {
    id: 'cred-ms-backend',
    title: 'Full Stack Backend Engineering',
    provider: 'Microsoft',
    domain: 'Backend Architecture',
    description: 'Server architecture, RESTful API development, authentication flows, and scalable endpoints.',
  },
  {
    id: 'cred-oracle-sql',
    title: 'Cloud Hosting Database SQL',
    provider: 'Oracle',
    domain: 'Cloud Databases',
    description: 'Cloud-hosted relational schemas, query optimization, and enterprise database management.',
  },
  {
    id: 'cred-python',
    title: 'Python Programming Masterclass',
    provider: 'Technical Credential',
    domain: 'Systems & AI',
    description: 'Object-oriented Python, scripting automation, and mathematical model algorithms.',
  },
  {
    id: 'cred-java',
    title: 'Java Application Engineering',
    provider: 'Technical Credential',
    domain: 'Object-Oriented Programming',
    description: 'Core OOP design patterns, collections, multi-threading, and enterprise application logic.',
  },
  {
    id: 'cred-angular',
    title: 'Angular Frontend Architecture',
    provider: 'Frontend Track',
    domain: 'Web Architecture',
    description: 'Reactive single-page architecture with TypeScript, services, and modular components.',
  },
];
