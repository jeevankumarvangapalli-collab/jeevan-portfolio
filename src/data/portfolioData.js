export const SITE_META = {
  name: 'Vangapalli Jeevan Kumar',
  familyName: 'VANGAPALLI',
  firstName: 'JEEVAN',
  lastName: 'KUMAR',
  shortMark: 'VJK',
  tagline: 'Developer | Python Developer | AI & GenAI Enthusiast | Digital Creator',
  heroSummary:
    'I build modern web applications, Python-powered solutions and intelligent experiences using Generative AI.',
  location: 'India · Working with Clients Worldwide',
  availability: 'Available for freelance & collaborations',
  profileImage: '/images/profile.png',
  aboutImage: '/images/profile.png',
  resumePath: '/resume.pdf',
  resumeFileName: 'Vangapalli-Jeevan-Kumar-Resume.pdf',
};

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Services', href: '#services' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
];

export const ABOUT_HIGHLIGHTS = [
  {
    id: 'education',
    label: 'Background',
    title: 'Computer Science Engineering',
    description:
      'Building a strong academic foundation in programming, data structures, problem-solving, and system thinking.',
  },
  {
    id: 'focus',
    label: 'Core Focus',
    title: 'Modern Web Development',
    description:
      'Crafting clean, responsive interfaces and reusable React components designed for clarity, speed, and usability.',
  },
  {
    id: 'curiosity',
    label: 'Exploration',
    title: 'AI & Emerging Technologies',
    description:
      'Actively learning practical AI tooling, cloud backends like Supabase, and connected hardware concepts with IoT.',
  },
  {
    id: 'approach',
    label: 'Work Ethic',
    title: 'Reliable Client Delivery',
    description:
      'Communicating transparently, focusing on real project goals, and sweating the details from layout to launch.',
  },
];

export const ABOUT_PILLARS = [
  {
    index: '01',
    title: 'Design with intent',
    detail: 'Structured layouts, crisp visual hierarchy, and accessible interfaces that feel calm and trustworthy.',
  },
  {
    index: '02',
    title: 'Clean frontend engineering',
    detail: 'Modular React architecture, maintainable styling, and responsive behavior across desktop, tablet, and mobile.',
  },
  {
    index: '03',
    title: 'Always learning & building',
    detail: 'Turning coursework and curiosity into practical project concepts across web apps, AI workflows, and IoT.',
  },
];

export const SKILL_CATEGORIES = [
  { id: 'all', label: 'All Categories' },
  {
    id: 'programming',
    index: '01',
    label: 'Programming',
    description: 'Core languages shaping my algorithmic thinking, scripting, and web foundations.',
    accent: 'blue',
  },
  {
    id: 'genai',
    index: '02',
    label: 'AI & GenAI',
    description: 'Practical exploration of Generative AI, LLMs, prompting, and intelligent app workflows.',
    accent: 'purple',
  },
  {
    id: 'web',
    index: '03',
    label: 'Web Development',
    description: 'Frontend interfaces, responsive styling, APIs, and cloud data layers for modern apps.',
    accent: 'blue',
  },
  {
    id: 'tools',
    index: '04',
    label: 'Tools',
    description: 'Everyday version control, repository collaboration, and fast frontend build tooling.',
    accent: 'purple',
  },
];

export const FLOATING_TECH_BADGES = [
  { label: 'Python', accent: 'blue' },
  { label: 'Generative AI', accent: 'purple' },
  { label: 'LLMs', accent: 'blue' },
  { label: 'Prompt Engineering', accent: 'purple' },
  { label: 'FastAPI', accent: 'blue' },
  { label: 'React', accent: 'purple' },
  { label: 'Tailwind CSS', accent: 'blue' },
  { label: 'Supabase', accent: 'purple' },
  { label: 'REST APIs', accent: 'blue' },
  { label: 'Vite', accent: 'purple' },
];

/**
 * Honest qualitative learning-stage indicators with ZERO invented
 * proficiency percentages, numeric scores, or expert claims.
 */
