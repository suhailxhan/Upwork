import React, { useState } from 'react';
import { ChevronDown, Briefcase, Plus, User as UserIcon, LogOut, Sparkles } from 'lucide-react';
import { User } from '../../server';

interface HeaderProps {
  currentUser: User | null;
  currentRole: 'CLIENT' | 'FREELANCER';
  onRoleChange: (role: 'CLIENT' | 'FREELANCER') => void;
  onOpenAuth: (mode: 'login' | 'register') => void;
  onLogout: () => void;
  onPostJobClick: () => void;
  activeNav: string;
  onNavigate: (view: 'home' | 'jobs' | 'dashboard') => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentUser,
  currentRole,
  onRoleChange,
  onOpenAuth,
  onLogout,
  onPostJobClick,
  activeNav,
  onNavigate
}) => {
  const [megaMenuOpen, setMegaMenuOpen] = useState<string | null>(null);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);

  const toggleMegaMenu = (menuName: string) => {
    setMegaMenuOpen(megaMenuOpen === menuName ? null : menuName);
  };

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-[#D5E0D5]">
      {/* Top Announcement Bar */}
      <div className="bg-[#13544E] text-white px-4 py-2 text-xs font-medium text-center flex items-center justify-center gap-2">
        <span>Hire the top 1% of verified Java & Full-Stack talent on Business Plus.</span>
        <button
          onClick={() => onNavigate('jobs')}
          className="underline hover:text-[#E4EBE4] font-semibold cursor-pointer whitespace-nowrap"
        >
          Explore Enterprise Shortlists →
        </button>
      </div>

      {/* Main 64px Navigation Bar */}
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-6">
        {/* Left: Brand + Primary Nav */}
        <div className="flex items-center gap-8">
          <button
            onClick={() => onNavigate('home')}
            className="flex items-center gap-0.5 text-2xl font-bold tracking-tight text-[#001E00] cursor-pointer hover:opacity-95"
            aria-label="DevPort Home"
          >
            <span>DevPort</span>
            <span className="text-[#14A800] text-3xl leading-none">.</span>
          </button>

          <nav className="hidden lg:flex items-center gap-1 text-sm font-medium text-[#001E00]">
            {/* Hire Talent Dropdown */}
            <div className="relative">
              <button
                onClick={() => toggleMegaMenu('hire')}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-lg transition-colors cursor-pointer hover:text-[#14A800] ${
                  megaMenuOpen === 'hire' ? 'text-[#14A800] bg-[#F2F7F2]' : ''
                }`}
                aria-expanded={megaMenuOpen === 'hire'}
              >
                <span>Hire talent</span>
                <ChevronDown className={`w-4 h-4 transition-transform ${megaMenuOpen === 'hire' ? 'rotate-180' : ''}`} />
              </button>

              {megaMenuOpen === 'hire' && (
                <div className="absolute top-full left-0 mt-2 w-[420px] bg-white rounded-2xl shadow-xl border border-[#D5E0D5] p-5 z-50 animate-in fade-in slide-in-from-top-2">
                  <div className="text-xs font-semibold uppercase tracking-wider text-[#5E6D55] mb-3">
                    Popular Categories
                  </div>
                  <div className="space-y-2">
                    <button
                      onClick={() => {
                        setMegaMenuOpen(null);
                        onNavigate('home');
                      }}
                      className="w-full text-left p-2.5 rounded-xl hover:bg-[#F2F7F2] transition-colors cursor-pointer"
                    >
                      <div className="font-semibold text-sm text-[#001E00]">Development & IT</div>
                      <div className="text-xs text-[#5E6D55]">Java 21, Spring Boot, React, MySQL, Cloud</div>
                    </button>
                    <button
                      onClick={() => {
                        setMegaMenuOpen(null);
                        onNavigate('home');
                      }}
                      className="w-full text-left p-2.5 rounded-xl hover:bg-[#F2F7F2] transition-colors cursor-pointer"
                    >
                      <div className="font-semibold text-sm text-[#001E00]">AI & Automation</div>
                      <div className="text-xs text-[#5E6D55]">Workflow Pipelines, LLM Integrations, LangChain</div>
                    </button>
                    <button
                      onClick={() => {
                        setMegaMenuOpen(null);
                        onNavigate('home');
                      }}
                      className="w-full text-left p-2.5 rounded-xl hover:bg-[#F2F7F2] transition-colors cursor-pointer"
                    >
                      <div className="font-semibold text-sm text-[#001E00]">Design & Creative</div>
                      <div className="text-xs text-[#5E6D55]">DevPort Air System, Figma, Product UX</div>
                    </button>
                  </div>
                  <div className="mt-4 pt-3 border-t border-[#D5E0D5] flex justify-between items-center text-xs">
                    <span className="text-[#5E6D55]">Need an instant match?</span>
                    <button
                      onClick={() => {
                        setMegaMenuOpen(null);
                        onPostJobClick();
                      }}
                      className="text-[#14A800] font-semibold hover:underline cursor-pointer"
                    >
                      Post a free job →
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Find Work */}
            <button
              onClick={() => onNavigate('jobs')}
              className={`px-3 py-2 rounded-lg transition-colors cursor-pointer hover:text-[#14A800] ${
                activeNav === 'jobs' ? 'text-[#14A800] font-semibold' : ''
              }`}
            >
              Find work
            </button>

            {/* Dashboard */}
            <button
              onClick={() => onNavigate('dashboard')}
              className={`px-3 py-2 rounded-lg transition-colors cursor-pointer hover:text-[#14A800] ${
                activeNav === 'dashboard' ? 'text-[#14A800] font-semibold' : ''
              }`}
            >
              My Workspace
            </button>

            {/* Pricing */}
            <button
              onClick={() => {
                onNavigate('home');
                const el = document.getElementById('pricing-section');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
              className="px-3 py-2 rounded-lg transition-colors cursor-pointer hover:text-[#14A800]"
            >
              Pricing
            </button>
          </nav>
        </div>

        {/* Right: Actions, Role Switcher & Auth */}
        <div className="flex items-center gap-3">
          {/* Dual Audience Mode Toggle */}
          <div className="hidden sm:flex items-center bg-[#F2F7F2] p-1 rounded-full border border-[#D5E0D5]">
            <button
              onClick={() => onRoleChange('CLIENT')}
              className={`px-3 py-1 text-xs font-semibold rounded-full transition-all cursor-pointer ${
                currentRole === 'CLIENT'
                  ? 'bg-white text-[#001E00] shadow-sm'
                  : 'text-[#5E6D55] hover:text-[#001E00]'
              }`}
              title="Switch to Client perspective"
            >
              Client (Hire)
            </button>
            <button
              onClick={() => onRoleChange('FREELANCER')}
              className={`px-3 py-1 text-xs font-semibold rounded-full transition-all cursor-pointer ${
                currentRole === 'FREELANCER'
                  ? 'bg-white text-[#001E00] shadow-sm'
                  : 'text-[#5E6D55] hover:text-[#001E00]'
              }`}
              title="Switch to Freelancer perspective"
            >
              Freelancer (Work)
            </button>
          </div>

          {/* Post a Job button for clients */}
          {currentRole === 'CLIENT' && (
            <button
              onClick={onPostJobClick}
              className="hidden md:flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-[#001E00] bg-white border border-[#001E00] rounded-full hover:bg-[#F2F7F2] transition-colors cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5 text-[#14A800]" />
              <span>Post a Job</span>
            </button>
          )}

          {/* User Account / Login */}
          {currentUser ? (
            <div className="relative">
              <button
                onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                className="flex items-center gap-2 p-1 pl-2 pr-3 bg-white border border-[#D5E0D5] rounded-full hover:border-[#001E00] transition-colors cursor-pointer"
              >
                <img
                  src={currentUser.avatar}
                  alt={currentUser.name}
                  className="w-7 h-7 rounded-full object-cover border border-[#D5E0D5]"
                />
                <span className="text-xs font-semibold text-[#001E00] max-w-[90px] truncate">
                  {currentUser.name}
                </span>
                <ChevronDown className="w-3 h-3 text-[#5E6D55]" />
              </button>

              {userDropdownOpen && (
                <div className="absolute right-0 top-full mt-2 w-64 bg-white rounded-2xl shadow-xl border border-[#D5E0D5] p-3 z-50">
                  <div className="px-3 py-2 border-b border-[#D5E0D5] mb-2">
                    <div className="text-xs font-bold text-[#001E00]">{currentUser.name}</div>
                    <div className="text-[11px] text-[#5E6D55] truncate">{currentUser.email}</div>
                    <div className="mt-1 inline-block px-2 py-0.5 text-[10px] font-semibold bg-[#F2F7F2] text-[#14A800] rounded-full">
                      {currentUser.role === 'CLIENT' ? 'Client Account' : 'Freelancer Account'}
                    </div>
                  </div>

                  <button
                    onClick={() => {
                      setUserDropdownOpen(false);
                      onNavigate('dashboard');
                    }}
                    className="w-full flex items-center gap-2 px-3 py-2 text-xs font-medium text-[#001E00] hover:bg-[#F2F7F2] rounded-lg transition-colors cursor-pointer"
                  >
                    <Briefcase className="w-4 h-4 text-[#5E6D55]" />
                    <span>Workspace Dashboard</span>
                  </button>

                  <button
                    onClick={() => {
                      setUserDropdownOpen(false);
                      onLogout();
                    }}
                    className="w-full flex items-center gap-2 px-3 py-2 text-xs font-medium text-red-600 hover:bg-red-50 rounded-lg transition-colors cursor-pointer mt-1"
                  >
                    <LogOut className="w-4 h-4 text-red-500" />
                    <span>Sign out</span>
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <button
                onClick={() => onOpenAuth('login')}
                className="px-3.5 py-2 text-xs font-semibold text-[#001E00] hover:text-[#14A800] transition-colors cursor-pointer whitespace-nowrap"
              >
                Log in
              </button>
              <button
                onClick={() => onOpenAuth('register')}
                className="px-4 py-2 text-xs font-semibold text-white bg-[#14A800] hover:bg-[#108A00] rounded-full transition-colors cursor-pointer shadow-sm whitespace-nowrap"
              >
                Sign up
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
