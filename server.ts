import express from 'express';
import { createServer as createViteServer } from 'vite';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'CLIENT' | 'FREELANCER';
  avatar: string;
  location: string;
  title?: string;
  company?: string;
  createdAt: string;
}

export interface FreelancerProfile {
  id: string;
  userId: string;
  name: string;
  title: string;
  avatar: string;
  location: string;
  hourlyRate: number;
  rating: number;
  totalJobs: number;
  totalHours: number;
  totalEarnings: string;
  jobSuccessScore: number;
  badge: 'Top Rated Plus' | 'Top Rated' | 'Expert-Vetted' | 'Rising Talent';
  category: string;
  subSpecialty: string;
  bio: string;
  skills: string[];
  availability: 'Available full-time' | 'Available part-time' | 'Less than 30 hrs/week';
  featuredWork: { title: string; client: string; outcome: string; year: string }[];
}

export interface Job {
  id: string;
  clientId: string;
  clientName: string;
  clientLocation: string;
  clientVerified: boolean;
  clientSpent: string;
  title: string;
  category: string;
  description: string;
  requiredSkills: string[];
  budgetType: 'HOURLY' | 'FIXED';
  hourlyMin?: number;
  hourlyMax?: number;
  fixedBudget?: number;
  experienceLevel: 'ENTRY' | 'INTERMEDIATE' | 'EXPERT';
  projectDuration: string;
  status: 'OPEN' | 'IN_PROGRESS' | 'COMPLETED';
  proposalsCount: number;
  createdAt: string;
}

export interface Proposal {
  id: string;
  jobId: string;
  jobTitle: string;
  freelancerId: string;
  freelancerName: string;
  freelancerAvatar: string;
  freelancerTitle: string;
  bidAmount: number;
  estimatedDuration: string;
  coverLetter: string;
  status: 'SUBMITTED' | 'UNDER_REVIEW' | 'ACCEPTED' | 'DECLINED';
  createdAt: string;
}

export interface Review {
  id: string;
  freelancerId: string;
  clientName: string;
  clientCompany: string;
  rating: number;
  comment: string;
  projectTitle: string;
  date: string;
}

// In-Memory Database store with persistent state during server runtime
export class MarketplaceStore {
  users: User[] = [
    {
      id: 'usr_c1',
      name: 'Sarah Chen',
      email: 'sarah.chen@finscale.io',
      role: 'CLIENT',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80',
      location: 'San Francisco, CA',
      title: 'VP of Product Engineering',
      company: 'FinScale Technologies',
      createdAt: '2025-01-15'
    },
    {
      id: 'usr_c2',
      name: 'David Reynolds',
      email: 'david@cloudorbit.com',
      role: 'CLIENT',
      avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150&auto=format&fit=crop&q=80',
      location: 'Austin, TX',
      title: 'Director of Technology',
      company: 'CloudOrbit Inc',
      createdAt: '2025-02-10'
    },
    {
      id: 'usr_f1',
      name: 'Alex Rivera',
      email: 'alex.rivera@dev.pro',
      role: 'FREELANCER',
      avatar: '/src/assets/images/avatar_alex_rivera_1797484463076.jpg',
      location: 'Denver, CO',
      title: 'Principal Java & React Full-Stack Architect',
      createdAt: '2024-03-20'
    },
    {
      id: 'usr_f2',
      name: 'Elena Rostova',
      email: 'elena.ai@solutions.dev',
      role: 'FREELANCER',
      avatar: '/src/assets/images/avatar_elena_rostova_1797484464138.jpg',
      location: 'Seattle, WA',
      title: 'Senior Cloud & AI Full-Stack Engineer',
      createdAt: '2024-06-12'
    },
    {
      id: 'usr_f3',
      name: 'Marcus Vance',
      email: 'marcus.v@enterprise.net',
      role: 'FREELANCER',
      avatar: '/src/assets/images/avatar_marcus_vance_1797484463461.jpg',
      location: 'Chicago, IL',
      title: 'Enterprise Java 21, Spring Boot & Distributed Systems Expert',
      createdAt: '2023-11-05'
    }
  ];

