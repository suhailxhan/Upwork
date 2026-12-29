import React from 'react';
import { Check, Sparkles } from 'lucide-react';

interface PricingCardsProps {
  onSelectPlan: (plan: string) => void;
}

export const PricingCards: React.FC<PricingCardsProps> = ({ onSelectPlan }) => {
  return (
    <section id="pricing-section" className="bg-[#F2F7F2] border-y border-[#D5E0D5] py-16">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-8">
        <div className="max-w-2xl mb-10">
          <span className="text-xs font-bold uppercase tracking-wider text-[#14A800]">
            Flexible Plans
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-medium tracking-tight text-[#001E00] mt-1">
            Transparent pricing for every stage
          </h2>
          <p className="text-sm sm:text-base text-[#5E6D55] mt-2">
            Start free and pay only when you hire, or upgrade to Business Plus for curated shortlists and dedicated staffing assistance.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl">
          {/* Basic Card */}
          <div className="bg-white rounded-2xl border border-[#D5E0D5] p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2 mb-4">
                <div>
                  <h3 className="text-2xl font-bold text-[#001E00]">Basic</h3>
                  <div className="text-xs font-semibold text-[#5E6D55] mt-0.5">Standard Access</div>
                </div>
              </div>

              <div className="flex items-baseline gap-1.5 mb-4">
                <span className="font-display text-4xl font-medium text-[#001E00]">$0</span>
                <span className="text-sm text-[#5E6D55]">free forever</span>
              </div>

              <p className="text-sm text-[#5E6D55] leading-relaxed mb-6">
                Everything you need to post jobs, review proposals, and hire skilled freelancers on your own terms.
              </p>

              <ul className="space-y-3 mb-8">
                {[
                  'Unlimited free job postings',
                  'Direct access to global talent directory',
                  'End-to-end milestone escrow protection',
                  'In-app collaborative messaging and workroom',
                  'Standard 5% client marketplace fee'
                ].map((feat) => (
                  <li key={feat} className="flex items-start gap-2.5 text-sm text-[#001E00]">
                    <Check className="w-4 h-4 text-[#14A800] shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <button
              type="button"
              onClick={() => onSelectPlan('Basic')}
              className="w-full py-3 text-sm font-semibold text-[#14A800] bg-white border border-[#14A800] hover:bg-[#F2F7F2] rounded-full transition-colors cursor-pointer"
            >
              Get started for free
            </button>
          </div>

          {/* Business Plus Card */}
          <div className="relative bg-white rounded-2xl border-2 border-[#14A800] p-8 flex flex-col justify-between shadow-lg">
            <span className="absolute -top-3 right-6 inline-flex items-center gap-1 px-3 py-1 bg-[#14A800] text-white text-xs font-bold rounded-full shadow-sm">
              <Sparkles className="w-3 h-3" />
              <span>Popular</span>
            </span>

            <div>
              <div className="flex items-center justify-between gap-2 mb-4">
                <div>
                  <h3 className="text-2xl font-bold text-[#001E00]">Business Plus</h3>
                  <div className="text-xs font-semibold text-[#14A800] mt-0.5">High-Touch Staffing</div>
                </div>
              </div>

              <div className="flex items-baseline gap-1.5 mb-4">
                <span className="font-display text-4xl font-medium text-[#001E00]">$49</span>
                <span className="text-sm text-[#5E6D55]">/ month</span>
              </div>

              <p className="text-sm text-[#5E6D55] leading-relaxed mb-6">
                Accelerated hiring with pre-vetted candidate shortlists, priority talent matching, and team collaboration.
              </p>

              <ul className="space-y-3 mb-8">
                {[
                  'Curated talent shortlists delivered in 24 hours',
                  'Guaranteed access to Top Rated Plus & Expert-Vetted talent',
                  'Dedicated account manager & hiring advisor',
                  'Consolidated monthly invoicing & billing approvals',
                  'Team workspaces with custom role permissions',
                  'Priority 24/7 technical customer support'
                ].map((feat) => (
                  <li key={feat} className="flex items-start gap-2.5 text-sm text-[#001E00]">
                    <Check className="w-4 h-4 text-[#14A800] shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <button
              type="button"
              onClick={() => onSelectPlan('Business Plus')}
              className="w-full py-3 text-sm font-semibold text-white bg-[#14A800] hover:bg-[#108A00] rounded-full transition-colors cursor-pointer"
            >
              Start 30-day free trial
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
