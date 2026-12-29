import React, { useState, useEffect } from 'react';
import { Search, Filter, Briefcase, MapPin, CheckCircle, Clock, DollarSign, Send, Plus } from 'lucide-react';
import { api } from '../services/api';
import { Job, User } from '../../server';

interface JobsPageProps {
  currentUser: User | null;
  onApplyJob: (job: Job) => void;
  onPostJobClick: () => void;
}

export const JobsPage: React.FC<JobsPageProps> = ({ currentUser, onApplyJob, onPostJobClick }) => {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All Categories');
  const [budgetType, setBudgetType] = useState('ALL');
  const [experienceLevel, setExperienceLevel] = useState('ALL');

  const categories = [
    'All Categories',
    'Development & IT',
    'AI & Automation',
    'Design & Creative',
    'Marketing'
  ];

  const fetchJobsList = async () => {
    setLoading(true);
    try {
      const res = await api.getJobs({
        q: searchQuery || undefined,
        category: selectedCategory !== 'All Categories' ? selectedCategory : undefined,
        budgetType: budgetType !== 'ALL' ? budgetType : undefined,
        experienceLevel: experienceLevel !== 'ALL' ? experienceLevel : undefined
      });
      setJobs(res.jobs);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchJobsList();
  }, [selectedCategory, budgetType, experienceLevel]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    fetchJobsList();
  };

  return (
    <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Top Banner & Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-medium text-[#001E00]">
            Browse Open Contracts & Jobs
          </h1>
          <p className="text-xs sm:text-sm text-[#5E6D55] mt-1">
            Discover verified enterprise engineering projects powered by modern tech stacks.
          </p>
        </div>

        <button
          onClick={onPostJobClick}
          className="flex items-center gap-1.5 px-5 py-2.5 bg-[#14A800] hover:bg-[#108A00] text-white text-xs font-bold rounded-full transition-colors cursor-pointer self-start sm:self-auto shadow-sm"
        >
          <Plus className="w-4 h-4" />
          <span>Post a New Job</span>
        </button>
      </div>

      {/* Search & Filter Controls Bar */}
      <div className="bg-[#F2F7F2] p-4 rounded-2xl border border-[#D5E0D5] mb-8">
        <form onSubmit={handleSearchSubmit} className="flex gap-2 mb-4">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-[#5E6D55] absolute left-3.5 top-3" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search jobs by title, skills (e.g. Java 21, Spring Boot, React, MySQL)..."
              className="w-full text-xs sm:text-sm pl-10 pr-4 py-2.5 bg-white border border-[#D5E0D5] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#14A800]"
            />
          </div>
          <button
            type="submit"
            className="px-5 py-2.5 bg-[#14A800] hover:bg-[#108A00] text-white text-xs font-bold rounded-xl transition-colors cursor-pointer shrink-0"
          >
            Search
          </button>
        </form>

        {/* Filters Row */}
        <div className="flex flex-wrap items-center gap-3 text-xs">
          {/* Category Dropdown */}
          <div className="flex items-center gap-1.5">
            <span className="text-[#5E6D55] font-semibold">Category:</span>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="px-2.5 py-1.5 bg-white border border-[#D5E0D5] rounded-lg font-medium text-[#001E00]"
            >
              {categories.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>

          {/* Budget Type */}
          <div className="flex items-center gap-1.5">
            <span className="text-[#5E6D55] font-semibold">Budget:</span>
            <select
              value={budgetType}
              onChange={(e) => setBudgetType(e.target.value)}
              className="px-2.5 py-1.5 bg-white border border-[#D5E0D5] rounded-lg font-medium text-[#001E00]"
            >
              <option value="ALL">All Budget Types</option>
              <option value="HOURLY">Hourly Only</option>
              <option value="FIXED">Fixed Price Only</option>
            </select>
          </div>

          {/* Experience Level */}
          <div className="flex items-center gap-1.5">
            <span className="text-[#5E6D55] font-semibold">Level:</span>
            <select
              value={experienceLevel}
              onChange={(e) => setExperienceLevel(e.target.value)}
              className="px-2.5 py-1.5 bg-white border border-[#D5E0D5] rounded-lg font-medium text-[#001E00]"
            >
              <option value="ALL">All Experience Levels</option>
              <option value="ENTRY">Entry Level</option>
              <option value="INTERMEDIATE">Intermediate</option>
              <option value="EXPERT">Expert</option>
            </select>
          </div>
        </div>
      </div>

      {/* Jobs List */}
      {loading ? (
        <div className="py-20 text-center text-xs text-[#5E6D55]">Loading open contracts...</div>
      ) : jobs.length === 0 ? (
        <div className="py-16 text-center bg-[#F2F7F2] rounded-2xl border border-[#D5E0D5]">
          <Briefcase className="w-10 h-10 text-[#5E6D55] mx-auto mb-3" />
          <h3 className="text-base font-bold text-[#001E00] mb-1">No matching jobs found</h3>
          <p className="text-xs text-[#5E6D55] mb-4">Try adjusting your filters or search keywords.</p>
          <button
            onClick={() => {
              setSearchQuery('');
              setSelectedCategory('All Categories');
              setBudgetType('ALL');
              setExperienceLevel('ALL');
            }}
            className="px-4 py-2 text-xs font-semibold text-[#14A800] bg-white border border-[#14A800] rounded-full hover:bg-[#F2F7F2]"
          >
            Clear Filters
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="text-xs font-semibold text-[#5E6D55]">
            Showing {jobs.length} jobs matching your criteria
          </div>

          {jobs.map((job) => (
            <div
              key={job.id}
              className="bg-white rounded-2xl border border-[#D5E0D5] hover:border-[#14A800] p-6 transition-all shadow-sm hover:shadow-md"
            >
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-3">
                <div>
                  <span className="text-[11px] text-[#5E6D55] mb-1 block">
                    Posted on {job.createdAt} · {job.category}
                  </span>
                  <h3 className="text-base sm:text-lg font-bold text-[#001E00] hover:text-[#14A800] cursor-pointer transition-colors">
                    {job.title}
                  </h3>
                </div>

                <div className="text-left sm:text-right shrink-0">
                  <div className="text-base sm:text-lg font-bold text-[#001E00]">
                    {job.budgetType === 'HOURLY'
                      ? `$${job.hourlyMin} - $${job.hourlyMax}/hr`
                      : `$${job.fixedBudget?.toLocaleString()}`}
                  </div>
                  <div className="text-[11px] text-[#5E6D55]">
                    {job.budgetType === 'HOURLY' ? 'Hourly Rate' : 'Fixed Price Budget'}
                  </div>
                </div>
              </div>

              {/* Description */}
              <p className="text-xs sm:text-sm text-[#5E6D55] leading-relaxed mb-4 line-clamp-3">
                {job.description}
              </p>

              {/* Skills */}
              <div className="flex flex-wrap gap-1.5 mb-5">
                {job.requiredSkills.map((sk) => (
                  <span
                    key={sk}
                    className="px-2.5 py-1 text-xs font-medium bg-[#F2F7F2] text-[#001E00] rounded-full border border-[#D5E0D5]"
                  >
                    {sk}
                  </span>
                ))}
              </div>

              {/* Client Verification and Action Footer */}
              <div className="pt-4 border-t border-[#D5E0D5]/60 flex flex-wrap items-center justify-between gap-4 text-xs">
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[#5E6D55]">
                  <div className="flex items-center gap-1 font-semibold text-[#001E00]">
                    <CheckCircle className="w-3.5 h-3.5 text-[#14A800]" />
                    <span>Payment Verified</span>
                  </div>
                  <span>·</span>
                  <span>{job.clientSpent}</span>
                  <span>·</span>
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-[#5E6D55]" />
                    <span>{job.clientLocation}</span>
                  </span>
                  <span>·</span>
                  <span>Proposals: {job.proposalsCount}</span>
                </div>

                <button
                  onClick={() => onApplyJob(job)}
                  className="flex items-center gap-1.5 px-5 py-2 bg-[#14A800] hover:bg-[#108A00] text-white text-xs font-bold rounded-full transition-colors cursor-pointer shadow-sm ml-auto"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Submit a Proposal</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