export const SKILLS = [
  // 01 — Programming
  {
    id: 'python',
    name: 'Python',
    category: 'programming',
    categoryLabel: 'Programming',
    stage: 'Actively Using',
    icon: 'Terminal',
    accent: 'blue',
    context: 'Scripting, automation practice, backend API exploration, and building Generative AI workflows.',
    related: ['FastAPI', 'Generative AI', 'LLMs'],
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    category: 'programming',
    categoryLabel: 'Programming',
    stage: 'Actively Using',
    icon: 'Braces',
    accent: 'purple',
    context: 'ES6+ logic, DOM interactivity, async API handling, form validation, and modular UI behavior.',
    related: ['React', 'REST APIs', 'HTML'],
  },
  {
    id: 'c',
    name: 'C',
    category: 'programming',
    categoryLabel: 'Programming',
    stage: 'Core Foundation',
    icon: 'Cpu',
    accent: 'blue',
    context: 'Structured programming, pointers, memory basics, algorithms, and CSE coursework foundations.',
    related: ['Python'],
  },
  {
    id: 'html',
    name: 'HTML',
    category: 'programming',
    categoryLabel: 'Programming',
    stage: 'Core Foundation',
    icon: 'Code2',
    accent: 'purple',
    context: 'Semantic document markup, accessible landmarks, forms, and SEO-friendly page structure.',
    related: ['CSS', 'Responsive Web Design'],
  },
  {
    id: 'css',
    name: 'CSS',
    category: 'programming',
    categoryLabel: 'Programming',
    stage: 'Core Foundation',
    icon: 'Palette',
    accent: 'blue',
    context: 'Flexbox, CSS Grid, custom properties, fluid layouts, and smooth visual transitions.',
    related: ['Tailwind CSS', 'Responsive Web Design'],
  },

  // 02 — AI & GenAI
  {
    id: 'generative-ai',
    name: 'Generative AI',
    category: 'genai',
    categoryLabel: 'AI & GenAI',
    stage: 'Hands-on Learning',
    icon: 'Sparkles',
    accent: 'purple',
    context: 'Exploring practical GenAI workflows for text, summarization, ideation, and web app prototypes.',
    related: ['Python', 'LLMs', 'Prompt Engineering'],
  },
  {
    id: 'llms',
    name: 'Large Language Models (LLMs)',
    category: 'genai',
    categoryLabel: 'AI & GenAI',
    stage: 'Hands-on Learning',
    icon: 'Brain',
    accent: 'blue',
    context: 'Studying model behavior, context framing, structured output patterns, and real-world limits.',
    related: ['Generative AI', 'Prompt Engineering'],
  },
  {
    id: 'prompt-engineering',
    name: 'Prompt Engineering',
    category: 'genai',
    categoryLabel: 'AI & GenAI',
    stage: 'Actively Using',
    icon: 'MessageSquareCode',
    accent: 'purple',
    context: 'Iterative instruction design, clear constraints, role framing, and consistent task prompting.',
    related: ['Generative AI', 'AI Tools Integration'],
  },
  {
    id: 'ai-app-dev',
    name: 'AI Application Development',
    category: 'genai',
    categoryLabel: 'AI & GenAI',
    stage: 'Hands-on Learning',
    icon: 'Bot',
    accent: 'blue',
    context: 'Connecting frontend UI flows with Python and LLM concepts for prototypes like ScamShield AI.',
    related: ['FastAPI', 'React', 'Generative AI'],
  },
  {
    id: 'ai-tools-integration',
    name: 'AI Tools Integration',
    category: 'genai',
    categoryLabel: 'AI & GenAI',
    stage: 'Actively Using',
    icon: 'Workflow',
    accent: 'purple',
    context: 'Integrating modern AI research, coding, and API tools to speed up prototyping and iteration.',
    related: ['Prompt Engineering', 'REST APIs'],
  },

  // 03 — Web Development
  {
    id: 'react',
    name: 'React',
    category: 'web',
    categoryLabel: 'Web Development',
    stage: 'Actively Using',
    icon: 'Layers',
    accent: 'blue',
    context: 'Reusable component architecture, hooks, state flows, animations, and Vite-powered interfaces.',
    related: ['JavaScript', 'Tailwind CSS', 'Vite'],
  },
  {
    id: 'tailwind-css',
    name: 'Tailwind CSS',
    category: 'web',
    categoryLabel: 'Web Development',
    stage: 'Actively Using',
    icon: 'Wind',
    accent: 'purple',
    context: 'Utility-first responsive styling, dark-mode palettes, glassmorphism, and consistent spacing.',
    related: ['CSS', 'React'],
  },
  {
    id: 'responsive-web-design',
    name: 'Responsive Web Design',
    category: 'web',
    categoryLabel: 'Web Development',
    stage: 'Core Foundation',
    icon: 'Smartphone',
    accent: 'blue',
    context: 'Mobile-first fluid layouts, adaptive typography, accessible drawers, and overflow-free grids.',
    related: ['HTML', 'CSS', 'Tailwind CSS'],
  },
  {
    id: 'supabase',
    name: 'Supabase',
    category: 'web',
    categoryLabel: 'Web Development',
    stage: 'Hands-on Learning',
    icon: 'Database',
    accent: 'purple',
    context: 'Exploring PostgreSQL tables, auth flows, and connecting React apps to cloud storage and data.',
    related: ['React', 'REST APIs'],
  },
  {
    id: 'rest-apis',
    name: 'REST APIs',
    category: 'web',
    categoryLabel: 'Web Development',
    stage: 'Hands-on Learning',
    icon: 'Plug',
    accent: 'blue',
    context: 'Working with JSON endpoints, HTTP methods, async request flows, and clean error handling.',
    related: ['FastAPI', 'JavaScript', 'Supabase'],
  },
  {
    id: 'fastapi',
    name: 'FastAPI',
    category: 'web',
    categoryLabel: 'Web Development',
    stage: 'Exploring',
    icon: 'Server',
    accent: 'purple',
    context: 'Learning Python API routes, typed validation, and lightweight endpoints for future AI apps.',
    related: ['Python', 'REST APIs', 'AI Application Development'],
  },

  // 04 — Tools
  {
    id: 'git',
    name: 'Git',
    category: 'tools',
    categoryLabel: 'Tools',
    stage: 'Actively Using',
    icon: 'GitBranch',
    accent: 'blue',
    context: 'Version control, branching basics, clean commit history, and safe iterative development.',
    related: ['GitHub'],
  },
  {
    id: 'github',
    name: 'GitHub',
    category: 'tools',
    categoryLabel: 'Tools',
    stage: 'Actively Using',
    icon: 'Github',
    accent: 'purple',
    context: 'Organizing repositories, documenting projects with READMEs, and collaborative code workflows.',
    related: ['Git', 'Vite'],
  },
  {
    id: 'vite',
    name: 'Vite',
    category: 'tools',
    categoryLabel: 'Tools',
    stage: 'Actively Using',
    icon: 'Zap',
    accent: 'blue',
    context: 'Fast local dev servers, React bundling, lazy chunk splitting, and clean production builds.',
    related: ['React', 'GitHub'],
  },
];

