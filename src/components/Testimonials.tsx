import React from 'react';
import { Star, Award, ShieldCheck } from 'lucide-react';

export const Testimonials: React.FC = () => {
  const testimonials = [
    {
      quote:
        'DevPort allowed our FinTech team to scale our Java microservices architecture 3x faster than traditional recruiting. We found a Principal Spring Boot engineer within 48 hours.',
      author: 'Sarah Chen',
      title: 'VP of Product Engineering',
      company: 'FinScale Technologies'
    },
    {
      quote:
        'The quality of Top Rated Plus talent on DevPort is phenomenal. We overhauled our entire client design system to match DevPort Air with zero handoff friction.',
      author: 'David Reynolds',
      title: 'Director of Technology',
      company: 'CloudOrbit Inc'
    },
    {
      quote:
        'Escrow milestones gave our leadership complete peace of mind. We hired 4 senior full-stack developers who delivered our MVP ahead of our seed funding round.',
      author: 'Elena Gomez',
      title: 'Co-Founder & CEO',
      company: 'AeroPulse Mobility'
    }
  ];

  return (
    <section className="max-w-[1360px] mx-auto px-4 sm:px-8 py-16">
      <div className="max-w-2xl mb-10">
        <span className="text-xs font-bold uppercase tracking-wider text-[#14A800]">
          Proven Outcomes
        </span>
        <h2 className="font-display text-3xl sm:text-4xl font-medium tracking-tight text-[#001E00] mt-1">
          Trusted by leaders who build the future
        </h2>
        <p className="text-sm sm:text-base text-[#5E6D55] mt-2">
          Discover how visionary founders and enterprise engineering teams ship faster with DevPort talent.
        </p>
      </div>

      {/* 3-Column Testimonial Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        {testimonials.map((item) => (
          <div
            key={item.author}
            className="bg-[#F2F7F2] rounded-2xl border border-[#D5E0D5] p-7 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center gap-1 mb-4">
                {[0, 1, 2, 3, 4].map((idx) => (
                  <Star key={idx} className="w-4 h-4 fill-[#DF7606] text-[#DF7606]" />
                ))}
              </div>
              <p className="text-sm sm:text-base text-[#001E00] leading-relaxed mb-6">
                &ldquo;{item.quote}&rdquo;
              </p>
            </div>
            <div className="pt-4 border-t border-[#D5E0D5]">
              <div className="text-sm font-bold text-[#001E00]">{item.author}</div>
              <div className="text-xs text-[#5E6D55]">{item.title}</div>
              <div className="text-xs font-semibold text-[#13544E] mt-0.5">{item.company}</div>
            </div>
          </div>
        ))}
      </div>

      {/* G2 Recognition Strip */}
      <div className="bg-white rounded-2xl border border-[#D5E0D5] p-6 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
        <div className="flex items-center gap-3.5">
          <div className="w-11 h-11 rounded-xl bg-[#F2F7F2] flex items-center justify-center shrink-0">
            <Award className="w-6 h-6 text-[#DF7606]" />
          </div>
          <div>
            <div className="text-sm font-bold text-[#001E00]">G2 Winter 2026 Marketplace Leader</div>
            <div className="text-xs text-[#5E6D55]">
              Ranked #1 in Freelance Platforms, Ease of Setup &amp; ROI
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 text-xs font-semibold text-[#001E00]">
          <span className="px-3.5 py-2 bg-[#F2F7F2] border border-[#D5E0D5] rounded-full">
            Leader Enterprise
          </span>
          <span className="px-3.5 py-2 bg-[#F2F7F2] border border-[#D5E0D5] rounded-full inline-flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-[#14A800]" />
            <span>Best Usability 2026</span>
          </span>
          <span className="px-3.5 py-2 bg-[#F2F7F2] border border-[#D5E0D5] rounded-full inline-flex items-center gap-1.5">
            <Star className="w-3.5 h-3.5 fill-[#DF7606] text-[#DF7606]" />
            <span>4.9 / 5 Rating (12,400+ Reviews)</span>
          </span>
        </div>
      </div>
    </section>
  );
};
