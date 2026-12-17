// Dedicated API Client Layer matching Section 7 of Upwork specification
import { FreelancerProfile, Job, Proposal, Review, User } from '../../server';

export interface ScopeRecommendation {
  recommendedTitle: string;
  summary: string;
  recommendedSkills: string[];
  estimatedBudget: string;
  suggestedDuration: string;
  matchingTalent: FreelancerProfile[];
}

export const api = {
  // Auth
  async login(email: string): Promise<{ user: User; token: string }> {
    const res = await fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email })
    });
    if (!res.ok) {
      const err = await res.json();
      throw new Error(err.error || 'Failed to login');
    }
    return res.json();
  },

  async register(data: {
    name: string;
    email: string;
    role: 'CLIENT' | 'FREELANCER';
    location?: string;
    title?: string;
  }): Promise<{ user: User; token: string }> {
    const res = await fetch('/api/auth/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    if (!res.ok) {
      const err = await res.json();
      throw new Error(err.error || 'Failed to register');
    }
    return res.json();
  },

  async getMe(): Promise<{ user: User }> {
    const res = await fetch('/api/auth/me');
    if (!res.ok) throw new Error('Failed to fetch user');
    return res.json();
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

    const res = await fetch(`/api/freelancers?${query.toString()}`);
    if (!res.ok) throw new Error('Failed to fetch freelancers');
    return res.json();
  },

  async getFreelancerById(id: string): Promise<{ freelancer: FreelancerProfile; reviews: Review[] }> {
    const res = await fetch(`/api/freelancers/${id}`);
    if (!res.ok) throw new Error('Failed to fetch freelancer profile');
    return res.json();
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

    const res = await fetch(`/api/jobs?${query.toString()}`);
    if (!res.ok) throw new Error('Failed to fetch jobs');
    return res.json();
  },

  async getJobById(id: string): Promise<{ job: Job; proposals: Proposal[] }> {
    const res = await fetch(`/api/jobs/${id}`);
    if (!res.ok) throw new Error('Failed to fetch job details');
    return res.json();
  },

  async createJob(jobData: Partial<Job>): Promise<{ job: Job }> {
    const res = await fetch('/api/jobs', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(jobData)
    });
    if (!res.ok) {
      const err = await res.json();
      throw new Error(err.error || 'Failed to create job');
    }
    return res.json();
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
    const res = await fetch(`/api/jobs/${jobId}/proposals`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    if (!res.ok) {
      const err = await res.json();
      throw new Error(err.error || 'Failed to submit proposal');
    }
    return res.json();
  },

  async updateProposalStatus(
    proposalId: string,
    status: 'UNDER_REVIEW' | 'ACCEPTED' | 'DECLINED'
  ): Promise<{ proposal: Proposal }> {
    const res = await fetch(`/api/proposals/${proposalId}/status`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status })
    });
    if (!res.ok) throw new Error('Failed to update proposal status');
    return res.json();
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
    const res = await fetch(`/api/freelancers/${freelancerId}/reviews`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(reviewData)
    });
    if (!res.ok) throw new Error('Failed to submit review');
    return res.json();
  },

  // AI Scoping Recommendation
  async generateScope(quizAnswers: {
    goal: string;
    budgetTimeline: string;
    techStack: string;
  }): Promise<{ recommendation: ScopeRecommendation }> {
    const res = await fetch('/api/scoping/generate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(quizAnswers)
    });
    if (!res.ok) throw new Error('Failed to generate scope recommendation');
    return res.json();
  }
};
