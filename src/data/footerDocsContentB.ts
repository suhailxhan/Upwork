import { FooterDocPage } from './footerDocsTypes';

export const FOOTER_DOCS_B: FooterDocPage[] = [
  // ==================== COMPANY ====================
  {
    slug: 'about-us',
    title: 'About DevPort',
    shortTitle: 'About Us',
    category: 'company',
    categoryLabel: 'Company',
    summary:
      'DevPort connects ambitious product teams with verified full-stack engineers, architects, and designers through transparent workflows and protected milestone contracts.',
    lastUpdated: 'December 2026',
    readTime: '3 min read',
    highlights: [
      { label: 'Businesses served', value: '800,000+', note: 'Startups to enterprises' },
      { label: 'Global footprint', value: '180+ countries', note: 'Remote-first network' },
      { label: 'Core mission', value: 'Trusted work', note: 'Clarity over noise' }
    ],
    sections: [
      {
        id: 'mission',
        heading: 'Our mission',
        paragraphs: [
          'Building great software should not require months of agency markups, fragmented spreadsheets, or risky off-platform payment arrangements. DevPort exists to make high-trust technical collaboration fast, predictable, and equitable for both clients and independent professionals.',
          'Every workflow in the platform—from natural-language search and AI project scoping to escrow milestones and verified post-contract reviews—is designed to remove friction between scoped requirements and shipped production software.'
        ]
      },
      {
        id: 'principles',
        heading: 'Operating principles',
        bullets: [
          'Clarity first: Clean, structured job briefs and transparent hourly or fixed-price budgets eliminate wasted interviews.',
          'Verified credibility: Ratings, earnings, and Job Success Scores are tied exclusively to real completed contracts.',
          'Built-in protection: Neutral escrow and hourly verification protect both hiring budgets and developer compensation.',
          'Craft and accessibility: High-contrast typography, calm interfaces, and fast responsive workflows across every device.'
        ]
      }
    ],
    cta: {
      heading: 'Build your next project on DevPort',
      description: 'Whether you are hiring engineers or pursuing your next flagship contract, get started free.',
      primaryLabel: 'Explore Talent',
      primaryAction: 'explore-talent',
      secondaryLabel: 'Browse Jobs',
      secondaryAction: 'browse-jobs'
    }
  },
  {
    slug: 'leadership',
    title: 'Leadership Team',
    shortTitle: 'Leadership',
    category: 'company',
    categoryLabel: 'Company',
    summary:
      'Meet the product, engineering, marketplace trust, and operations leaders guiding DevPort’s global talent platform.',
    lastUpdated: 'December 2026',
    readTime: '3 min read',
    highlights: [
      { label: 'Operating model', value: 'Remote-first', note: 'Global leadership hubs' },
      { label: 'Advisory board', value: '6 leaders', note: 'SaaS, FinTech & Security' },
      { label: 'Focus', value: 'Long-term trust', note: 'Quality-first marketplace' }
    ],
    sections: [
      {
        id: 'executives',
        heading: 'Executive leadership',
        table: {
          headers: ['Name', 'Role', 'Focus Area'],
          rows: [
            ['Aarav Mehta', 'Chief Executive Officer', 'Company vision, enterprise strategy, and global marketplace trust'],
            ['Claire Lindholm', 'Chief Technology Officer', 'Platform architecture, Java/Spring services, AI scoping, and reliability'],
            ['Tomasz Kowalski', 'VP of Product & Design', 'DevPort Air design system, dual-audience UX, and workflow clarity'],
            ['Maya Patel', 'VP of Trust, Safety & Compliance', 'Payment escrow, fraud prevention, SOC 2 security, and dispute mediation'],
            ['Jordan Brooks', 'VP of Talent & Customer Success', 'Expert-Vetted screening, Business Plus advisory, and community programs']
          ]
        }
      },
      {
        id: 'governance',
        heading: 'How our teams operate',
        paragraphs: [
          'Our leadership team combines hands-on engineering rigor with deep marketplace economics. Every quarter we publish transparent roadmap priorities, benchmark reports, and platform reliability reviews.'
        ]
      }
    ],
    cta: {
      heading: 'Join us in shaping technical work',
      description: 'Explore open platform roles or connect with top specialists already building on DevPort.',
      primaryLabel: 'Explore Talent',
      primaryAction: 'explore-talent',
      secondaryLabel: 'Go Home',
      secondaryAction: 'home'
    }
  },
  {
    slug: 'careers',
    title: 'Careers at DevPort',
    shortTitle: 'Careers',
    category: 'company',
    categoryLabel: 'Company',
    summary:
      'Build the infrastructure powering independent software engineering worldwide. Remote-first teams, high ownership, and clear engineering standards.',
    lastUpdated: 'December 2026',
    readTime: '3 min read',
    highlights: [
      { label: 'Work setup', value: 'Remote-first', note: 'Async-friendly collaboration' },
      { label: 'Open roles', value: '4 teams', note: 'Eng, Product, Trust, Growth' },
      { label: 'Core stack', value: 'Java 21 + React', note: 'Spring Boot, TS, MySQL' }
    ],
    sections: [
      {
        id: 'open-roles',
        heading: 'Current focus openings',
        table: {
          headers: ['Role', 'Team', 'Location', 'Type'],
          rows: [
            ['Senior Java & Spring Boot Engineer', 'Core Marketplace API', 'Remote (Global)', 'Full-time'],
            ['Staff Frontend Engineer (React / TS)', 'Design Systems & Web', 'Remote (NA / EU)', 'Full-time'],
            ['Trust & Escrow Risk Analyst', 'Trust & Safety', 'Remote (Global)', 'Full-time'],
            ['Technical Product Designer', 'DevPort Air System', 'Remote (EU / APAC)', 'Full-time']
          ]
        }
      },
      {
        id: 'benefits',
        heading: 'How we support our team',
        bullets: [
          'Competitive cash compensation and equity ownership.',
          'Annual home-office, hardware, and continuous learning stipend.',
          'Flexible schedules with documented async communication norms.',
          'Comprehensive health coverage and generous paid time off.'
        ]
      }
    ],
    cta: {
      heading: 'Interested in contract engineering instead?',
      description: 'Browse immediate full-stack contracts open right now across the DevPort marketplace.',
      primaryLabel: 'Browse Jobs',
      primaryAction: 'browse-jobs'
    }
  },
  {
    slug: 'investor-relations',
    title: 'Investor Relations',
    shortTitle: 'Investor Relations',
    category: 'company',
    categoryLabel: 'Company',
    summary:
      'Key marketplace health metrics, strategic growth pillars, and reporting principles for DevPort stakeholders and partners.',
    lastUpdated: 'December 2026',
    readTime: '3 min read',
    highlights: [
      { label: 'Client retention', value: '78% repeat', note: 'Multi-project accounts' },
      { label: 'Gross satisfaction', value: '4.9 / 5', note: 'Verified contract score' },
      { label: 'Platform uptime', value: '99.98%', note: '2026 operational SLA' }
    ],
    sections: [
      {
        id: 'growth-pillars',
        heading: 'Strategic growth pillars',
        bullets: [
          'Higher-value technical contracts: Expanding share in enterprise Java 21, cloud infrastructure, and AI automation.',
          'Business Plus & Enterprise subscriptions: Recurring SaaS revenue layered alongside marketplace transaction fees.',
          'AI-assisted scoping efficiency: Shortening time-from-idea to funded milestone contract.',
          'Direct Contracts adoption: Enabling independent engineers to consolidate off-platform client billing inside DevPort.'
        ]
      },
      {
        id: 'reporting',
        heading: 'Financial transparency & reporting note',
        paragraphs: [
          'DevPort publishes quarterly platform metrics summaries covering contract completion velocity, repeat client retention, average milestone size, and dispute resolution turnaround.',
          'Note: Metrics shown on this reference documentation page represent illustrative platform benchmarks for the DevPort application demo.'
        ],
        callout: {
          title: 'Stakeholder inquiries',
          body: 'Press and institutional inquiries can be directed to ir@devport.example for scheduled briefings and downloadable annual summaries.',
          tone: 'info'
        }
      }
    ]
  },
  {
    slug: 'trust-safety-security',
    title: 'Trust, Safety & Security',
    shortTitle: 'Trust, Safety & Security',
    category: 'company',
    categoryLabel: 'Company',
    summary:
      'How DevPort protects user accounts, contract funds, intellectual property, and production APIs with defense-in-depth engineering controls.',
    lastUpdated: 'December 2026',
    readTime: '5 min read',
    highlights: [
      { label: 'Encryption in transit', value: 'TLS 1.3', note: 'Across web & API traffic' },
      { label: 'Encryption at rest', value: 'AES-256', note: 'Encrypted storage & backups' },
      { label: 'Security framework', value: 'SOC 2 Type II', note: 'Annual audit program' }
    ],
    sections: [
      {
        id: 'platform-security',
        heading: 'Technical security controls',
        bullets: [
          'All browser-to-server traffic enforces HTTPS with TLS 1.3 and strict security headers.',
          'Server-side validation sanitizes API inputs, enforces parameterized data queries, and guards against injection risks.',
          'Role-based access controls (RBAC) separate client hiring actions from freelancer proposal and profile management.',
          'Audit logs track contract state transitions, milestone approvals, and escrow releases.'
        ]
      },
      {
        id: 'fraud-prevention',
        heading: 'Account integrity & fraud prevention',
        bullets: [
          'Automated screening monitors new job postings and proposals for phishing, credential requests, and off-platform payment lures.',
          'Identity and billing verification are completed before releasing payouts or unlocking high-value enterprise roles.',
          'Users can flag suspicious activity immediately so Trust & Safety analysts can freeze risk activity while investigating.'
        ]
      },
      {
        id: 'disclosure',
        heading: 'Responsible vulnerability disclosure',
        paragraphs: [
          'If you discover a security issue in DevPort, please share reproducible steps with security@devport.example before public disclosure. We acknowledge reports within 24 hours and prioritize fixes by severity.'
        ]
      }
    ],
    cta: {
      heading: 'Learn how contracts stay protected',
      description: 'Review our escrow and payment protection policies covering both clients and freelancers.',
      primaryLabel: 'Explore Talent',
      primaryAction: 'explore-talent',
      secondaryLabel: 'Open Workspace',
      secondaryAction: 'workspace'
    }
  },
  {
    slug: 'future-of-work',
    title: 'The Future of Work',
    shortTitle: 'The Future of Work',
    category: 'company',
    categoryLabel: 'Company',
    summary:
      'DevPort’s research and perspective on hybrid engineering teams, AI-augmented scoping, skills-based hiring, and outcome-driven contracts.',
    lastUpdated: 'December 2026',
    readTime: '4 min read',
    highlights: [
      { label: 'Core shift', value: 'Skills-first', note: 'Outcomes over rigid resumes' },
      { label: 'AI leverage', value: 'Faster scoping', note: 'Human judgment on architecture' },
      { label: 'Team shape', value: 'Hybrid pods', note: 'Core FTE + specialist contractors' }
    ],
    sections: [
      {
        id: 'trends',
        heading: 'Three shifts defining modern software teams',
        steps: [
          {
            title: 'Hybrid core-plus-flex engineering pods',
            description:
              'High-performing teams pair a lean full-time product core with specialized external architects for migrations, AI pipelines, design system overhauls, and seasonal launch surges.'
          },
          {
            title: 'AI-accelerated project definition',
            description:
              'Structured AI scoping eliminates blank-page ambiguity—helping founders articulate milestones, skill mixes, and budgets in seconds while senior engineers validate feasibility.'
          },
          {
            title: 'Outcome-based milestone verification',
            description:
              'Rather than buying opaque retainers, modern buyers tie escrow releases to concrete artifacts: passing test suites, deployed API contracts, and measurable UX improvements.'
          }
        ]
      }
    ],
    cta: {
      heading: 'Experience skills-first hiring today',
      description: 'Scope a project in 60 seconds or connect directly with Top Rated Plus engineers.',
      primaryLabel: 'Try Project Scoping',
      primaryAction: 'home',
      secondaryLabel: 'Post a Job',
      secondaryAction: 'post-job'
    }
  },

  // ==================== LEGAL ====================
  {
    slug: 'terms-of-service',
    title: 'Terms of Service',
    shortTitle: 'Terms of Service',
    category: 'legal',
    categoryLabel: 'Legal',
    summary:
      'Platform rules, user responsibilities, service contract principles, intellectual property assignment, fee structure, and dispute procedures governing use of DevPort.',
    lastUpdated: 'December 2026',
    readTime: '6 min read',
    highlights: [
      { label: 'Effective date', value: 'Jan 1, 2026', note: 'Applies to all accounts' },
      { label: 'IP ownership', value: 'Client upon pay', note: 'For paid custom deliverables' },
      { label: 'Jurisdiction', value: 'Standard MSA', note: 'Mediation before arbitration' }
    ],
    sections: [
      {
        id: 'acceptance',
        heading: '1. Acceptance of terms & account eligibility',
        paragraphs: [
          'By accessing or using DevPort, you agree to comply with these Terms of Service and all applicable laws. You must provide accurate registration details, safeguard your account credentials, and maintain an active role designation (Client or Freelancer).'
        ]
      },
      {
        id: 'service-contracts',
        heading: '2. Marketplace service contracts',
        bullets: [
          'Service contracts are formed directly between the Client and the Freelancer; DevPort provides the workspace, escrow infrastructure, and payment facilitation.',
          'All scope definitions, hourly caps, milestone amounts, and acceptance criteria must be documented in writing prior to work start.',
          'Users agree not to circumvent the platform to avoid applicable service fees on relationships initiated through DevPort.'
        ]
      },
      {
        id: 'fees-ip',
        heading: '3. Fees, taxes & intellectual property',
        bullets: [
          'Posting jobs on the Basic tier is free. Standard marketplace service fees apply only when invoices or milestones are settled.',
          'Each user is responsible for calculating and remitting taxes applicable to their jurisdiction.',
          'Unless otherwise specified in a signed custom MSA, full ownership of custom deliverables transfers to the Client once full payment for that milestone clears.'
        ]
      },
      {
        id: 'disputes',
        heading: '4. Dispute resolution & acceptable use',
        paragraphs: [
          'Users may not submit malicious code, infringe third-party intellectual property, harass other members, or upload fraudulent credentials. When contract disagreements arise, both parties agree to pursue good-faith communication and DevPort milestone mediation before initiating external legal claims.'
        ]
      }
    ]
  },
  {
    slug: 'privacy-policy',
    title: 'Privacy Policy',
    shortTitle: 'Privacy Policy',
    category: 'legal',
    categoryLabel: 'Legal',
    summary:
      'Clear explanation of what personal information DevPort collects, why it is processed, how it is protected, and how users can access, export, or delete their data.',
    lastUpdated: 'December 2026',
    readTime: '5 min read',
    highlights: [
      { label: 'Data selling', value: 'Never', note: 'No third-party ad sales' },
      { label: 'Encryption', value: 'TLS + AES-256', note: 'Transit and at rest' },
      { label: 'User rights', value: 'Export & Delete', note: 'Self-service requests' }
    ],
    sections: [
      {
        id: 'data-collected',
        heading: '1. Information we collect',
        bullets: [
          'Account profile details: name, email address, role (Client or Freelancer), location, title, and profile photo.',
          'Marketplace activity: job briefs, proposals, bids, reviews, project scoping inputs, and workspace interactions.',
          'Technical diagnostics: browser type, session telemetry required for reliability, and essential security cookies.'
        ]
      },
      {
        id: 'how-used',
        heading: '2. How we use information',
        bullets: [
          'Operate core marketplace matching, search filtering, proposal submission, and review verification.',
          'Protect platform integrity by detecting fraud, spam, and unauthorized access attempts.',
          'Send transactional notifications related to your jobs, proposals, and account updates.'
        ]
      },
      {
        id: 'data-rights',
        heading: '3. Retention & your privacy choices',
        paragraphs: [
          'We retain personal data only as long as necessary to provide marketplace services and meet legal or accounting requirements. You may request a copy, correction, or deletion of your account data at any time by contacting privacy@devport.example.'
        ]
      }
    ]
  },
  {
    slug: 'ca-notice',
    title: 'California Privacy Notice (CCPA / CPRA)',
    shortTitle: 'CA Notice',
    category: 'legal',
    categoryLabel: 'Legal',
    summary:
      'Supplemental privacy disclosures for California residents outlining categories of personal information collected, retention principles, and statutory CPRA rights.',
    lastUpdated: 'December 2026',
    readTime: '4 min read',
    highlights: [
      { label: 'Cross-context ads', value: 'Opt-out honored', note: 'GPC signals supported' },
      { label: 'Response window', value: '45 days', note: 'Verified CPRA requests' },
      { label: 'Non-discrimination', value: 'Guaranteed', note: 'Equal access to service' }
    ],
    sections: [
      {
        id: 'categories',
        heading: 'Categories of personal information collected',
        table: {
          headers: ['Category', 'Examples', 'Business Purpose'],
          rows: [
            ['Identifiers', 'Name, email, account ID', 'Account creation & authentication'],
            ['Professional Info', 'Title, skills, portfolio case studies', 'Talent search & matching'],
            ['Commercial Records', 'Proposals, bids, milestone amounts', 'Contract fulfillment & billing'],
            ['Internet Activity', 'Search queries & UI interactions', 'Performance & fraud protection']
          ]
        }
      },
      {
        id: 'cpra-rights',
        heading: 'Your California privacy rights',
        bullets: [
          'Right to Know: Request disclosure of specific categories and pieces of personal information collected.',
          'Right to Delete & Correct: Request deletion of eligible records or correction of inaccurate profile information.',
          'Right to Opt-Out: DevPort does not sell personal data; we honor Global Privacy Control (GPC) browser headers automatically.',
          'Right to Non-Discrimination: Exercising any privacy right will never degrade your marketplace access, pricing, or visibility.'
        ]
      }
    ]
  },
  {
    slug: 'accessibility',
    title: 'Accessibility Statement',
    shortTitle: 'Accessibility',
    category: 'legal',
    categoryLabel: 'Legal',
    summary:
      'DevPort’s commitment to building an inclusive, keyboard-navigable, WCAG 2.1 AA-aligned marketplace usable by every client and freelancer.',
    lastUpdated: 'December 2026',
    readTime: '3 min read',
    highlights: [
      { label: 'Target standard', value: 'WCAG 2.1 AA', note: 'Continuous auditing' },
      { label: 'Contrast ratio', value: '≥ 4.5 : 1', note: 'Body & interactive labels' },
      { label: 'Input support', value: 'Keyboard & Screen', note: 'Semantic landmarks & ARIA' }
    ],
    sections: [
      {
        id: 'standards',
        heading: 'Accessibility practices built into DevPort',
        bullets: [
          'Semantic HTML landmarks (`header`, `nav`, `main`, `footer`) and logical heading hierarchy on every view.',
          'High-contrast color tokens (`#001E00` primary ink on white and `#F2F7F2` lime tint, `#FFFFFF` on `#13544E` forest hero).',
          'Visible keyboard focus states and descriptive `aria-label` / `aria-expanded` attributes on interactive navigation and modals.',
          'Responsive layouts verified across desktop (1440px) and mobile viewports with generous tap targets.'
        ]
      },
      {
        id: 'feedback',
        heading: 'Reporting an accessibility barrier',
        paragraphs: [
          'We continuously test and improve DevPort with assistive technology users. If you encounter a barrier while searching talent, submitting a proposal, or reading documentation, please email accessibility@devport.example with the page URL and browser details so our team can resolve it promptly.'
        ]
      }
    ],
    cta: {
      heading: 'Return to DevPort',
      description: 'Jump back to the marketplace home page, job board, or workspace dashboard.',
      primaryLabel: 'Go Home',
      primaryAction: 'home',
      secondaryLabel: 'Browse Jobs',
      secondaryAction: 'browse-jobs'
    }
  }
];