  freelancers: FreelancerProfile[] = [
    {
      id: 'fl_1',
      userId: 'usr_f1',
      name: 'Alex Rivera',
      title: 'Principal Java & React Full-Stack Architect',
      avatar: '/src/assets/images/avatar_alex_rivera_1797484463076.jpg',
      location: 'Denver, United States',
      hourlyRate: 85,
      rating: 5.0,
      totalJobs: 78,
      totalHours: 1840,
      totalEarnings: '$160k+',
      jobSuccessScore: 100,
      badge: 'Top Rated Plus',
      category: 'Development & IT',
      subSpecialty: 'Full Stack Development',
      bio: 'Senior Full Stack Engineer with 9+ years crafting enterprise Java (Spring Boot, Hibernate, JPA) and modern React/TypeScript architectures. Proven track record scaling multi-tenant SaaS products and high-concurrency microservices.',
      skills: ['Java 21', 'Spring Boot', 'React', 'TypeScript', 'MySQL', 'REST API', 'Docker', 'AWS'],
      availability: 'Available full-time',
      featuredWork: [
        { title: 'Payment Processing Microservices', client: 'FinScale', outcome: 'Processed $40M volume at 99.99% uptime', year: '2025' },
        { title: 'Real-Time Inventory Portal', client: 'LogisCore', outcome: 'Reduced latency by 45%', year: '2024' }
      ]
    },
    {
      id: 'fl_2',
      userId: 'usr_f2',
      name: 'Elena Rostova',
      title: 'Senior Cloud & AI Full-Stack Engineer',
      avatar: '/src/assets/images/avatar_elena_rostova_1797484464138.jpg',
      location: 'Seattle, United States',
      hourlyRate: 95,
      rating: 4.98,
      totalJobs: 54,
      totalHours: 1220,
      totalEarnings: '$125k+',
      jobSuccessScore: 99,
      badge: 'Expert-Vetted',
      category: 'AI & Automation',
      subSpecialty: 'AI Solutions & LLM Workflows',
      bio: 'Specializing in next-gen AI applications, LangChain, semantic search, and reactive React + Spring Boot integrations. Helping teams build intelligent agent pipelines that deliver measurable ROI.',
      skills: ['AI & Automation', 'Spring Boot', 'React', 'Python', 'Vector DB', 'TypeScript', 'GCP'],
      availability: 'Available full-time',
      featuredWork: [
        { title: 'Automated Customer Resolution Engine', client: 'AeroDesk', outcome: 'Automated 62% of inbound support', year: '2025' },
        { title: 'Document Extraction Pipeline', client: 'OmniData', outcome: 'Processed 500k documents/mo', year: '2024' }
      ]
    },
    {
      id: 'fl_3',
      userId: 'usr_f3',
      name: 'Marcus Vance',
      title: 'Enterprise Java 21 & Distributed Systems Expert',
      avatar: '/src/assets/images/avatar_marcus_vance_1797484463461.jpg',
      location: 'Chicago, United States',
      hourlyRate: 110,
      rating: 5.0,
      totalJobs: 92,
      totalHours: 2450,
      totalEarnings: '$270k+',
      jobSuccessScore: 100,
      badge: 'Top Rated Plus',
      category: 'Development & IT',
      subSpecialty: 'Backend & Cloud Infrastructure',
      bio: '12+ years designing mission-critical enterprise systems using Java 21, Spring Cloud, Kafka, and PostgreSQL/MySQL. Former staff engineer at top tech companies, focused on zero-downtime migrations.',
      skills: ['Java 21', 'Spring Boot', 'Spring Data JPA', 'MySQL', 'Kafka', 'Kubernetes', 'Microservices'],
      availability: 'Available part-time',
      featuredWork: [
        { title: 'Banking Core Settlement Engine', client: 'Apex Financial', outcome: 'Sub-50ms transaction latency', year: '2025' },
        { title: 'Healthcare HIPAA Compliance Gateway', client: 'HealthSync', outcome: 'Zero security infractions', year: '2024' }
      ]
    },
    {
      id: 'fl_4',
      userId: 'usr_f4',
      name: 'Sofia Martinez',
      title: 'Lead UI/UX Designer & Design Systems Architect',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=250&auto=format&fit=crop&q=80',
      location: 'Madrid, Spain',
      hourlyRate: 75,
      rating: 4.95,
      totalJobs: 67,
      totalHours: 1540,
      totalEarnings: '$115k+',
      jobSuccessScore: 98,
      badge: 'Top Rated',
      category: 'Design & Creative',
      subSpecialty: 'Product Design & Design Systems',
      bio: 'Product Designer obsessed with clean conversion funnels, accessibility, and high-trust design systems like Upwork Air, Tailwind UI, and modern Figma tokens.',
      skills: ['Figma', 'UI/UX Design', 'Design Systems', 'Design Tokens', 'User Research', 'Prototyping'],
      availability: 'Available full-time',
      featuredWork: [
        { title: 'B2B Marketplace Redesign', client: 'TradeVast', outcome: '+34% trial conversion', year: '2025' }
      ]
    },
    {
      id: 'fl_5',
      userId: 'usr_f5',
      name: 'Nikhil Sharma',
      title: 'Full Stack Java & Cloud Native Specialist',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=250&auto=format&fit=crop&q=80',
      location: 'Bengaluru, India',
      hourlyRate: 60,
      rating: 4.97,
      totalJobs: 83,
      totalHours: 1980,
      totalEarnings: '$120k+',
      jobSuccessScore: 100,
      badge: 'Top Rated Plus',
      category: 'Development & IT',
      subSpecialty: 'Full Stack Development',
      bio: 'End-to-end full stack developer building robust web applications with Spring Boot REST controllers, Hibernate ORM, and high-performance React frontends.',
      skills: ['Java', 'Spring Boot', 'Hibernate', 'React', 'Tailwind CSS', 'MySQL', 'REST API'],
      availability: 'Available full-time',
      featuredWork: [
        { title: 'SaaS Multi-Tenant Billing System', client: 'SubScribeX', outcome: 'Processed $12M ARR', year: '2025' }
      ]
    },
    {
      id: 'fl_6',
      userId: 'usr_f6',
      name: 'Amara Okafor',
      title: 'Growth Marketing & Technical SEO Specialist',
      avatar: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=250&auto=format&fit=crop&q=80',
      location: 'London, United Kingdom',
      hourlyRate: 70,
      rating: 4.96,
      totalJobs: 41,
      totalHours: 980,
      totalEarnings: '$70k+',
      jobSuccessScore: 99,
      badge: 'Top Rated',
      category: 'Marketing',
      subSpecialty: 'Technical Growth & Analytics',
      bio: 'Data-driven growth marketer scaling B2B marketplace demand and organic customer acquisition engines.',
      skills: ['Growth Marketing', 'Technical SEO', 'Analytics', 'Conversion Optimization', 'Google Ads'],
      availability: 'Available full-time',
      featuredWork: [
        { title: 'Marketplace Acquisition Ramp', client: 'HireNow', outcome: '3.2x organic signups in 6 mos', year: '2025' }
      ]
    }
  ];

