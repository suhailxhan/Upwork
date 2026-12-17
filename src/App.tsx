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
import { api, ScopeRecommendation } from './services/api';
import { FreelancerProfile, Job, Proposal, User } from '../server';
import { CheckCircle2, ArrowRight } from 'lucide-react';

export default function App() {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [currentRole, setCurrentRole] = useState<'CLIENT' | 'FREELANCER'>('CLIENT');
  const [activeNav, setActiveNav] = useState<'home' | 'jobs' | 'dashboard'>('home');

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
    { name: 'Full Stack Development', count: '1,208+ available' },
    { name: 'Java 21 & Spring Boot', count: '942+ available' },
    { name: 'React & TypeScript', count: '1,540+ available' },
    { name: 'Cloud Infrastructure', count: '610+ available' }
  ];

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 4000);
  };

  // Load initial user and freelancers
  useEffect(() => {
    api
      .getMe()
      .then((res) => {
        setCurrentUser(res.user);
        setCurrentRole(res.user.role);
      })
      .catch((err) => console.log('Auth check:', err));

    loadFreelancers();
  }, []);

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
    if (currentRole === 'CLIENT') {
      setSearchQuery(query);
      loadFreelancers(query, activeCategory);
      const el = document.getElementById('talent-section');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    } else {
      setActiveNav('jobs');
    }
  };

  const handlePostScopedJob = (scope: ScopeRecommendation) => {
    setScopedJobData(scope);
    setPostJobOpen(true);
  };

  const handleJobCreated = (job: Job) => {
    showToast(`Job "${job.title}" posted successfully!`);
  };

  const handleProposalSubmitted = (proposal: Proposal) => {
    showToast(`Proposal of $${proposal.bidAmount} submitted to client!`);
  };

  return (
    <div className="min-h-screen bg-white text-[#001E00] flex flex-col font-sans">
      {/* Toast Alert */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-[#001E00] text-white px-5 py-3 rounded-2xl shadow-2xl border border-white/20 flex items-center gap-3 animate-in fade-in slide-in-from-bottom-3">
          <CheckCircle2 className="w-5 h-5 text-[#14A800]" />
          <span className="text-xs font-semibold">{toastMessage}</span>
        </div>
      )}

      {/* Global Header */}
      <Header
        currentUser={currentUser}
        currentRole={currentRole}
        onRoleChange={(role) => {
          setCurrentRole(role);
          showToast(`Switched view to ${role === 'CLIENT' ? 'Client (Hire)' : 'Freelancer (Work)'}`);
        }}
        onOpenAuth={(mode) => {
          setAuthMode(mode);
          setAuthModalOpen(true);
        }}
        onLogout={() => {
          setCurrentUser(null);
          showToast('Signed out of account');
        }}
        onPostJobClick={() => {
          setScopedJobData(null);
          setPostJobOpen(true);
        }}
        activeNav={activeNav}
        onNavigate={(view) => setActiveNav(view)}
      />

      {/* Main Page Routing */}
      {activeNav === 'home' && (
        <main className="flex-1">
          {/* Hero Section & Natural Language Search */}
          <HeroSearch
            currentRole={currentRole}
            onRoleToggle={(role) => setCurrentRole(role)}
            onSearch={handleHeroSearch}
            onSelectPrompt={handleHeroSearch}
            onPostJobClick={() => {
              setScopedJobData(null);
              setPostJobOpen(true);
            }}
            onNavigateToJobs={() => setActiveNav('jobs')}
          />

          {/* Talent Marketplace Showcase */}
          <section id="talent-section" className="py-16 max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#14A800] mb-2 block">
                  Top Rated Marketplace
                </span>
                <h2 className="font-display text-3xl sm:text-4xl font-medium text-[#001E00]">
                  Hire the top 1% of specialized talent
                </h2>
              </div>

              <button
                onClick={() => setActiveNav('jobs')}
                className="text-xs font-bold text-[#14A800] hover:text-[#108A00] flex items-center gap-1 cursor-pointer"
              >
                <span>Browse all open contracts</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            {/* Category Navigation Bar & Sub-Specialty Pills */}
            <CategoryTabs
              categories={categories}
              activeCategory={activeCategory}
              onSelectCategory={handleCategorySelect}
              subSpecialties={subSpecialties}
              activeSubSpecialty={activeSubSpecialty}
              onSelectSubSpecialty={handleSubSpecialtySelect}
            />

            {/* Freelancer Profile Cards Grid */}
            <div className="mt-8">
              {loadingFreelancers ? (
                <div className="py-20 text-center text-xs text-[#5E6D55]">
                  Loading verified talent profiles...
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
            </div>
          </section>

          {/* Interactive AI Project Scoping Micro-Quiz Widget */}
          <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
            <ProjectScoping
              onPostScopedJob={handlePostScopedJob}
              onSelectFreelancer={(f) => setSelectedFreelancer(f)}
            />
          </div>

          {/* Dual-Path How It Works */}
          <HowItWorks
            onPostJobClick={() => {
              setScopedJobData(null);
              setPostJobOpen(true);
            }}
            onBrowseJobsClick={() => setActiveNav('jobs')}
          />

          {/* Pricing & Plan Comparison */}
          <PricingCards
            onSelectPlan={(plan) => {
              showToast(`Selected ${plan} plan. Free onboarding activated.`);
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
        <main className="flex-1 bg-[#F9F9F9]">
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
        <main className="flex-1 bg-[#F9F9F9]">
          <DashboardPage
            currentUser={currentUser}
            currentRole={currentRole}
            onPostJobClick={() => {
              setScopedJobData(null);
              setPostJobOpen(true);
            }}
            onBrowseJobsClick={() => setActiveNav('jobs')}
          />
        </main>
      )}

      {/* Global Footer */}
      <Footer />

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
        onPostJobForFreelancer={(f) => {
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
          showToast(`Logged in as ${u.name}`);
        }}
      />
    </div>
  );
}
