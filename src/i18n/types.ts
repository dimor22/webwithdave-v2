export type Locale = 'en' | 'es';

export interface HomeContent {
  metadata: {
    title: string;
    description: string;
  };
  navigation: {
    theme: string;
    darkTheme: string;
    workflow: string;
    projects: string;
    experience: string;
    about: string;
    contact: string;
  };
  hero: {
    name: string;
    role: string;
    headline: string;
    summary: string;
    primaryAction: string;
    secondaryAction: string;
    proofPoints: string[];
    portraitNote: string;
  };
  workflow: {
    eyebrow: string;
    title: string;
    summary: string;
    qualityGate: string;
    steps: Array<{ title: string; description: string }>;
  };
  expertise: {
    eyebrow: string;
    title: string;
    summary: string;
    groups: Array<{ title: string; items: string[] }>;
  };
  projects: {
    eyebrow: string;
    title: string;
    summary: string;
    moreNote: string;
    items: Array<{
      name: string;
      status: 'Completed' | 'In Development';
      summary?: string;
      tags?: string[];
    }>;
  };
  experience: {
    eyebrow: string;
    title: string;
    items: Array<{ employer: string; role: string; dates: string; contribution: string }>;
  };
  education: {
    eyebrow: string;
    title: string;
    items: Array<{ name: string; institution?: string; status: string }>;
  };
  about: {
    eyebrow: string;
    title: string;
    paragraphs: string[];
  };
  contact: {
    eyebrow: string;
    title: string;
    summary: string;
    action: string;
    email: string;
  };
  footer: {
    role: string;
    note: string;
  };
}