  jobs: Job[] = [
    {
      id: 'job_1',
      clientId: 'usr_c1',
      clientName: 'FinScale Technologies',
      clientLocation: 'San Francisco, CA',
      clientVerified: true,
      clientSpent: '$150k+ spent',
      title: 'Full-Stack Java 21 & React Developer for SaaS Marketplace Engine',
      category: 'Development & IT',
      description: 'We are seeking a senior full-stack engineer to build out core marketplace modules including escrow tracking, proposal evaluation, and transactional notifications. The backend is powered by Java 21 and Spring Boot 3 with Spring Data JPA and MySQL, connecting to a modern React SPA with Tailwind CSS.',
      requiredSkills: ['Java 21', 'Spring Boot', 'React', 'MySQL', 'REST API', 'Spring Data JPA'],
      budgetType: 'HOURLY',
      hourlyMin: 70,
      hourlyMax: 105,
      experienceLevel: 'EXPERT',
      projectDuration: '3 to 6 months',
      status: 'OPEN',
      proposalsCount: 6,
      createdAt: '2026-03-12'
    },
    {
      id: 'job_2',
      clientId: 'usr_c2',
      clientName: 'CloudOrbit Inc',
      clientLocation: 'Austin, TX',
      clientVerified: true,
      clientSpent: '$80k+ spent',
      title: 'Build Interactive AI Project Scoping Assistant and Recommendation Engine',
      category: 'AI & Automation',
      description: 'Looking for a talented engineer to construct an interactive step-by-step scoping quiz and automated proposal generator. Must have strong skills in frontend state orchestration, REST API integration, and natural language matching.',
      requiredSkills: ['AI & Automation', 'React', 'TypeScript', 'Spring Boot', 'REST API'],
      budgetType: 'FIXED',
      fixedBudget: 4500,
      experienceLevel: 'INTERMEDIATE',
      projectDuration: '1 to 3 months',
      status: 'OPEN',
      proposalsCount: 4,
      createdAt: '2026-03-14'
    },
    {
      id: 'job_3',
      clientId: 'usr_c1',
      clientName: 'FinScale Technologies',
      clientLocation: 'San Francisco, CA',
      clientVerified: true,
      clientSpent: '$150k+ spent',
      title: 'Spring Security JWT Authentication & Role-Based Access Control Architecture',
      category: 'Development & IT',
      description: 'Need an expert to implement Spring Security 6 with stateless JWT tokens, refresh token rotation, and robust role-based authorization for CLIENT and FREELANCER roles. Jakarta Bean Validation on all DTO payloads required.',
      requiredSkills: ['Spring Security', 'Java 21', 'Spring Boot', 'JWT', 'Bean Validation'],
      budgetType: 'FIXED',
      fixedBudget: 3200,
      experienceLevel: 'EXPERT',
      projectDuration: 'Less than 1 month',
      status: 'OPEN',
      proposalsCount: 8,
      createdAt: '2026-03-15'
    },
    {
      id: 'job_4',
      clientId: 'usr_c2',
      clientName: 'CloudOrbit Inc',
      clientLocation: 'Austin, TX',
      clientVerified: true,
      clientSpent: '$80k+ spent',
      title: 'Upwork Air Design System UI/UX Polishing for Talent Dashboard',
      category: 'Design & Creative',
      description: 'Looking for a UI designer and frontend developer to refine our client and talent management dashboards to match the official Upwork Air specifications (crisp 1px borders, high-saturation green #14A800 accents, and zero-pill discipline).',
      requiredSkills: ['UI/UX Design', 'Figma', 'React', 'Tailwind CSS', 'Design Systems'],
      budgetType: 'HOURLY',
      hourlyMin: 65,
      hourlyMax: 90,
      experienceLevel: 'INTERMEDIATE',
      projectDuration: '1 to 3 months',
      status: 'OPEN',
      proposalsCount: 3,
      createdAt: '2026-03-16'
    }
  ];