/**
 * Curated hub nodes for the interactive SVG Skill Constellation network
 * connecting Programming, AI & GenAI, Web Development, and Tools.
 */
export const CONSTELLATION_NODES = [
  { id: 'html', name: 'HTML', x: 105, y: 112, accent: 'purple', connections: ['css', 'javascript'] },
  { id: 'css', name: 'CSS', x: 105, y: 238, accent: 'blue', connections: ['html', 'tailwind-css', 'javascript'] },
  { id: 'tailwind-css', name: 'Tailwind CSS', x: 215, y: 318, accent: 'purple', connections: ['css', 'react'] },
  { id: 'javascript', name: 'JavaScript', x: 238, y: 162, accent: 'purple', connections: ['html', 'css', 'react', 'rest-apis'] },
  { id: 'react', name: 'React', x: 356, y: 256, accent: 'blue', connections: ['javascript', 'tailwind-css', 'vite', 'rest-apis'] },
  { id: 'vite', name: 'Vite', x: 368, y: 350, accent: 'blue', connections: ['react', 'github'] },
  { id: 'python', name: 'Python', x: 520, y: 118, accent: 'blue', connections: ['c', 'fastapi', 'generative-ai', 'llms'] },
  { id: 'c', name: 'C', x: 430, y: 66, accent: 'purple', connections: ['python'] },
  { id: 'fastapi', name: 'FastAPI', x: 540, y: 236, accent: 'purple', connections: ['python', 'rest-apis', 'ai-app-dev'] },
  { id: 'rest-apis', name: 'REST APIs', x: 472, y: 314, accent: 'blue', connections: ['javascript', 'react', 'fastapi', 'supabase'] },
  { id: 'supabase', name: 'Supabase', x: 604, y: 338, accent: 'purple', connections: ['rest-apis', 'github'] },
  { id: 'github', name: 'Git / GitHub', x: 742, y: 326, accent: 'blue', connections: ['vite', 'supabase', 'ai-app-dev'] },
  { id: 'generative-ai', name: 'Generative AI', x: 716, y: 108, accent: 'purple', connections: ['python', 'llms', 'prompt-engineering', 'ai-app-dev'] },
  { id: 'llms', name: 'LLMs', x: 868, y: 86, accent: 'blue', connections: ['python', 'generative-ai', 'prompt-engineering'] },
  { id: 'prompt-engineering', name: 'Prompt Eng.', x: 882, y: 196, accent: 'purple', connections: ['generative-ai', 'llms', 'ai-tools-integration'] },
  { id: 'ai-app-dev', name: 'AI App Dev', x: 718, y: 214, accent: 'blue', connections: ['fastapi', 'generative-ai', 'ai-tools-integration', 'github'] },
  { id: 'ai-tools-integration', name: 'AI Integration', x: 868, y: 294, accent: 'purple', connections: ['prompt-engineering', 'ai-app-dev'] },
];

