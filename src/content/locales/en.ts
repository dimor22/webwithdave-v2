import type { HomeContent } from '../../i18n/types';

export const homeContent: HomeContent = {
  metadata: {
    title: 'David Lopez Gamez — Full-stack developer | Web With Dave',
    description:
      'A developer portfolio featuring selected projects, technical strengths, and a human-reviewed AI-assisted engineering workflow.',
  },
  navigation: {
    workflow: 'AI & Engineering',
    projects: 'Projects',
    experience: 'Experience',
    about: 'About',
    contact: 'Contact',
  },
  hero: {
    name: 'David Lopez Gamez',
    role: 'Full-stack developer',
    headline: 'Human experience. Artificial intelligence. Real solutions.',
    summary:
      'AI can accelerate the work. Clear engineering decisions, human review, and testing keep the result grounded.',
    primaryAction: 'Explore selected work',
    secondaryAction: 'See the workflow',
    proofPoints: ['English-first portfolio', 'Human review & QA'],
    portraitNote: 'Portrait intentionally omitted',
  },
  workflow: {
    eyebrow: 'AI-assisted engineering lifecycle',
    title: 'AI accelerates execution; human judgment owns quality.',
    summary:
      'A practical sequence keeps planning, implementation, and validation connected—with a visible human review and testing gate.',
    qualityGate: 'Quality gate',
    steps: [
      {
        title: 'Discovery & requirements',
        description: 'Clarify goals, constraints, and acceptance criteria before implementation.',
      },
      {
        title: 'Architecture & planning',
        description: 'Choose a maintainable approach and break the work into testable steps.',
      },
      {
        title: 'AI-assisted design',
        description: 'Shape responsive hierarchy and accessible design tokens before coding.',
      },
      {
        title: 'Focused implementation',
        description: 'Use AI assistance where it helps, while keeping changes small and reviewable.',
      },
      {
        title: 'Human review & testing',
        description: 'Check the content, behavior, accessibility, and build before calling work done.',
      },
      {
        title: 'Careful release',
        description: 'Release only when facts, access, and a recovery plan are verified.',
      },
    ],
  },
  expertise: {
    eyebrow: 'Technical expertise',
    title: 'End-to-end engineering capabilities.',
    summary: 'A practical mix of web engineering, quality, and discoverability.',
    groups: [
      {
        title: 'AI-assisted engineering',
        items: ['AI-assisted planning', 'AI agents', 'MCP', 'Human review', 'Testing'],
      },
      {
        title: 'Frontend development',
        items: ['Modern frontend', 'Astro', 'TypeScript', 'Tailwind CSS'],
      },
      {
        title: 'Backend & APIs',
        items: ['Laravel', 'REST APIs'],
      },
      {
        title: 'WordPress',
        items: ['WordPress', 'Custom plugins'],
      },
      {
        title: 'Quality & accessibility',
        items: ['Automated testing', 'Accessibility', 'Performance'],
      },
      {
        title: 'SEO & analytics',
        items: ['Technical SEO', 'Analytics'],
      },
    ],
  },
  projects: {
    eyebrow: 'Selected work',
    title: 'Recent and active projects.',
    summary: 'Project names and statuses are shown without unverified claims or invented results.',
    moreNote: 'No external project links are published until they are verified.',
    items: [
      {
        name: 'Web With Dave 2.0',
        status: 'In Development',
        summary: 'This portfolio redesign and its engineering case study are in progress.',
        tags: ['Astro', 'TypeScript', 'Tailwind CSS'],
      },
      { name: 'Versalo', status: 'Completed' },
      { name: 'WP Agency Blocks', status: 'In Development' },
      { name: 'Daily Stars', status: 'In Development' },
    ],
  },
  experience: {
    eyebrow: 'Professional experience',
    title: 'Professional details, presented accurately.',
    summary: 'Details are added only when they can be confirmed against a reliable source.',
  },
  education: {
    eyebrow: 'Education & certifications',
    title: 'Learning and credentials.',
    summary: 'Institutions, study status, and credentials are listed only after verification.',
  },
  about: {
    eyebrow: 'About',
    title: 'Engineering grounded in human judgment.',
    paragraphs: [
      'Web With Dave is a personal developer portfolio for David Lopez Gamez.',
      'The work here is presented with a focus on practical engineering, responsible AI assistance, and details that can be verified.',
    ],
  },
  contact: {
    eyebrow: 'Contact',
    title: 'A clear path to connect matters.',
    summary:
      'A public email address or profile has not yet been verified, so no contact link or form is shown.',
  },
  footer: {
    role: 'Full-stack developer',
    note: 'English launch · Spanish planned for a future release',
  },
};