  proposals: Proposal[] = [
    {
      id: 'prop_1',
      jobId: 'job_1',
      jobTitle: 'Full-Stack Java 21 & React Developer for SaaS Marketplace Engine',
      freelancerId: 'fl_1',
      freelancerName: 'Alex Rivera',
      freelancerAvatar: '/src/assets/images/avatar_alex_rivera_1797484463076.jpg',
      freelancerTitle: 'Principal Java & React Full-Stack Architect',
      bidAmount: 85,
      estimatedDuration: '3 months',
      coverLetter: 'I have built multiple high-throughput marketplaces using Java 21, Spring Boot, and React. My approach guarantees clean layer separation (Controller -> Service -> Repository -> Entity) and full validation compliance.',
      status: 'UNDER_REVIEW',
      createdAt: '2026-03-13'
    },
    {
      id: 'prop_2',
      jobId: 'job_2',
      jobTitle: 'Build Interactive AI Project Scoping Assistant and Recommendation Engine',
      freelancerId: 'fl_2',
      freelancerName: 'Elena Rostova',
      freelancerAvatar: '/src/assets/images/avatar_elena_rostova_1797484464138.jpg',
      freelancerTitle: 'Senior Cloud & AI Full-Stack Engineer',
      bidAmount: 4200,
      estimatedDuration: '4 weeks',
      coverLetter: 'I specialize in interactive recommendation workflows and lightweight intent matching. I can deliver an exceptional quiz experience that converts clients into active job postings.',
      status: 'ACCEPTED',
      createdAt: '2026-03-14'
    }
  ];

