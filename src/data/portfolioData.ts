export interface NavItem {
  id: string;
  label: string;
}

export interface SkillGroup {
  id: string;
  category: string;
  description: string;
  items: {
    name: string;
    role: string;
  }[];
}

export interface ProjectItem {
  id: 'meracore' | 'MoviesHub' | 'GPD';
  title: string;
  category: string;
  description: string;
  expectedScreenshotPath: string;
  screenshotUrl: string | null;
  technologies: string[] | null;
  githubUrl: string | null;
  liveDemoUrl: string | null;
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  period: string;
  metricLabel: string;
  metricValue: string;
}

const profileImages = import.meta.glob<string>(
  '/src/assets/profile/*.{png,jpg,jpeg,webp,avif}',
  { eager: true, import: 'default' }
);

const projectImages = import.meta.glob<string>(
  '/src/assets/projects/*.{png,jpg,jpeg,webp,avif}',
  { eager: true, import: 'default' }
);

const resumeFiles = import.meta.glob<string>(
  '/src/assets/resume/*.pdf',
  {
    eager: true,
    import: 'default',
  }
);

function findMatchingAsset(
  assets: Record<string, string>,
  keyword?: string
): string | null {
  const entries = Object.entries(assets);

  if (entries.length === 0) {
    return null;
  }

  if (!keyword) {
    return entries[0][1];
  }

  const match = entries.find(([path]) =>
    path.toLowerCase().includes(keyword.toLowerCase())
  );

  return match ? match[1] : null;
}

export const PROFILE = {
  name: 'Rasul Shaikh',
  initials: 'RS.',
  title: 'Frontend Developer',
  availability: 'Open to Frontend Developer Opportunities',
  location: 'Pune, Maharashtra, India',
  email: 'rasulshaikh.dev@gmail.com',
  phone: '+91 7709373152',
  phoneHref: 'tel:+917709373152',
  linkedin: 'https://linkedin.com/in/rasulshaikh-dev/',
  github: 'https://github.com/rasulshaikh-dev',

  intro:
    "I'm Rasul Shaikh, a frontend developer passionate about building responsive, accessible, and user-friendly web experiences. I enjoy turning ideas and designs into clean, functional interfaces using modern frontend technologies.",

  portraitUrl: findMatchingAsset(profileImages),
  expectedPortraitPath: 'src/assets/profile/rasul-portrait.jpg',

  resumePdfUrl: findMatchingAsset(resumeFiles),
  expectedResumePath: 'src/assets/resume/Rasul-Shaikh-Resume.pdf',
};

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'certification', label: 'Certification' },
  { id: 'contact', label: 'Contact' },
];

export const ABOUT_HIGHLIGHTS: { title: string; detail: string }[] = [
  {
    title: 'Responsive Web Development',
    detail:
      'Crafting flexible layouts that adapt cleanly across desktop monitors, laptops, tablets, and mobile phones without overflow.',
  },
  {
    title: 'React-Based User Interfaces',
    detail:
      'Building modular, reusable component architectures with predictable state flow and clear interactive feedback.',
  },
  {
    title: 'Clean & Maintainable Code',
    detail:
      'Writing readable semantic HTML, structured CSS/Tailwind styles, and strongly typed JavaScript and TypeScript.',
  },
  {
    title: 'UI/UX & Accessibility Awareness',
    detail:
      'Focusing on visual hierarchy, legible typography, keyboard navigation, and accessible contrast in every interface.',
  },
  {
    title: 'Continuous Learning',
    detail:
      'Actively sharpening modern frontend craft while completing my Bachelor of Computer Applications (BCA).',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'frontend',
    category: 'Frontend',
    description:
      'Core languages and component architecture for modern web applications.',
    items: [
      {
        name: 'HTML5',
        role: 'Semantic document structure & accessibility',
      },
      {
        name: 'CSS3',
        role: 'Modern layouts, Flexbox, Grid & responsive styling',
      },
      {
        name: 'JavaScript (ES6+)',
        role: 'Interactive DOM logic & asynchronous workflows',
      },
      {
        name: 'TypeScript',
        role: 'Type-safe components & predictable state',
      },
      {
        name: 'React.js',
        role: 'Component-driven UI architecture & hooks',
      },
    ],
  },
  {
    id: 'styling',
    category: 'Styling',
    description:
      'Utility-first and component CSS frameworks for consistent interfaces.',
    items: [
      {
        name: 'Tailwind CSS',
        role: 'Rapid, consistent design systems & responsive utilities',
      },
      {
        name: 'Bootstrap',
        role: 'Structured grid systems & responsive UI components',
      },
    ],
  },
  {
    id: 'design',
    category: 'Design',
    description:
      'Translating visual concepts and wireframes into clean frontend builds.',
    items: [
      {
        name: 'Figma',
        role: 'UI layout inspection, spacing & design-to-code handoff',
      },
    ],
  },
  {
    id: 'tools',
    category: 'Tools & Workflow',
    description:
      'Daily development, version control, bundling, and browser debugging.',
    items: [
      {
        name: 'Git',
        role: 'Version history, branching & collaborative workflows',
      },
      {
        name: 'GitHub',
        role: 'Repository hosting & project source management',
      },
      {
        name: 'VS Code',
        role: 'Primary editor, extensions & TypeScript tooling',
      },
      {
        name: 'Vite',
        role: 'Fast local development server & production bundling',
      },
      {
        name: 'Chrome DevTools',
        role: 'DOM inspection, responsive testing & debugging',
      },
    ],
  },
];

