import React, { useState } from 'react';
import { FileText, Users, DollarSign, Award, ShieldCheck, Zap } from 'lucide-react';

interface HowItWorksProps {
  onPostJobClick: () => void;
  onBrowseJobsClick: () => void;
}

export const HowItWorks: React.FC<HowItWorksProps> = ({ onPostJobClick, onBrowseJobsClick }) => {
  const [tab, setTab] = useState<'hiring' | 'work'>('hiring');

  const clientSteps = [
    {
      num: '01',
      title: 'Posting jobs is always free',
      desc: 'Specify your technology requirements, project scope, and budget. Our AI scoping tool helps you define exact milestones in minutes.',
      icon: FileText,
      action: 'Post a job',
      onClick: onPostJobClick
    },
    {
      num: '02',
      title: 'Get proposals and hire',
      desc: 'Receive tailored proposals from pre-vetted engineers and architects. Review their portfolio code, client reviews, and job success scores.',
      icon: Users,
      action: 'Explore talent',
      onClick: () => {
        const el = document.getElementById('talent-section');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }
    },
    {
      num: '03',
      title: 'Pay when work is verified',
      desc: 'Release payments securely via escrow milestones once deliverables meet your acceptance criteria. Zero surprise platform fees.',
      icon: DollarSign,
      action: 'View security',
      onClick: () => {}
    }
  ];

  const freelancerSteps = [
    {
      num: '01',
      title: 'Build a standout profile',
      desc: 'Highlight your technical proficiencies in Java 21, Spring Boot, React, and cloud architectures. Earn Top Rated and Expert-Vetted badges.',
      icon: Award,
      action: 'Create profile',
      onClick: onBrowseJobsClick
    },
    {
      num: '02',
      title: 'Submit competitive proposals',
      desc: 'Browse hundreds of open contracts from funded startups to Fortune 500 enterprises. Bid hourly or fixed-price with confidence.',
      icon: Zap,
      action: 'Search jobs',
      onClick: onBrowseJobsClick
    },
    {
      num: '03',
      title: 'Get paid on time, every time',
      desc: 'Hourly payment protection and fixed-price escrow ensure your engineering hours are guaranteed and deposited directly to your bank.',
      icon: ShieldCheck,
      action: 'Learn payment protection',
      onClick: () => {}
    }
  ];

  const steps = tab === 'hiring' ? clientSteps : freelancerSteps;

  return (
    <section className="py-16 border-t border-[#D5E0D5]">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-[#14A800] mb-2">
              Simple & Transparent
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-medium text-[#001E00]">
              How DevPort works
            </h2>
          </div>

          {/* Toggle Control */}
          <div className="inline-flex items-center p-1 bg-[#F2F7F2] rounded-full border border-[#D5E0D5]">
            <button
              onClick={() => setTab('hiring')}
              className={`px-5 py-2 text-xs font-semibold rounded-full transition-all cursor-pointer ${
                tab === 'hiring' ? 'bg-[#001E00] text-white shadow-sm' : 'text-[#5E6D55] hover:text-[#001E00]'
              }`}
            >
              For hiring
            </button>
            <button
              onClick={() => setTab('work')}
              className={`px-5 py-2 text-xs font-semibold rounded-full transition-all cursor-pointer ${
                tab === 'work' ? 'bg-[#001E00] text-white shadow-sm' : 'text-[#5E6D55] hover:text-[#001E00]'
              }`}
            >
              For finding work
            </button>
          </div>
        </div>

        {/* 3-Step Sequence Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {steps.map((st) => {
            const Icon = st.icon;
            return (
              <div
                key={st.num}
                className="bg-white rounded-2xl border border-[#D5E0D5] p-8 flex flex-col justify-between hover:border-[#001E00] hover:shadow-md transition-all group"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="font-display text-2xl font-bold text-[#14A800]">
                      {st.num}
                    </span>
                    <div className="w-10 h-10 rounded-xl bg-[#F2F7F2] group-hover:bg-[#E4EBE4] flex items-center justify-center transition-colors">
                      <Icon className="w-5 h-5 text-[#001E00]" />
                    </div>
                  </div>

                  <h3 className="text-lg font-bold text-[#001E00] mb-3">
                    {st.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#5E6D55] leading-relaxed mb-6">
                    {st.desc}
                  </p>
                </div>

                <button
                  onClick={st.onClick}
                  className="inline-flex items-center gap-1 text-xs font-bold text-[#14A800] hover:text-[#108A00] transition-colors cursor-pointer"
                >
                  <span>{st.action} →</span>
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
