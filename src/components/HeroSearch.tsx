import React, { useState } from 'react';
import { Search, Sparkles, ArrowRight, ShieldCheck, Zap } from 'lucide-react';

interface HeroSearchProps {
  currentRole: 'CLIENT' | 'FREELANCER';
  onRoleToggle: (role: 'CLIENT' | 'FREELANCER') => void;
  onSearch: (query: string) => void;
  onSelectPrompt: (promptText: string) => void;
  onPostJobClick: () => void;
  onNavigateToJobs: () => void;
}

export const HeroSearch: React.FC<HeroSearchProps> = ({
  currentRole,
  onRoleToggle,
  onSearch,
  onSelectPrompt,
  onPostJobClick,
  onNavigateToJobs
}) => {
  const [query, setQuery] = useState('');

  const popularChips = [
    'Full-Stack Java 21 & React',
    'Spring Boot Microservices',
    'AI Workflow Automation',
    'DevPort Air Design System',
    'MySQL & JPA Hibernate'
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      onSearch(query.trim());
    }
  };

  const handleChipClick = (chip: string) => {
    setQuery(chip);
    onSelectPrompt(chip);
  };

  return (
    <section className="relative overflow-hidden bg-[#13544E] text-white pt-10 pb-16 lg:py-20">
      {/* Background Subtle Gradient & Workspace Photo Accent */}
      <div className="absolute inset-0 opacity-15 pointer-events-none mix-blend-overlay">
        <img
          src="/src/assets/images/hero_upwork_workspace_1797484462490.jpg"
          alt="DevPort Collaborative Loft Workspace"
          className="w-full h-full object-cover"
        />
      </div>

      <div className="relative max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Dual Mode Switcher Pill */}
        <div className="inline-flex items-center p-1 bg-white/10 backdrop-blur-md rounded-full border border-white/20 mb-6">
          <button
            onClick={() => onRoleToggle('CLIENT')}
            className={`px-5 py-2 text-xs font-semibold rounded-full transition-all cursor-pointer ${
              currentRole === 'CLIENT'
                ? 'bg-white text-[#001E00] shadow-md'
                : 'text-white/80 hover:text-white'
            }`}
          >
            Hire talent
          </button>
          <button
            onClick={() => onRoleToggle('FREELANCER')}
            className={`px-5 py-2 text-xs font-semibold rounded-full transition-all cursor-pointer ${
              currentRole === 'FREELANCER'
                ? 'bg-white text-[#001E00] shadow-md'
                : 'text-white/80 hover:text-white'
            }`}
          >
            Find work
          </button>
        </div>

        {/* Hero Headline & Lead */}
        <div className="max-w-3xl">
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-medium tracking-tight text-white leading-[1.1] mb-6">
            {currentRole === 'CLIENT' ? (
              <>
                Work at the speed <br />
                <span className="italic font-normal text-[#E4EBE4]">of your ambition.</span>
              </>
            ) : (
              <>
                Find meaningful work <br />
                <span className="italic font-normal text-[#E4EBE4]">with top global clients.</span>
              </>
            )}
          </h1>
          <p className="text-base sm:text-lg text-[#E4EBE4] max-w-2xl mb-8 leading-relaxed">
            {currentRole === 'CLIENT'
              ? 'Connect with verified full-stack software engineers, Java & Spring Boot experts, and UI/UX designers ready to scale your mission.'
              : 'Discover curated engineering contracts, submit proposals to verified enterprise clients, and get protected escrow payments.'}
          </p>
        </div>

        {/* AI-Assisted Interactive Search Bar */}
        <div className="max-w-3xl mb-6">
          <form
            onSubmit={handleSubmit}
            className="flex items-center bg-white rounded-full p-2 pl-6 shadow-2xl border border-white/20 focus-within:ring-2 focus-within:ring-[#14A800]"
          >
            <Search className="w-5 h-5 text-[#5E6D55] mr-3 shrink-0" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={
                currentRole === 'CLIENT'
                  ? 'Search top talent by skill (e.g. Java 21, React, Spring Boot, AI)...'
                  : 'Search open contracts and client jobs by keyword...'
              }
              className="w-full text-sm sm:text-base text-[#001E00] placeholder:text-[#5E6D55]/70 focus:outline-none bg-transparent"
            />
            <button
              type="submit"
              className="flex items-center gap-1.5 px-6 py-3 bg-[#14A800] hover:bg-[#108A00] text-white text-xs sm:text-sm font-semibold rounded-full transition-colors cursor-pointer shrink-0 shadow-sm"
            >
              <span>{currentRole === 'CLIENT' ? 'Search Talent' : 'Search Jobs'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        </div>

        {/* Popular Natural Language Prompt Chips */}
        <div className="flex flex-wrap items-center gap-2 max-w-3xl mb-12">
          <span className="text-xs text-[#E4EBE4]/80 flex items-center gap-1 mr-1">
            <Sparkles className="w-3.5 h-3.5 text-[#14A800]" />
            <span>Popular:</span>
          </span>
          {popularChips.map((chip) => (
            <button
              key={chip}
              onClick={() => handleChipClick(chip)}
              className="px-3 py-1.5 text-xs text-white/90 bg-white/10 hover:bg-white/20 rounded-full border border-white/15 transition-colors cursor-pointer whitespace-nowrap"
            >
              {chip}
            </button>
          ))}
        </div>

        {/* Quick Action Cards Bar */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-white/15">
          <div className="flex items-center gap-3 bg-white/10 backdrop-blur-sm p-4 rounded-2xl border border-white/10">
            <div className="w-10 h-10 rounded-xl bg-[#14A800]/20 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5 text-[#14A800]" />
            </div>
            <div>
              <div className="text-sm font-semibold text-white">Top 1% Talent Verified</div>
              <div className="text-xs text-[#E4EBE4]">Rigorous technical vetting</div>
            </div>
          </div>

          <div className="flex items-center gap-3 bg-white/10 backdrop-blur-sm p-4 rounded-2xl border border-white/10">
            <div className="w-10 h-10 rounded-xl bg-[#14A800]/20 flex items-center justify-center shrink-0">
              <Zap className="w-5 h-5 text-[#14A800]" />
            </div>
            <div>
              <div className="text-sm font-semibold text-white">Zero Upfront Cost</div>
              <div className="text-xs text-[#E4EBE4]">Post jobs free, pay on completion</div>
            </div>
          </div>

          <div className="flex items-center justify-between bg-white/10 backdrop-blur-sm p-4 rounded-2xl border border-white/10">
            <div>
              <div className="text-sm font-semibold text-white">Have a Project in Mind?</div>
              <div className="text-xs text-[#E4EBE4]">Post in under 2 minutes</div>
            </div>
            <button
              onClick={currentRole === 'CLIENT' ? onPostJobClick : onNavigateToJobs}
              className="px-3 py-1.5 text-xs font-semibold text-white bg-[#14A800] hover:bg-[#108A00] rounded-full transition-colors cursor-pointer whitespace-nowrap"
            >
              {currentRole === 'CLIENT' ? 'Post a Job' : 'Browse Jobs'}
            </button>
          </div>
        </div>
      </div>

      {/* Social Proof Strip */}
      <div className="mt-14 pt-8 border-t border-white/15">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <span className="text-xs font-semibold tracking-wider uppercase text-[#E4EBE4]/70 whitespace-nowrap">
            Trusted by 800,000+ businesses worldwide
          </span>
          <div className="flex flex-wrap items-center justify-center gap-8 text-[#E4EBE4]/60 font-semibold tracking-wider text-sm">
            <span>AIRBNB</span>
            <span>DATABRICKS</span>
            <span>CLOUDFLARE</span>
            <span>MICROSOFT</span>
            <span>GRAMMARLY</span>
            <span>SCALE AI</span>
          </div>
        </div>
      </div>
    </section>
  );
};
