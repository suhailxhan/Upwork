import React, { useState } from 'react';
import { Briefcase, Users, ShieldCheck } from 'lucide-react';

interface HowItWorksProps {
  onPostJobClick: () => void;
  onBrowseJobsClick: () => void;
}

export const HowItWorks: React.FC<HowItWorksProps> = ({ onPostJobClick, onBrowseJobsClick }) => {
  const [tab, setTab] = useState<'hiring' | 'work'>('hiring');

  const steps =
    tab === 'hiring'
      ? [
          {
            num: '01',
            icon: Briefcase,
            title: 'Posting jobs is always free',
            desc: 'Specify your technology requirements, project scope, and budget. Our AI scoping tool helps you define exact milestones in minutes.',
            action: 'Post a job',
            onClick: onPostJobClick
          },
          {
            num: '02',
            icon: Users,
            title: 'Get proposals and hire',
            desc: 'Receive tailored proposals from pre-vetted engineers and architects. Review their portfolio code, client reviews, and job success scores.',
            action: 'Explore talent',
            onClick: () => document.getElementById('talent-section')?.scrollIntoView({ behavior: 'smooth' })
          },
          {
            num: '03',
            icon: ShieldCheck,
            title: 'Pay when work is verified',
            desc: 'Release payments securely via escrow milestones once deliverables meet your acceptance criteria. Zero surprise platform fees.',
            action: 'View security',
            onClick: onBrowseJobsClick
          }
        ]
      : [
          {
            num: '01',
            icon: Briefcase,
            title: 'Create your engineering profile',
            desc: 'Highlight your Java 21, Spring Boot, React, and cloud case studies with verified client outcomes and skill badges.',
            action: 'Browse jobs',
            onClick: onBrowseJobsClick
          },
          {
            num: '02',
            icon: Users,
            title: 'Submit tailored proposals',
            desc: 'Send clear technical architecture plans and realistic timelines directly to vetted enterprise hiring managers.',
            action: 'View open work',
            onClick: onBrowseJobsClick
          },
          {
            num: '03',
            icon: ShieldCheck,
            title: 'Get paid securely on schedule',
            desc: 'Work with hourly payment protection and pre-funded milestone escrow so every sprint is guaranteed.',
            action: 'Open workspace',
            onClick: onBrowseJobsClick
          }
        ];

  return (
    <section className="max-w-[1360px] mx-auto px-4 sm:px-8 py-16">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-[#14A800]">
            Simple &amp; Transparent
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-medium tracking-tight text-[#001E00] mt-1">
            How DevPort works
          </h2>
        </div>

        <div className="inline-flex items-center p-1 bg-[#F2F7F2] rounded-full border border-[#D5E0D5] self-start">
          <button
            type="button"
            onClick={() => setTab('hiring')}
            className={`px-4 py-1.5 text-xs sm:text-sm font-semibold rounded-full transition-all cursor-pointer ${
              tab === 'hiring' ? 'bg-[#001E00] text-white' : 'text-[#5E6D55] hover:text-[#001E00]'
            }`}
          >
            For hiring
          </button>
          <button
            type="button"
            onClick={() => setTab('work')}
            className={`px-4 py-1.5 text-xs sm:text-sm font-semibold rounded-full transition-all cursor-pointer ${
              tab === 'work' ? 'bg-[#001E00] text-white' : 'text-[#5E6D55] hover:text-[#001E00]'
            }`}
          >
            For finding work
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {steps.map((st) => {
          const Icon = st.icon;
          return (
            <div
              key={st.num}
              className="bg-white rounded-2xl border border-[#D5E0D5] hover:border-[#001E00] p-7 flex flex-col justify-between transition-all"
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <span className="font-display text-2xl font-medium text-[#14A800]">{st.num}</span>
                  <div className="w-10 h-10 rounded-xl bg-[#F2F7F2] flex items-center justify-center">
                    <Icon className="w-5 h-5 text-[#13544E]" />
                  </div>
                </div>
                <h3 className="text-xl font-bold text-[#001E00] mb-2.5">{st.title}</h3>
                <p className="text-sm text-[#5E6D55] leading-relaxed mb-6">{st.desc}</p>
              </div>

              <button
                type="button"
                onClick={st.onClick}
                className="text-left text-sm font-semibold text-[#14A800] hover:text-[#108A00] hover:underline cursor-pointer"
              >
                {st.action} →
              </button>
            </div>
          );
        })}
      </div>
    </section>
  );
};
