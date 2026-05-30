export interface NavItem {
  label: string;
  path: string;
}

export interface TechItem {
  name: string;
  category: string;
  icon: string;
}

export interface ExperienceItem {
  period: string;
  title: string;
  company: string;
  description: string;
  active?: boolean;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  tags: string[];
  icon: string;
  variant?: 'featured' | 'vertical' | 'horizontal' | 'split' | 'minimal';
  gradient?: 'default' | 'alt' | 'surface' | 'secondary';
  linkLabel?: string;
}

export interface ContactMethod {
  platform: string;
  value: string;
  icon: string;
  href?: string;
  action?: 'copy' | 'qr' | 'link';
}
