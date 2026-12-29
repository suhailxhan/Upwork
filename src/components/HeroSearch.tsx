import React, { useState } from 'react';
import { Search, ArrowRight, ShieldCheck, Zap, Sparkles } from 'lucide-react';

interface HeroSearchProps {
  onSearch: (query: string) => void;
  onPostJobClick: () => void;
  onBrowseJobsClick: () => void;
  currentRole: 'CLIENT' | 'FREELANCER';
  onRoleChange: (role: 'CLIENT' | 'FREELANCER') => void;
}

const POPULAR_CHIPS = [
  'Full-Stack Java 21 & React',
  'Spring Boot Microservices',
  'AI Workflow Automation',
  'DevPort Air Design System',
  'MySQL & JPA Hibernate'
];

const TRUST_LOGOS = ['AIRBNB', 'DATABRICKS', 'CLOUDFLARE', 'MICROSOFT', 'GRAMMARLY', 'SCALE AI'];

export const HeroSearch: React.FC<HeroSearchProps> = ({
  onSearch,
  onPostJobClick,
  onBrowseJobsClick,
  currentRole,
  onRoleChange
}) => {
  const [query, setQuery] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (currentRole === 'FREELANCER') {
      onBrowseJobsClick();
    } else {
      onSearch(query.trim());
    }
  };

  return (
    <section className="relative bg-[#13544E] text-white overflow-hidden">
      {/* Background workspace photo with deep forest tint */}
      <div className="absolute inset-0">
        <img
          src="/src/assets/images/hero_upwork_workspace_1797484462490.jpg"
          alt="DevPort Collaborative Loft Workspace"
          className="w-full h-full object-cover object-center opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#001E00]/80 via-[#13544E]/75 to-[#13544E]/65" />
      </div>

      <div className="relative z-10 max-w-[1360px] mx-auto px-4 sm:px-8 pt-14 pb-12 lg:pt-20 lg:pb-14">
        {/* Dual-Audience Mode Switcher */}
        <div className="inline-flex items-center p-1 rounded-full bg-white/10 border border-white/20 backdrop-blur-sm mb-8">
          <button
            type="button"
            onClick={() => onRoleChange('CLIENT')}
            className={`px-4 py-1.5 text-xs font-semibold rounded-full transition-all cursor-pointer ${
              currentRole === 'CLIENT'
                ? 'bg-white text-[#001E00] shadow-sm'
                : 'text-white/85 hover:text-white'
            }`}
          >
            Hire talent
          </button>
          <button
            type="button"
            onClick={() => onRoleChange('FREELANCER')}
            className={`px-4 py-1.5 text-xs font-semibold rounded-full transition-all cursor-pointer ${
              currentRole === 'FREELANCER'
                ? 'bg-white text-[#001E00] shadow-sm'
                : 'text-white/85 hover:text-white'
            }`}
          >
            Find work
          </button>
        </div>

        {/* Display Headline + Lead Copy */}
        <div className="max-w-2xl mb-8">
          <h1 className="font-display text-4xl sm:text-5xl lg:text-[56px] font-medium leading-[1.08] tracking-[-0.02em] text-white mb-5">
            Work at the speed
            <br />
            <em className="italic font-normal">of your ambition.</em>
          </h1>
          <p className="text-base sm:text-lg text-[#E4EBE4] leading-relaxed">
            Connect with verified full-stack software engineers, Java &amp; Spring Boot experts, and UI/UX designers ready to scale your mission.
          </p>
        </div>

        {/* Pill AI-Assisted Search Bar */}
        <form
          onSubmit={handleSubmit}
          className="max-w-2xl bg-white rounded-full p-1.5 pl-5 flex items-center gap-3 shadow-xl mb-5"
        >
          <Search className="w-5 h-5 text-[#5E6D55] shrink-0" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={
              currentRole === 'CLIENT'
                ? 'Search top talent by skill (e.g. Java 21, React, Spring Boot, AI)...'
                : 'Search open contracts (e.g. Spring Boot, React, MySQL)...'
            }
            className="flex-1 text-sm text-[#001E00] placeholder:text-[#5E6D55] bg-transparent focus:outline-none min-w-0 py-2"
          />
          <button
            type="submit"
            className="inline-flex items-center gap-2 px-5 sm:px-6 py-2.5 bg-[#14A800] hover:bg-[#108A00] text-white text-xs sm:text-sm font-semibold rounded-full transition-colors cursor-pointer shrink-0"
          >
            <span>{currentRole === 'CLIENT' ? 'Search Talent' : 'Find Jobs'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        {/* Popular Search Chips */}
        <div className="flex flex-wrap items-center gap-2 max-w-2xl mb-12">
          <span className="inline-flex items-center gap-1 text-xs font-medium text-[#E4EBE4]/90 mr-1">
            <Sparkles className="w-3.5 h-3.5 text-[#14A800]" />
            <span>Popular:</span>
          </span>
          {POPULAR_CHIPS.map((chip) => (
            <button
              key={chip}
              type="button"
              onClick={() => {
                setQuery(chip);
                onSearch(chip);
              }}
              className="px-3.5 py-1.5 text-xs font-medium text-white bg-white/10 hover:bg-white/20 border border-white/20 rounded-full transition-colors cursor-pointer"
            >
              {chip}
            </button>
          ))}
        </div>

        {/* 3 Glassmorphic Value Strip Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
          <div className="flex items-center gap-3.5 p-4 rounded-2xl bg-white/10 border border-white/15 backdrop-blur-sm">
            <div className="w-10 h-10 rounded-xl bg-[#14A800]/25 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5 text-[#14A800]" />
            </div>
            <div>
              <div className="text-sm font-bold text-white">Top 1% Talent Verified</div>
              <div className="text-xs text-[#E4EBE4]/80">Rigorous technical vetting</div>
            </div>
          </div>

          <div className="flex items-center gap-3.5 p-4 rounded-2xl bg-white/10 border border-white/15 backdrop-blur-sm">
            <div className="w-10 h-10 rounded-xl bg-[#14A800]/25 flex items-center justify-center shrink-0">
              <Zap className="w-5 h-5 text-[#14A800]" />
            </div>
            <div>
              <div className="text-sm font-bold text-white">Zero Upfront Cost</div>
              <div className="text-xs text-[#E4EBE4]/80">Post jobs free, pay on completion</div>
            </div>
          </div>

          <div className="flex items-center justify-between gap-3.5 p-4 rounded-2xl bg-white/10 border border-white/15 backdrop-blur-sm">
            <div>
              <div className="text-sm font-bold text-white">Have a Project in Mind?</div>
              <div className="text-xs text-[#E4EBE4]/80">Post in under 2 minutes</div>
            </div>
            <button
              type="button"
              onClick={onPostJobClick}
              className="px-4 py-2 text-xs font-bold bg-[#14A800] hover:bg-[#108A00] text-white rounded-full transition-colors cursor-pointer shrink-0"
            >
              Post a Job
            </button>
          </div>
        </div>

        {/* Social Proof Logo Strip */}
        <div className="pt-6 border-t border-white/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <span className="text-[11px] font-semibold uppercase tracking-widest text-[#E4EBE4]/75">
            Trusted by 800,000+ businesses worldwide
          </span>
          <div className="flex flex-wrap items-center gap-x-7 gap-y-2 text-xs font-bold tracking-widest text-white/75">
            {TRUST_LOGOS.map((logo) => (
              <span key={logo}>{logo}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