export const PROJECT_CATEGORIES = [
  { id: 'all', label: 'All Projects' },
  { id: 'ai', label: 'AI & Smart Systems' },
  { id: 'productivity', label: 'Student & Productivity' },
  { id: 'web', label: 'Web Platforms' },
];

/**
 * Honest project entries in requested showcase order.
 * Clearly framed as portfolio concepts or works in progress.
 * Set githubUrl / liveUrl to real published URLs when available;
 * null keeps the GitHub button cleanly hidden until a real repo exists.
 */
export const PROJECTS = [
  {
    id: 'scamshield-ai',
    title: 'ScamShield AI',
    subtitle: 'Digital Safety & Phishing Awareness Concept',
    category: 'ai',
    status: 'Project Concept',
    visualVariant: 'scamshield',
    image: '/images/project-scamshield.jpg',
    featured: true,
    accent: 'purple',
    description:
      'An AI-assisted web tool concept designed to help users evaluate suspicious messages, links, and common social-engineering patterns with clear, plain-language risk explanations.',
    problem:
      'Everyday users receive increasingly convincing scam messages and lack a quick, plain-language way to check red flags.',
    focus: [
      'Guided message-review interface highlighting common scam cues',
      'Readable risk breakdown focused on user education, not jargon',
      'Architecture planned to pair a clean React UI with Python and AI analysis',
    ],
    techStack: ['Python', 'Generative AI', 'React', 'FastAPI'],
    githubUrl: null,
    liveUrl: null,
  },
  {
    id: 'life-os',
    title: 'Life OS',
    subtitle: 'Personal Productivity Workspace Concept',
    category: 'productivity',
    status: 'In Development',
    visualVariant: 'lifeos',
    image: '/images/project-lifeos.jpg',
    featured: false,
    accent: 'blue',
    description:
      'A modular personal dashboard concept bringing daily goals, study notes, habit tracking, and schedules into one calm, dark-mode workspace.',
    problem:
      'Switching between disconnected note, calendar, and checklist apps fragments focus during demanding semesters.',
    focus: [
      'Unified dashboard layout for routines, priorities, and notes',
      'Minimal distraction-free cards with clear progress indicators',
      'Designed around modular React widgets for gradual expansion',
    ],
    techStack: ['React', 'JavaScript', 'Tailwind CSS', 'Supabase'],
    githubUrl: null,
    liveUrl: null,
  },
  {
    id: 'jobbridge',
    title: 'JobBridge',
    subtitle: 'Career & Internship Discovery Concept',
    category: 'web',
    status: 'Project Concept',
    visualVariant: 'jobbridge',
    image: '/images/project-jobbridge.jpg',
    featured: false,
    accent: 'purple',
    description:
      'A web platform concept aimed at connecting students and early-career builders with relevant internships, project gigs, and skill-matched opportunities through a focused interface.',
    problem:
      'Entry-level applicants often wade through cluttered boards tailored to senior roles rather than clear skill-based listings.',
    focus: [
      'Clean listing cards with role clarity and core stack tags',
      'Structured filtering workflow for students and fresh graduates',
      'Applicant profile layout designed for portfolio-first discovery',
    ],
    techStack: ['React', 'JavaScript', 'Tailwind CSS', 'Supabase'],
    githubUrl: null,
    liveUrl: null,
  },
  {
    id: 'student-task-manager',
    title: 'Student Task Manager',
    subtitle: 'Academic Planning Web App',
    category: 'productivity',
    status: 'In Development',
    visualVariant: 'taskmanager',
    image: '/images/project-taskmanager.jpg',
    featured: false,
    accent: 'blue',
    description:
      'A focused academic organizer helping students track assignments, lab deadlines, exam prep checklists, and subject-wise priorities without visual clutter.',
    problem:
      'General-purpose enterprise task tools often feel oversized for simple semester schedules and coursework deadlines.',
    focus: [
      'Subject tags, due-date views, and priority grouping',
      'Fast keyboard-friendly task capture and completion flow',
      'Mobile-responsive layout built for quick checks between classes',
    ],
    techStack: ['HTML', 'CSS', 'JavaScript', 'React'],
    githubUrl: null,
    liveUrl: null,
  },
  {
    id: 'civictwin-ai',
    title: 'CivicTwin AI',
    subtitle: 'Smart Civic & IoT Monitoring Concept',
    category: 'ai',
    status: 'Project Concept',
    visualVariant: 'civictwin',
    image: '/images/project-civictwin.jpg',
    featured: false,
    accent: 'purple',
    description:
      'A conceptual digital-twin dashboard exploring how urban data, IoT sensor inputs, and AI summaries could help visualize local civic conditions and resource patterns.',
    problem:
      'Civic sensor feeds and public updates are typically scattered, making it hard to inspect local trends at a glance.',
    focus: [
      'Structured dashboard layout for area status and alert summaries',
      'Conceptual integration model for IoT readings and Python processing',
      'Clear visual hierarchy designed for quick scannability',
    ],
    techStack: ['Python', 'Generative AI', 'IoT', 'React'],
    githubUrl: null,
    liveUrl: null,
  },
  {
    id: 'student-hub',
    title: 'Student Hub',
    subtitle: 'Campus Resource & Collaboration Portal Concept',
    category: 'web',
    status: 'Project Concept',
    visualVariant: 'studenthub',
    image: null,
    featured: true,
    accent: 'blue',
    description:
      'A centralized student portal concept for organizing study resources, peer notes, club updates, and event announcements in one responsive web space.',
    problem:
      'Important academic links, handouts, and campus announcements often get buried inside fast-moving chat groups.',
    focus: [
      'Categorized resource directory for quick semester lookup',
      'Clean announcement feed and collaborative space structure',
      'Planned cloud storage and auth structure using Supabase',
    ],
    techStack: ['React', 'JavaScript', 'Supabase', 'GitHub'],
    githubUrl: null,
    liveUrl: null,
  },
];

