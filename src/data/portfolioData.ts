export type StatIconKey = 'projects' | 'skills' | 'services' | 'experience';

export interface OverviewStat {
  id: StatIconKey;
  label: string;
  /** Set a real number when ready to animate the counter; keep null to render placeholder cleanly. */
  numericValue: number | null;
  suffix?: string;
  placeholder: string;
  caption: string;
}

export const OVERVIEW_STATS: OverviewStat[] = [
  {
    id: 'projects',
    label: 'Projects Completed',
    numericValue: null,
    suffix: '+',
    placeholder: '—',
    caption: 'Client & modern web builds',
  },
  {
    id: 'skills',
    label: 'Technologies & Skills',
    numericValue: null,
    suffix: '+',
    placeholder: '—',
    caption: 'Design, AI workflow & hosting',
  },
  {
    id: 'services',
    label: 'Services Offered',
    numericValue: null,
    suffix: '+',
    placeholder: '—',
    caption: 'Design, redesign & web delivery',
  },
  {
    id: 'experience',
    label: 'Years of Experience',
    numericValue: null,
    suffix: '+',
    placeholder: '—',
    caption: 'Continuous building & learning',
  },
];

export interface AboutPrinciple {
  title: string;
  description: string;
}

export const ABOUT_CONTENT = {
  heading: 'More About Me',
  kicker: 'Full-Stack Web Developer · Pakistan',
  introduction:
    "I'm a passionate Full-Stack Web Developer who enjoys transforming ideas into modern, functional, and visually engaging digital experiences. I focus on creating responsive websites, intuitive user interfaces, and reliable web solutions that help businesses establish a strong online presence.",
  approachTitle: 'Development Approach',
  approachDescription:
    'Every build starts with understanding the business goal and the user journey. Combining responsive UI/UX thinking with an AI-assisted web development workflow, I design, iterate, and publish clean web experiences using modern tools like Google AI Studio, Firebase, Netlify, and GitHub.',
  principles: [
    {
      title: 'Clean & Maintainable',
      description:
        'Modular components, organized structure, and readable code built to grow alongside your website.',
    },
    {
      title: 'Responsive UI/UX',
      description:
        'Fast-loading, mobile-first layouts crafted cleanly across phones, tablets, and desktop screens.',
    },
    {
      title: 'AI-Assisted Workflow',
      description:
        'Thoughtful use of Google AI Studio and modern tooling to move rapidly from concept to polished delivery.',
    },
  ] as AboutPrinciple[],
  profileVisual: {
    src: '/src/assets/images/developer_studio_visual_1797482346029.jpg',
    alt: 'Minimalist dark architectural software development workspace with violet and electric-blue ambient lighting',
    caption: 'Hameed Khan · Full-Stack Studio',
  },
  /** Replace null with a real CV PDF path or external link when ready (e.g., '/cv/hameed-khan-cv.pdf'). */
  cvUrl: null as string | null,
};

export type SkillCategoryId =
  | 'web-design'
  | 'ai-workflow'
  | 'cloud-hosting'
  | 'code-delivery';

export type TechIconKey =
  | 'react'
  | 'typescript'
  | 'nextjs'
  | 'tailwind'
  | 'javascript'
  | 'htmlcss'
  | 'nodejs'
  | 'express'
  | 'restapi'
  | 'auth'
  | 'python'
  | 'postgresql'
  | 'mongodb'
  | 'firebase'
  | 'docker'
  | 'cloud'
  | 'git'
  | 'vite'
  | 'figma'
  | 'vscode'
  | 'vercel'
  | 'webdev'
  | 'responsive'
  | 'redesign'
  | 'ai-dev'
  | 'google-ai-studio'
  | 'netlify'
  | 'github'
  | 'globe'
  | 'qa';

export interface SkillItem {
  id: string;
  name: string;
  icon: TechIconKey;
  note?: string;
}

