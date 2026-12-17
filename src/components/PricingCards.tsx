import React from 'react';
import { Check, Sparkles } from 'lucide-react';

interface PricingCardsProps {
  onSelectPlan: (plan: string) => void;
}

export const PricingCards: React.FC<PricingCardsProps> = ({ onSelectPlan }) => {
  return (
    <section id="pricing-section" className="py-16 bg-[#F9F9F9] border-t border-[#D5E0D5]">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="text-xs font-bold uppercase tracking-wider text-[#14A800] mb-2">
            Flexible Plans
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-medium text-[#001E00] mb-4">
            Transparent pricing for every stage
          </h2>
          <p className="text-sm text-[#5E6D55]">
            Start free and pay only when you hire, or upgrade to Business Plus for curated shortlists and dedicated staffing assistance.
          </p>
        </div>

        {/* 2-Column Side-by-Side Comparison */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Basic Plan */}
          <div className="bg-white rounded-2xl border border-[#D5E0D5] p-8 flex flex-col justify-between shadow-sm hover:border-[#001E00] transition-colors">
            <div>
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-bold text-[#001E00]">Basic</h3>
                <span className="text-xs font-semibold px-2.5 py-1 bg-[#F2F7F2] text-[#5E6D55] rounded-full">
                  Standard Access
                </span>
              </div>
              <div className="mb-6">
                <span className="text-4xl font-bold text-[#001E00]">$0</span>
                <span className="text-xs text-[#5E6D55] ml-1">free forever</span>
              </div>
              <p className="text-xs sm:text-sm text-[#5E6D55] mb-8 leading-relaxed">
                Everything you need to post jobs, review proposals, and hire skilled freelancers on your own terms.
              </p>

              <div className="space-y-3.5 mb-8">
                {[
                  'Unlimited free job postings',
                  'Direct access to global talent directory',
                  'End-to-end milestone escrow protection',
                  'In-app collaborative messaging and workroom',
                  'Standard 5% client marketplace fee'
                ].map((feat) => (
                  <div key={feat} className="flex items-start gap-2.5 text-xs text-[#001E00]">
                    <Check className="w-4 h-4 text-[#14A800] shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>

            <button
              onClick={() => onSelectPlan('Basic')}
              className="w-full py-3 text-xs font-bold text-[#001E00] hover:text-white bg-transparent hover:bg-[#001E00] border border-[#001E00] rounded-full transition-colors cursor-pointer text-center"
            >
              Get started for free
            </button>
          </div>

          {/* Business Plus Plan */}
          <div className="relative bg-white rounded-2xl border-2 border-[#14A800] p-8 flex flex-col justify-between shadow-lg">
            {/* Top Right Popular Badge */}
            <div className="absolute -top-3.5 right-8 px-3.5 py-1 bg-[#14A800] text-white text-xs font-bold rounded-full shadow-sm flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-white" />
              <span>Popular</span>
            </div>

            <div>
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-bold text-[#001E00]">Business Plus</h3>
                <span className="text-xs font-semibold px-2.5 py-1 bg-emerald-50 text-[#14A800] rounded-full">
                  High-Touch Staffing
                </span>
              </div>
              <div className="mb-6">
                <span className="text-4xl font-bold text-[#001E00]">$49</span>
                <span className="text-xs text-[#5E6D55] ml-1">/ month</span>
              </div>
              <p className="text-xs sm:text-sm text-[#5E6D55] mb-8 leading-relaxed">
                Accelerated hiring with pre-vetted candidate shortlists, priority talent matching, and team collaboration.
              </p>

              <div className="space-y-3.5 mb-8">
                {[
                  'Curated talent shortlists delivered in 24 hours',
                  'Guaranteed access to Top Rated Plus & Expert-Vetted talent',
                  'Dedicated account manager & hiring advisor',
                  'Consolidated monthly invoicing & billing approvals',
                  'Team workspaces with custom role permissions',
                  'Priority 24/7 technical customer support'
                ].map((feat) => (
                  <div key={feat} className="flex items-start gap-2.5 text-xs text-[#001E00]">
                    <Check className="w-4 h-4 text-[#14A800] shrink-0 mt-0.5" />
                    <span className="font-medium">{feat}</span>
                  </div>
                ))}
              </div>
            </div>

            <button
              onClick={() => onSelectPlan('Business Plus')}
              className="w-full py-3 text-xs font-bold text-white bg-[#14A800] hover:bg-[#108A00] rounded-full transition-colors cursor-pointer text-center shadow-sm"
            >
              Start 30-day free trial
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