/**
 * Honest freelance service offerings tailored to Vangapalli Jeevan Kumar's
 * current skillset. No invented certifications, prior employers, or testimonials.
 */
export const SERVICES = [
  {
    id: 'website-development',
    index: '01',
    title: 'Website Development',
    illustration: 'web',
    icon: 'Globe',
    accent: 'purple',
    shortTag: 'Custom Sites',
    description:
      'Responsive, clean-coded websites built for speed, visual clarity, and smooth browsing across desktop, tablet, and mobile screens.',
    details:
      'Focused on building solid multi-section or personal websites using semantic HTML, modern CSS, JavaScript, and responsive layout patterns tailored to your brand.',
    technologies: ['HTML', 'CSS', 'JavaScript', 'Tailwind CSS'],
    deliverables: [
      'Responsive desktop, tablet & mobile layouts',
      'Semantic, SEO-friendly HTML structure',
      'Accessible navigation, forms & fast loading',
    ],
    idealFor: 'Personal brands, students, freelancers, and small businesses needing a polished web presence.',
  },
  {
    id: 'react-web-applications',
    index: '02',
    title: 'React Web Applications',
    illustration: 'react',
    icon: 'Atom',
    accent: 'blue',
    shortTag: 'Interactive UI',
    description:
      'Modular single-page applications and interactive frontends crafted with React, Vite, reusable components, and smooth transitions.',
    details:
      'Designed around clean component architecture, maintainable state flows, API connectivity, and responsive UI states that stay pleasant to update as your idea grows.',
    technologies: ['React', 'Vite', 'JavaScript', 'REST APIs'],
    deliverables: [
      'Reusable React component structure',
      'Interactive states, filters & modal flows',
      'Vite-bundled build organized with Git',
    ],
    idealFor: 'Portfolios, product dashboards, interactive tools, and frontend MVPs.',
  },
  {
    id: 'python-development',
    index: '03',
    title: 'Python Development',
    illustration: 'python',
    icon: 'Terminal',
    accent: 'purple',
    shortTag: 'Logic & APIs',
    description:
      'Practical Python scripting, workflow automation, and lightweight backend APIs built cleanly with readability and structure in mind.',
    details:
      'Focused on dependable utility scripts, structured data processing, and beginner-to-intermediate FastAPI endpoints connecting Python logic to web frontends.',
    technologies: ['Python', 'FastAPI', 'REST APIs'],
    deliverables: [
      'Clean, readable Python scripts & utilities',
      'Lightweight JSON API routes with FastAPI',
      'Clear documentation & setup instructions',
    ],
    idealFor: 'Small automation tasks, prototypes, academic builds, and lightweight web backends.',
  },
  {
    id: 'generative-ai-integration',
    index: '04',
    title: 'Generative AI Integration',
    illustration: 'genai',
    icon: 'Sparkles',
    accent: 'blue',
    shortTag: 'Prompt & AI Flows',
    description:
      'Connecting modern Generative AI workflows, thoughtful prompt engineering, and clean web interfaces into practical, easy-to-use features.',
    details:
      'Focused on integrating existing LLM APIs and AI tooling responsibly into web prototypes—with structured prompts, readable output presentation, and honest scope limits.',
    technologies: ['Generative AI', 'LLMs', 'Prompt Engineering', 'Python'],
    deliverables: [
      'Structured prompt design & workflow setup',
      'Clean UI presentation for AI responses',
      'API integration prototype connecting web & AI',
    ],
    idealFor: 'Founders and creators exploring AI-assisted tools, assistants, or interactive demos.',
  },
  {
    id: 'landing-page-design',
    index: '05',
    title: 'Landing Page Design',
    illustration: 'landing',
    icon: 'LayoutTemplate',
    accent: 'purple',
    description:
      'Focused, modern landing pages structured to present your offer clearly and guide visitors toward a single, unmistakable action.',
    details:
      'Combines bold typography, balanced dark/light visual pacing, crisp responsive sections, and clear call-to-action placement for product launches or freelance offers.',
    technologies: ['React', 'Tailwind CSS', 'Responsive Design'],
    deliverables: [
      'Clear visual hierarchy & CTA storytelling flow',
      'Mobile-first responsive layout implementation',
      'Subtle motion polish without clutter',
    ],
    idealFor: 'New product launches, service pages, creator offers, and event announcements.',
  },
  {
    id: 'ui-ux-design',
    index: '06',
    title: 'UI/UX Design',
    illustration: 'uiux',
    icon: 'PenTool',
    accent: 'blue',
    description:
      'Thoughtful interface layouts emphasizing typography, contrast, spacing, visual hierarchy, and calm, intuitive user journeys.',
    details:
      'Helps turn rough ideas or outdated pages into consistent, accessible dark- or light-theme interfaces with reusable visual patterns ready for frontend development.',
    technologies: ['Design Systems', 'Responsive UI', 'Accessibility'],
    deliverables: [
      'Consistent color, type & spacing direction',
      'Readable contrast & keyboard-friendly flows',
      'Clean section wireframes & card structures',
    ],
    idealFor: 'Projects needing stronger visual polish, clearer navigation, or a modern redesign.',
  },
  {
    id: 'digital-marketing',
    index: '07',
    title: 'Digital Marketing',
    illustration: 'marketing',
    icon: 'TrendingUp',
    accent: 'purple',
    description:
      'Practical digital presentation support covering on-page SEO metadata, structured messaging, and conversion-focused page clarity.',
    details:
      'Centers on the web-side fundamentals that help pages read clearly to both search engines and visitors—accurate meta tags, social preview cards, and concise CTA wording.',
    technologies: ['On-Page SEO', 'Meta Tags', 'Open Graph', 'Copy Structure'],
    deliverables: [
      'Title, description & Open Graph meta setup',
      'Clear value-proposition & CTA alignment',
      'Search-friendly semantic heading hierarchy',
    ],
    idealFor: 'New websites and landing pages preparing to share links and grow online visibility.',
  },
  {
    id: 'website-maintenance',
    index: '08',
    title: 'Website Maintenance',
    illustration: 'maintenance',
    icon: 'Wrench',
    accent: 'blue',
    description:
      'Reliable updates, layout refinements, mobile responsiveness fixes, and content edits to keep existing websites polished over time.',
    details:
      'Ideal for teams who already have a live site and need careful, well-tested adjustments—updating sections, fixing overflow glitches, refreshing styles, or keeping dependencies tidy.',
    technologies: ['HTML', 'CSS', 'React', 'Git & GitHub'],
    deliverables: [
      'Responsive layout & visual bug fixes',
      'Text, image & section content updates',
      'Ongoing UI polish via clean Git commits',
    ],
    idealFor: 'Existing portfolios, small business sites, and landing pages needing regular care.',
  },
];