  reviews: Review[] = [
    {
      id: 'rev_1',
      freelancerId: 'fl_1',
      clientName: 'Sarah Chen',
      clientCompany: 'FinScale Technologies',
      rating: 5.0,
      comment: 'Alex is an extraordinary full-stack architect. His mastery of Java Spring Boot and React helped us deliver our core marketplace 3 weeks ahead of schedule. Highly recommended!',
      projectTitle: 'Enterprise Payment Processing Gateway',
      date: 'February 2026'
    },
    {
      id: 'rev_2',
      freelancerId: 'fl_2',
      clientName: 'David Reynolds',
      clientCompany: 'CloudOrbit Inc',
      rating: 5.0,
      comment: 'Elena transformed our AI workflow. The micro-quiz and recommendation logic exceeded our conversion targets. Great communication and rapid iteration.',
      projectTitle: 'AI Customer Discovery Workflow',
      date: 'January 2026'
    },
    {
      id: 'rev_3',
      freelancerId: 'fl_3',
      clientName: 'Marcus Bradley',
      clientCompany: 'Apex Financial',
      rating: 5.0,
      comment: 'Marcus rebuilt our core settlement service with Java 21 virtual threads. Latency dropped to sub-50ms and the zero-downtime cutover was flawless.',
      projectTitle: 'Core Settlement Engine Migration',
      date: 'December 2025'
    }
  ];
}

export const store = new MarketplaceStore();

// Helper logic functions decoupled for testing
export function filterFreelancers(
  list: FreelancerProfile[],
  query?: string,
  category?: string,
  badge?: string,
  maxRate?: number
): FreelancerProfile[] {
  return list.filter((f) => {
    if (category && category !== 'All Categories' && f.category !== category) return false;
    if (badge && badge !== 'All' && f.badge !== badge) return false;
    if (maxRate && f.hourlyRate > maxRate) return false;
    if (query) {
      const q = query.toLowerCase();
      const matchName = f.name.toLowerCase().includes(q);
      const matchTitle = f.title.toLowerCase().includes(q);
      const matchBio = f.bio.toLowerCase().includes(q);
      const matchSkill = f.skills.some((s) => s.toLowerCase().includes(q));
      if (!matchName && !matchTitle && !matchBio && !matchSkill) return false;
    }
    return true;
  });
}

export function filterJobs(
  list: Job[],
  query?: string,
  category?: string,
  budgetType?: string,
  experienceLevel?: string
): Job[] {
  return list.filter((j) => {
    if (category && category !== 'All Categories' && j.category !== category) return false;
    if (budgetType && budgetType !== 'ALL' && j.budgetType !== budgetType) return false;
    if (experienceLevel && experienceLevel !== 'ALL' && j.experienceLevel !== experienceLevel) return false;
    if (query) {
      const q = query.toLowerCase();
      const matchTitle = j.title.toLowerCase().includes(q);
      const matchDesc = j.description.toLowerCase().includes(q);
      const matchSkill = j.requiredSkills.some((s) => s.toLowerCase().includes(q));
      if (!matchTitle && !matchDesc && !matchSkill) return false;
    }
    return true;
  });
}