/**
 * Project screenshots, technologies, GitHub URLs,
 * and Live Demo URLs are configured individually below.
 *
 * Place screenshots inside src/assets/projects/
 * using the names meracore.png, workzen.png,
 * and cineverse.png.
 */

export const PROJECTS: ProjectItem[] = [
  {
    id: 'meracore',
    title: 'MeraCore',
    category: 'E-commerce Platform',
    description:
      'A frontend e-commerce experience designed to provide users with an intuitive shopping interface and smooth navigation.',

    expectedScreenshotPath: 'src/assets/projects/meracore.png',
    screenshotUrl: findMatchingAsset(projectImages, 'meracore'),

    technologies: [
      'React',
      'TypeScript',
      'Tailwind CSS',
      'JavaScript',
    ],

    githubUrl: 'https://github.com/rasulshaikh-dev/mercora',
    liveDemoUrl: 'https://mercora-plum.vercel.app/',
  },

{
  id: 'MoviesHub',
  title: 'MoviesHub',
  category: 'Movie Discovery & Streaming Platform',
  description:
    'A Netflix-inspired movie discovery platform that allows users to explore movies and TV shows, search for content, view detailed information, and manage their personal watchlist.',

  expectedScreenshotPath: 'src/assets/projects/movieshub.png',
  screenshotUrl: findMatchingAsset(projectImages, 'movieshub'),

  technologies: ['React', 'JavaScript', 'CSS', 'TMDB API'],
  githubUrl: 'https://github.com/rasulshaikh-dev/MoviesHub',
  liveDemoUrl:'https://movieshub-platform.vercel.app/home',
},

  {
  id: 'GPD',
  title: 'GPD (GitHub Profile Dashboard)',
  category: 'Developer Tools',
  description:
    'An interactive GitHub Profile Dashboard that allows users to explore GitHub profiles, view repository statistics, analyze programming language distribution, and discover recently updated repositories.',

  expectedScreenshotPath: 'src/assets/projects/gpd.png',
  screenshotUrl: findMatchingAsset(projectImages, 'gpd'),

  technologies: ['React', 'JavaScript', 'CSS', 'GitHub REST API'],
  githubUrl: 'https://github.com/rasulshaikh-dev/GPD-GitHub-Profile-Dashboard-',
  liveDemoUrl: 'https://gpd-github-profile-dashboard.vercel.app/',
},
];

export const EDUCATION: EducationItem[] = [
  {
    id: 'bca',
    degree: 'Bachelor of Computer Applications (BCA)',
    institution: 'SRTM University, Nanded',
    period: '2023–2026',
    metricLabel: 'CGPA',
    metricValue: '9.17/10',
  },
  {
    id: 'hsc',
    degree: 'Higher Secondary Certificate (HSC)',
    institution: 'Maharashtra State Board',
    period: '2020–2021',
    metricLabel: 'Percentage',
    metricValue: '86.50%',
  },
  {
    id: 'ssc',
    degree: 'Secondary School Certificate (SSC)',
    institution: 'Maharashtra State Board',
    period: '2018–2019',
    metricLabel: 'Result',
    metricValue: 'First Class',
  },
];

export const CERTIFICATION = {
  title: 'Full Stack Web Development / Java Full Stack Web Development',
  institute: 'IT Vedant',
  year: '2026',
  focusNote:
    'Completed structured training with a dedicated personal focus on building responsive, user-centered frontend interfaces.',
};
