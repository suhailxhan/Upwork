// Dedicated API Client Layer matching Section 7 of DevPort specification
import {
  FreelancerProfile,
  Job,
  Proposal,
  Review,
  User,
  store,
  filterFreelancers,
  filterJobs,
  generateScopeRecommendation
} from '../data/marketplaceStore';

export interface ScopeRecommendation {
  recommendedTitle: string;
  summary: string;
  recommendedSkills: string[];
  estimatedBudget: string;
  suggestedDuration: string;
  matchingTalent: FreelancerProfile[];
}

class BackendUnavailableError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'BackendUnavailableError';
  }
}

async function fetchJsonOrFallback<T>(
  input: string,
  init: RequestInit | undefined,
  fallbackFn: () => T
): Promise<T> {
  try {
    const res = await fetch(input, init);
    const contentType = res.headers.get('content-type') || '';
    const text = await res.text();

    let parsed: any = null;
    if (contentType.includes('application/json') || text.trim().startsWith('{') || text.trim().startsWith('[')) {
      try {
        parsed = JSON.parse(text);
      } catch {
        parsed = null;
      }
    }

    // If the backend returned a non-JSON 404/HTML/text page (e.g. static Vercel preview "The page could not be found"),
    // use the in-browser store fallback instead of throwing a JSON parse error.
    if (!parsed) {
      if (res.status === 404 || !res.ok) {
        return fallbackFn();
      }
      throw new BackendUnavailableError('Unexpected non-JSON server response');
    }

    if (!res.ok) {
      throw new Error(parsed.error || `Request failed with status ${res.status}`);
    }

    return parsed as T;
  } catch (err) {
    if (err instanceof BackendUnavailableError || err instanceof TypeError) {
      return fallbackFn();
    }
    throw err;
  }
}

