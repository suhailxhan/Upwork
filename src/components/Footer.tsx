import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#001E00] text-white pt-16 pb-12 border-t border-white/10">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* 4-Column Sitemap */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 pb-12 border-b border-white/15">
          {/* Col 1: For Clients */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#E4EBE4] mb-4">
              For Clients
            </h4>
            <ul className="space-y-2.5 text-xs text-[#D5E0D5]">
              <li><a href="#talent" className="hover:text-white transition-colors">How to hire</a></li>
              <li><a href="#talent" className="hover:text-white transition-colors">Talent Marketplace</a></li>
              <li><a href="#scoping" className="hover:text-white transition-colors">AI Project Scoping</a></li>
              <li><a href="#pricing" className="hover:text-white transition-colors">Business Plus Tier</a></li>
              <li><a href="#enterprise" className="hover:text-white transition-colors">Enterprise Solutions</a></li>
              <li><a href="#contracts" className="hover:text-white transition-colors">Direct Contracts & Escrow</a></li>
            </ul>
          </div>

          {/* Col 2: For Talent */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#E4EBE4] mb-4">
              For Talent
            </h4>
            <ul className="space-y-2.5 text-xs text-[#D5E0D5]">
              <li><a href="#work" className="hover:text-white transition-colors">How to find work</a></li>
              <li><a href="#contracts" className="hover:text-white transition-colors">Direct Contracts</a></li>
              <li><a href="#jobs" className="hover:text-white transition-colors">Browse Full-Stack Jobs</a></li>
              <li><a href="#java" className="hover:text-white transition-colors">Java & Spring Boot Work</a></li>
              <li><a href="#protection" className="hover:text-white transition-colors">Payment Protection</a></li>
              <li><a href="#community" className="hover:text-white transition-colors">Upwork Academy</a></li>
            </ul>
          </div>

          {/* Col 3: Resources */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#E4EBE4] mb-4">
              Resources
            </h4>
            <ul className="space-y-2.5 text-xs text-[#D5E0D5]">
              <li><a href="#help" className="hover:text-white transition-colors">Help & Support</a></li>
              <li><a href="#stories" className="hover:text-white transition-colors">Success Stories</a></li>
              <li><a href="#reviews" className="hover:text-white transition-colors">Upwork Reviews</a></li>
              <li><a href="#guides" className="hover:text-white transition-colors">Engineering Benchmarks</a></li>
              <li><a href="#community" className="hover:text-white transition-colors">Community Forum</a></li>
              <li><a href="#blog" className="hover:text-white transition-colors">Tech Blog</a></li>
            </ul>
          </div>

          {/* Col 4: Company */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#E4EBE4] mb-4">
              Company
            </h4>
            <ul className="space-y-2.5 text-xs text-[#D5E0D5]">
              <li><a href="#about" className="hover:text-white transition-colors">About Us</a></li>
              <li><a href="#leadership" className="hover:text-white transition-colors">Leadership</a></li>
              <li><a href="#careers" className="hover:text-white transition-colors">Careers</a></li>
              <li><a href="#investor" className="hover:text-white transition-colors">Investor Relations</a></li>
              <li><a href="#trust" className="hover:text-white transition-colors">Trust, Safety & Security</a></li>
              <li><a href="#modernwork" className="hover:text-white transition-colors">The Future of Work</a></li>
            </ul>
          </div>
        </div>

        {/* Bottom Social, App Badges & Legal Links */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-6 text-xs text-[#D5E0D5]">
          <div className="flex items-center gap-6">
            <span className="font-bold text-white text-base">upwork.</span>
            <div className="flex items-center gap-4 text-xs">
              <a href="#terms" className="hover:text-white transition-colors">Terms of Service</a>
              <a href="#privacy" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#cookies" className="hover:text-white transition-colors">CA Notice</a>
              <a href="#accessibility" className="hover:text-white transition-colors">Accessibility</a>
            </div>
          </div>

          <div className="text-[11px] text-[#D5E0D5]/70">
            © 2026 Upwork® Global Inc. • All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
};
