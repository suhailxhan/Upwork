import React, { useState, useEffect } from 'react';
import { Briefcase, FileCheck, CheckCircle2, XCircle, Clock, DollarSign, Plus, ArrowUpRight } from 'lucide-react';
import { api } from '../services/api';
import { Job, Proposal, User } from '../../server';

interface DashboardPageProps {
  currentUser: User | null;
  currentRole: 'CLIENT' | 'FREELANCER';
  onPostJobClick: () => void;
  onBrowseJobsClick: () => void;
}

export const DashboardPage: React.FC<DashboardPageProps> = ({
  currentUser,
  currentRole,
  onPostJobClick,
  onBrowseJobsClick
}) => {
  const [activeTab, setActiveTab] = useState<'jobs' | 'proposals'>('jobs');
  const [jobs, setJobs] = useState<Job[]>([]);
  const [proposals, setProposals] = useState<Proposal[]>([]);
  const [loading, setLoading] = useState(true);

  const loadData = async () => {
    setLoading(true);
    try {
      const [jobsRes] = await Promise.all([api.getJobs()]);
      setJobs(jobsRes.jobs);

      // Collect proposals from first couple jobs
      if (jobsRes.jobs.length > 0) {
        const pList = await Promise.all(
          jobsRes.jobs.slice(0, 3).map((j) => api.getJobById(j.id).then((r) => r.proposals))
        );
        setProposals(pList.flat());
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleStatusChange = async (proposalId: string, newStatus: 'ACCEPTED' | 'DECLINED') => {
    try {
      await api.updateProposalStatus(proposalId, newStatus);
      setProposals((prev) =>
        prev.map((p) => (p.id === proposalId ? { ...p, status: newStatus } : p))
      );
    } catch (err) {
      console.error('Failed to update proposal status:', err);
    }
  };

  return (
    <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Workspace Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-[#14A800]">
            {currentRole === 'CLIENT' ? 'Client Workspace' : 'Freelancer Workspace'}
          </span>
          <h1 className="font-display text-2xl sm:text-3xl font-medium text-[#001E00] mt-0.5">
            Welcome back, {currentUser?.name || 'Partner'}
          </h1>
        </div>

        <div className="flex items-center gap-3">
          {currentRole === 'CLIENT' ? (
            <button
              onClick={onPostJobClick}
              className="flex items-center gap-1.5 px-5 py-2.5 bg-[#14A800] hover:bg-[#108A00] text-white text-xs font-bold rounded-full transition-colors cursor-pointer shadow-sm"
            >
              <Plus className="w-4 h-4" />
              <span>Post a Job</span>
            </button>
          ) : (
            <button
              onClick={onBrowseJobsClick}
              className="flex items-center gap-1.5 px-5 py-2.5 bg-[#14A800] hover:bg-[#108A00] text-white text-xs font-bold rounded-full transition-colors cursor-pointer shadow-sm"
            >
              <Briefcase className="w-4 h-4" />
              <span>Find Contracts</span>
            </button>
          )}
        </div>
      </div>

      {/* KPI Overview Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 mb-8">
        <div className="bg-white p-5 rounded-2xl border border-[#D5E0D5] shadow-sm">
          <div className="text-xs text-[#5E6D55] font-semibold mb-1">
            {currentRole === 'CLIENT' ? 'Active Jobs' : 'Active Contracts'}
          </div>
          <div className="text-2xl font-bold text-[#001E00]">
            {currentRole === 'CLIENT' ? jobs.length : '3 active'}
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-[#D5E0D5] shadow-sm">
          <div className="text-xs text-[#5E6D55] font-semibold mb-1">
            {currentRole === 'CLIENT' ? 'Proposals Received' : 'Proposals Sent'}
          </div>
          <div className="text-2xl font-bold text-[#14A800]">
            {proposals.length} proposals
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-[#D5E0D5] shadow-sm">
          <div className="text-xs text-[#5E6D55] font-semibold mb-1">
            {currentRole === 'CLIENT' ? 'Milestone Escrow Funded' : 'Total Earnings'}
          </div>
          <div className="text-2xl font-bold text-[#001E00]">
            {currentRole === 'CLIENT' ? '$14,500' : '$160,000+'}
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-[#D5E0D5] shadow-sm">
          <div className="text-xs text-[#5E6D55] font-semibold mb-1">
            Platform Standing
          </div>
          <div className="text-2xl font-bold text-[#001E00] flex items-center gap-1">
            <span className="text-[#14A800]">100%</span>
            <span className="text-xs text-[#5E6D55] font-normal">Job Success</span>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-[#D5E0D5] mb-6">
        <button
          onClick={() => setActiveTab('jobs')}
          className={`pb-3 px-4 text-xs font-bold transition-colors cursor-pointer ${
            activeTab === 'jobs'
              ? 'text-[#14A800] border-b-2 border-[#14A800]'
              : 'text-[#5E6D55] hover:text-[#001E00]'
          }`}
        >
          {currentRole === 'CLIENT' ? 'My Posted Jobs' : 'Available Matching Jobs'}
        </button>
        <button
          onClick={() => setActiveTab('proposals')}
          className={`pb-3 px-4 text-xs font-bold transition-colors cursor-pointer ${
            activeTab === 'proposals'
              ? 'text-[#14A800] border-b-2 border-[#14A800]'
              : 'text-[#5E6D55] hover:text-[#001E00]'
          }`}
        >
          {currentRole === 'CLIENT' ? `Received Proposals (${proposals.length})` : 'Submitted Proposals'}
        </button>
      </div>

      {/* Tab 1: Jobs Content */}
      {activeTab === 'jobs' && (
        <div className="space-y-4">
          {jobs.map((job) => (
            <div
              key={job.id}
              className="bg-white rounded-2xl border border-[#D5E0D5] p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-sm"
            >
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="px-2 py-0.5 text-[10px] font-bold bg-[#F2F7F2] text-[#14A800] rounded-full uppercase">
                    {job.status}
                  </span>
                  <span className="text-xs text-[#5E6D55]">Posted on {job.createdAt}</span>
                </div>
                <h3 className="text-base font-bold text-[#001E00]">{job.title}</h3>
                <div className="text-xs text-[#5E6D55] mt-1">
                  {job.budgetType === 'HOURLY'
                    ? `$${job.hourlyMin} - $${job.hourlyMax}/hr`
                    : `$${job.fixedBudget?.toLocaleString()} fixed`}
                  <span className="mx-2">·</span>
                  <span>{job.proposalsCount} proposals</span>
                </div>
              </div>

              <div className="flex items-center gap-2 self-start sm:self-auto">
                <button
                  onClick={() => setActiveTab('proposals')}
                  className="px-4 py-2 text-xs font-semibold text-[#14A800] bg-[#F2F7F2] hover:bg-[#E4EBE4] rounded-full transition-colors cursor-pointer"
                >
                  Review Proposals ({job.proposalsCount})
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Tab 2: Proposals Content */}
      {activeTab === 'proposals' && (
        <div className="space-y-4">
          {proposals.length === 0 ? (
            <div className="py-12 text-center text-xs text-[#5E6D55] bg-white rounded-2xl border border-[#D5E0D5]">
              No proposals submitted yet.
            </div>
          ) : (
            proposals.map((prop) => (
              <div
                key={prop.id}
                className="bg-white rounded-2xl border border-[#D5E0D5] p-6 shadow-sm flex flex-col gap-4"
              >
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <img
                      src={prop.freelancerAvatar}
                      alt={prop.freelancerName}
                      className="w-12 h-12 rounded-full object-cover border border-[#D5E0D5]"
                    />
                    <div>
                      <div className="text-sm font-bold text-[#001E00]">{prop.freelancerName}</div>
                      <div className="text-xs text-[#5E6D55]">{prop.freelancerTitle}</div>
                      <div className="text-[11px] font-semibold text-[#14A800] mt-0.5">
                        Applied for: {prop.jobTitle}
                      </div>
                    </div>
                  </div>

                  <div className="text-left sm:text-right">
                    <div className="text-base font-bold text-[#001E00]">
                      ${prop.bidAmount} {prop.estimatedDuration ? `· ${prop.estimatedDuration}` : ''}
                    </div>
                    <span
                      className={`inline-block px-2.5 py-0.5 rounded-full text-[11px] font-bold mt-1 ${
                        prop.status === 'ACCEPTED'
                          ? 'bg-emerald-100 text-emerald-800'
                          : prop.status === 'DECLINED'
                          ? 'bg-red-100 text-red-800'
                          : 'bg-amber-100 text-amber-800'
                      }`}
                    >
                      {prop.status.replace('_', ' ')}
                    </span>
                  </div>
                </div>

                <div className="p-4 bg-[#F9F9F9] rounded-xl text-xs text-[#001E00] leading-relaxed italic">
                  "{prop.coverLetter}"
                </div>

                {/* Client Review Actions */}
                {currentRole === 'CLIENT' && prop.status === 'UNDER_REVIEW' && (
                  <div className="pt-2 flex items-center justify-end gap-2 border-t border-[#D5E0D5]/60">
                    <button
                      onClick={() => handleStatusChange(prop.id, 'DECLINED')}
                      className="flex items-center gap-1 px-4 py-1.5 text-xs font-semibold text-red-600 hover:bg-red-50 rounded-full border border-red-200 cursor-pointer"
                    >
                      <XCircle className="w-3.5 h-3.5" />
                      <span>Decline</span>
                    </button>
                    <button
                      onClick={() => handleStatusChange(prop.id, 'ACCEPTED')}
                      className="flex items-center gap-1 px-5 py-1.5 text-xs font-bold text-white bg-[#14A800] hover:bg-[#108A00] rounded-full transition-colors cursor-pointer shadow-sm"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>Accept & Hire</span>
                    </button>
                  </div>
                )}
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
};