export function generateScopeRecommendation(answers: {
  goal: string;
  budgetTimeline: string;
  techStack: string;
}) {
  const { goal, budgetTimeline, techStack } = answers;

  let estimatedBudget = '$3,000 - $6,000';
  let suggestedDuration = '3 to 6 weeks';
  let recommendedSkills = ['Java 21', 'Spring Boot', 'React', 'MySQL', 'REST API'];

  if (techStack.includes('AI') || goal.includes('automate')) {
    recommendedSkills = ['AI & Automation', 'Spring Boot', 'React', 'LangChain', 'Python'];
    estimatedBudget = '$4,500 - $8,000';
    suggestedDuration = '4 to 8 weeks';
  } else if (goal.includes('revenue') || techStack.includes('Web')) {
    recommendedSkills = ['React', 'TypeScript', 'Tailwind CSS', 'Spring Boot', 'MySQL'];
    estimatedBudget = '$2,500 - $5,000';
    suggestedDuration = '2 to 4 weeks';
  }

  const matchingTalent = store.freelancers.filter((f) =>
    f.skills.some((s) => recommendedSkills.includes(s))
  ).slice(0, 3);

  return {
    recommendedTitle: `Tailored Project Scope: ${goal} with ${techStack}`,
    summary: `Comprehensive delivery plan focused on ${goal.toLowerCase()}. Implemented with clean architecture, verified Spring Boot REST services, and responsive React client.`,
    recommendedSkills,
    estimatedBudget,
    suggestedDuration,
    matchingTalent
  };
}

