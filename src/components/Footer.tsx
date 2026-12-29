import React from 'react';
import { FOOTER_GROUPS, LEGAL_LINKS } from '../data/footerDocs';

interface FooterProps {
  onOpenDoc?: (slug: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenDoc }) => {
  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, slug: string) => {
    if (onOpenDoc) {
      e.preventDefault();
      onOpenDoc(slug);
    }
  };

  return (
    <footer className="bg-[#001E00] text-white pt-16 pb-12 border-t border-[#13544E]/40">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-8">
        {/* 4-Column Sitemap */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 pb-12 border-b border-white/10">
          {FOOTER_GROUPS.map((group) => (
            <div key={group.id}>
              <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-4">
                {group.title}
              </h4>
              <ul className="space-y-2.5 text-sm text-[#D5E0D5]">
                {group.links.map((link) => (
                  <li key={link.slug}>
                    <a
                      href={`#docs/${link.slug}`}
                      onClick={(e) => handleLinkClick(e, link.slug)}
                      className="hover:text-white hover:underline transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Legal Row */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-6 text-xs text-[#D5E0D5]">
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-6">
            <span className="text-lg font-bold tracking-tight text-white">
              DevPort<span className="text-[#14A800]">.</span>
            </span>
            <div className="flex flex-wrap items-center justify-center gap-4">
              {LEGAL_LINKS.map((link) => (
                <a
                  key={link.slug}
                  href={`#docs/${link.slug}`}
                  onClick={(e) => handleLinkClick(e, link.slug)}
                  className="hover:text-white hover:underline transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          <div className="text-[#D5E0D5]/80">
            © 2026 DevPort. • All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
};
