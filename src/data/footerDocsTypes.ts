export type DocCategory = 'clients' | 'talent' | 'resources' | 'company' | 'legal';

export type DocActionType = 'post-job' | 'browse-jobs' | 'explore-talent' | 'workspace' | 'home';

export interface DocHighlight {
  label: string;
  value: string;
  note?: string;
}

export interface DocTable {
  headers: string[];
  rows: string[][];
}

export interface DocStep {
  title: string;
  description: string;
}

export interface DocFaq {
  question: string;
  answer: string;
}

export interface DocSection {
  id: string;
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
  steps?: DocStep[];
  table?: DocTable;
  callout?: {
    title: string;
    body: string;
    tone?: 'info' | 'highlight' | 'caution';
  };
  faqs?: DocFaq[];
}

export interface FooterDocPage {
  slug: string;
  title: string;
  shortTitle: string;
  category: DocCategory;
  categoryLabel: string;
  summary: string;
  lastUpdated: string;
  readTime: string;
  highlights?: DocHighlight[];
  sections: DocSection[];
  cta?: {
    heading: string;
    description: string;
    primaryLabel: string;
    primaryAction: DocActionType;
    secondaryLabel?: string;
    secondaryAction?: DocActionType;
  };
}

export interface FooterGroupConfig {
  id: DocCategory;
  title: string;
  links: { label: string; slug: string }[];
}

export const FOOTER_GROUPS: FooterGroupConfig[] = [
  {
    id: 'clients',
    title: 'For Clients',
    links: [
      { label: 'How to hire', slug: 'how-to-hire' },
      { label: 'Talent Marketplace', slug: 'talent-marketplace' },
      { label: 'AI Project Scoping', slug: 'ai-project-scoping' },
      { label: 'Business Plus Tier', slug: 'business-plus' },
      { label: 'Enterprise Solutions', slug: 'enterprise-solutions' },
      { label: 'Direct Contracts & Escrow', slug: 'direct-contracts-escrow' }
    ]
  },
  {
    id: 'talent',
    title: 'For Talent',
    links: [
      { label: 'How to find work', slug: 'how-to-find-work' },
      { label: 'Direct Contracts', slug: 'direct-contracts' },
      { label: 'Browse Full-Stack Jobs', slug: 'browse-full-stack-jobs' },
      { label: 'Java & Spring Boot Work', slug: 'java-spring-boot-work' },
      { label: 'Payment Protection', slug: 'payment-protection' },
      { label: 'DevPort Academy', slug: 'devport-academy' }
    ]
  },
  {
    id: 'resources',
    title: 'Resources',
    links: [
      { label: 'Help & Support', slug: 'help-support' },
      { label: 'Success Stories', slug: 'success-stories' },
      { label: 'DevPort Reviews', slug: 'devport-reviews' },
      { label: 'Engineering Benchmarks', slug: 'engineering-benchmarks' },
      { label: 'Community Forum', slug: 'community-forum' },
      { label: 'Tech Blog', slug: 'tech-blog' }
    ]
  },
  {
    id: 'company',
    title: 'Company',
    links: [
      { label: 'About Us', slug: 'about-us' },
      { label: 'Leadership', slug: 'leadership' },
      { label: 'Careers', slug: 'careers' },
      { label: 'Investor Relations', slug: 'investor-relations' },
      { label: 'Trust, Safety & Security', slug: 'trust-safety-security' },
      { label: 'The Future of Work', slug: 'future-of-work' }
    ]
  }
];

export const LEGAL_LINKS: { label: string; slug: string }[] = [
  { label: 'Terms of Service', slug: 'terms-of-service' },
  { label: 'Privacy Policy', slug: 'privacy-policy' },
  { label: 'CA Notice', slug: 'ca-notice' },
  { label: 'Accessibility', slug: 'accessibility' }
];
