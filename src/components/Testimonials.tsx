import React from 'react';
import { Star, Award, Shield, CheckCircle } from 'lucide-react';

export const Testimonials: React.FC = () => {
  const testimonials = [
    {
      quote:
        'DevPort allowed our FinTech team to scale our Java microservices architecture 3x faster than traditional recruiting. We found a Principal Spring Boot engineer within 48 hours.',
      author: 'Sarah Chen',
      title: 'VP of Product Engineering',
      company: 'FinScale Technologies',
      rating: 5
    },
    {
      quote:
        'The quality of Top Rated Plus talent on DevPort is phenomenal. We overhauled our entire client design system to match DevPort Air with zero handoff friction.',
      author: 'David Reynolds',
      title: 'Director of Technology',
      company: 'CloudOrbit Inc',
      rating: 5
    },
    {
      quote:
        'Escrow milestones gave our leadership complete peace of mind. We hired 4 senior full-stack developers who delivered our MVP ahead of our seed funding round.',
      author: 'Elena Gomez',
      title: 'Co-Founder & CEO',
      company: 'AeroPulse Mobility',
      rating: 5
    }
  ];

  return (
    <section className="py-16 bg-white border-t border-[#D5E0D5]">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="text-xs font-bold uppercase tracking-wider text-[#14A800] mb-2">
            Proven Outcomes
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-medium text-[#001E00] mb-3">
            Trusted by leaders who build the future
          </h2>
          <p className="text-sm text-[#5E6D55]">
            Discover how visionary founders and enterprise engineering teams ship faster with DevPort talent.
          </p>
        </div>

        {/* 3-Column Testimonials */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {testimonials.map((t, idx) => (
            <div
              key={idx}
              className="bg-[#F2F7F2] rounded-2xl border border-[#D5E0D5] p-7 flex flex-col justify-between hover:border-[#14A800] transition-colors"
            >
              <div>
                {/* 5 Stars */}
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-[#DF7606] text-[#DF7606]" />
                  ))}
                </div>

                <p className="text-xs sm:text-sm text-[#001E00] leading-relaxed mb-6 italic">
                  "{t.quote}"
                </p>
              </div>

              <div className="pt-4 border-t border-[#D5E0D5]/60">
                <div className="text-xs font-bold text-[#001E00]">{t.author}</div>
                <div className="text-[11px] text-[#5E6D55]">{t.title}</div>
                <div className="text-[11px] font-semibold text-[#14A800] mt-0.5">{t.company}</div>
              </div>
            </div>
          ))}
        </div>

        {/* G2 Winter 2026 Recognition Strip */}
        <div className="bg-[#F9F9F9] rounded-2xl border border-[#D5E0D5] p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <Award className="w-8 h-8 text-[#DF7606] shrink-0" />
            <div>
              <div className="text-sm font-bold text-[#001E00]">G2 Winter 2026 Marketplace Leader</div>
              <div className="text-xs text-[#5E6D55]">Ranked #1 in Freelance Platforms, Ease of Setup & ROI</div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs font-semibold text-[#001E00]">
            <div className="flex items-center gap-1.5 bg-white px-3 py-1.5 rounded-lg border border-[#D5E0D5]">
              <Shield className="w-3.5 h-3.5 text-[#14A800]" />
              <span>Leader Enterprise</span>
            </div>
            <div className="flex items-center gap-1.5 bg-white px-3 py-1.5 rounded-lg border border-[#D5E0D5]">
              <CheckCircle className="w-3.5 h-3.5 text-[#14A800]" />
              <span>Best Usability 2026</span>
            </div>
            <div className="flex items-center gap-1.5 bg-white px-3 py-1.5 rounded-lg border border-[#D5E0D5]">
              <Star className="w-3.5 h-3.5 text-[#DF7606] fill-[#DF7606]" />
              <span>4.9 / 5 Rating (12,400+ Reviews)</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
