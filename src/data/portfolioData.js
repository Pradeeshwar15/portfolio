export const PROFILE = {
  name: 'Pradeeshwar S',
  shortName: 'Pradeeshwar',
  subtitle: 'AI/ML & Software Engineer',
  role: 'AI/ML Developer & Software Engineer',
  badge: 'Available for Work',
  location: 'Chennai / Tiruvannamalai, India',
  timezone: 'IST (UTC+05:30)',
  institution: 'Adhi College of Engineering & Technology',
  degree: 'B.E. Computer Science & Engineering (2023 – 2027) • CGPA: 8.5',
  email: 'pradeeshwar.cse@gmail.com',
  phone: '+91 8489404344',
  phoneHref: '+918489404344',
  github: 'https://github.com/Pradeeshwar15',
  linkedin: 'https://linkedin.com/in/pradeeshwars',
  resumeUrl: '/Pradeeshwar_Resume.pdf',
  avatarUrl: '/photo_recent.png',
  avatarFallback: '/profile.png',
  openToWorkAvatar: '/avatar_opentowork.png',
  linkedinScreenshot: '/linkedin_profile.jpg',
};

export const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'workstation', label: 'LinkedIn' },
  { id: 'about', label: 'About' },
  { id: 'services', label: 'Services' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
];

export const SERVICES = [
  {
    id: 'fullstack-consulting',
    title: 'Freelancing & Full-Stack Consulting',
    badge: 'FREELANCE',
    icon: 'code',
    accent: 'cyan',
    description:
      'End-to-end web applications, low-latency REST & FastAPI backends, and production cloud deployments tailored for startups and growing teams.',
    deliverables: [
      'React / Next.js 16 & TypeScript interfaces',
      'FastAPI / Flask APIs with Prisma & MySQL',
      'Vercel, Docker & scalable cloud deployment',
    ],
    engagement: 'Project / Retainer',
  },
  {
    id: 'custom-ai-agents',
    title: 'Custom AI Agents',
    badge: 'AI AGENTS',
    icon: 'bot',
    accent: 'violet',
    description:
      'Autonomous tool-using agents engineered with multi-step orchestration, deterministic guardrails, and production MCP server workflows.',
    deliverables: [
      'Multi-step tool use & memory orchestration',
      'MCP workflows & structured JSON pipelines',
      'Cost-aware LLM routing & fallback solvers',
    ],
    engagement: 'Sprint / Milestone',
  },
  {
    id: 'ai-workflow-automations',
    title: 'AI Workflow Automations',
    badge: 'AUTOMATION',
    icon: 'workflow',
    accent: 'emerald',
    description:
      'Resilient n8n pipelines, webhook integrations, CRM/ops automation, and smart LLM routing that eliminate repetitive manual bottlenecks.',
    deliverables: [
      'n8n & event-driven webhook pipelines',
      'CRM, email & internal ops synchronization',
      'Tiered LLM routing with retry & telemetry',
    ],
    engagement: 'Project / Retainer',
  },
  {
    id: 'generative-ai-hybrid-rag',
    title: 'Generative AI & Hybrid RAG',
    badge: 'GEN AI',
    icon: 'sparkles',
    accent: 'cyan',
    description:
      'Custom knowledge bases combining Graph and Vector Hybrid RAG, citation grounding, and automated evaluation harnesses that cut token costs.',
    deliverables: [
      'Graph + Vector Hybrid RAG architectures',
      'Grounded retrieval, reranking & citations',
      'Automated evaluation & cost optimization',
    ],
    engagement: 'Architecture / Build',
  },
  {
    id: 'computer-vision-iot',
    title: 'Computer Vision & Embedded IoT',
    badge: 'VISION + IOT',
    icon: 'cpu',
    accent: 'violet',
    description:
      'Real-time YOLOv8 & CNN vision models, edge inference pipelines, and ESP32/Arduino hardware telemetry synced to live cloud dashboards.',
    deliverables: [
      'YOLOv8 & CNN defect / object inference',
      'ESP32 sensor firmware & Firebase telemetry',
      'Real-time alerting & monitoring dashboards',
    ],
    engagement: 'Prototype / Production',
  },
  {
    id: 'rapid-mvp-engineering',
    title: 'Rapid MVP & Product Engineering',
    badge: 'MVP',
    icon: 'rocket',
    accent: 'emerald',
    description:
      '0-to-1 product prototypes built for speed and reliability with automated CI/CD pipelines and end-to-end Playwright test coverage.',
    deliverables: [
      '0-to-1 launch-ready product prototypes',
      'GitHub Actions CI/CD & release automation',
      'Playwright E2E & automated test suites',
    ],
    engagement: 'Fixed Scope / 2–4 Wks',
  },
];