/**
 * Honest journey & milestone timeline (no invented employers,
 * titles, or years of commercial work).
 */
export const EXPERIENCE_TIMELINE = [
  {
    id: 'phase-01',
    phase: 'Stage 01',
    tag: 'Academic',
    accent: 'purple',
    icon: 'Cpu',
    title: 'Computer Science Engineering Foundations',
    summary:
      'Began structured CSE coursework centered on core logic, C programming, algorithmic thinking, and understanding how software systems operate from the ground up.',
    highlights: ['C Programming', 'Problem Solving', 'Systems Thinking'],
  },
  {
    id: 'phase-02',
    phase: 'Stage 02',
    tag: 'Web Craft',
    accent: 'blue',
    icon: 'Palette',
    title: 'Frontend Architecture & Visual Design',
    summary:
      'Expanded into semantic HTML, modern CSS, responsive layouts, and JavaScript—focusing on typography, spacing, accessibility, and dark-mode digital craftsmanship.',
    highlights: ['HTML & CSS', 'JavaScript ES6+', 'UI/UX Direction'],
  },
  {
    id: 'phase-03',
    phase: 'Stage 03',
    tag: 'Engineering',
    accent: 'purple',
    icon: 'Layers',
    title: 'React Ecosystems & Version Control',
    summary:
      'Transitioned toward modular React + Vite applications, interactive motion systems, Git & GitHub workflows, and hands-on exploration with Supabase backends.',
    highlights: ['React & Vite', 'Git & GitHub', 'Supabase Basics'],
  },
  {
    id: 'phase-04',
    phase: 'Stage 04',
    tag: 'Project Lab',
    accent: 'blue',
    icon: 'Sparkles',
    title: 'AI Tooling, Python & Connected Concepts',
    summary:
      'Combining Python fundamentals, modern AI workflows, and IoT curiosity to design concept platforms such as ScamShield AI, CivicTwin AI, JobBridge, and Life OS.',
    highlights: ['Python', 'AI Tools', 'IoT Exploration'],
  },
  {
    id: 'phase-05',
    phase: 'Present',
    tag: 'Open Now',
    accent: 'purple',
    icon: 'Globe',
    title: 'Freelance Web & Creative UI Collaborations',
    summary:
      'Available to collaborate with international founders, creators, and small teams on custom websites, landing pages, React frontends, and ongoing site care.',
    highlights: ['Worldwide Remote', 'Clear Communication', 'Built for Speed'],
  },
];

