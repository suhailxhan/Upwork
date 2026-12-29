import { FooterDocPage } from './footerDocsTypes';

export const FOOTER_DOCS_A: FooterDocPage[] = [
  // ==================== FOR CLIENTS ====================
  {
    slug: 'how-to-hire',
    title: 'How to Hire on DevPort',
    shortTitle: 'How to hire',
    category: 'clients',
    categoryLabel: 'For Clients',
    summary:
      'A step-by-step guide to scoping engineering work, reviewing vetted proposals, and launching protected milestone contracts in under 48 hours.',
    lastUpdated: 'December 2026',
    readTime: '4 min read',
    highlights: [
      { label: 'Avg. time to first proposal', value: '3.2 hrs', note: 'Across Development & IT' },
      { label: 'Job posting fee', value: '$0', note: 'Unlimited free posts' },
      { label: 'Standard client fee', value: '5%', note: 'Charged only on paid milestones' }
    ],
    sections: [
      {
        id: 'overview',
        heading: 'The 4-step hiring lifecycle',
        paragraphs: [
          'DevPort streamlines technical hiring by connecting you directly with pre-vetted full-stack engineers, Java 21 & Spring Boot architects, cloud specialists, and product designers. You remain in full control of scope, budget, and contract approvals from day one.'
        ],
        steps: [
          {
            title: 'Define scope and post for free',
            description:
              'Use the Post a Job form or the AI Project Scoping quiz to capture core deliverables, required stack (such as Java 21, React, MySQL, or AWS), timeline, and hourly or fixed-price budget.'
          },
          {
            title: 'Compare qualified proposals',
            description:
              'Review incoming proposals alongside verified Job Success Scores, historical client feedback, hourly rates, and real project case studies.'
          },
          {
            title: 'Interview and align on milestones',
            description:
              'Confirm architecture expectations, git workflow, code review cadence, and acceptance criteria before extending an offer.'
          },
          {
            title: 'Fund escrow and approve deliveries',
            description:
              'Release fixed-price milestones only once deliverables pass verification, or track weekly hours under DevPort Hourly Payment Protection.'
          }
        ]
      },
      {
        id: 'writing-brief',
        heading: 'Writing a brief that attracts senior talent',
        bullets: [
          'State the business outcome first (for example, migrating a legacy monolith to Spring Boot 3 microservices).',
          'List explicit acceptance criteria for Milestone 1, including test coverage and API documentation expectations.',
          'Specify time-zone overlap preferences, team size, and repository/CI tooling upfront.',
          'Include a realistic budget band so Expert-Vetted and Top Rated Plus professionals can self-select quickly.'
        ],
        callout: {
          title: 'Tip: Start with a paid discovery sprint',
          body: 'For large architectures over $10,000, hire your top candidate for a 1-week technical specification sprint before committing to full implementation milestones.',
          tone: 'highlight'
        }
      },
      {
        id: 'faqs',
        heading: 'Frequently asked questions',
        faqs: [
          {
            question: 'Do I pay anything before hiring?',
            answer:
              'No. Creating an account, posting unlimited jobs, scoping projects, and interviewing candidates are all completely free on the Basic plan.'
          },
          {
            question: 'Can I switch between hourly and fixed-price contracts?',
            answer:
              'Yes. You can begin with a fixed-price discovery phase and convert to an ongoing hourly retainer once the technical roadmap is locked.'
          },
          {
            question: 'Who owns the source code and intellectual property?',
            answer:
              'Upon full payment of the corresponding milestone or invoice, 100% of custom work product and IP rights transfer to the client under the DevPort Service Contract Terms.'
          }
        ]
      }
    ],
    cta: {
      heading: 'Ready to post your next engineering brief?',
      description: 'Publish a job in under two minutes and start reviewing vetted proposals today.',
      primaryLabel: 'Post a Job',
      primaryAction: 'post-job',
      secondaryLabel: 'Explore Talent',
      secondaryAction: 'explore-talent'
    }
  },
  {
    slug: 'talent-marketplace',
    title: 'DevPort Talent Marketplace',
    shortTitle: 'Talent Marketplace',
    category: 'clients',
    categoryLabel: 'For Clients',
    summary:
      'Discover how DevPort organizes, vets, and matches specialized software engineering, AI automation, design, and analytics professionals.',
    lastUpdated: 'December 2026',
    readTime: '4 min read',
    highlights: [
      { label: 'Core categories', value: '6', note: 'Dev, AI, Design, Marketing, Data, Content' },
      { label: 'Vetted talent badges', value: '4 tiers', note: 'Rising Talent to Expert-Vetted' },
      { label: 'Avg. client rating', value: '4.9 / 5', note: 'Across 12,400+ completed reviews' }
    ],
    sections: [
      {
        id: 'categories',
        heading: 'Specialized marketplace categories',
        paragraphs: [
          'Rather than presenting an undifferentiated pool of generalists, DevPort indexes talent by technical domain, verified production experience, and delivery track record.'
        ],
        table: {
          headers: ['Category', 'Primary Specialties', 'Typical Engagement'],
          rows: [
            ['Development & IT', 'Java 21, Spring Boot 3, React, TypeScript, MySQL, Cloud', 'Hourly or milestone sprints'],
            ['AI & Automation', 'LLM pipelines, RAG systems, workflow agents, LangChain', 'Fixed-price MVP or retainer'],
            ['Design & Creative', 'Design systems, Figma tokens, SaaS dashboards, UX research', 'Hourly or phase-based'],
            ['Data & Analytics', 'SQL optimization, ETL pipelines, BI dashboards, forecasting', 'Fixed-price audit or retainer'],
            ['Marketing', 'Technical SEO, developer growth, product launch strategy', 'Monthly retainer'],
            ['Writing & Content', 'API documentation, architecture guides, engineering blogs', 'Per-deliverable or hourly']
          ]
        }
      },
      {
        id: 'badges',
        heading: 'Understanding talent verification badges',
        bullets: [
          'Rising Talent: Early-career or newly onboarded professionals demonstrating strong portfolios and verified identity.',
          'Top Rated: Consistent 90%+ Job Success Score, on-time delivery, and strong client satisfaction over sustained contracts.',
          'Top Rated Plus: Proven track record delivering large-scale, multi-quarter contracts with $100k+ verified platform earnings.',
          'Expert-Vetted: Top 1% practitioners screened through live technical architecture reviews and domain-specific interviews.'
        ]
      }
    ],
    cta: {
      heading: 'Browse verified specialists by stack',
      description: 'Filter professionals by category, badge tier, hourly rate, and specific frameworks.',
      primaryLabel: 'Explore Talent',
      primaryAction: 'explore-talent',
      secondaryLabel: 'Post a Job',
      secondaryAction: 'post-job'
    }
  },
  {
    slug: 'ai-project-scoping',
    title: 'AI Project Scoping Guide',
    shortTitle: 'AI Project Scoping',
    category: 'clients',
    categoryLabel: 'For Clients',
    summary:
      'Turn a rough product idea into a concrete engineering brief with recommended skills, budget bands, timeline estimates, and matched talent in 60 seconds.',
    lastUpdated: 'December 2026',
    readTime: '3 min read',
    highlights: [
      { label: 'Questions required', value: '3', note: 'Goal, budget/timeline, stack' },
      { label: 'Brief prep time', value: '< 60s', note: 'Pre-fills the Post a Job modal' },
      { label: 'Cost to use', value: 'Free', note: 'Included for all clients' }
    ],
    sections: [
      {
        id: 'how-scoping-works',
        heading: 'How DevPort scoping works',
        paragraphs: [
          'The scoping workflow asks three structured questions covering your primary objective, target delivery horizon, and preferred technology stack. Based on your selections, the platform generates a tailored recommendation containing:'
        ],
        bullets: [
          'A clear, market-ready project title designed to attract specialists.',
          'An executive summary outlining core architecture and delivery expectations.',
          'Recommended skill tags mapped directly to the DevPort talent directory.',
          'Estimated budget range and suggested delivery duration based on comparable projects.',
          'A live shortlist of matching freelancers ready to review your brief.'
        ]
      },
      {
        id: 'best-practices',
        heading: 'Refining your generated scope',
        steps: [
          {
            title: 'Validate compliance and data constraints',
            description: 'Add any SOC 2, GDPR, HIPAA, or internal VPC access requirements before publishing the brief.'
          },
          {
            title: 'Break into 2 to 4 concrete milestones',
            description: 'Structure payment checkpoints around tangible outputs such as database schema, REST API suite, UI integration, and deployment.'
          },
          {
            title: 'Launch straight into job posting',
            description: 'Click "Post this Scoped Job" to transfer every generated field into the Post a Job form with zero retyping.'
          }
        ]
      }
    ],
    cta: {
      heading: 'Try AI Project Scoping now',
      description: 'Answer three quick questions on the home page to generate a ready-to-post engineering brief.',
      primaryLabel: 'Go to Scoping Tool',
      primaryAction: 'home',
      secondaryLabel: 'Post a Job Directly',
      secondaryAction: 'post-job'
    }
  },
  {
    slug: 'business-plus',
    title: 'Business Plus Tier Documentation',
    shortTitle: 'Business Plus Tier',
    category: 'clients',
    categoryLabel: 'For Clients',
    summary:
      'High-touch hiring for growing engineering teams with 24-hour curated shortlists, consolidated invoicing, and dedicated staffing advisors.',
    lastUpdated: 'December 2026',
    readTime: '4 min read',
    highlights: [
      { label: 'Monthly subscription', value: '$49 / mo', note: 'Includes 30-day free trial' },
      { label: 'Shortlist turnaround', value: '24 hrs', note: 'Pre-vetted candidates' },
      { label: 'Support SLA', value: '24 / 7', note: 'Priority technical support' }
    ],
    sections: [
      {
        id: 'plan-comparison',
        heading: 'Basic vs. Business Plus comparison',
        table: {
          headers: ['Capability', 'Basic ($0 / mo)', 'Business Plus ($49 / mo)'],
          rows: [
            ['Unlimited free job postings', 'Included', 'Included'],
            ['Global talent directory access', 'Included', 'Included'],
            ['Milestone escrow & payment protection', 'Included', 'Included'],
            ['Curated 24-hour talent shortlists', 'Not included', 'Included'],
            ['Guaranteed Top Rated Plus & Expert-Vetted access', 'Standard search', 'Priority matching'],
            ['Dedicated account & hiring advisor', 'Not included', 'Included'],
            ['Consolidated monthly invoicing', 'Per-contract invoices', 'Single monthly invoice'],
            ['Team workspaces with role permissions', 'Single seat', 'Multi-seat RBAC'],
            ['Customer support', 'Standard queue', 'Priority 24/7 support']
          ]
        }
      },
      {
        id: 'when-to-upgrade',
        heading: 'When teams upgrade to Business Plus',
        bullets: [
          'Hiring multiple senior engineers or designers concurrently for a product launch.',
          'Finance requires a single consolidated invoice with purchase order codes and approval workflows.',
          'Engineering managers want vetted shortlists delivered within one business day without manual resume screening.'
        ],
        callout: {
          title: 'Flexible billing',
          body: 'You can start with a 30-day free trial and cancel or downgrade to Basic at any time without losing contract history or workspace files.',
          tone: 'info'
        }
      }
    ],
    cta: {
      heading: 'Accelerate your next hire',
      description: 'Post a job with Business Plus priority matching or manage active hires in your workspace.',
      primaryLabel: 'Post a Job',
      primaryAction: 'post-job',
      secondaryLabel: 'Open Workspace',
      secondaryAction: 'workspace'
    }
  },
  {
    slug: 'enterprise-solutions',
    title: 'Enterprise Solutions',
    shortTitle: 'Enterprise Solutions',
    category: 'clients',
    categoryLabel: 'For Clients',
    summary:
      'Custom governance, worker classification compliance, SSO/SCIM integration, and dedicated account teams for large organizations scaling global engineering.',
    lastUpdated: 'December 2026',
    readTime: '5 min read',
    highlights: [
      { label: 'Compliance review', value: 'SOC 2 Type II', note: 'Annual independent audit' },
      { label: 'Identity & access', value: 'SSO / SAML', note: 'With SCIM provisioning' },
      { label: 'Billing flexibility', value: 'Net 30 / 60', note: 'Custom PO & MSA terms' }
    ],
    sections: [
      {
        id: 'governance',
        heading: 'Enterprise governance & compliance',
        paragraphs: [
          'DevPort Enterprise aligns external engineering talent programs with corporate procurement, legal, and InfoSec requirements. Every engagement can run under a Master Services Agreement (MSA) tailored to your organization.'
        ],
        bullets: [
          'Automated worker classification assessment and Indemnification support across key jurisdictions.',
          'Mandatory NDA, IP assignment, and background check verification before repo access.',
          'Private Talent Clouds allowing approved departments to re-engage vetted alumni contractors immediately.',
          'Spend analytics broken down by cost center, department, skill stack, and project milestone.'
        ]
      },
      {
        id: 'onboarding-rollout',
        heading: 'Typical 30-day enterprise rollout',
        steps: [
          {
            title: 'Week 1: Legal, InfoSec & MSA alignment',
            description: 'Configure SAML 2.0 SSO, custom contract clauses, NDA templates, and payment terms.'
          },
          {
            title: 'Week 2: Talent cloud & hiring manager training',
            description: 'Import pre-approved vendors or curate your initial private bench of Java, React, and AI specialists.'
          },
          {
            title: 'Weeks 3–4: First cohort onboarding & reporting',
            description: 'Launch live requisitions with weekly SLA reviews covering fill rate, cycle time, and milestone velocity.'
          }
        ]
      }
    ],
    cta: {
      heading: 'Build your Private Talent Cloud',
      description: 'Review security posture or launch a pilot role directly inside DevPort.',
      primaryLabel: 'Post a Pilot Role',
      primaryAction: 'post-job',
      secondaryLabel: 'Open Workspace',
      secondaryAction: 'workspace'
    }
  },
  {
    slug: 'direct-contracts-escrow',
    title: 'Direct Contracts & Escrow',
    shortTitle: 'Direct Contracts & Escrow',
    category: 'clients',
    categoryLabel: 'For Clients',
    summary:
      'Protect every fixed-price milestone and off-platform contractor engagement with neutral escrow holding, clear acceptance checkpoints, and structured dispute resolution.',
    lastUpdated: 'December 2026',
    readTime: '4 min read',
    highlights: [
      { label: 'Escrow protection', value: '100%', note: 'Funded prior to work start' },
      { label: 'Auto-review window', value: '14 days', note: 'To verify submitted deliverables' },
      { label: 'Dispute mediation', value: 'Neutral', note: 'Dedicated case specialists' }
    ],
    sections: [
      {
        id: 'how-escrow-works',
        heading: 'How milestone escrow protects both sides',
        steps: [
          {
            title: 'Client funds the milestone',
            description:
              'Before development begins, the agreed milestone amount is deposited into a dedicated escrow account—confirming funds are committed without releasing them prematurely.'
          },
          {
            title: 'Freelancer submits deliverable',
            description:
              'When work is complete, the contractor uploads deliverables, pull request references, and documentation for review.'
          },
          {
            title: 'Verification and release',
            description:
              'The client has 14 calendar days to approve and release funds, or request targeted revisions aligned with the original acceptance criteria.'
          },
          {
            title: 'Structured dispute support',
            description:
              'If deliverables diverge from written milestones, either party may open a mediation case reviewed against contract terms, code commits, and workspace messages.'
          }
        ]
      },
      {
        id: 'best-practices',
        heading: 'Structuring safe milestone schedules',
        bullets: [
          'Keep individual milestones between 1 and 3 weeks so progress stays transparent and feedback cycles stay short.',
          'Link each milestone to an objective verification event (passing test suite, deployed staging URL, or signed Figma handoff).',
          'Never request work outside the funded active milestone to avoid scope ambiguity.'
        ]
      }
    ],
    cta: {
      heading: 'Launch a protected milestone contract',
      description: 'Post a fixed-price or hourly project with escrow built into every milestone.',
      primaryLabel: 'Post a Job',
      primaryAction: 'post-job',
      secondaryLabel: 'Open Workspace',
      secondaryAction: 'workspace'
    }
  },

  // ==================== FOR TALENT ====================
  {
    slug: 'how-to-find-work',
    title: 'How to Find Work on DevPort',
    shortTitle: 'How to find work',
    category: 'talent',
    categoryLabel: 'For Talent',
    summary:
      'Build a high-converting engineering profile, target the right contracts, write focused proposals, and earn long-term enterprise retainers.',
    lastUpdated: 'December 2026',
    readTime: '4 min read',
    highlights: [
      { label: 'Active open roles', value: 'Live board', note: 'Filter by stack & budget' },
      { label: 'Proposal win factor', value: '3× higher', note: 'With tailored case studies' },
      { label: 'Payment cadence', value: 'Weekly / Milestone', note: 'Protected direct payout' }
    ],
    sections: [
      {
        id: 'profile-playbook',
        heading: 'Building a standout profile',
        steps: [
          {
            title: 'Lead with outcomes and stack specificity',
            description:
              'Replace generic titles like "Developer" with focused positioning such as "Principal Java 21 & React Full-Stack Architect".'
          },
          {
            title: 'Show verified case studies',
            description:
              'Document the client challenge, architectural approach, measurable impact (latency reduced, conversion improved, uptime achieved), and delivery year.'
          },
          {
            title: 'Keep availability accurate',
            description:
              'Indicate full-time, part-time, or under 30 hrs/week capacity so hiring managers can plan sprints realistically.'
          }
        ]
      },
      {
        id: 'proposal-tips',
        heading: 'Writing proposals clients answer',
        bullets: [
          'Open your first two sentences by addressing the exact technical bottleneck described in the job brief.',
          'Outline a concise 3-step technical plan with realistic milestone durations.',
          'Reference one directly relevant past delivery rather than pasting a long generic biography.',
          'Ask one sharp clarifying question that demonstrates domain mastery.'
        ]
      }
    ],
    cta: {
      heading: 'Find your next contract today',
      description: 'Browse verified hourly and fixed-price engineering roles and submit tailored proposals.',
      primaryLabel: 'Browse Jobs',
      primaryAction: 'browse-jobs',
      secondaryLabel: 'Open Workspace',
      secondaryAction: 'workspace'
    }
  },
  {
    slug: 'direct-contracts',
    title: 'Direct Contracts for Freelancers',
    shortTitle: 'Direct Contracts',
    category: 'talent',
    categoryLabel: 'For Talent',
    summary:
      'Bring your existing off-platform clients onto DevPort to automate invoicing, lock in milestone escrow protection, and consolidate earnings history.',
    lastUpdated: 'December 2026',
    readTime: '3 min read',
    highlights: [
      { label: 'Platform fee', value: 'Low flat rate', note: 'No marketplace sourcing fee' },
      { label: 'Contract types', value: 'Fixed & Hourly', note: 'Customizable milestones' },
      { label: 'Client account needed', value: 'No', note: 'Invite by email' }
    ],
    sections: [
      {
        id: 'why-direct',
        heading: 'Why independent engineers use Direct Contracts',
        bullets: [
          'Send a professional contract and escrow funding link in minutes without lengthy onboarding.',
          'Guarantee funds are secured before shipping your first commit or design deliverable.',
          'Receive automated tax-ready invoices and consolidated annual earnings statements.',
          'Optional dispute mediation backed by neutral documentation review.'
        ]
      },
      {
        id: 'steps',
        heading: 'Creating a Direct Contract',
        steps: [
          {
            title: 'Draft terms and deliverables',
            description: 'Enter the client email, contract title, milestone schedule or hourly rate, and project description.'
          },
          {
            title: 'Client reviews and funds escrow',
            description: 'Your client approves terms and funds Milestone 1 via card, ACH, or wire transfer.'
          },
          {
            title: 'Deliver and withdraw securely',
            description: 'Upon milestone approval, funds clear directly to your connected bank account.'
          }
        ]
      }
    ],
    cta: {
      heading: 'Manage proposals and active contracts',
      description: 'Review your workspace dashboard to track active bids and client engagements.',
      primaryLabel: 'Open Workspace',
      primaryAction: 'workspace',
      secondaryLabel: 'Browse Jobs',
      secondaryAction: 'browse-jobs'
    }
  },
  {
    slug: 'browse-full-stack-jobs',
    title: 'Browse Full-Stack Jobs Guide',
    shortTitle: 'Browse Full-Stack Jobs',
    category: 'talent',
    categoryLabel: 'For Talent',
    summary:
      'How to filter, evaluate, and win high-value full-stack contracts spanning React, TypeScript, Spring Boot, Node.js, and cloud infrastructure.',
    lastUpdated: 'December 2026',
    readTime: '3 min read',
    highlights: [
      { label: 'Budget models', value: 'Hourly & Fixed', note: 'Transparent rate ranges' },
      { label: 'Experience tiers', value: '3 levels', note: 'Entry, Intermediate, Expert' },
      { label: 'Client verification', value: 'Visible', note: 'History & spend shown' }
    ],
    sections: [
      {
        id: 'filtering',
        heading: 'Using job board filters effectively',
        bullets: [
          'Keyword search: Filter by exact stack tags like Spring Boot, React, Tailwind CSS, Kafka, or MySQL.',
          'Category filter: Focus on Development & IT, AI & Automation, Design & Creative, or Data & Analytics.',
          'Budget type: Separate long-term hourly retainers from tightly scoped fixed-price MVPs.',
          'Experience level: Prioritize roles matching your seniority band for higher interview conversion.'
        ]
      },
      {
        id: 'evaluating-clients',
        heading: 'Evaluating client quality before applying',
        bullets: [
          'Look for payment-verified badges and clear historical platform spend.',
          'Favor briefs with explicit technical deliverables, timelines, and repository expectations.',
          'Check proposal volume—submitting early with a crisp implementation plan improves visibility.'
        ]
      }
    ],
    cta: {
      heading: 'Explore open full-stack contracts',
      description: 'Jump straight into the live job board and apply with your tailored bid.',
      primaryLabel: 'Browse Jobs',
      primaryAction: 'browse-jobs'
    }
  },
  {
    slug: 'java-spring-boot-work',
    title: 'Java & Spring Boot Work Hub',
    shortTitle: 'Java & Spring Boot Work',
    category: 'talent',
    categoryLabel: 'For Talent',
    summary:
      'Market demand, recommended architecture patterns, and core skill expectations for enterprise Java 21, Spring Boot 3, JPA/Hibernate, and MySQL contracts.',
    lastUpdated: 'December 2026',
    readTime: '4 min read',
    highlights: [
      { label: 'Median senior rate', value: '$80 – $125/hr', note: 'Enterprise & FinTech roles' },
      { label: 'High-demand stack', value: 'Java 21 + Boot 3', note: 'Paired with React / TS' },
      { label: 'Top hiring sectors', value: 'FinTech & SaaS', note: 'Microservices & modernization' }
    ],
    sections: [
      {
        id: 'in-demand-skills',
        heading: 'Most requested Java ecosystem capabilities',
        table: {
          headers: ['Layer', 'Core Technologies', 'Common Project Needs'],
          rows: [
            ['Runtime & Framework', 'Java 21 (Virtual Threads), Spring Boot 3.2+', 'Legacy migration, REST API architecture'],
            ['Data & Persistence', 'Spring Data JPA, Hibernate, MySQL 8, PostgreSQL', 'Schema design, query tuning, transactions'],
            ['Security', 'Spring Security 6, OAuth 2.0, JWT, RBAC', 'Zero-trust endpoints, SSO integration'],
            ['Distributed Systems', 'Spring Cloud, Kafka, Redis, Docker, Kubernetes', 'Event-driven billing, high-throughput queues'],
            ['Frontend Pairing', 'React 19, TypeScript, Tailwind CSS', 'End-to-end delivery of admin & client portals']
          ]
        }
      },
      {
        id: 'win-contracts',
        heading: 'Standing out on Spring Boot contracts',
        bullets: [
          'Highlight experience migrating Java 8/11 workloads to Java 21 and Spring Boot 3 with zero downtime.',
          'Mention automated integration testing strategies using JUnit 5, Mockito, and Testcontainers.',
          'Share metrics on p95 API latency reduction, connection pool tuning, or database index optimization.'
        ]
      }
    ],
    cta: {
      heading: 'View Java & Spring Boot openings',
      description: 'Filter open backend and full-stack roles requiring Java 21 and Spring Boot expertise.',
      primaryLabel: 'Browse Jobs',
      primaryAction: 'browse-jobs',
      secondaryLabel: 'Explore Talent',
      secondaryAction: 'explore-talent'
    }
  },
  {
    slug: 'payment-protection',
    title: 'Payment Protection Policy',
    shortTitle: 'Payment Protection',
    category: 'talent',
    categoryLabel: 'For Talent',
    summary:
      'Comprehensive safeguard covering both fixed-price milestone escrow and verified hourly contracts so freelancers get paid reliably for approved work.',
    lastUpdated: 'December 2026',
    readTime: '4 min read',
    highlights: [
      { label: 'Hourly protection', value: 'Verified hrs', note: 'Tracked against active contract' },
      { label: 'Fixed-price protection', value: 'Escrow-backed', note: 'Funded prior to delivery' },
      { label: 'Payout methods', value: 'ACH / Wire / Card', note: 'Multi-currency supported' }
    ],
    sections: [
      {
        id: 'hourly-protection',
        heading: 'Hourly Payment Protection requirements',
        bullets: [
          'Work begins only after the contract offer is accepted and active.',
          'Logged time stays within the weekly hour limit authorized by the client.',
          'Clear work memos accurately describe the feature, ticket, or pull request completed.',
          'Client has a verified billing method on file throughout the billing cycle.'
        ]
      },
      {
        id: 'fixed-price-protection',
        heading: 'Fixed-price Milestone Protection',
        bullets: [
          'Never begin implementation on an unfunded milestone—confirm escrow status shows Funded first.',
          'Submit deliverables through the formal milestone submission flow to start the 14-day review clock.',
          'If a client becomes unresponsive after 14 days, escrowed funds automatically release to you.'
        ],
        callout: {
          title: 'Security reminder',
          body: 'Keep all contract agreements, scope revisions, and payments on DevPort. Off-platform payments are not eligible for escrow protection or mediation.',
          tone: 'caution'
        }
      }
    ],
    cta: {
      heading: 'Work with complete peace of mind',
      description: 'Browse verified, payment-backed contracts ready for immediate proposals.',
      primaryLabel: 'Browse Jobs',
      primaryAction: 'browse-jobs'
    }
  },
  {
    slug: 'devport-academy',
    title: 'DevPort Academy',
    shortTitle: 'DevPort Academy',
    category: 'talent',
    categoryLabel: 'For Talent',
    summary:
      'Practical learning tracks, architecture playbooks, and freelancing guides built to help engineers grow from first contract to Top Rated Plus.',
    lastUpdated: 'December 2026',
    readTime: '3 min read',
    highlights: [
      { label: 'Core learning tracks', value: '4', note: 'Profile, Scoping, Architecture, Client Ops' },
      { label: 'Cost', value: 'Free', note: 'Included for all members' },
      { label: 'Format', value: 'Self-paced', note: 'Guides, checklists & templates' }
    ],
    sections: [
      {
        id: 'tracks',
        heading: 'Recommended learning tracks',
        table: {
          headers: ['Track', 'Focus Area', 'Ideal For'],
          rows: [
            ['01. Winning Your First Contract', 'Positioning, portfolio case studies, sharp proposals', 'Rising Talent'],
            ['02. Scoping & Pricing Software', 'Milestone slicing, estimating complexity, change orders', 'Intermediate'],
            ['03. Enterprise Java & React Delivery', 'API versioning, CI/CD, security reviews, clean handoffs', 'Senior Engineers'],
            ['04. Scaling to Top Rated Plus', 'Retainers, executive communication, multi-quarter delivery', 'Expert-Vetted']
          ]
        }
      },
      {
        id: 'checklist',
        heading: 'Weekly career growth habits',
        bullets: [
          'Refresh your top case study every quarter with concrete performance metrics.',
          'Write concise weekly status updates highlighting shipped items, blockers, and next week’s plan.',
          'Maintain automated test suites and clean READMEs so client handoffs earn consistent 5-star reviews.'
        ]
      }
    ],
    cta: {
      heading: 'Put these playbooks to work',
      description: 'Apply your upgraded proposal workflow on open contracts across the marketplace.',
      primaryLabel: 'Browse Jobs',
      primaryAction: 'browse-jobs',
      secondaryLabel: 'Community Forum',
      secondaryAction: 'workspace'
    }
  },

  // ==================== RESOURCES ====================
  {
    slug: 'help-support',
    title: 'Help & Support Center',
    shortTitle: 'Help & Support',
    category: 'resources',
    categoryLabel: 'Resources',
    summary:
      'Find fast answers on account setup, billing, escrow disputes, API behavior, security, and reaching the DevPort support team.',
    lastUpdated: 'December 2026',
    readTime: '3 min read',
    highlights: [
      { label: 'Standard response', value: '< 12 hrs', note: 'Email & ticket support' },
      { label: 'Business Plus SLA', value: '< 1 hr', note: 'Priority 24/7 queue' },
      { label: 'System availability', value: '99.98%', note: 'Rolling 12-month uptime' }
    ],
    sections: [
      {
        id: 'topics',
        heading: 'Common support topics',
        bullets: [
          'Account & Access: Switch between Client (Hire) and Freelancer (Work) perspectives anytime from the top bar.',
          'Posting & Editing Jobs: Use the Post a Job modal to publish new hourly or fixed-price contracts immediately.',
          'Proposals & Hiring: Track submitted proposals and update review statuses (Under Review, Accepted, Declined) inside My Workspace.',
          'Escrow & Invoices: Verify milestone funding status before starting work and download monthly summaries for accounting.'
        ]
      },
      {
        id: 'faqs',
        heading: 'Quick troubleshooting FAQ',
        faqs: [
          {
            question: 'How do I test both sides of the marketplace?',
            answer:
              'Sign in using the quick demo accounts in the Log In modal (Sarah Chen for Client or Alex Rivera for Freelancer), or use the top-bar role switcher.'
          },
          {
            question: 'What happens if a client or freelancer needs to change contract scope?',
            answer:
              'Document the updated deliverables in writing and add a new funded milestone before starting out-of-scope tasks.'
          },
          {
            question: 'How do I report a security or account issue?',
            answer:
              'Flag urgent concerns through support@devport.example or review our Trust, Safety & Security documentation for coordinated disclosure steps.'
          }
        ]
      }
    ],
    cta: {
      heading: 'Manage your active activity',
      description: 'Open My Workspace to track jobs, proposals, and contract statuses in real time.',
      primaryLabel: 'Open Workspace',
      primaryAction: 'workspace',
      secondaryLabel: 'Go Home',
      secondaryAction: 'home'
    }
  },
  {
    slug: 'success-stories',
    title: 'Client & Talent Success Stories',
    shortTitle: 'Success Stories',
    category: 'resources',
    categoryLabel: 'Resources',
    summary:
      'Real-world case studies showing how FinTech, SaaS, and mobility teams shipped critical engineering roadmaps faster with DevPort specialists.',
    lastUpdated: 'December 2026',
    readTime: '5 min read',
    highlights: [
      { label: 'Avg. hiring speedup', value: '3× faster', note: 'vs. traditional recruiting' },
      { label: 'On-time milestone rate', value: '96.4%', note: 'Verified fixed-price jobs' },
      { label: 'Repeat hire rate', value: '78%', note: 'Clients re-engaging talent' }
    ],
    sections: [
      {
        id: 'finscale',
        heading: 'FinScale Technologies — Scaling Java 21 microservices 3× faster',
        paragraphs: [
          'FinScale needed to modernize its payment settlement pipeline ahead of a major enterprise bank integration without pausing active feature development.',
          'Within 48 hours of posting on DevPort, VP of Product Engineering Sarah Chen hired a Principal Spring Boot architect who designed an event-driven architecture backed by MySQL 8 and Kafka.'
        ],
        bullets: [
          'Cut p99 settlement API latency by 42%.',
          'Achieved zero-downtime migration across 14 production services.',
          'Saved an estimated 11 weeks of recruiting overhead.'
        ]
      },
      {
        id: 'cloudorbit',
        heading: 'CloudOrbit Inc — Overhauling a SaaS design system',
        paragraphs: [
          'CloudOrbit engaged a Top Rated Plus design systems architect to unify typography, token spacing, and accessible interactive controls across client and talent dashboards.'
        ],
        bullets: [
          'Increased self-serve trial conversion by 34%.',
          'Reduced frontend UI bug tickets by 51% within one quarter.',
          'Delivered documented Figma-to-Tailwind token parity with zero handoff friction.'
        ]
      },
      {
        id: 'aeropulse',
        heading: 'AeroPulse Mobility — Delivering an MVP before seed close',
        paragraphs: [
          'Co-Founder & CEO Elena Gomez assembled a 4-person full-stack pod under milestone escrow to ship their fleet operations portal three weeks ahead of investor demos.'
        ],
        bullets: [
          'Delivered web portal, REST API layer, and mobile-responsive dashboard in 9 weeks.',
          'Completed 100% of milestones on budget with verified automated test coverage.'
        ]
      }
    ],
    cta: {
      heading: 'Start your own success story',
      description: 'Connect with verified architects, engineers, and designers ready to contribute this week.',
      primaryLabel: 'Explore Talent',
      primaryAction: 'explore-talent',
      secondaryLabel: 'Post a Job',
      secondaryAction: 'post-job'
    }
  },
  {
    slug: 'devport-reviews',
    title: 'DevPort Reviews & Ratings',
    shortTitle: 'DevPort Reviews',
    category: 'resources',
    categoryLabel: 'Resources',
    summary:
      'Transparent breakdown of marketplace satisfaction scores, independent analyst recognition, and how client-freelancer reviews are verified.',
    lastUpdated: 'December 2026',
    readTime: '3 min read',
    highlights: [
      { label: 'Overall platform score', value: '4.9 / 5', note: '12,400+ verified reviews' },
      { label: 'G2 recognition', value: '#1 Leader', note: 'Winter 2026 Marketplace' },
      { label: 'Review authenticity', value: '100%', note: 'Contract-verified only' }
    ],
    sections: [
      {
        id: 'breakdown',
        heading: 'Category satisfaction breakdown',
        table: {
          headers: ['Evaluation Metric', 'Average Score', 'Based On'],
          rows: [
            ['Talent technical quality', '4.9 / 5.0', 'Client post-contract reviews'],
            ['Ease of scoping & hiring', '4.8 / 5.0', 'G2 Winter 2026 usability survey'],
            ['Payment & escrow reliability', '4.9 / 5.0', 'Freelancer payout surveys'],
            ['ROI & time-to-value', '4.9 / 5.0', 'Enterprise & SMB benchmarks']
          ]
        }
      },
      {
        id: 'verification',
        heading: 'How DevPort verifies every review',
        bullets: [
          'Only users attached to a completed or actively billed contract can submit feedback.',
          'Ratings factor into a talent profile’s Job Success Score alongside repeat engagements and on-time milestones.',
          'Suspicious or retaliatory review manipulation is audited under our Trust & Safety policy.'
        ]
      }
    ],
    cta: {
      heading: 'See verified talent reviews firsthand',
      description: 'Inspect any freelancer profile to read client testimonials and completed project outcomes.',
      primaryLabel: 'Explore Talent',
      primaryAction: 'explore-talent'
    }
  },
  {
    slug: 'engineering-benchmarks',
    title: '2026 Engineering Benchmarks',
    shortTitle: 'Engineering Benchmarks',
    category: 'resources',
    categoryLabel: 'Resources',
    summary:
      'Reference hourly rates, typical sprint durations, and budget planning bands across Java, React, AI automation, design systems, and cloud infrastructure.',
    lastUpdated: 'December 2026',
    readTime: '4 min read',
    highlights: [
      { label: 'Data basis', value: '2026 Contracts', note: 'Anonymized completed jobs' },
      { label: 'Full-stack range', value: '$60 – $120/hr', note: 'Global senior median' },
      { label: 'AI MVP range', value: '$4k – $18k', note: '4 to 8 week scope' }
    ],
    sections: [
      {
        id: 'rate-table',
        heading: 'Typical hourly rates by specialization',
        table: {
          headers: ['Specialization', 'Intermediate', 'Senior / Top Rated Plus', 'Typical MVP Duration'],
          rows: [
            ['Java 21 & Spring Boot 3', '$55 – $80 / hr', '$85 – $130 / hr', '4 – 10 weeks'],
            ['React 19 & TypeScript', '$50 – $75 / hr', '$80 – $120 / hr', '3 – 8 weeks'],
            ['AI / LLM Integration', '$65 – $95 / hr', '$100 – $150 / hr', '2 – 6 weeks'],
            ['UI/UX & Design Systems', '$45 – $70 / hr', '$75 – $110 / hr', '2 – 5 weeks'],
            ['MySQL & Cloud Architecture', '$60 – $85 / hr', '$90 – $140 / hr', '2 – 6 weeks']
          ]
        }
      },
      {
        id: 'planning-tips',
        heading: 'Budget planning guidelines',
        bullets: [
          'Allocate 15–20% of total engineering budget for automated testing, documentation, and deployment hardening.',
          'Fixed-price contracts work best when requirements and wireframes are finalized prior to kickoff.',
          'Hourly engagements provide flexibility for legacy code audits, R&D spikes, and continuous product iteration.'
        ]
      }
    ],
    cta: {
      heading: 'Estimate your specific project scope',
      description: 'Use the AI scoping flow to map your goals and timeline to an actionable budget band.',
      primaryLabel: 'Scope a Project',
      primaryAction: 'home',
      secondaryLabel: 'Post a Job',
      secondaryAction: 'post-job'
    }
  },
  {
    slug: 'community-forum',
    title: 'DevPort Community Forum',
    shortTitle: 'Community Forum',
    category: 'resources',
    categoryLabel: 'Resources',
    summary:
      'Peer-led discussions where engineers, architects, designers, and hiring leaders exchange architecture reviews, proposal critiques, and contract best practices.',
    lastUpdated: 'December 2026',
    readTime: '3 min read',
    highlights: [
      { label: 'Active channels', value: '5 hubs', note: 'Stack, hiring, scoping & careers' },
      { label: 'Community guidelines', value: 'Moderated', note: 'Constructive, zero spam' },
      { label: 'Weekly threads', value: 'Live AMAs', note: 'With Expert-Vetted leads' }
    ],
    sections: [
      {
        id: 'channels',
        heading: 'Popular forum channels',
        bullets: [
          'Java 21 & Spring Boot Architecture — Virtual threads, JPA query tuning, security filters, and microservices migration.',
          'React, TypeScript & Design Systems — Component APIs, accessibility audits, and Tailwind CSS patterns.',
          'Client Hiring Lounge — Comparing fixed vs. hourly scopes, running crisp technical screens, and managing remote pods.',
          'Freelancer Growth & Proposals — Honest peer feedback on portfolio case studies and milestone pricing.',
          'AI & Automation Lab — Practical LLM evaluation harnesses, RAG chunking strategies, and agent guardrails.'
        ]
      },
      {
        id: 'guidelines',
        heading: 'Community participation guidelines',
        bullets: [
          'Lead with context and reproducible details when asking technical questions.',
          'Never post private client source code, credentials, or confidential business metrics.',
          'Keep critiques actionable, respectful, and focused on engineering quality.'
        ]
      }
    ],
    cta: {
      heading: 'Connect with peers and live opportunities',
      description: 'Explore talent profiles or browse active engineering projects in the marketplace.',
      primaryLabel: 'Explore Talent',
      primaryAction: 'explore-talent',
      secondaryLabel: 'Browse Jobs',
      secondaryAction: 'browse-jobs'
    }
  },
  {
    slug: 'tech-blog',
    title: 'DevPort Tech Blog',
    shortTitle: 'Tech Blog',
    category: 'resources',
    categoryLabel: 'Resources',
    summary:
      'Deep-dive engineering articles written by DevPort engineers and Top Rated Plus practitioners covering architecture, UI craft, and scaling marketplaces.',
    lastUpdated: 'December 2026',
    readTime: '4 min read',
    highlights: [
      { label: 'Published cadence', value: 'Bi-weekly', note: 'Practical production notes' },
      { label: 'Topics covered', value: 'Java, React, AI', note: 'Plus design systems' },
      { label: 'Author pool', value: 'Practitioners', note: 'Active senior builders' }
    ],
    sections: [
      {
        id: 'featured-articles',
        heading: 'Featured engineering articles',
        steps: [
          {
            title: 'Designing Clean Two-Sided REST APIs with Spring Boot 3',
            description:
              'How to model users, freelancer profiles, jobs, proposals, and reviews using clean DTO boundaries, Jakarta validation, and predictable error envelopes.'
          },
          {
            title: 'Zero-Pill Discipline: Building High-Trust Marketplace Interfaces',
            description:
              'Lessons from building the DevPort Air design system—replacing noisy badges with crisp typography, 1px hairline borders, and intentional green accents.'
          },
          {
            title: 'Resilient API Clients for Hybrid Cloud & Static Deployments',
            description:
              'Preventing non-JSON 404 parse failures using content-type guards, graceful fallbacks, and contract-level unit tests.'
          },
          {
            title: 'Upgrading Enterprise Workloads from Java 11 to Java 21',
            description:
              'A practical migration checklist covering virtual threads, Spring Security 6 configuration changes, and MySQL connection pool sizing.'
          }
        ]
      }
    ],
    cta: {
      heading: 'Work alongside senior builders',
      description: 'Find specialists writing production software across Java, React, cloud, and AI.',
      primaryLabel: 'Explore Talent',
      primaryAction: 'explore-talent'
    }
  }
];