export const MARQUEE_TECHS = [
  { name: 'Python', icon: 'fab fa-python', color: '#38bdf8' },
  { name: 'React', icon: 'fab fa-react', color: '#00f3ff' },
  { name: 'Next.js 16', icon: 'fas fa-layer-group', color: '#ffffff' },
  { name: 'TypeScript', icon: 'fab fa-js', color: '#facc15' },
  { name: 'Hybrid RAG', icon: 'fas fa-brain', color: '#10b981' },
  { name: 'FastAPI', icon: 'fas fa-bolt', color: '#10b981' },
  { name: 'Flask', icon: 'fas fa-flask', color: '#94a3b8' },
  { name: 'MySQL', icon: 'fas fa-database', color: '#38bdf8' },
  { name: 'Git', icon: 'fab fa-git-alt', color: '#f97316' },
  { name: 'Docker', icon: 'fab fa-docker', color: '#38bdf8' },
  { name: 'ESP32', icon: 'fas fa-microchip', color: '#10b981' },
];

export const IMPACT_METRICS = [
  { value: '3+', label: 'National Hackathon Wins', tone: 'text-emerald' },
  { value: '8.5', label: 'Cumulative CGPA', tone: 'text-cyan' },
  { value: '~70%', label: 'LLM Token Cost Cut', tone: 'text-white' },
  { value: '9+', label: 'Shipped Builds', tone: 'text-emerald' },
];

export const PILLAR_TABS = [
  {
    key: 'ai',
    label: 'AI & RAG',
    icon: 'fas fa-brain',
    title: 'GenAI, RAG Architectures & Autonomous Agents',
    badge: 'Core Focus',
    desc: 'Building retrieval-augmented generation engines, tiered query routing, vector search, and sub-5ms deterministic solver fallbacks.',
    tags: ['5-Tier Hybrid RAG', 'LangChain', 'LlamaIndex', 'Vector Search', 'Python • FastAPI'],
  },
  {
    key: 'systems',
    label: 'Systems',
    icon: 'fas fa-cogs',
    title: 'Operating Systems, Algorithms & CPU Scheduling',
    badge: 'Systems Architecture',
    desc: 'Author of the SDAS CPU scheduling algorithm, reducing context-switch overhead by ~38% in comparative C/C++ and Python simulations.',
    tags: ['SDAS Scheduler', 'Context Switch Cut', 'C / C++', 'POSIX Threads', 'Benchmarking'],
  },
  {
    key: 'fullstack',
    label: 'Full-Stack',
    icon: 'fas fa-layer-group',
    title: 'Modern Full-Stack & Low-Latency Web Apps',
    badge: 'Product Engineering',
    desc: 'Shipping responsive web apps, ERP workflows, and REST/FastAPI services backed by React, Next.js, TypeScript, and relational databases.',
    tags: ['React & Next.js', 'TypeScript', 'FastAPI • Flask', 'MySQL & Prisma', 'Docker'],
  },
];

