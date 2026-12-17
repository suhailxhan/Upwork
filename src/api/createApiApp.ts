import express from 'express';
import {
  store,
  filterFreelancers,
  filterJobs,
  generateScopeRecommendation,
  User,
  FreelancerProfile,
  Job,
  Proposal,
  Review
} from '../data/marketplaceStore';

export function createApiApp() {
  const app = express();
  app.use(express.json());

  app.use((req, _res, next) => {
    if (req.path.startsWith('/api')) {
      console.log(`[API ${req.method}] ${req.path}`);
    }
    next();
  });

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
      avatar: '/src/assets/images/avatar_alex_rivera_1797484463076.jpg',
      location: location || 'Remote',
      title: title || (role === 'CLIENT' ? 'Hiring Manager' : 'Full Stack Developer'),
      createdAt: new Date().toISOString().split('T')[0]
    };
    store.users.push(newUser);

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

  app.get('/api/auth/me', (_req, res) => {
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

  return app;
}
