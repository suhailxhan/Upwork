import React, { useState } from 'react';
import { X, Briefcase, Plus, Check } from 'lucide-react';
import { api } from '../services/api';
import { Job, User } from '../../server';

interface PostJobModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentUser: User | null;
  onJobCreated: (job: Job) => void;
  initialScopeData?: {
    recommendedTitle?: string;
    summary?: string;
    recommendedSkills?: string[];
    estimatedBudget?: string;
  };
}

export const PostJobModal: React.FC<PostJobModalProps> = ({
  isOpen,
  onClose,
  currentUser,
  onJobCreated,
  initialScopeData
}) => {
  const [title, setTitle] = useState(initialScopeData?.recommendedTitle || '');
  const [category, setCategory] = useState('Development & IT');
  const [description, setDescription] = useState(initialScopeData?.summary || '');
  const [skillsText, setSkillsText] = useState(
    initialScopeData?.recommendedSkills?.join(', ') || 'Java 21, Spring Boot, React, MySQL'
  );
  const [budgetType, setBudgetType] = useState<'HOURLY' | 'FIXED'>('HOURLY');
  const [hourlyMin, setHourlyMin] = useState('60');
  const [hourlyMax, setHourlyMax] = useState('95');
  const [fixedBudget, setFixedBudget] = useState('3500');
  const [experienceLevel, setExperienceLevel] = useState<'ENTRY' | 'INTERMEDIATE' | 'EXPERT'>('INTERMEDIATE');
  const [duration, setDuration] = useState('1 to 3 months');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!title.trim() || !description.trim()) {
      setError('Job title and project description are required.');
      return;
    }

    setSubmitting(true);
    try {
      const skills = skillsText
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean);

      const res = await api.createJob({
        clientId: currentUser?.id || 'usr_c1',
        clientName: currentUser?.company || currentUser?.name || 'FinScale Technologies',
        clientLocation: currentUser?.location || 'San Francisco, CA',
        title: title.trim(),
        category,
        description: description.trim(),
        requiredSkills: skills.length > 0 ? skills : ['Full Stack Development'],
        budgetType,
        hourlyMin: budgetType === 'HOURLY' ? Number(hourlyMin) : undefined,
        hourlyMax: budgetType === 'HOURLY' ? Number(hourlyMax) : undefined,
        fixedBudget: budgetType === 'FIXED' ? Number(fixedBudget) : undefined,
        experienceLevel,
        projectDuration: duration
      });

      onJobCreated(res.job);
      onClose();
    } catch (err: any) {
      setError(err.message || 'Failed to post job. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm overflow-y-auto">
      <div className="bg-white rounded-3xl border border-[#D5E0D5] max-w-2xl w-full p-6 sm:p-8 shadow-2xl my-8">
        <div className="flex items-center justify-between pb-4 border-b border-[#D5E0D5]">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-full bg-[#14A800]/10 flex items-center justify-center">
              <Briefcase className="w-5 h-5 text-[#14A800]" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-[#001E00]">Post a Job on DevPort</h2>
              <p className="text-xs text-[#5E6D55]">Reach top verified full-stack talent in minutes</p>
            </div>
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

        <form onSubmit={handleSubmit} className="space-y-4 mt-6">
          {/* Job Title */}
          <div>
            <label className="block text-xs font-bold text-[#001E00] mb-1">
              Job Title *
            </label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Senior Java 21 & React Architect for Scalable Marketplace"
              className="w-full text-xs sm:text-sm px-4 py-2.5 bg-[#F2F7F2] border border-[#D5E0D5] rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#14A800]"
            />
          </div>

          {/* Category & Experience */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-[#001E00] mb-1">
                Category
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full text-xs sm:text-sm px-3.5 py-2.5 bg-[#F2F7F2] border border-[#D5E0D5] rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#14A800]"
              >
                <option value="Development & IT">Development & IT</option>
                <option value="AI & Automation">AI & Automation</option>
                <option value="Design & Creative">Design & Creative</option>
                <option value="Marketing">Marketing</option>
                <option value="Data & Analytics">Data & Analytics</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#001E00] mb-1">
                Experience Level
              </label>
              <select
                value={experienceLevel}
                onChange={(e) => setExperienceLevel(e.target.value as any)}
                className="w-full text-xs sm:text-sm px-3.5 py-2.5 bg-[#F2F7F2] border border-[#D5E0D5] rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#14A800]"
              >
                <option value="ENTRY">Entry Level</option>
                <option value="INTERMEDIATE">Intermediate (2-5 years)</option>
                <option value="EXPERT">Expert / Staff Level (5+ years)</option>
              </select>
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="block text-xs font-bold text-[#001E00] mb-1">
              Project Description *
            </label>
            <textarea
              required
              rows={4}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Outline your project scope, deliverables, architecture requirements, and milestone expectations..."
              className="w-full text-xs sm:text-sm px-4 py-2.5 bg-[#F2F7F2] border border-[#D5E0D5] rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#14A800]"
            />
          </div>

          {/* Required Skills */}
          <div>
            <label className="block text-xs font-bold text-[#001E00] mb-1">
              Required Skills (comma separated)
            </label>
            <input
              type="text"
              value={skillsText}
              onChange={(e) => setSkillsText(e.target.value)}
              placeholder="Java 21, Spring Boot, React, MySQL, REST API"
              className="w-full text-xs sm:text-sm px-4 py-2.5 bg-[#F2F7F2] border border-[#D5E0D5] rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#14A800]"
            />
          </div>

          {/* Budget Type Toggle & Values */}
          <div>
            <label className="block text-xs font-bold text-[#001E00] mb-1.5">
              Budget Type
            </label>
            <div className="flex gap-3 mb-3">
              <button
                type="button"
                onClick={() => setBudgetType('HOURLY')}
                className={`flex-1 py-2 text-xs font-semibold rounded-xl border transition-all cursor-pointer ${
                  budgetType === 'HOURLY'
                    ? 'bg-[#14A800] text-white border-[#14A800]'
                    : 'bg-[#F2F7F2] text-[#001E00] border-[#D5E0D5]'
                }`}
              >
                Hourly Rate
              </button>
              <button
                type="button"
                onClick={() => setBudgetType('FIXED')}
                className={`flex-1 py-2 text-xs font-semibold rounded-xl border transition-all cursor-pointer ${
                  budgetType === 'FIXED'
                    ? 'bg-[#14A800] text-white border-[#14A800]'
                    : 'bg-[#F2F7F2] text-[#001E00] border-[#D5E0D5]'
                }`}
              >
                Fixed Price
              </button>
            </div>

            {budgetType === 'HOURLY' ? (
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <span className="text-[11px] text-[#5E6D55]">Min ($/hr)</span>
                  <input
                    type="number"
                    min="10"
                    max="300"
                    value={hourlyMin}
                    onChange={(e) => setHourlyMin(e.target.value)}
                    className="w-full text-xs px-3 py-2 bg-[#F2F7F2] border border-[#D5E0D5] rounded-lg mt-0.5"
                  />
                </div>
                <div>
                  <span className="text-[11px] text-[#5E6D55]">Max ($/hr)</span>
                  <input
                    type="number"
                    min="15"
                    max="500"
                    value={hourlyMax}
                    onChange={(e) => setHourlyMax(e.target.value)}
                    className="w-full text-xs px-3 py-2 bg-[#F2F7F2] border border-[#D5E0D5] rounded-lg mt-0.5"
                  />
                </div>
              </div>
            ) : (
              <div>
                <span className="text-[11px] text-[#5E6D55]">Estimated Total Budget ($)</span>
                <input
                  type="number"
                  min="100"
                  value={fixedBudget}
                  onChange={(e) => setFixedBudget(e.target.value)}
                  className="w-full text-xs px-3 py-2 bg-[#F2F7F2] border border-[#D5E0D5] rounded-lg mt-0.5"
                />
              </div>
            )}
          </div>

          {/* Form Actions */}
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
              className="px-6 py-2.5 bg-[#14A800] hover:bg-[#108A00] text-white text-xs font-bold rounded-full transition-colors cursor-pointer disabled:opacity-50 shadow-sm"
            >
              {submitting ? 'Publishing...' : 'Post Job Free'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