export const TRAJECTORY_PHASES = [
  {
    number: '2023 – Present',
    status: 'Adhi College',
    title: 'Academic Foundation',
    location: 'B.E. CSE • CGPA 8.5',
    desc: 'Data structures, operating systems, computer networks, DBMS, and C/Python fundamentals.',
  },
  {
    number: 'Systems',
    status: 'Research & ERP',
    title: 'Core Algorithms',
    location: 'SDAS & Cetas IT',
    desc: 'Authored the SDAS CPU scheduler and shipped enterprise ERP frontend & campus exam utilities.',
  },
  {
    number: 'AI / ML',
    status: 'Production Builds',
    title: 'RAG & DevTools',
    location: 'PRAVIX & Sidekick AI',
    desc: 'Engineered 5-tier hybrid RAG cutting LLM costs by ~70% and built a VS Code Socratic assistant.',
  },
  {
    number: 'Next',
    status: 'Open to Work',
    title: 'Scale & Impact',
    location: 'Full-Time / Internships',
    desc: 'Contributing to production AI products, agent workflows, and scalable full-stack platforms.',
    active: true,
  },
];

export const PROJECTS = [
  {
    id: 'pravix',
    badgeText: 'Featured • AI Platform',
    year: '2026',
    categoryLabel: 'AI Platform • Hybrid RAG',
    categories: ['ai', 'web'],
    title: 'PRAVIX',
    description:
      'AI placement prep platform with proctored test drives and mock interviews. Uses a 5-tier Hybrid RAG + deterministic solver engine that cuts LLM token costs by ~70% across 770+ curriculum questions.',
    highlights: ['5-Tier Hybrid RAG Engine', '70% LLM Token Cost Reduction', 'Sub-5ms Deterministic Math Solvers', '770+ Curriculum Questions'],
    techStack: ['Next.js 16', 'TypeScript', 'Prisma', 'MySQL', 'FastAPI'],
    browserUrl: 'pravix-ai.vercel.app',
    image: '/proj/pravix.jpg',
    primaryAction: { label: 'View Code', url: 'https://github.com/Pradeeshwar15' },
  },
  {
    id: 'evaluate-me',
    badgeText: 'AI Architecture',
    year: '2026',
    categoryLabel: 'Career Platform • Skill Modeling',
    categories: ['ai'],
    title: 'Evaluate.ME',
    description:
      'Career readiness platform analyzing candidate skill gaps against target software roles using Flask, LLM/RAG guidance, and VS Code integration.',
    highlights: ['Role-to-Candidate Gap Analysis', 'Adaptive Curriculum Routing', 'VS Code Telemetry Hooks'],
    techStack: ['Python', 'Flask', 'LLM / RAG', 'VS Code API'],
    browserUrl: 'evaluate-me.dev',
    image: '/proj/evaluate.png',
    primaryAction: { label: 'View Code', url: 'https://github.com/Pradeeshwar15' },
  },
  {
    id: 'sdas-scheduler',
    badgeText: 'Systems Research',
    year: 'Core OS',
    categoryLabel: 'Operating Systems • CPU Scheduling',
    categories: ['ai', 'iot'],
    title: 'SDAS Scheduler',
    description:
      'Custom CPU scheduling algorithm reducing context-switch overhead by ~38% in simulation benchmarks against FCFS, SJF, Round Robin, and MLFQ.',
    highlights: ['~38% Lower Context-Switch Overhead', 'Benchmarked vs FCFS / SJF / RR / MLFQ', 'Adaptive Priority Heuristics'],
    techStack: ['Python / C++', 'OS Scheduling', 'Benchmarking'],
    browserUrl: 'sdas-kernel.dev',
    image: '/proj/sdas.jpg',
    primaryAction: { label: 'View Code', url: 'https://github.com/Pradeeshwar15' },
  },
  {
    id: 'sidekick-ai',
    badgeText: 'Developer Tool',
    year: '2026',
    categoryLabel: 'EdTech • VS Code Extension',
    categories: ['ai'],
    title: 'Sidekick AI',
    description:
      'LLM-powered VS Code extension acting as a Socratic debugging assistant for programming labs — giving contextual hints without spoiling full answers.',
    highlights: ['Zero-Spoiler Socratic Prompting', 'AST Context Extraction', 'Live Lab Debugging'],
    techStack: ['Flask', 'LLM / RAG', 'VS Code API'],
    browserUrl: 'sidekick-ai.vscode',
    image: '/proj/sideKickAI.png',
    primaryAction: { label: 'View Code', url: 'https://github.com/Pradeeshwar15' },
  },
  {
    id: 'greenpal',
    badgeText: 'IoT & AI',
    year: '2025',
    categoryLabel: 'Embedded Systems • Telemetry',
    categories: ['iot', 'ai'],
    title: 'GreenPal',
    description:
      'Smart plant ecosystem connecting ESP32 soil sensors, Firebase real-time telemetry, and FastAPI affective health alerts.',
    highlights: ['Real-Time ESP32 Soil Sensors', 'Firebase Telemetry Sync', 'Affective Alert Engine'],
    techStack: ['FastAPI', 'ESP32', 'Firebase', 'IoT'],
    browserUrl: 'greenpal-iot.cloud',
    image: '/proj/Greenpal.jpeg',
    primaryAction: { label: 'View Code', url: 'https://github.com/Pradeeshwar15' },
  },
  {
    id: 'orihome',
    badgeText: 'Smart Hardware',
    year: '2025',
    categoryLabel: 'Smart Home • Cloud Control',
    categories: ['iot'],
    title: 'OriHome',
    description:
      'Cloud-connected home automation system linking physical relays and appliances via Arduino UNO R4, Flask APIs, and ThingSpeak.',
    highlights: ['Hardware Relay Switching', 'ThingSpeak Live Streams', 'Multi-Node Wireless Sync'],
    techStack: ['Flask', 'Arduino UNO R4', 'ThingSpeak'],
    browserUrl: 'orihome-cloud.io',
    image: '/proj/Orihome.jpeg',
    primaryAction: { label: 'View Code', url: 'https://github.com/Pradeeshwar15' },
  },
  {
    id: 'examseat-pro',
    badgeText: 'Campus Utility',
    year: 'Deployed',
    categoryLabel: 'Automation • Python Engine',
    categories: ['web'],
    title: 'ExamSeat Pro',
    description:
      'Automated exam hall seating allocator built for the college Examination Cell with zero-conflict room distribution and standalone desktop packaging.',
    highlights: ['Live Campus Exam Cell Deployment', 'Conflict-Free Seat Graph', 'Standalone Executable'],
    techStack: ['Python', 'Pandas', 'Optimization'],
    browserUrl: 'examseat-alloc.app',
    image: '/proj/ExamSeat.jpeg',
    primaryAction: { label: 'View Code', url: 'https://github.com/Pradeeshwar15' },
  },
  {
    id: 'dralan',
    badgeText: 'EdTech & Voice',
    year: '2026',
    categoryLabel: 'Speech Synthesis • NLP',
    categories: ['web', 'ai'],
    title: 'DraLan',
    description:
      'Cultural and linguistic learning platform helping NRI children learn native languages through speech recognition and interactive NLP.',
    highlights: ['Speech Recognition + Synthesis', 'Phonetic Pronunciation Feedback', 'Interactive Cultural Modules'],
    techStack: ['Python', 'Flask', 'Voice Synthesis', 'NLP'],
    browserUrl: 'dralan-linguistics.org',
    image: '/proj/pro6.jpeg',
    primaryAction: { label: 'View Code', url: 'https://github.com/Pradeeshwar15' },
  },
  {
    id: 'urbanite',
    badgeText: 'Civic Tech',
    year: '2026',
    categoryLabel: 'Computer Vision • FastAPI',
    categories: ['web', 'ai'],
    title: 'Urbanite',
    description:
      'Geo-tagged civic issue portal using a CNN vision model to classify uploaded photos and route reports automatically to municipal teams.',
    highlights: ['CNN Defect Auto-Classification', 'Geo-Coordinate Municipal Routing', 'Citizen Issue Reporting'],
    techStack: ['CNN', 'FastAPI', 'Maps API', 'Computer Vision'],
    browserUrl: 'urbanite-civic.gov',
    image: '/proj/pro7.jpeg',
    primaryAction: { label: 'View Code', url: 'https://github.com/Pradeeshwar15' },
  },
];