export const api = {
  // Auth
  async login(email: string): Promise<{ user: User; token: string }> {
    return fetchJsonOrFallback(
      '/api/auth/login',
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email })
      },
      () => {
        const user = store.users.find((u) => u.email.toLowerCase() === email.toLowerCase());
        if (!user) {
          throw new Error('Account not found. Please register or pick a demo user.');
        }
        return { user, token: `jwt_demo_${user.id}` };
      }
    );
  },

  async register(data: {
    name: string;
    email: string;
    role: 'CLIENT' | 'FREELANCER';
    location?: string;
    title?: string;
  }): Promise<{ user: User; token: string }> {
    return fetchJsonOrFallback(
      '/api/auth/register',
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      },
      () => {
        const existing = store.users.find((u) => u.email.toLowerCase() === data.email.toLowerCase());
        if (existing) {
          throw new Error('User with this email already exists');
        }
        const newUser: User = {
          id: `usr_${Date.now()}`,
          name: data.name,
          email: data.email,
          role: data.role === 'FREELANCER' ? 'FREELANCER' : 'CLIENT',
          avatar: '/src/assets/images/avatar_alex_rivera_1797484463076.jpg',
          location: data.location || 'Remote',
          title: data.title || (data.role === 'CLIENT' ? 'Hiring Manager' : 'Full Stack Developer'),
          createdAt: new Date().toISOString().split('T')[0]
        };
        store.users.push(newUser);
        if (newUser.role === 'FREELANCER') {
          store.freelancers.push({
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
          });
        }
        return { user: newUser, token: `jwt_demo_${newUser.id}` };
      }
    );
  },

  async getMe(): Promise<{ user: User }> {
    return fetchJsonOrFallback('/api/auth/me', undefined, () => ({ user: store.users[0] }));
  },

  // Freelancers
  async getFreelancers(params?: {
    q?: string;
    category?: string;
    badge?: string;
    maxRate?: number;
  }): Promise<{ freelancers: FreelancerProfile[]; total: number }> {
    const query = new URLSearchParams();
    if (params?.q) query.set('q', params.q);
    if (params?.category) query.set('category', params.category);
    if (params?.badge) query.set('badge', params.badge);
    if (params?.maxRate) query.set('maxRate', String(params.maxRate));

    return fetchJsonOrFallback(`/api/freelancers?${query.toString()}`, undefined, () => {
      const results = filterFreelancers(
        store.freelancers,
        params?.q,
        params?.category,
        params?.badge,
        params?.maxRate
      );
      return { freelancers: results, total: results.length };
    });
  },

  async getFreelancerById(id: string): Promise<{ freelancer: FreelancerProfile; reviews: Review[] }> {
    return fetchJsonOrFallback(`/api/freelancers/${id}`, undefined, () => {
      const item = store.freelancers.find((f) => f.id === id);
      if (!item) throw new Error('Freelancer profile not found');
      const profileReviews = store.reviews.filter((r) => r.freelancerId === item.id);
      return { freelancer: item, reviews: profileReviews };
    });
  },

  // Jobs
  async getJobs(params?: {
    q?: string;
    category?: string;
    budgetType?: string;
    experienceLevel?: string;
  }): Promise<{ jobs: Job[]; total: number }> {
    const query = new URLSearchParams();
    if (params?.q) query.set('q', params.q);
    if (params?.category) query.set('category', params.category);
    if (params?.budgetType) query.set('budgetType', params.budgetType);
    if (params?.experienceLevel) query.set('experienceLevel', params.experienceLevel);

    return fetchJsonOrFallback(`/api/jobs?${query.toString()}`, undefined, () => {
      const results = filterJobs(
        store.jobs,
        params?.q,
        params?.category,
        params?.budgetType,
        params?.experienceLevel
      );
      return { jobs: results, total: results.length };
    });
  },

  async getJobById(id: string): Promise<{ job: Job; proposals: Proposal[] }> {
    return fetchJsonOrFallback(`/api/jobs/${id}`, undefined, () => {
      const item = store.jobs.find((j) => j.id === id);
      if (!item) throw new Error('Job not found');
      const jobProposals = store.proposals.filter((p) => p.jobId === item.id);
      return { job: item, proposals: jobProposals };
    });
  },

  async createJob(jobData: Partial<Job>): Promise<{ job: Job }> {
    return fetchJsonOrFallback(
      '/api/jobs',
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(jobData)
      },
      () => {
        if (!jobData.title || !jobData.description || !jobData.category) {
          throw new Error('Title, description, and category are required');
        }
        const newJob: Job = {
          id: `job_${Date.now()}`,
          clientId: jobData.clientId || 'usr_c1',
          clientName: jobData.clientName || 'FinScale Technologies',
          clientLocation: jobData.clientLocation || 'San Francisco, CA',
          clientVerified: true,
          clientSpent: '$100k+ spent',
          title: jobData.title,
          category: jobData.category,
          description: jobData.description,
          requiredSkills: Array.isArray(jobData.requiredSkills)
            ? jobData.requiredSkills
            : ['Full Stack Development'],
          budgetType: jobData.budgetType === 'FIXED' ? 'FIXED' : 'HOURLY',
          hourlyMin: jobData.hourlyMin ? Number(jobData.hourlyMin) : undefined,
          hourlyMax: jobData.hourlyMax ? Number(jobData.hourlyMax) : undefined,
          fixedBudget: jobData.fixedBudget ? Number(jobData.fixedBudget) : undefined,
          experienceLevel: jobData.experienceLevel || 'INTERMEDIATE',
          projectDuration: jobData.projectDuration || '1 to 3 months',
          status: 'OPEN',
          proposalsCount: 0,
          createdAt: new Date().toISOString().split('T')[0]
        };
        store.jobs.unshift(newJob);
        return { job: newJob };
      }
    );
  },

  // Proposals
  async submitProposal(
    jobId: string,
    data: {
      freelancerId: string;
      bidAmount: number;
      estimatedDuration: string;
      coverLetter: string;
    }
  ): Promise<{ proposal: Proposal }> {
    return fetchJsonOrFallback(
      `/api/jobs/${jobId}/proposals`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      },
      () => {
        const job = store.jobs.find((j) => j.id === jobId);
        if (!job) throw new Error('Job not found');
        const freelancer =
          store.freelancers.find((f) => f.id === data.freelancerId) || store.freelancers[0];
        const newProposal: Proposal = {
          id: `prop_${Date.now()}`,
          jobId,
          jobTitle: job.title,
          freelancerId: freelancer.id,
          freelancerName: freelancer.name,
          freelancerAvatar: freelancer.avatar,
          freelancerTitle: freelancer.title,
          bidAmount: Number(data.bidAmount),
          estimatedDuration: data.estimatedDuration || '1 month',
          coverLetter: data.coverLetter,
          status: 'SUBMITTED',
          createdAt: new Date().toISOString().split('T')[0]
        };
        store.proposals.unshift(newProposal);
        job.proposalsCount += 1;
        return { proposal: newProposal };
      }
    );
  },

  async updateProposalStatus(
    proposalId: string,
    status: 'UNDER_REVIEW' | 'ACCEPTED' | 'DECLINED'
  ): Promise<{ proposal: Proposal }> {
    return fetchJsonOrFallback(
      `/api/proposals/${proposalId}/status`,
      {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status })
      },
      () => {
        const proposal = store.proposals.find((p) => p.id === proposalId);
        if (!proposal) throw new Error('Proposal not found');
        proposal.status = status;
        return { proposal };
      }
    );
  },

  // Reviews
  async submitReview(
    freelancerId: string,
    reviewData: {
      clientName: string;
      clientCompany: string;
      rating: number;
      comment: string;
      projectTitle: string;
    }
  ): Promise<{ review: Review }> {
    return fetchJsonOrFallback(
      `/api/freelancers/${freelancerId}/reviews`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(reviewData)
      },
      () => {
        const freelancer = store.freelancers.find((f) => f.id === freelancerId);
        if (!freelancer) throw new Error('Freelancer not found');
        const newReview: Review = {
          id: `rev_${Date.now()}`,
          freelancerId: freelancer.id,
          clientName: reviewData.clientName || 'Verified Client',
          clientCompany: reviewData.clientCompany || 'Enterprise Client',
          rating: Number(reviewData.rating),
          comment: reviewData.comment,
          projectTitle: reviewData.projectTitle || 'Full Stack Project',
          date: 'Just now'
        };
        store.reviews.unshift(newReview);
        freelancer.totalJobs += 1;
        return { review: newReview };
      }
    );
  },

  // AI Scoping Recommendation
  async generateScope(quizAnswers: {
    goal: string;
    budgetTimeline: string;
    techStack: string;
  }): Promise<{ recommendation: ScopeRecommendation }> {
    return fetchJsonOrFallback(
      '/api/scoping/generate',
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(quizAnswers)
      },
      () => ({
        recommendation: generateScopeRecommendation(quizAnswers)
      })
    );
  }
};