/**
 * Social & contact channels for Connect Directly.
 * - GitHub & LinkedIn: set `url` to an https:// profile URL (opens in new tab).
 * - WhatsApp: set `phoneNumber` with country code (e.g. '+919876543210') to open a direct wa.me chat.
 * - Email: set `email` to open the default mail app via mailto:.
 * Unconfigured entries stay null and display a clear PLACEHOLDER badge.
 */
export const CONTACT_CHANNELS = [
  {
    id: 'github',
    label: 'GitHub',
    icon: 'Github',
    accent: 'purple',
    url: 'https://github.com/jeevankumarvangapalli-collab',
    displayValue: 'github.com/jeevankumarvangapalli-collab',
    placeholderText: 'GitHub profile URL not configured',
    configNote: 'Set url (https://github.com/...) in src/data/portfolioData.js.',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    icon: 'Linkedin',
    accent: 'blue',
    url: 'https://www.linkedin.com/in/jeevan-kumar-vangapalli-81b32543b/',
    displayValue: 'linkedin.com/in/jeevan-kumar-vangapalli-81b32543b',
    placeholderText: 'LinkedIn profile URL not configured',
    configNote: 'Set url (https://linkedin.com/in/...) in src/data/portfolioData.js to enable this link.',
  },
  {
    id: 'whatsapp',
    label: 'WhatsApp',
    icon: 'MessageSquare',
    accent: 'purple',
    phoneNumber: '916302807708',
    url: 'https://wa.me/916302807708',
    displayValue: '+91 63028 07708',
    placeholderText: 'WhatsApp number not configured',
    configNote: 'Set phoneNumber with country code (digits or +CC...) in src/data/portfolioData.js to open a direct WhatsApp chat.',
  },
  {
    id: 'email',
    label: 'Email',
    icon: 'Mail',
    accent: 'blue',
    email: 'jeevankumarvangapalli@gmail.com',
    url: 'mailto:jeevankumarvangapalli@gmail.com',
    displayValue: 'jeevankumarvangapalli@gmail.com',
    placeholderText: 'Email address not configured',
    configNote: 'Set email in src/data/portfolioData.js to enable a direct mailto link.',
  },
];

export const PROJECT_TYPES = [
  'Website Development',
  'React Application',
  'Python Development',
  'Generative AI',
  'UI/UX Design',
  'Digital Marketing',
  'Other',
];

export const BUDGET_OPTIONS = [
  'Not sure yet / Flexible',
  'Small page or fix ($100 – $300)',
  'Landing page / UI build ($300 – $700)',
  'Full web app / multi-page ($700+)',
];
