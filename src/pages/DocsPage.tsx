import React, { useState, useMemo, useEffect } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Search,
  ChevronDown,
  ChevronRight,
  Info,
  AlertTriangle,
  Sparkles,
  BookOpen,
  X
} from 'lucide-react';
import {
  ALL_FOOTER_DOCS,
  DEFAULT_DOC_SLUG,
  DocActionType,
  FOOTER_GROUPS,
  LEGAL_LINKS,
  getAdjacentDocs,
  getDocBySlug,
  searchDocs
} from '../data/footerDocs';

interface DocsPageProps {
  activeSlug: string;
  onSelectDoc: (slug: string) => void;
  onBackHome: () => void;
  onAction: (action: DocActionType) => void;
}

const ALL_SIDEBAR_GROUPS = [
  ...FOOTER_GROUPS,
  {
    id: 'legal' as const,
    title: 'Legal & Compliance',
    links: LEGAL_LINKS
  }
];

export const DocsPage: React.FC<DocsPageProps> = ({
  activeSlug,
  onSelectDoc,
  onBackHome,
  onAction
}) => {
  const [query, setQuery] = useState('');
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [openFaqKey, setOpenFaqKey] = useState<string | null>(null);

  const doc = useMemo(
    () => getDocBySlug(activeSlug) || getDocBySlug(DEFAULT_DOC_SLUG) || ALL_FOOTER_DOCS[0],
    [activeSlug]
  );

  const { prev, next } = useMemo(() => getAdjacentDocs(doc.slug), [doc.slug]);

  const matchingSlugs = useMemo(() => {
    const results = searchDocs(query);
    return new Set(results.map((item) => item.slug));
  }, [query]);

  useEffect(() => {
    setOpenFaqKey(null);
    setMobileNavOpen(false);
  }, [doc.slug]);

  const totalMatches = matchingSlugs.size;

  const renderSidebarLinks = () => (
    <div className="space-y-6">
      {ALL_SIDEBAR_GROUPS.map((group) => {
        const visibleLinks = group.links.filter((link) => matchingSlugs.has(link.slug));
        if (visibleLinks.length === 0) return null;

        return (
          <div key={group.id}>
            <div className="text-xs font-bold uppercase tracking-wider text-[#5E6D55] mb-2 px-2">
              {group.title}
            </div>
            <ul className="space-y-0.5">
              {visibleLinks.map((link) => {
                const isActive = link.slug === doc.slug;
                return (
                  <li key={link.slug}>
                    <button
                      type="button"
                      onClick={() => onSelectDoc(link.slug)}
                      className={`w-full text-left px-3 py-2 text-sm transition-colors cursor-pointer flex items-center justify-between gap-2 ${
                        isActive
                          ? 'bg-[#F2F7F2] text-[#001E00] font-semibold border-l-2 border-[#14A800] rounded-r-lg'
                          : 'text-[#5E6D55] hover:text-[#001E00] hover:bg-[#F2F7F2] rounded-lg'
                      }`}
                    >
                      <span className="truncate">{link.label}</span>
                      {isActive && <ChevronRight className="w-3.5 h-3.5 text-[#14A800] shrink-0" />}
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        );
      })}

      {totalMatches === 0 && (
        <div className="px-3 py-6 text-center">
          <p className="text-sm text-[#5E6D55] mb-2">No documentation pages matched &ldquo;{query}&rdquo;.</p>
          <button
            type="button"
            onClick={() => setQuery('')}
            className="text-xs font-semibold text-[#14A800] hover:underline cursor-pointer"
          >
            Clear search filter
          </button>
        </div>
      )}
    </div>
  );

  return (
    <div className="bg-white min-h-[calc(100vh-112px)]">
      {/* Compact Forest Header Strip */}
      <div className="bg-[#13544E] text-white border-b border-[#001E00]/10">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 text-xs text-[#D5E0D5] mb-3">
                <button
                  type="button"
                  onClick={onBackHome}
                  className="hover:text-white transition-colors cursor-pointer flex items-center gap-1"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>DevPort Home</span>
                </button>
                <span aria-hidden="true">/</span>
                <span>{doc.categoryLabel}</span>
                <span aria-hidden="true">/</span>
                <span className="text-white font-medium">{doc.shortTitle}</span>
              </div>
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#E4EBE4]/90 mb-1">
                <BookOpen className="w-3.5 h-3.5 text-[#14A800]" />
                <span>DevPort Documentation &amp; Guides</span>
              </div>
              <h1 className="font-display text-3xl sm:text-4xl font-medium tracking-tight text-white">
                {doc.title}
              </h1>
            </div>

            <div className="text-xs text-[#D5E0D5] flex items-center gap-2">
              <span>{doc.categoryLabel}</span>
              <span aria-hidden="true">·</span>
              <span>Updated {doc.lastUpdated}</span>
              <span aria-hidden="true">·</span>
              <span>{doc.readTime}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Layout */}
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Mobile Section Selector */}
          <div className="lg:hidden">
            <button
              type="button"
              onClick={() => setMobileNavOpen(!mobileNavOpen)}
              className="w-full flex items-center justify-between gap-3 px-4 py-3 bg-[#F2F7F2] border border-[#D5E0D5] rounded-xl text-sm font-semibold text-[#001E00] text-left cursor-pointer"
              aria-expanded={mobileNavOpen}
            >
              <span className="truncate">All Docs · {doc.shortTitle}</span>
              <ChevronDown
                className={`w-4 h-4 text-[#5E6D55] shrink-0 transition-transform ${mobileNavOpen ? 'rotate-180' : ''}`}
              />
            </button>

            {mobileNavOpen && (
              <div className="mt-3 p-4 bg-white border border-[#D5E0D5] rounded-xl shadow-sm">
                <div className="relative mb-4">
                  <Search className="w-4 h-4 text-[#5E6D55] absolute left-3 top-2.5" />
                  <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search all docs..."
                    aria-label="Search documentation"
                    className="w-full pl-9 pr-8 py-2 text-sm bg-[#F2F7F2] border border-[#D5E0D5] rounded-lg focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#14A800]"
                  />
                  {query && (
                    <button
                      type="button"
                      onClick={() => setQuery('')}
                      aria-label="Clear search"
                      className="absolute right-2.5 top-2.5 text-[#5E6D55] hover:text-[#001E00] cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>
                {renderSidebarLinks()}
              </div>
            )}
          </div>

          {/* Sticky Desktop Sidebar */}
          <aside className="hidden lg:block lg:col-span-3">
            <div className="sticky top-32 pr-4 border-r border-[#D5E0D5] max-h-[calc(100vh-148px)] overflow-y-auto">
              <div className="relative mb-5">
                <Search className="w-4 h-4 text-[#5E6D55] absolute left-3 top-2.5" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search docs & policies..."
                  aria-label="Search documentation"
                  className="w-full pl-9 pr-8 py-2 text-sm bg-[#F2F7F2] border border-[#D5E0D5] rounded-lg focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#14A800]"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery('')}
                    aria-label="Clear search"
                    className="absolute right-2.5 top-2.5 text-[#5E6D55] hover:text-[#001E00] cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>

              {query && (
                <div className="text-xs text-[#5E6D55] mb-4 px-2">
                  Showing {totalMatches} of {ALL_FOOTER_DOCS.length} guides
                </div>
              )}

              {renderSidebarLinks()}
            </div>
          </aside>

          {/* Main Article Column */}
          <article className="lg:col-span-9 min-w-0 max-w-4xl">
            {/* Lead Summary */}
            <p className="text-base sm:text-lg text-[#5E6D55] leading-relaxed mb-8 pb-6 border-b border-[#D5E0D5]">
              {doc.summary}
            </p>

            {/* Key Highlights Strip */}
            {doc.highlights && doc.highlights.length > 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
                {doc.highlights.map((item) => (
                  <div
                    key={item.label}
                    className="bg-[#F2F7F2] border border-[#D5E0D5] rounded-xl p-5"
                  >
                    <div className="text-xs font-semibold uppercase tracking-wider text-[#5E6D55] mb-1">
                      {item.label}
                    </div>
                    <div className="font-display text-2xl font-medium text-[#001E00]">
                      {item.value}
                    </div>
                    {item.note && (
                      <div className="text-xs text-[#5E6D55] mt-1">{item.note}</div>
                    )}
                  </div>
                ))}
              </div>
            )}

            {/* Quick Section Jump Links */}
            {doc.sections.length > 1 && (
              <nav
                aria-label="On this page"
                className="mb-10 pb-6 border-b border-[#D5E0D5]"
              >
                <div className="text-xs font-bold uppercase tracking-wider text-[#5E6D55] mb-2">
                  On this page
                </div>
                <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
                  {doc.sections.map((section) => (
                    <a
                      key={section.id}
                      href={`#${section.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        const target = document.getElementById(section.id);
                        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                      }}
                      className="text-[#14A800] hover:text-[#108A00] hover:underline font-medium"
                    >
                      {section.heading}
                    </a>
                  ))}
                </div>
              </nav>
            )}

            {/* Content Sections */}
            <div className="space-y-10">
              {doc.sections.map((section) => (
                <section key={section.id} id={section.id} className="scroll-mt-32">
                  <h2 className="font-display text-2xl font-medium text-[#001E00] mb-4">
                    {section.heading}
                  </h2>

                  {section.paragraphs?.map((para, i) => (
                    <p
                      key={i}
                      className="text-sm sm:text-[15px] text-[#001E00]/85 leading-relaxed mb-4"
                    >
                      {para}
                    </p>
                  ))}

                  {section.steps && (
                    <ol className="space-y-4 mt-4">
                      {section.steps.map((step, idx) => (
                        <li
                          key={step.title}
                          className="flex gap-4 p-5 bg-[#F2F7F2] border border-[#D5E0D5] rounded-xl"
                        >
                          <span className="font-display text-lg font-semibold text-[#14A800] shrink-0 w-7">
                            {String(idx + 1).padStart(2, '0')}.
                          </span>
                          <div>
                            <h3 className="text-sm sm:text-base font-bold text-[#001E00] mb-1">
                              {step.title}
                            </h3>
                            <p className="text-sm text-[#5E6D55] leading-relaxed">
                              {step.description}
                            </p>
                          </div>
                        </li>
                      ))}
                    </ol>
                  )}

                  {section.bullets && (
                    <ul className="space-y-2.5 mt-3">
                      {section.bullets.map((bullet, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-3 text-sm sm:text-[15px] text-[#001E00]/85 leading-relaxed"
                        >
                          <span
                            aria-hidden="true"
                            className="w-1.5 h-1.5 rounded-full bg-[#14A800] mt-2 shrink-0"
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {section.table && (
                    <div className="mt-4 overflow-x-auto border border-[#D5E0D5] rounded-xl">
                      <table className="w-full text-left border-collapse text-sm">
                        <thead className="bg-[#F2F7F2] border-b border-[#D5E0D5]">
                          <tr>
                            {section.table.headers.map((header) => (
                              <th
                                key={header}
                                className="px-4 py-3 text-xs font-bold uppercase tracking-wider text-[#001E00] whitespace-nowrap"
                              >
                                {header}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-[#D5E0D5]/70">
                          {section.table.rows.map((row, rIdx) => (
                            <tr key={rIdx} className="bg-white hover:bg-[#F2F7F2] transition-colors">
                              {row.map((cell, cIdx) => (
                                <td
                                  key={cIdx}
                                  className={`px-4 py-3 leading-relaxed ${
                                    cIdx === 0 ? 'font-semibold text-[#001E00]' : 'text-[#5E6D55]'
                                  }`}
                                >
                                  {cell}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}

                  {section.callout && (
                    <div
                      className={`mt-5 p-5 rounded-xl border flex items-start gap-3 ${
                        section.callout.tone === 'caution'
                          ? 'bg-[#F2F7F2] border-[#D5E0D5] text-[#001E00]'
                          : section.callout.tone === 'highlight'
                          ? 'bg-[#F2F7F2] border-[#14A800]/40 text-[#001E00]'
                          : 'bg-[#F2F7F2] border-[#D5E0D5] text-[#001E00]'
                      }`}
                    >
                      {section.callout.tone === 'caution' ? (
                        <AlertTriangle className="w-5 h-5 text-[#14A800] shrink-0 mt-0.5" />
                      ) : section.callout.tone === 'highlight' ? (
                        <Sparkles className="w-5 h-5 text-[#14A800] shrink-0 mt-0.5" />
                      ) : (
                        <Info className="w-5 h-5 text-[#001E00] shrink-0 mt-0.5" />
                      )}
                      <div>
                        <div className="text-sm font-bold mb-1">{section.callout.title}</div>
                        <p className="text-sm opacity-90 leading-relaxed">{section.callout.body}</p>
                      </div>
                    </div>
                  )}

                  {section.faqs && (
                    <div className="mt-4 divide-y divide-[#D5E0D5] border border-[#D5E0D5] rounded-xl overflow-hidden">
                      {section.faqs.map((faq, idx) => {
                        const key = `${section.id}-${idx}`;
                        const isOpen = openFaqKey === key;
                        return (
                          <div key={key} className="bg-white">
                            <button
                              type="button"
                              onClick={() => setOpenFaqKey(isOpen ? null : key)}
                              aria-expanded={isOpen}
                              className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left hover:bg-[#F2F7F2] transition-colors cursor-pointer"
                            >
                              <span className="text-sm font-semibold text-[#001E00]">
                                {faq.question}
                              </span>
                              <ChevronDown
                                className={`w-4 h-4 text-[#5E6D55] shrink-0 transition-transform ${
                                  isOpen ? 'rotate-180' : ''
                                }`}
                              />
                            </button>
                            {isOpen && (
                              <div className="px-5 pb-4 text-sm text-[#5E6D55] leading-relaxed">
                                {faq.answer}
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  )}
                </section>
              ))}
            </div>

            {/* Action Callout Block */}
            {doc.cta && (
              <div className="mt-12 p-7 bg-[#F2F7F2] border border-[#D5E0D5] rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                <div>
                  <h3 className="font-display text-xl font-medium text-[#001E00] mb-1">
                    {doc.cta.heading}
                  </h3>
                  <p className="text-sm text-[#5E6D55]">{doc.cta.description}</p>
                </div>
                <div className="flex flex-wrap items-center gap-3 shrink-0">
                  <button
                    type="button"
                    onClick={() => onAction(doc.cta!.primaryAction)}
                    className="px-5 py-2.5 bg-[#14A800] hover:bg-[#108A00] text-white text-sm font-semibold rounded-full transition-colors cursor-pointer whitespace-nowrap"
                  >
                    {doc.cta.primaryLabel}
                  </button>
                  {doc.cta.secondaryLabel && doc.cta.secondaryAction && (
                    <button
                      type="button"
                      onClick={() => onAction(doc.cta!.secondaryAction!)}
                      className="px-5 py-2.5 bg-white hover:bg-[#F2F7F2] text-[#001E00] border border-[#001E00] text-sm font-semibold rounded-full transition-colors cursor-pointer whitespace-nowrap"
                    >
                      {doc.cta.secondaryLabel}
                    </button>
                  )}
                </div>
              </div>
            )}

            {/* Previous / Next Pagination */}
            <div className="mt-12 pt-6 border-t border-[#D5E0D5] grid grid-cols-1 sm:grid-cols-2 gap-4">
              {prev ? (
                <button
                  type="button"
                  onClick={() => onSelectDoc(prev.slug)}
                  className="text-left p-4 border border-[#D5E0D5] hover:border-[#001E00] rounded-xl transition-colors cursor-pointer group"
                >
                  <div className="text-xs text-[#5E6D55] flex items-center gap-1 mb-1">
                    <ArrowLeft className="w-3.5 h-3.5" />
                    <span>Previous · {prev.categoryLabel}</span>
                  </div>
                  <div className="text-sm font-semibold text-[#001E00] group-hover:text-[#14A800] transition-colors">
                    {prev.shortTitle}
                  </div>
                </button>
              ) : (
                <div />
              )}

              {next && (
                <button
                  type="button"
                  onClick={() => onSelectDoc(next.slug)}
                  className="text-right p-4 border border-[#D5E0D5] hover:border-[#001E00] rounded-xl transition-colors cursor-pointer group"
                >
                  <div className="text-xs text-[#5E6D55] flex items-center justify-end gap-1 mb-1">
                    <span>{next.categoryLabel} · Next</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                  <div className="text-sm font-semibold text-[#001E00] group-hover:text-[#14A800] transition-colors">
                    {next.shortTitle}
                  </div>
                </button>
              )}
            </div>
          </article>
        </div>
      </div>
    </div>
  );
};
