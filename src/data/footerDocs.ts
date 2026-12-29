import { FOOTER_DOCS_A } from './footerDocsContentA';
import { FOOTER_DOCS_B } from './footerDocsContentB';
import {
  DocCategory,
  FOOTER_GROUPS,
  FooterDocPage,
  LEGAL_LINKS
} from './footerDocsTypes';

export type {
  DocActionType,
  DocCategory,
  DocFaq,
  DocHighlight,
  DocSection,
  DocStep,
  DocTable,
  FooterDocPage,
  FooterGroupConfig
} from './footerDocsTypes';

export { FOOTER_GROUPS, LEGAL_LINKS };

export const ALL_FOOTER_DOCS: FooterDocPage[] = [...FOOTER_DOCS_A, ...FOOTER_DOCS_B];

export const DEFAULT_DOC_SLUG = 'how-to-hire';

export function getDocBySlug(slug: string): FooterDocPage | undefined {
  return ALL_FOOTER_DOCS.find((doc) => doc.slug === slug);
}

export function getDocsByCategory(category: DocCategory): FooterDocPage[] {
  return ALL_FOOTER_DOCS.filter((doc) => doc.category === category);
}

export function searchDocs(query: string): FooterDocPage[] {
  const trimmed = query.trim().toLowerCase();
  if (!trimmed) return ALL_FOOTER_DOCS;

  return ALL_FOOTER_DOCS.filter((doc) => {
    const haystack = [
      doc.title,
      doc.shortTitle,
      doc.categoryLabel,
      doc.summary,
      ...doc.sections.flatMap((section) => [
        section.heading,
        ...(section.paragraphs || []),
        ...(section.bullets || []),
        ...(section.steps || []).flatMap((s) => [s.title, s.description]),
        ...(section.faqs || []).flatMap((f) => [f.question, f.answer]),
        ...(section.callout ? [section.callout.title, section.callout.body] : []),
        ...(section.table ? [...section.table.headers, ...section.table.rows.flat()] : [])
      ])
    ]
      .join(' ')
      .toLowerCase();

    return haystack.includes(trimmed);
  });
}

export function getAdjacentDocs(slug: string): {
  prev?: FooterDocPage;
  next?: FooterDocPage;
} {
  const index = ALL_FOOTER_DOCS.findIndex((doc) => doc.slug === slug);
  if (index === -1) return {};
  return {
    prev: index > 0 ? ALL_FOOTER_DOCS[index - 1] : undefined,
    next: index < ALL_FOOTER_DOCS.length - 1 ? ALL_FOOTER_DOCS[index + 1] : undefined
  };
}

export function parseDocSlugFromHash(hash: string): string | null {
  const match = /^#docs\/([a-z0-9-]+)$/.exec(hash.trim());
  if (!match) return null;
  return getDocBySlug(match[1]) ? match[1] : null;
}
