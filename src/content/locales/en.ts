import type { HomeContent } from '../../i18n/types';

export const homeContent: HomeContent = {
  metadata: {
    title: 'David Lopez Gamez — Full-stack developer | Web With Dave',
    description:
      'A developer portfolio featuring selected projects, technical strengths, and a human-reviewed AI-assisted engineering workflow.',
  },
  navigation: {
    theme: 'Theme',
    darkTheme: 'Theme: dark mode',
    workflow: 'AI & Engineering',
    projects: 'Projects',
    experience: 'Experience',
    about: 'About',
    contact: 'Contact',
  },
  hero: {
    name: 'David Lopez Gamez',
    role: 'Full-stack developer',
    headline: 'Senior full-stack developer specializing in PHP, Laravel, and WordPress.',
    summary:
      'I use AI to explore solutions and draft code, then review and test the changes myself. I’m open to remote roles.',
    primaryAction: 'Explore selected work',
    secondaryAction: 'Let’s connect',
    proofPoints: ['English-first portfolio', 'Human review & QA'],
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
    items: [
      {
        name: 'Web With Dave 2.0',
        status: 'Completed',
        summary: 'I rebuilt my WordPress portfolio as a static site with responsive images, light and dark themes, and keyboard-friendly navigation.',
        tags: ['Astro', 'TypeScript', 'Tailwind CSS'],
      },
      {
        name: 'Versalo',
        status: 'Completed',
        summary: 'A demo landing page for a fictional Shopify translation app, with inline signup validation and analytics event tracking.',
        tags: ['Astro', 'TypeScript', 'Native CSS'],
        links: [
          { label: 'Live demo', href: 'https://dimor22.github.io/versalo-landing-page/' },
          { label: 'GitHub repository', href: 'https://github.com/dimor22/versalo-landing-page' },
        ],
      },
      { name: 'WP Agency Blocks', status: 'In Development' },
      { name: 'Daily Stars', status: 'In Development' },
    ],
  },
  experience: {
    eyebrow: 'Professional experience',
    title: 'Where I’ve worked.',
    items: [
      {
        employer: 'LujoNetwork',
        role: 'Full Stack Web Developer',
        dates: 'May 2026 – Present',
        contribution: 'I build and maintain features for a music distribution platform with Laravel and Livewire.',
      },
      {
        employer: 'Limble',
        role: 'Full Stack Web Developer',
        dates: 'Nov 2021 – Jan 2025',
        contribution: 'I worked with designers to build responsive landing pages for marketing campaigns.',
      },
      {
        employer: 'Streamline Media',
        role: 'Web Developer',
        dates: 'Nov 2019 – Oct 2021',
        contribution: 'I built responsive websites and refactored legacy PHP and JavaScript code.',
      },
      {
        employer: 'Ataama',
        role: 'Web Developer / WordPress Developer',
        dates: 'May 2017 – Apr 2019',
        contribution: 'I customized WordPress themes and plugins and worked on performance and technical SEO.',
      },
      {
        employer: 'Ekko Media',
        role: 'Web Developer',
        dates: 'Aug 2016 – Jan 2017',
        contribution: 'I developed and maintained websites and applications using WordPress, Laravel and MySQL.',
      },
    ],
  },
  education: {
    eyebrow: 'Education & certifications',
    title: 'Continuous learning.',
    items: [
      {
        name: 'Bachelor’s degree in Communication',
        institution: 'BYU-Pathway Worldwide / Ensign College',
        status: 'In progress',
      },
      {
        name: 'Social Media Marketing Certificate',
        institution: 'Ensign College',
        status: 'Expected February 2027',
      },
      {
        name: 'Google Analytics Certification (GA4)',
        status: 'Earned December 4, 2026',
      },
      {
        name: 'Associate of Applied Science (AAS), Web Development',
        institution: 'Truckee Meadows Community College',
        status: 'Completed 2015',
      },
    ],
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
    title: 'Ready to build something reliable?',
    summary: 'Tell me about the role or project you have in mind and what you’d like to build.',
    action: 'Let’s talk',
    email: 'dimor22@gmail.com',
    linkedIn: { label: 'LinkedIn', href: 'https://www.linkedin.com/in/dlopezwd/' },
  },
  footer: {
    role: 'Full-stack developer',
    note: 'English launch · Spanish planned for a future release',
  },
};