export const EDUCATION_ITEMS = [
  {
    title: 'Bachelor of Engineering in Computer Science & Engineering',
    badge: '2023 — 2027',
    institution: 'Adhi College of Engineering and Technology, Kanchipuram',
    bullets: [
      { text: 'Cumulative CGPA: ', strong: '8.5 / 10', suffix: " (Dean's Honors List)." },
      { text: 'Coursework: AI & Machine Learning, Data Structures, Operating Systems, DBMS, Computer Networks.' },
      { text: '3x National Hackathon Champion representing the department.' },
    ],
  },
  {
    title: 'Higher Secondary Certificate (Class XII)',
    badge: '2022 — 2023',
    institution: 'Government Boys Higher Secondary School, Cheyyar',
    bullets: [
      { text: 'Score: ', strong: '79%', suffix: ' with focus on Mathematics, Physics, and Computer Science.' },
    ],
  },
  {
    title: 'State-Level Athletic Leadership & Basketball Captaincy',
    badge: '2022 — Present',
    institution: 'Tiruvannamalai District Basketball Team',
    bullets: [
      { text: 'Captained district squad to district championships and Tamil Nadu State Semi-Finals.' },
    ],
  },
];

export const RECOGNITIONS = [
  { title: 'SRM National IoT Hackathon Winner', kind: '1st Place • National', image: '/cert/winner_srm_iort.jpg' },
  { title: 'Rapid Fire & Tech Quiz Winner (CIT)', kind: '1st Place • Collegiate', image: '/cert/winner_techquiz.jpg' },
  { title: "Innovesta '26 Project Expo Winner", kind: 'Winner • Flagship Showcase', image: '/award/awa1.jpeg' },
  { title: 'HacktriX 24H Live Hackathon', kind: 'National Winner', image: '/award/awa2.jpeg' },
  { title: 'Sairam National Hackathon', kind: 'Credential', image: '/cert/hackathon_sairam.jpg' },
  { title: 'DevStorm National Hackathon', kind: 'Recognition', image: '/cert/hackathon_devstrom.jpg' },
];