// Server Startup
export async function startServer() {
  const app = express();
  const PORT = Number(process.env.PORT) || 3000;

  app.use(express.json());

  // Log incoming API calls
  app.use((req, res, next) => {
    if (req.path.startsWith('/api')) {
      console.log(`[API ${req.method}] ${req.path}`);
    }
    next();
  });

  // REST API Routes matching specification

  // 1. Auth Endpoints
  app.post('/api/auth/register', (req, res) => {
    const { name, email, role, location, title } = req.body;
    if (!name || !email || !role) {
      return res.status(400).json({ error: 'Name, email, and role are required' });
    }
    const existing = store.users.find((u) => u.email.toLowerCase() === email.toLowerCase());
    if (existing) {
      return res.status(400).json({ error: 'User with this email already exists' });
    }

    const newUser: User = {
      id: `usr_${Date.now()}`,
      name,
      email,
      role: role === 'FREELANCER' ? 'FREELANCER' : 'CLIENT',
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80',
      location: location || 'Remote',
      title: title || (role === 'CLIENT' ? 'Hiring Manager' : 'Full Stack Developer'),
      createdAt: new Date().toISOString().split('T')[0]
    };
    store.users.push(newUser);

    // If freelancer, create profile
    if (newUser.role === 'FREELANCER') {
      const newProfile: FreelancerProfile = {
        id: `fl_${Date.now()}`,
        userId: newUser.id,
        name: newUser.name,
        title: newUser.title || 'Full Stack Developer',
        avatar: newUser.avatar,
        location: newUser.location,
        hourlyRate: 65,
        rating: 5.0,
        totalJobs: 0,
        totalHours: 0,
        totalEarnings: '$0',
        jobSuccessScore: 100,
        badge: 'Rising Talent',
        category: 'Development & IT',
        subSpecialty: 'Full Stack Development',
        bio: 'Passionate software developer ready to tackle complex challenges.',
        skills: ['Java', 'Spring Boot', 'React', 'MySQL'],
        availability: 'Available full-time',
        featuredWork: []
      };
      store.freelancers.push(newProfile);
    }

    res.status(201).json({ user: newUser, token: `jwt_demo_${newUser.id}` });
  });

  app.post('/api/auth/login', (req, res) => {
    const { email } = req.body;
    if (!email) {
      return res.status(400).json({ error: 'Email is required' });
    }
    const user = store.users.find((u) => u.email.toLowerCase() === email.toLowerCase());
    if (!user) {
      return res.status(401).json({ error: 'Account not found. Please register or pick a demo user.' });
    }
    res.json({ user, token: `jwt_demo_${user.id}` });
  });

  app.get('/api/auth/me', (req, res) => {
    // Return default active demo user or first client
    const demoUser = store.users[0];
    res.json({ user: demoUser });
  });

  // 2. Freelancers Endpoints
  app.get('/api/freelancers', (req, res) => {
    const { q, category, badge, maxRate } = req.query;
    const results = filterFreelancers(
      store.freelancers,
      q ? String(q) : undefined,
      category ? String(category) : undefined,
      badge ? String(badge) : undefined,
      maxRate ? Number(maxRate) : undefined
    );
    res.json({ freelancers: results, total: results.length });
  });

  app.get('/api/freelancers/:id', (req, res) => {
    const item = store.freelancers.find((f) => f.id === req.params.id);
    if (!item) {
      return res.status(404).json({ error: 'Freelancer profile not found' });
    }
    const profileReviews = store.reviews.filter((r) => r.freelancerId === item.id);
    res.json({ freelancer: item, reviews: profileReviews });
  });

  // 3. Jobs Endpoints
  app.get('/api/jobs', (req, res) => {
    const { q, category, budgetType, experienceLevel } = req.query;
    const results = filterJobs(
      store.jobs,
      q ? String(q) : undefined,
      category ? String(category) : undefined,
      budgetType ? String(budgetType) : undefined,
      experienceLevel ? String(experienceLevel) : undefined
    );
    res.json({ jobs: results, total: results.length });
  });

  app.get('/api/jobs/:id', (req, res) => {
    const item = store.jobs.find((j) => j.id === req.params.id);
    if (!item) {
      return res.status(404).json({ error: 'Job not found' });
    }
    const jobProposals = store.proposals.filter((p) => p.jobId === item.id);
    res.json({ job: item, proposals: jobProposals });
  });

  app.post('/api/jobs', (req, res) => {
    const {
      clientId,
      clientName,
      clientLocation,
      title,
      category,
      description,
      requiredSkills,
      budgetType,
      hourlyMin,
      hourlyMax,
      fixedBudget,
      experienceLevel,
      projectDuration
    } = req.body;

    if (!title || !description || !category) {
      return res.status(400).json({ error: 'Title, description, and category are required' });
    }

    const newJob: Job = {
      id: `job_${Date.now()}`,
      clientId: clientId || 'usr_c1',
      clientName: clientName || 'FinScale Technologies',
      clientLocation: clientLocation || 'San Francisco, CA',
      clientVerified: true,
      clientSpent: '$100k+ spent',
      title,
      category,
      description,
      requiredSkills: Array.isArray(requiredSkills) ? requiredSkills : ['Full Stack Development'],
      budgetType: budgetType === 'FIXED' ? 'FIXED' : 'HOURLY',
      hourlyMin: hourlyMin ? Number(hourlyMin) : undefined,
      hourlyMax: hourlyMax ? Number(hourlyMax) : undefined,
      fixedBudget: fixedBudget ? Number(fixedBudget) : undefined,
      experienceLevel: experienceLevel || 'INTERMEDIATE',
      projectDuration: projectDuration || '1 to 3 months',
      status: 'OPEN',
      proposalsCount: 0,
      createdAt: new Date().toISOString().split('T')[0]
    };

    store.jobs.unshift(newJob);
    res.status(201).json({ job: newJob });
  });

  // 4. Proposals Endpoints
  app.post('/api/jobs/:jobId/proposals', (req, res) => {
    const { jobId } = req.params;
    const { freelancerId, bidAmount, estimatedDuration, coverLetter } = req.body;

    const job = store.jobs.find((j) => j.id === jobId);
    if (!job) {
      return res.status(404).json({ error: 'Job not found' });
    }

    const freelancer = store.freelancers.find((f) => f.id === freelancerId) || store.freelancers[0];

    if (!bidAmount || !coverLetter) {
      return res.status(400).json({ error: 'Bid amount and cover letter are required' });
    }

    const newProposal: Proposal = {
      id: `prop_${Date.now()}`,
      jobId,
      jobTitle: job.title,
      freelancerId: freelancer.id,
      freelancerName: freelancer.name,
      freelancerAvatar: freelancer.avatar,
      freelancerTitle: freelancer.title,
      bidAmount: Number(bidAmount),
      estimatedDuration: estimatedDuration || '1 month',
      coverLetter,
      status: 'SUBMITTED',
      createdAt: new Date().toISOString().split('T')[0]
    };

    store.proposals.unshift(newProposal);
    job.proposalsCount += 1;

    res.status(201).json({ proposal: newProposal });
  });

  app.get('/api/jobs/:jobId/proposals', (req, res) => {
    const jobProps = store.proposals.filter((p) => p.jobId === req.params.jobId);
    res.json({ proposals: jobProps });
  });

  app.put('/api/proposals/:proposalId/status', (req, res) => {
    const { status } = req.body;
    const proposal = store.proposals.find((p) => p.id === req.params.proposalId);
    if (!proposal) {
      return res.status(404).json({ error: 'Proposal not found' });
    }
    if (!['UNDER_REVIEW', 'ACCEPTED', 'DECLINED'].includes(status)) {
      return res.status(400).json({ error: 'Invalid status' });
    }
    proposal.status = status;
    res.json({ proposal });
  });

  // 5. Reviews Endpoints
  app.post('/api/freelancers/:id/reviews', (req, res) => {
    const { clientName, clientCompany, rating, comment, projectTitle } = req.body;
    const freelancer = store.freelancers.find((f) => f.id === req.params.id);
    if (!freelancer) {
      return res.status(404).json({ error: 'Freelancer not found' });
    }
    if (!rating || !comment) {
      return res.status(400).json({ error: 'Rating and comment are required' });
    }
    const newReview: Review = {
      id: `rev_${Date.now()}`,
      freelancerId: freelancer.id,
      clientName: clientName || 'Verified Client',
      clientCompany: clientCompany || 'Enterprise Client',
      rating: Number(rating),
      comment,
      projectTitle: projectTitle || 'Full Stack Project',
      date: 'Just now'
    };
    store.reviews.unshift(newReview);
    freelancer.totalJobs += 1;
    res.status(201).json({ review: newReview });
  });

  // 6. Interactive AI Project Scoping Recommendation Endpoint
  app.post('/api/scoping/generate', (req, res) => {
    const { goal, budgetTimeline, techStack } = req.body;
    if (!goal || !budgetTimeline || !techStack) {
      return res.status(400).json({ error: 'All quiz answers are required' });
    }
    const recommendation = generateScopeRecommendation({ goal, budgetTimeline, techStack });
    res.json({ recommendation });
  });

  // Mount Vite middleware in development mode
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa'
    });
    app.use(vite.middlewares);
  } else {
    // Production static delivery
    app.use(express.static(path.resolve(__dirname, 'dist')));
    app.get('*', (req, res) => {
      res.sendFile(path.resolve(__dirname, 'dist', 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`[Upwork Full Stack] Server running on http://0.0.0.0:${PORT}`);
  });
}

// Start server if executed directly
if (process.env.NODE_TEST_CONTEXT === undefined && import.meta.url === `file://${process.argv[1]}`) {
  startServer();
}
