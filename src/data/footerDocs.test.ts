import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ALL_FOOTER_DOCS,
  FOOTER_GROUPS,
  LEGAL_LINKS,
  getAdjacentDocs,
  getDocBySlug,
  getDocsByCategory,
  parseDocSlugFromHash,
  searchDocs
} from './footerDocs';

test('every footer and legal link maps to a unique, complete doc page', () => {
  const configuredSlugs = [
    ...FOOTER_GROUPS.flatMap((group) => group.links.map((l) => l.slug)),
    ...LEGAL_LINKS.map((l) => l.slug)
  ];

  assert.equal(configuredSlugs.length, 28);
  assert.equal(new Set(configuredSlugs).size, 28, 'Duplicate slugs found in footer navigation');
  assert.equal(ALL_FOOTER_DOCS.length, 28);

  for (const slug of configuredSlugs) {
    const doc = getDocBySlug(slug);
    assert.ok(doc, `Missing documentation page for footer slug: ${slug}`);
    assert.ok(doc.title.length > 0);
    assert.ok(doc.summary.length > 20);
    assert.ok(doc.sections.length > 0, `Doc ${slug} must contain at least one section`);
  }
});

test('getDocsByCategory returns expected counts per footer column', () => {
  assert.equal(getDocsByCategory('clients').length, 6);
  assert.equal(getDocsByCategory('talent').length, 6);
  assert.equal(getDocsByCategory('resources').length, 6);
  assert.equal(getDocsByCategory('company').length, 6);
  assert.equal(getDocsByCategory('legal').length, 4);
});

test('searchDocs matches titles, summaries, and nested section content', () => {
  assert.equal(searchDocs('').length, ALL_FOOTER_DOCS.length);

  const springMatches = searchDocs('Spring Boot');
  assert.ok(springMatches.some((d) => d.slug === 'java-spring-boot-work'));
  assert.ok(springMatches.some((d) => d.slug === 'how-to-hire'));

  const cpraMatches = searchDocs('CCPA');
  assert.ok(cpraMatches.some((d) => d.slug === 'ca-notice'));

  assert.equal(searchDocs('xyzzynonexistentterm999').length, 0);
});

test('getAdjacentDocs links sequentially across docs list', () => {
  const first = getAdjacentDocs(ALL_FOOTER_DOCS[0].slug);
  assert.equal(first.prev, undefined);
  assert.equal(first.next?.slug, ALL_FOOTER_DOCS[1].slug);

  const last = getAdjacentDocs(ALL_FOOTER_DOCS[ALL_FOOTER_DOCS.length - 1].slug);
  assert.equal(last.next, undefined);
  assert.equal(last.prev?.slug, ALL_FOOTER_DOCS[ALL_FOOTER_DOCS.length - 2].slug);
});

test('parseDocSlugFromHash accepts valid #docs/<slug> hashes and rejects invalid ones', () => {
  assert.equal(parseDocSlugFromHash('#docs/privacy-policy'), 'privacy-policy');
  assert.equal(parseDocSlugFromHash('#docs/java-spring-boot-work'), 'java-spring-boot-work');
  assert.equal(parseDocSlugFromHash('#docs/non-existent-page'), null);
  assert.equal(parseDocSlugFromHash('#talent-section'), null);
  assert.equal(parseDocSlugFromHash(''), null);
});