export interface SkillCategory {
  id: SkillCategoryId;
  index: string;
  title: string;
  subtitle: string;
  accent: 'purple' | 'blue' | 'violet' | 'indigo';
  skills: SkillItem[];
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'web-design',
    index: '01',
    title: 'Web Design & UI/UX',
    subtitle: 'Creating modern, responsive interfaces and refreshing existing sites.',
    accent: 'purple',
    skills: [
      {
        id: 'website-design-dev',
        name: 'Website Design & Development',
        icon: 'webdev',
        note: 'Modern Web Builds',
      },
      {
        id: 'responsive-ui-ux',
        name: 'Responsive UI/UX',
        icon: 'responsive',
        note: 'Mobile-First Layouts',
      },
      {
        id: 'website-redesign',
        name: 'Website Redesign',
        icon: 'redesign',
        note: 'Visual & UX Refresh',
      },
      {
        id: 'tailwind-css',
        name: 'HTML, CSS & Tailwind',
        icon: 'tailwind',
        note: 'Clean Styling Systems',
      },
    ],
  },
  {
    id: 'ai-workflow',
    index: '02',
    title: 'AI-Assisted Workflow',
    subtitle: 'Leveraging modern AI tools for rapid prototyping and structured builds.',
    accent: 'blue',
    skills: [
      {
        id: 'ai-assisted-dev',
        name: 'AI-Assisted Development',
        icon: 'ai-dev',
        note: 'Prompting & Iteration',
      },
      {
        id: 'google-ai-studio',
        name: 'Google AI Studio',
        icon: 'google-ai-studio',
        note: 'AI Prototyping & Apps',
      },
      {
        id: 'react-ts',
        name: 'React & TypeScript',
        icon: 'react',
        note: 'Interactive Components',
      },
      {
        id: 'vite-tooling',
        name: 'Vite Build Workflow',
        icon: 'vite',
        note: 'Fast Build & Preview',
      },
    ],
  },
  {
    id: 'cloud-hosting',
    index: '03',
    title: 'Backend & Hosting',
    subtitle: 'Connecting databases, authentication, and reliable web hosting.',
    accent: 'violet',
    skills: [
      {
        id: 'firebase',
        name: 'Firebase',
        icon: 'firebase',
        note: 'Database & Auth',
      },
      {
        id: 'netlify',
        name: 'Netlify',
        icon: 'netlify',
        note: 'Web Hosting & Deploys',
      },
      {
        id: 'cloud-hosting',
        name: 'Cloud Deployment',
        icon: 'cloud',
        note: 'Live Site Publishing',
      },
      {
        id: 'web-delivery',
        name: 'Domain & Live Setup',
        icon: 'globe',
        note: 'Production Readiness',
      },
    ],
  },
  {
    id: 'code-delivery',
    index: '04',
    title: 'Version Control & QA',
    subtitle: 'Managing repositories, design handoff, and cross-device quality checks.',
    accent: 'indigo',
    skills: [
      {
        id: 'github',
        name: 'GitHub',
        icon: 'github',
        note: 'Repositories & Sharing',
      },
      {
        id: 'git',
        name: 'Git Version Control',
        icon: 'git',
        note: 'Commit & Branch Flow',
      },
      {
        id: 'ui-planning',
        name: 'UI Layout Planning',
        icon: 'figma',
        note: 'Hierarchy & Structure',
      },
      {
        id: 'cross-device-qa',
        name: 'Cross-Device Testing',
        icon: 'qa',
        note: 'Desktop & Mobile QA',
      },
    ],
  },
];

export type ServiceIconKey =
  | 'website-dev'
  | 'website-redesign'
  | 'frontend-dev'
  | 'backend-dev'
  | 'responsive-design'
  | 'business-solutions';

export interface ServiceItem {
  id: ServiceIconKey;
  index: string;
  title: string;
  description: string;
  focusLabel: string;
}

export const SERVICES_LIST: ServiceItem[] = [
  {
    id: 'website-dev',
    index: '01',
    title: 'Website Development',
    description:
      'Custom, fast-loading websites engineered from the ground up with clean architecture, modern tooling, and dependable performance.',
    focusLabel: 'End-to-End Engineering · Production Ready',
  },
  {
    id: 'website-redesign',
    index: '02',
    title: 'Website Redesign',
    description:
      'Transforming outdated interfaces into sharp, cohesive digital experiences with stronger visual hierarchy, speed, and usability.',
    focusLabel: 'Visual Refresh · UX Modernization',
  },
  {
    id: 'frontend-dev',
    index: '03',
    title: 'Frontend Development',
    description:
      'Interactive, component-driven interfaces crafted with React, TypeScript, and smooth motion that feel effortless on every screen.',
    focusLabel: 'React & TypeScript · Motion & Accessibility',
  },
  {
    id: 'backend-dev',
    index: '04',
    title: 'Backend Development',
    description:
      'Structured server architectures, RESTful APIs, authentication flows, and database integrations built for reliability and scale.',
    focusLabel: 'APIs & Data Layers · Security First',
  },
  {
    id: 'responsive-design',
    index: '05',
    title: 'Responsive Web Design',
    description:
      'Fluid, mobile-first layouts calibrated carefully across phones, tablets, and wide desktops without broken grids or clutter.',
    focusLabel: 'Mobile to 4K · Cross-Device Consistency',
  },
  {
    id: 'business-solutions',
    index: '06',
    title: 'Business Website Solutions',
    description:
      'Purpose-built digital platforms tailored for growing brands—focused on clarity, credibility, and converting visitors into inquiries.',
    focusLabel: 'Brand Presence · Conversion Focused',
  },
];

