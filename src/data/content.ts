import type { TechItem, ExperienceItem, Project, ContactMethod } from '../types';

export const techStack: TechItem[] = [
  { name: 'REACT', category: 'Framework', icon: 'code' },
  { name: 'TAILWIND', category: 'Styling', icon: 'palette' },
  { name: 'NODE.JS', category: 'Backend', icon: 'terminal' },
  { name: 'POSTGRES', category: 'Database', icon: 'database' },
  { name: 'TYPESCRIPT', category: 'Language', icon: 'schema' },
  { name: 'FRAMER', category: 'Motion', icon: 'animation' },
  { name: 'DOCKER', category: 'DevOps', icon: 'cloud' },
  { name: 'GRAPHQL', category: 'API', icon: 'query_stats' },
];

export const experience: ExperienceItem[] = [
  {
    period: '2022 — PRESENT',
    title: 'Lead Systems Architect',
    company: 'NeuraLink Dynamics • San Francisco',
    description:
      'Directing the evolution of core UI frameworks, resulting in a 40% reduction in bundle size and improved developer velocity across four cross-functional teams.',
    active: true,
  },
  {
    period: '2020 — 2022',
    title: 'Senior Product Engineer',
    company: 'Flux Capital • Remote',
    description:
      'Redesigned the financial dashboard for high-frequency traders, focusing on real-time data visualization and sub-100ms interaction latency.',
  },
  {
    period: '2018 — 2020',
    title: 'Interaction Designer',
    company: 'Studio 11 • New York',
    description:
      'Developed experimental web experiences for premium fashion brands, blending high-end typography with complex SVG animations.',
  },
];

export const projects: Project[] = [
  {
    id: 'nexus',
    title: 'Nexus Design System',
    description:
      'A multi-tenant tokenized architecture for hyper-scalable web applications across industrial domains.',
    tags: ['React.js', 'WebGL', 'Supabase'],
    icon: 'architecture',
    variant: 'featured',
    gradient: 'default',
    linkLabel: 'VIEW CASE STUDY',
  },
  {
    id: 'hyper-graph',
    title: 'Hyper-Graph Engine',
    description: 'Low-latency relational data mapper for high-frequency trading platforms.',
    tags: ['Rust'],
    icon: 'hub',
    variant: 'vertical',
    gradient: 'alt',
    linkLabel: 'Explore Code',
  },
  {
    id: 'automata',
    title: 'Automata CI/CD',
    description: 'Automated deployment orchestration for micro-frontend environments.',
    tags: ['Node.js', 'AWS'],
    icon: 'terminal',
    variant: 'horizontal',
    gradient: 'surface',
  },
  {
    id: 'synth-llm',
    title: 'Synth-LLM',
    description: 'Custom fine-tuning wrapper for architectural design assistants.',
    tags: ['Python', 'OpenAI'],
    icon: 'cloud_done',
    variant: 'split',
    gradient: 'default',
    linkLabel: 'DOCS',
  },
  {
    id: 'eon-ledger',
    title: 'Eon Ledger',
    description: 'Immutable audit trail system for medical research compliance.',
    tags: [],
    icon: 'biotech',
    variant: 'minimal',
    gradient: 'surface',
  },
  {
    id: 'vortex',
    title: 'Vortex.OS',
    description: 'Experimental browser-based operating system shell.',
    tags: [],
    icon: 'filter_tilt_shift',
    variant: 'minimal',
    gradient: 'secondary',
  },
  {
    id: 'optic-core',
    title: 'Optic Core',
    description: 'Computer vision pipelines for high-speed industrial sorting.',
    tags: [],
    icon: 'precision_manufacturing',
    variant: 'minimal',
    gradient: 'surface',
  },
];

export const contactMethods: ContactMethod[] = [
  { platform: 'WeChat', value: 'architect_dev', icon: 'chat_bubble', action: 'copy' },
  { platform: 'GitHub', value: 'github.com/architect', icon: 'code', href: 'https://github.com', action: 'link' },
  { platform: 'RedNote', value: '@ architect', icon: 'notes', action: 'qr' },
];
