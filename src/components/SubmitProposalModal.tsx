import React, { useState } from 'react';
import { X, Send, DollarSign, Clock, ShieldCheck } from 'lucide-react';
import { api } from '../services/api';
import { Job, Proposal, User } from '../../server';

interface SubmitProposalModalProps {
  isOpen: boolean;
  onClose: () => void;
  job: Job | null;
  currentUser: User | null;
  onProposalSubmitted: (proposal: Proposal) => void;
}

export const SubmitProposalModal: React.FC<SubmitProposalModalProps> = ({
  isOpen,
  onClose,
  job,
  currentUser,
  onProposalSubmitted
}) => {
  const [bidAmount, setBidAmount] = useState<string>(
    job?.budgetType === 'HOURLY' ? String(job.hourlyMin || 75) : String(job?.fixedBudget || 3000)
  );
  const [duration, setDuration] = useState('1 to 3 months');
  const [coverLetter, setCoverLetter] = useState(
    'I have extensive production experience building enterprise applications with Java 21, Spring Boot, and modern React. I would love to collaborate on this milestone and ensure robust test coverage and clean architectural design.'
  );
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!isOpen || !job) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!bidAmount || !coverLetter.trim()) {
      setError('Bid amount and cover letter are required.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await api.submitProposal(job.id, {
        freelancerId: currentUser?.id === 'usr_f1' ? 'fl_1' : 'fl_1',
        bidAmount: Number(bidAmount),
        estimatedDuration: duration,
        coverLetter: coverLetter.trim()
      });

      onProposalSubmitted(res.proposal);
      onClose();
    } catch (err: any) {
      setError(err.message || 'Failed to submit proposal.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm overflow-y-auto">
      <div className="bg-white rounded-3xl border border-[#D5E0D5] max-w-2xl w-full p-6 sm:p-8 shadow-2xl my-8">
        <div className="flex items-center justify-between pb-4 border-b border-[#D5E0D5]">
          <div>
            <span className="text-[11px] font-bold text-[#14A800] uppercase tracking-wider">
              Submit Proposal
            </span>
            <h2 className="text-base sm:text-lg font-bold text-[#001E00] leading-snug line-clamp-1">
              {job.title}
            </h2>
          </div>

          <button
            onClick={onClose}
            className="p-2 text-[#5E6D55] hover:text-[#001E00] rounded-full hover:bg-[#F2F7F2] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {error && (
          <div className="mt-4 p-3 bg-red-50 border border-red-200 text-red-700 text-xs rounded-xl">
            {error}
          </div>
        )}

        {/* Job Brief Card */}
        <div className="mt-4 p-4 bg-[#F2F7F2] rounded-xl text-xs text-[#001E00]">
          <div className="flex items-center justify-between mb-1.5">
            <span className="font-semibold text-[#5E6D55]">Client: {job.clientName}</span>
            <span className="font-bold text-[#001E00]">
              {job.budgetType === 'HOURLY'
                ? `$${job.hourlyMin} - $${job.hourlyMax}/hr`
                : `$${job.fixedBudget?.toLocaleString()} fixed budget`}
            </span>
          </div>
          <p className="text-[#5E6D55] line-clamp-2 leading-relaxed">
            {job.description}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 mt-6">
          {/* Bid terms */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-[#001E00] mb-1">
                Your Bid ({job.budgetType === 'HOURLY' ? '$/hr' : 'Total $'}) *
              </label>
              <div className="relative">
                <span className="absolute left-3.5 top-2.5 text-xs text-[#5E6D55] font-bold">$</span>
                <input
                  type="number"
                  required
                  min="1"
                  value={bidAmount}
                  onChange={(e) => setBidAmount(e.target.value)}
                  className="w-full text-xs sm:text-sm pl-8 pr-4 py-2.5 bg-[#F9F9F9] border border-[#D5E0D5] rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#14A800]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#001E00] mb-1">
                Estimated Timeline *
              </label>
              <select
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
                className="w-full text-xs sm:text-sm px-3.5 py-2.5 bg-[#F9F9F9] border border-[#D5E0D5] rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#14A800]"
              >
                <option value="Less than 1 month">Less than 1 month</option>
                <option value="1 to 3 months">1 to 3 months</option>
                <option value="3 to 6 months">3 to 6 months</option>
                <option value="More than 6 months">More than 6 months</option>
              </select>
            </div>
          </div>

          {/* Cover Letter */}
          <div>
            <label className="block text-xs font-bold text-[#001E00] mb-1">
              Cover Letter & Technical Approach *
            </label>
            <textarea
              required
              rows={5}
              value={coverLetter}
              onChange={(e) => setCoverLetter(e.target.value)}
              placeholder="Explain why you are the best fit for this project, relevant frameworks used, and initial implementation thoughts..."
              className="w-full text-xs sm:text-sm px-4 py-2.5 bg-[#F9F9F9] border border-[#D5E0D5] rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#14A800]"
            />
          </div>

          {/* DevPort Protection Notice */}
          <div className="flex items-center gap-2 p-3 bg-emerald-50 rounded-xl text-emerald-800 text-[11px]">
            <ShieldCheck className="w-4 h-4 text-[#14A800] shrink-0" />
            <span>Includes DevPort Hourly Payment Protection & Milestone Escrow.</span>
          </div>

          {/* Actions */}
          <div className="pt-4 border-t border-[#D5E0D5] flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2 text-xs font-semibold text-[#5E6D55] hover:text-[#001E00] cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="flex items-center gap-1.5 px-6 py-2.5 bg-[#14A800] hover:bg-[#108A00] text-white text-xs font-bold rounded-full transition-colors cursor-pointer disabled:opacity-50 shadow-sm"
            >
              <Send className="w-3.5 h-3.5" />
              <span>{submitting ? 'Submitting...' : 'Send Proposal'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