export interface ProjectSlot {
  id: string;
  slotLabel: string;
  title: string;
  category: string;
  thumbnailUrl: string;
  thumbnailAlt: string;
  description: string;
  techStack: string[];
  /** Replace null with live website URL when ready (e.g., 'https://example.com'). */
  demoUrl: string | null;
  detailsSummary: string;
  highlights: string[];
  /** Set published to true only when adding a real project and live demo URL. */
  published: boolean;
}

export const PROJECT_SLOTS: ProjectSlot[] = [
  {
    id: 'project-slot-01',
    slotLabel: 'Editable Slot 01',
    title: 'Project Showcase 01',
    category: 'Web Application · Placeholder',
    thumbnailUrl: '/src/assets/images/project_preview_slot_one_1797482709857.jpg',
    thumbnailAlt:
      'Dark-mode web application dashboard preview placeholder with violet and blue charts',
    description:
      'Reserved slot for your first live web application or SaaS platform demo. Replace title, summary, and demo URL in portfolio data.',
    techStack: ['React', 'TypeScript', 'Tailwind CSS', 'Node.js'],
    demoUrl: null,
    detailsSummary:
      'This editable showcase slot is prepared for your upcoming full-stack web application case study, including architecture overview, key features, and live deployment link.',
    highlights: [
      'Configurable project title, category, and preview image',
      'Supports direct Live Demo launch once a real URL is added',
      'Structured slot ready for problem, solution, and technical breakdown',
    ],
    published: false,
  },
  {
    id: 'project-slot-02',
    slotLabel: 'Editable Slot 02',
    title: 'Project Showcase 02',
    category: 'E-Commerce Experience · Placeholder',
    thumbnailUrl: '/src/assets/images/project_preview_slot_two_1797482709620.jpg',
    thumbnailAlt:
      'Dark luxury e-commerce storefront interface preview placeholder',
    description:
      'Reserved slot for a modern e-commerce storefront or product catalog website. Ready for real screenshots, stack tags, and demo link.',
    techStack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'PostgreSQL'],
    demoUrl: null,
    detailsSummary:
      'Designed to highlight a responsive digital storefront build with product browsing, clean typography, and streamlined checkout workflows once your live demo is linked.',
    highlights: [
      'High-impact 16:9 visual showcase container',
      'Editable tech stack and project description fields',
      'Built-in modal view for deeper walkthrough notes',
    ],
    published: false,
  },
  {
    id: 'project-slot-03',
    slotLabel: 'Editable Slot 03',
    title: 'Project Showcase 03',
    category: 'Cloud & Analytics UI · Placeholder',
    thumbnailUrl: '/src/assets/images/project_preview_slot_three_1797482709588.jpg',
    thumbnailAlt:
      'Dark futuristic analytics platform preview placeholder',
    description:
      'Reserved slot for a data-driven dashboard or cloud platform interface. Swap in your real project details and live link anytime.',
    techStack: ['React', 'Express.js', 'REST APIs', 'MongoDB'],
    demoUrl: null,
    detailsSummary:
      'Structured for showcasing full-stack dashboard applications, API integrations, and performance-focused data visualizations when your project details are added.',
    highlights: [
      'Clean unboxed metadata formatting',
      'Instant swap between placeholder notice and live external demo',
      'Consistent dark glassmorphism presentation',
    ],
    published: false,
  },
  {
    id: 'project-slot-04',
    slotLabel: 'Editable Slot 04',
    title: 'Project Showcase 04',
    category: 'Business Website · Placeholder',
    thumbnailUrl: '/src/assets/images/project_preview_slot_four_1797482710071.jpg',
    thumbnailAlt:
      'Modern dark corporate landing page preview placeholder',
    description:
      'Reserved slot for a business website or corporate landing page build. Update with real copy, preview image, and live deployment URL.',
    techStack: ['React', 'Tailwind CSS', 'Vite', 'Firebase'],
    demoUrl: null,
    detailsSummary:
      'Prepared for presenting a brand-focused business website, highlighting responsive layout craft, clear messaging hierarchy, and fast load performance.',
    highlights: [
      'Optimized image hover zoom and 3D perspective card response',
      'Clear separation between project overview and technical stack',
      'Zero broken links while awaiting real demo URLs',
    ],
    published: false,
  },
  {
    id: 'project-slot-05',
    slotLabel: 'Editable Slot 05',
    title: 'Project Showcase 05',
    category: 'Responsive Web App · Placeholder',
    thumbnailUrl: '/src/assets/images/project_preview_slot_five_1797482710122.jpg',
    thumbnailAlt:
      'Responsive laptop and mobile web application preview placeholder',
    description:
      'Reserved slot for a cross-device responsive web solution. Ready to showcase desktop and mobile experiences with a live demo link.',
    techStack: ['TypeScript', 'Next.js', 'Tailwind CSS', 'Cloud Hosting'],
    demoUrl: null,
    detailsSummary:
      'Ideal for featuring a responsive web platform tailored across mobile, tablet, and desktop breakpoints once real project details are ready.',
    highlights: [
      'Responsive preview framing across all screen sizes',
      'Editable slot ready for your 4–6 real demo websites',
      'Accessible keyboard and screen-reader friendly modal details',
    ],
    published: false,
  },
  {
    id: 'project-slot-06',
    slotLabel: 'Editable Slot 06',
    title: 'Project Showcase 06',
    category: 'Creative Platform · Placeholder',
    thumbnailUrl: '/src/assets/images/project_preview_slot_six_1797482710445.jpg',
    thumbnailAlt:
      'Interactive creative studio web interface preview placeholder',
    description:
      'Reserved slot for an interactive web experience, redesign, or creative studio site. Easily customizable with your real project data.',
    techStack: ['React', 'TypeScript', 'Node.js', 'Figma'],
    demoUrl: null,
    detailsSummary:
      'Ready to highlight a custom interactive web build or redesign transformation with before/after context, stack details, and a live preview button.',
    highlights: [
      'Flexible placeholder structure for future case studies',
      'Consistent 3D tilt hover and animated gradient border',
      'Centralized data configuration for rapid updates',
    ],
    published: false,
  },
];

