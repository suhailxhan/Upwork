import React, { useState } from 'react';
import {
  ChevronDown,
  Plus,
  Briefcase,
  LogOut,
  Code2,
  Cpu,
  Palette,
  TrendingUp,
  BarChart3,
  FileText,
  ArrowRight
} from 'lucide-react';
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

const MEGA_MENU_CATEGORIES = [
  {
    id: 'dev',
    label: 'Development & IT',
    icon: Code2,
    items: [
      { title: 'Full-Stack Java & React', desc: 'Java 21, Spring Boot 3, REST APIs, React 19' },
      { title: 'Spring Boot Microservices', desc: 'Event-driven systems, Hibernate JPA & MySQL' },
      { title: 'Cloud & DevOps Engineers', desc: 'AWS, Docker, Kubernetes & CI/CD pipelines' },
      { title: 'Frontend Architecture', desc: 'TypeScript, Tailwind CSS & design systems' }
    ]
  },
  {
    id: 'ai',
    label: 'AI & Automation',
    icon: Cpu,
    items: [
      { title: 'LLM & RAG Engineers', desc: 'Vector stores, Gemini & custom AI workflows' },
      { title: 'Workflow Automation', desc: 'n8n, Zapier & backend process orchestration' },
      { title: 'Data Science & ML', desc: 'Forecasting models, Python & analytics pipelines' },
      { title: 'AI Chatbot Developers', desc: 'Support automation & conversational interfaces' }
    ]
  },
  {
    id: 'design',
    label: 'Design & Creative',
    icon: Palette,
    items: [
      { title: 'UI/UX Product Designers', desc: 'Figma systems, prototypes & user research' },
      { title: 'Design System Leads', desc: 'Component libraries, tokens & accessibility' },
      { title: 'Brand & Visual Design', desc: 'Marketing sites, identity & pitch decks' },
      { title: 'Motion & Interaction', desc: 'Micro-interactions & product walkthroughs' }
    ]
  },
  {
    id: 'marketing',
    label: 'Marketing & Growth',
    icon: TrendingUp,
    items: [
      { title: 'Technical SEO', desc: 'Core Web Vitals, schema & organic growth' },
      { title: 'Developer Marketing', desc: 'Docs, launches & technical content strategy' },
      { title: 'Data & Analytics', desc: 'Looker, SQL & attribution modeling' },
      { title: 'Content & Copywriting', desc: 'Case studies, landing pages & whitepapers' }
    ]
  }
];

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
  const [megaOpen, setMegaOpen] = useState(false);
  const [activeMegaCat, setActiveMegaCat] = useState('dev');
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);

  const activeCategoryData =
    MEGA_MENU_CATEGORIES.find((c) => c.id === activeMegaCat) || MEGA_MENU_CATEGORIES[0];

  return (
    <header
      className="sticky top-0 z-40 bg-white border-b border-[#D5E0D5]"
      onMouseLeave={() => setMegaOpen(false)}
    >
      {/* Top Announcement Bar */}
      <div className="bg-[#13544E] text-white text-xs py-2 px-4 text-center">
        <span>Hire the top 1% of verified Java &amp; Full-Stack talent on Business Plus. </span>
        <button
          type="button"
          onClick={() => {
            onNavigate('home');
            setTimeout(() => {
              document.getElementById('pricing-section')?.scrollIntoView({ behavior: 'smooth' });
            }, 60);
          }}
          className="underline font-semibold hover:text-[#E4EBE4] transition-colors cursor-pointer"
        >
          Explore Enterprise Shortlists →
        </button>
      </div>

      {/* Main Sticky Navbar */}
      <div className="max-w-[1360px] mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-4">
        {/* Left: Wordmark + Primary Nav */}
        <div className="flex items-center gap-6">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="flex items-center gap-0.5 text-2xl font-bold tracking-tight text-[#001E00] cursor-pointer"
            aria-label="DevPort Home"
          >
            <span>DevPort</span>
            <span className="text-[#14A800]">.</span>
          </button>

          <nav className="hidden lg:flex items-center gap-1" aria-label="Main navigation">
            <button
              type="button"
              onClick={() => setMegaOpen(!megaOpen)}
              onMouseEnter={() => setMegaOpen(true)}
              className="flex items-center gap-1 px-3 py-2 text-sm font-medium text-[#001E00] hover:text-[#14A800] rounded-full transition-colors cursor-pointer"
            >
              <span>Hire talent</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform ${megaOpen ? 'rotate-180 text-[#14A800]' : ''}`}
              />
            </button>
            <button
              type="button"
              onClick={() => {
                setMegaOpen(false);
                onNavigate('jobs');
              }}
              className={`px-3 py-2 text-sm font-medium rounded-full transition-colors cursor-pointer ${
                activeNav === 'jobs' ? 'text-[#14A800] font-semibold' : 'text-[#001E00] hover:text-[#14A800]'
              }`}
            >
              Find work
            </button>
            <button
              type="button"
              onClick={() => {
                setMegaOpen(false);
                onNavigate('dashboard');
              }}
              className={`px-3 py-2 text-sm font-medium rounded-full transition-colors cursor-pointer ${
                activeNav === 'dashboard'
                  ? 'text-[#14A800] font-semibold'
                  : 'text-[#001E00] hover:text-[#14A800]'
              }`}
            >
              My Workspace
            </button>
            <button
              type="button"
              onClick={() => {
                setMegaOpen(false);
                onNavigate('home');
                setTimeout(() => {
                  document.getElementById('pricing-section')?.scrollIntoView({ behavior: 'smooth' });
                }, 60);
              }}
              className="px-3 py-2 text-sm font-medium text-[#001E00] hover:text-[#14A800] rounded-full transition-colors cursor-pointer"
            >
              Pricing
            </button>
          </nav>
        </div>

        {/* Right: Role Switcher, Post Job, Auth */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          <div className="hidden md:flex items-center bg-[#F2F7F2] p-1 rounded-full border border-[#D5E0D5]">
            <button
              type="button"
              onClick={() => onRoleChange('CLIENT')}
              className={`px-3 py-1 text-xs font-semibold rounded-full transition-all cursor-pointer ${
                currentRole === 'CLIENT'
                  ? 'bg-white text-[#001E00] shadow-xs border border-[#D5E0D5]'
                  : 'text-[#5E6D55] hover:text-[#001E00]'
              }`}
            >
              Client (Hire)
            </button>
            <button
              type="button"
              onClick={() => onRoleChange('FREELANCER')}
              className={`px-3 py-1 text-xs font-semibold rounded-full transition-all cursor-pointer ${
                currentRole === 'FREELANCER'
                  ? 'bg-white text-[#001E00] shadow-xs border border-[#D5E0D5]'
                  : 'text-[#5E6D55] hover:text-[#001E00]'
              }`}
            >
              Freelancer (Work)
            </button>
          </div>

          <button
            type="button"
            onClick={onPostJobClick}
            className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-[#001E00] bg-white border border-[#001E00] hover:bg-[#F2F7F2] rounded-full transition-colors cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Post a Job</span>
          </button>

          {currentUser ? (
            <div className="relative">
              <button
                type="button"
                onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                className="flex items-center gap-2 py-1 pl-1.5 pr-3 bg-white border border-[#D5E0D5] hover:border-[#001E00] rounded-full transition-colors cursor-pointer"
              >
                <img
                  src={currentUser.avatar}
                  alt={currentUser.name}
                  className="w-7 h-7 rounded-full object-cover border border-[#D5E0D5]"
                />
                <span className="text-xs font-semibold text-[#001E00] max-w-[110px] truncate">
                  {currentUser.name}
                </span>
                <ChevronDown className="w-3.5 h-3.5 text-[#5E6D55]" />
              </button>

              {userDropdownOpen && (
                <div className="absolute right-0 top-full mt-2 w-60 bg-white rounded-2xl shadow-xl border border-[#D5E0D5] p-2 z-50">
                  <div className="px-3 py-2 border-b border-[#E4EBE4] mb-1">
                    <div className="text-xs font-bold text-[#001E00]">{currentUser.name}</div>
                    <div className="text-[11px] text-[#5E6D55] truncate">{currentUser.email}</div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setUserDropdownOpen(false);
                      onNavigate('dashboard');
                    }}
                    className="w-full flex items-center gap-2 px-3 py-2 text-xs font-medium text-[#001E00] hover:bg-[#F2F7F2] rounded-xl cursor-pointer"
                  >
                    <Briefcase className="w-3.5 h-3.5 text-[#5E6D55]" />
                    <span>My Workspace</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setUserDropdownOpen(false);
                      onLogout();
                    }}
                    className="w-full flex items-center gap-2 px-3 py-2 text-xs font-medium text-[#5E6D55] hover:bg-[#F2F7F2] hover:text-[#001E00] rounded-xl cursor-pointer mt-0.5"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    <span>Sign out</span>
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => onOpenAuth('login')}
                className="px-3 py-2 text-xs sm:text-sm font-semibold text-[#001E00] hover:text-[#14A800] cursor-pointer"
              >
                Log in
              </button>
              <button
                type="button"
                onClick={() => onOpenAuth('register')}
                className="px-4 sm:px-5 py-2 text-xs sm:text-sm font-semibold bg-[#14A800] hover:bg-[#108A00] text-white rounded-full transition-colors cursor-pointer"
              >
                Sign up
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Mega Menu Panel */}
      {megaOpen && (
        <div className="hidden lg:block absolute left-0 right-0 top-full bg-white border-b border-[#D5E0D5] shadow-xl z-50">
          <div className="max-w-[1360px] mx-auto px-8 py-6 grid grid-cols-12 gap-8">
            <div className="col-span-3 space-y-1 border-r border-[#E4EBE4] pr-4">
              {MEGA_MENU_CATEGORIES.map((cat) => {
                const Icon = cat.icon;
                const isActive = activeMegaCat === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onMouseEnter={() => setActiveMegaCat(cat.id)}
                    onClick={() => setActiveMegaCat(cat.id)}
                    className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-medium transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-[#F2F7F2] text-[#001E00] font-semibold'
                        : 'text-[#5E6D55] hover:bg-[#F9F9F9] hover:text-[#001E00]'
                    }`}
                  >
                    <span className="flex items-center gap-2.5">
                      <Icon className={`w-4 h-4 ${isActive ? 'text-[#14A800]' : 'text-[#5E6D55]'}`} />
                      <span>{cat.label}</span>
                    </span>
                    <ArrowRight className="w-3.5 h-3.5 opacity-60" />
                  </button>
                );
              })}
            </div>

            <div className="col-span-9 grid grid-cols-2 gap-4">
              {activeCategoryData.items.map((item) => (
                <button
                  key={item.title}
                  type="button"
                  onClick={() => {
                    setMegaOpen(false);
                    onNavigate('home');
                    setTimeout(() => {
                      document.getElementById('talent-section')?.scrollIntoView({ behavior: 'smooth' });
                    }, 60);
                  }}
                  className="text-left p-4 rounded-xl border border-transparent hover:border-[#D5E0D5] hover:bg-[#F2F7F2]/60 transition-all cursor-pointer"
                >
                  <div className="text-sm font-bold text-[#001E00] mb-1">{item.title}</div>
                  <div className="text-xs text-[#5E6D55]">{item.desc}</div>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