export const ECOSYSTEM_CLUSTERS = [
  {
    title: 'Frontend',
    icon: 'fas fa-code text-cyan',
    items: [
      { name: 'React', icon: 'fab fa-react text-cyan', prof: 'Proficient' },
      { name: 'Next.js 16', icon: 'fas fa-layer-group text-white', prof: 'Proficient' },
      { name: 'TypeScript', icon: 'fab fa-js text-amber', prof: 'Proficient' },
      { name: 'Tailwind CSS', icon: 'fas fa-wind text-cyan', prof: 'Advanced', highlight: true },
      { name: 'HTML5 & CSS3', icon: 'fab fa-html5 text-orange', prof: 'Advanced', highlight: true },
    ],
  },
  {
    title: 'Backend & AI',
    icon: 'fas fa-server text-emerald',
    items: [
      { name: 'Python', icon: 'fab fa-python text-cyan', prof: 'Advanced', highlight: true },
      { name: '5-Tier Hybrid RAG', icon: 'fas fa-brain text-emerald', prof: 'Advanced', highlight: true },
      { name: 'FastAPI', icon: 'fas fa-bolt text-emerald', prof: 'Advanced', highlight: true },
      { name: 'Flask', icon: 'fas fa-flask text-white', prof: 'Proficient' },
      { name: 'MySQL & Prisma', icon: 'fas fa-database text-cyan', prof: 'Proficient' },
    ],
  },
  {
    title: 'Tools & Cloud',
    icon: 'fas fa-tools text-amber',
    items: [
      { name: 'Git & GitHub', icon: 'fab fa-git-alt text-amber', prof: 'Advanced', highlight: true },
      { name: 'Vercel Hosting', icon: 'fas fa-cloud text-cyan', prof: 'Advanced', highlight: true },
      { name: 'Docker', icon: 'fab fa-docker text-cyan', prof: 'Proficient' },
      { name: 'Linux & CLI', icon: 'fas fa-terminal text-emerald', prof: 'Solid' },
      { name: 'ESP32 / IoT', icon: 'fas fa-microchip text-emerald', prof: 'Proficient' },
    ],
  },
];
