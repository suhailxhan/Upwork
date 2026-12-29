import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { HeroSearch } from './components/HeroSearch';
import { CategoryTabs } from './components/CategoryTabs';
import { FreelancerCard } from './components/FreelancerCard';
import { ProjectScoping } from './components/ProjectScoping';
import { HowItWorks } from './components/HowItWorks';
import { PricingCards } from './components/PricingCards';
import { Testimonials } from './components/Testimonials';
import { Footer } from './components/Footer';
import { PostJobModal } from './components/PostJobModal';
import { SubmitProposalModal } from './components/SubmitProposalModal';
import { FreelancerProfileModal } from './components/FreelancerProfileModal';
import { AuthModal } from './components/AuthModal';
import { JobsPage } from './pages/JobsPage';
import { DashboardPage } from './pages/DashboardPage';
import { DocsPage } from './pages/DocsPage';
import {
  DEFAULT_DOC_SLUG,
  DocActionType,
  parseDocSlugFromHash
} from './data/footerDocs';
import { api, ScopeRecommendation } from './services/api';
import { FreelancerProfile, Job, Proposal, User } from '../server';
import { CheckCircle2, ArrowRight } from 'lucide-react';

export default function App() {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [currentRole, setCurrentRole] = useState<'CLIENT' | 'FREELANCER'>('CLIENT');
  const [activeNav, setActiveNav] = useState<'home' | 'jobs' | 'dashboard' | 'docs'>('home');
  const [activeDocSlug, setActiveDocSlug] = useState<string>(DEFAULT_DOC_SLUG);

  // Freelancer directory state
  const [freelancers, setFreelancers] = useState<FreelancerProfile[]>([]);
  const [loadingFreelancers, setLoadingFreelancers] = useState<boolean>(true);
  const [activeCategory, setActiveCategory] = useState<string>('Development & IT');
  const [activeSubSpecialty, setActiveSubSpecialty] = useState<string>('Full Stack Development');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Modals state
  const [selectedFreelancer, setSelectedFreelancer] = useState<FreelancerProfile | null>(null);
  const [postJobOpen, setPostJobOpen] = useState<boolean>(false);
  const [scopedJobData, setScopedJobData] = useState<ScopeRecommendation | null>(null);
  const [applyJob, setApplyJob] = useState<Job | null>(null);
  const [authModalOpen, setAuthModalOpen] = useState<boolean>(false);
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');

  // Toast feedback state
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const categories = [
    'Development & IT',
    'AI & Automation',
    'Design & Creative',
    'Marketing',
    'Data & Analytics',
    'Writing & Content'
  ];

  const subSpecialties = [
    { name: 'Full Stack Development', count: '1,208+' },
    { name: 'Java 21 & Spring Boot', count: '942+' },
    { name: 'React & TypeScript', count: '1,540+' },
    { name: 'Cloud Infrastructure', count: '610+' }
  ];

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 4000);
  };

  // Load initial user and freelancers + sync #docs/<slug> deep links
  useEffect(() => {
    api
      .getMe()
      .then((res) => {
        setCurrentUser(res.user);
        setCurrentRole(res.user.role);
      })
      .catch((err) => console.log('Auth check:', err));

    loadFreelancers();

    const syncFromHash = () => {
      const slug = parseDocSlugFromHash(window.location.hash);
      if (slug) {
        setActiveDocSlug(slug);
        setActiveNav('docs');
      }
    };

    syncFromHash();
    window.addEventListener('hashchange', syncFromHash);
    return () => window.removeEventListener('hashchange', syncFromHash);
  }, []);

  const openDocPage = (slug: string) => {
    setActiveDocSlug(slug);
    setActiveNav('docs');
    window.history.replaceState(null, '', `#docs/${slug}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigate = (view: 'home' | 'jobs' | 'dashboard') => {
    setActiveNav(view);
    if (window.location.hash.startsWith('#docs/')) {
      window.history.replaceState(null, '', window.location.pathname + window.location.search);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDocAction = (action: DocActionType) => {
    if (action === 'post-job') {
      setScopedJobData(null);
      setPostJobOpen(true);
    } else if (action === 'browse-jobs') {
      handleNavigate('jobs');
    } else if (action === 'workspace') {
      handleNavigate('dashboard');
    } else if (action === 'explore-talent') {
      handleNavigate('home');
      setTimeout(() => {
        document.getElementById('talent-section')?.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    } else {
      handleNavigate('home');
    }
  };

  const loadFreelancers = async (query?: string, category?: string) => {
    setLoadingFreelancers(true);
    try {
      const res = await api.getFreelancers({
        q: query,
        category: category || (activeCategory !== 'All Categories' ? activeCategory : undefined)
      });
      setFreelancers(res.freelancers);
    } catch (err) {
      console.error('Failed to load freelancers:', err);
    } finally {
      setLoadingFreelancers(false);
    }
  };

  const handleCategorySelect = (category: string) => {
    setActiveCategory(category);
    loadFreelancers(searchQuery, category);
  };

  const handleSubSpecialtySelect = (sub: string) => {
    setActiveSubSpecialty(sub);
    setSearchQuery(sub);
    loadFreelancers(sub, activeCategory);
  };

  const handleHeroSearch = (query: string) => {
    setSearchQuery(query);
    loadFreelancers(query, activeCategory);
    document.getElementById('talent-section')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handlePostScopedJob = (scope: ScopeRecommendation) => {
    setScopedJobData(scope);
    setPostJobOpen(true);
  };

  const handleJobCreated = (job: Job) => {
    showToast(`Job "${job.title}" posted successfully!`);
  };

  const handleProposalSubmitted = (proposal: Proposal) => {
    showToast(`Proposal of $${proposal.bidAmount} submitted successfully!`);
  };

  return (
    <div className="min-h-screen bg-white text-[#001E00] flex flex-col font-sans">
      {/* Toast Alert */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-[#001E00] text-white px-5 py-3 rounded-xl shadow-xl border border-[#14A800]/50 flex items-center gap-3">
          <CheckCircle2 className="w-4 h-4 text-[#14A800] shrink-0" />
          <span className="text-xs sm:text-sm font-medium">{toastMessage}</span>
        </div>
      )}

      {/* Global Header */}
      <Header
        currentUser={currentUser}
        currentRole={currentRole}
        onRoleChange={(role) => {
          setCurrentRole(role);
          showToast(`Switched view to ${role === 'CLIENT' ? 'Client (Hire)' : 'Freelancer (Work)'}.`);
        }}
        onOpenAuth={(mode) => {
          setAuthMode(mode);
          setAuthModalOpen(true);
        }}
        onLogout={() => {
          setCurrentUser(null);
          showToast('Signed out successfully.');
        }}
        onPostJobClick={() => {
          setScopedJobData(null);
          setPostJobOpen(true);
        }}
        activeNav={activeNav}
        onNavigate={handleNavigate}
      />

      {/* Main Home Landing View */}
      {activeNav === 'home' && (
        <main className="flex-1">
          {/* Hero Section */}
          <HeroSearch
            onSearch={handleHeroSearch}
            onPostJobClick={() => {
              setScopedJobData(null);
              setPostJobOpen(true);
            }}
            onBrowseJobsClick={() => handleNavigate('jobs')}
            currentRole={currentRole}
            onRoleChange={(role) => {
              setCurrentRole(role);
              showToast(`Switched view to ${role === 'CLIENT' ? 'Client (Hire)' : 'Freelancer (Work)'}.`);
            }}
          />

          {/* Talent Marketplace Showcase */}
          <section id="talent-section" className="max-w-[1360px] mx-auto px-4 sm:px-8 py-16 space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#14A800]">
                  Top Rated Marketplace
                </span>
                <h2 className="font-display text-3xl sm:text-4xl font-medium tracking-tight text-[#001E00] mt-1">
                  Hire the top 1% of specialized talent
                </h2>
              </div>

              <button
                type="button"
                onClick={() => handleNavigate('jobs')}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#14A800] hover:text-[#108A00] hover:underline cursor-pointer self-start sm:self-auto"
              >
                <span>Browse all open contracts</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <CategoryTabs
              categories={categories}
              activeCategory={activeCategory}
              onSelectCategory={handleCategorySelect}
              subSpecialties={subSpecialties}
              activeSubSpecialty={activeSubSpecialty}
              onSelectSubSpecialty={handleSubSpecialtySelect}
            />

            {loadingFreelancers ? (
              <div className="py-16 text-center text-sm text-[#5E6D55]">
                Loading verified talent profiles...
              </div>
            ) : freelancers.length === 0 ? (
              <div className="py-16 text-center bg-[#F2F7F2] rounded-2xl border border-[#D5E0D5] text-sm text-[#5E6D55]">
                No verified profiles matched your filter. Try another skill or category.
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {freelancers.map((freelancer) => (
                  <FreelancerCard
                    key={freelancer.id}
                    freelancer={freelancer}
                    onSelect={(f) => setSelectedFreelancer(f)}
                  />
                ))}
              </div>
            )}
          </section>

          {/* Interactive AI Project Scoping Section */}
          <section className="max-w-[1360px] mx-auto px-4 sm:px-8 pb-16">
            <ProjectScoping
              onPostScopedJob={handlePostScopedJob}
              onSelectFreelancer={(f) => setSelectedFreelancer(f)}
            />
          </section>

          {/* Dual-Path How It Works */}
          <HowItWorks
            onPostJobClick={() => {
              setScopedJobData(null);
              setPostJobOpen(true);
            }}
            onBrowseJobsClick={() => handleNavigate('jobs')}
          />

          {/* Pricing Plans */}
          <PricingCards
            onSelectPlan={(plan) => {
              showToast(`Selected ${plan} plan.`);
              if (plan === 'Business Plus') {
                setPostJobOpen(true);
              }
            }}
          />

          {/* Client Testimonials & G2 Recognition */}
          <Testimonials />
        </main>
      )}

      {/* Jobs Board View */}
      {activeNav === 'jobs' && (
        <main className="flex-1 bg-white">
          <JobsPage
            currentUser={currentUser}
            onApplyJob={(j) => setApplyJob(j)}
            onPostJobClick={() => {
              setScopedJobData(null);
              setPostJobOpen(true);
            }}
          />
        </main>
      )}

      {/* Workspace Dashboard View */}
      {activeNav === 'dashboard' && (
        <main className="flex-1 bg-white">
          <DashboardPage
            currentUser={currentUser}
            currentRole={currentRole}
            onPostJobClick={() => {
              setScopedJobData(null);
              setPostJobOpen(true);
            }}
            onBrowseJobsClick={() => handleNavigate('jobs')}
          />
        </main>
      )}

      {/* Documentation & Footer Info Hub */}
      {activeNav === 'docs' && (
        <main className="flex-1 bg-white">
          <DocsPage
            activeSlug={activeDocSlug}
            onSelectDoc={openDocPage}
            onBackHome={() => handleNavigate('home')}
            onAction={handleDocAction}
          />
        </main>
      )}

      {/* Global Footer */}
      <Footer onOpenDoc={openDocPage} />

      {/* Post a Job Modal */}
      <PostJobModal
        isOpen={postJobOpen}
        onClose={() => setPostJobOpen(false)}
        currentUser={currentUser}
        onJobCreated={handleJobCreated}
        initialScopeData={
          scopedJobData
            ? {
                recommendedTitle: scopedJobData.recommendedTitle,
                summary: scopedJobData.summary,
                recommendedSkills: scopedJobData.recommendedSkills,
                estimatedBudget: scopedJobData.estimatedBudget
              }
            : undefined
        }
      />

      {/* Submit Proposal Modal */}
      <SubmitProposalModal
        isOpen={!!applyJob}
        onClose={() => setApplyJob(null)}
        job={applyJob}
        currentUser={currentUser}
        onProposalSubmitted={handleProposalSubmitted}
      />

      {/* Freelancer Profile Details Modal */}
      <FreelancerProfileModal
        isOpen={!!selectedFreelancer}
        onClose={() => setSelectedFreelancer(null)}
        freelancer={selectedFreelancer}
        currentUser={currentUser}
        onPostJobForFreelancer={() => {
          setPostJobOpen(true);
        }}
      />

      {/* Auth Modal */}
      <AuthModal
        isOpen={authModalOpen}
        onClose={() => setAuthModalOpen(false)}
        initialMode={authMode}
        onAuthSuccess={(u) => {
          setCurrentUser(u);
          setCurrentRole(u.role);
          showToast(`Logged in as ${u.name}.`);
        }}
      />
    </div>
  );
}