export interface ExperienceEntry {
  id: string;
  phase: string;
  title: string;
  subtitle: string;
  description: string;
  focusPoints: string[];
}

export const EXPERIENCE_TIMELINE: ExperienceEntry[] = [
  {
    id: 'journey',
    phase: 'Stage 01 · Foundation',
    title: 'Web Design & UI/UX Focus',
    subtitle: 'Designing clear, responsive websites for modern screens',
    description:
      'Editable overview of my web development foundation—focused on visual clarity, responsive layouts, and intuitive user experiences that look clean on every device.',
    focusPoints: [
      'Responsive UI/UX structure across mobile, tablet, and desktop',
      'Website redesigns focused on readability, visual balance, and flow',
    ],
  },
  {
    id: 'technical-growth',
    phase: 'Stage 02 · Workflow',
    title: 'AI-Assisted Development',
    subtitle: 'Building faster and smarter with Google AI Studio',
    description:
      'Editable milestone covering my modern AI-assisted development workflow—translating product ideas into functional web applications with structured prompting, review, and refinement.',
    focusPoints: [
      'Prototyping and building modern web apps in Google AI Studio',
      'Iterating on component layout, responsiveness, and interactive polish',
    ],
  },
  {
    id: 'development-process',
    phase: 'Stage 03 · Deployment',
    title: 'Backend & Hosting Integration',
    subtitle: 'Connecting Firebase data/auth with Netlify & GitHub',
    description:
      'Editable summary of how projects move from workspace to live web—integrating Firebase services, managing source code on GitHub, and deploying reliably through Netlify.',
    focusPoints: [
      'Firebase integration for application data and authentication',
      'Version control with GitHub and streamlined publishing on Netlify',
    ],
  },
  {
    id: 'continuous-learning',
    phase: 'Stage 04 · Growth',
    title: 'Continuous Learning',
    subtitle: 'Refining craft with evolving web and AI tools',
    description:
      'Editable note reflecting ongoing hands-on practice with modern frontend frameworks, UI ergonomics, and emerging AI-assisted web development practices.',
    focusPoints: [
      'Exploring modern web standards, accessibility, and motion polish',
      'Improving end-to-end website design, speed, and client communication',
    ],
  },
];

export interface WorkProcessStep {
  number: string;
  title: string;
  description: string;
  icon: 'discover' | 'design' | 'develop' | 'deliver';
}

export const WORK_PROCESS_STEPS: WorkProcessStep[] = [
  {
    number: '01',
    title: 'Discover',
    description: "Understanding the client's requirements.",
    icon: 'discover',
  },
  {
    number: '02',
    title: 'Design',
    description: 'Planning a modern and effective user experience.',
    icon: 'design',
  },
  {
    number: '03',
    title: 'Develop',
    description: 'Building responsive and functional websites.',
    icon: 'develop',
  },
  {
    number: '04',
    title: 'Deliver',
    description: 'Testing, optimization, and final delivery.',
    icon: 'deliver',
  },
];

export interface TestimonialItem {
  id: string;
  clientName: string;
  roleOrCompany: string;
  projectContext: string;
  quote: string;
  /** Set published to true only when adding real, verified client feedback. */
  published: boolean;
}

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'testimonial-slot-01',
    clientName: '',
    roleOrCompany: '',
    projectContext: '',
    quote: '',
    published: false,
  },
];


