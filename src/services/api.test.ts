import test from 'node:test';
import assert from 'node:assert/strict';
import { api } from './api';

function withMockFetch(
  mockImpl: (input: RequestInfo | URL, init?: RequestInit) => Promise<Response>,
  fn: () => Promise<void>
) {
  const originalFetch = globalThis.fetch;
  globalThis.fetch = mockImpl as typeof fetch;
  return fn().finally(() => {
    globalThis.fetch = originalFetch;
  });
}

test('api falls back cleanly when server returns Vercel 404 plain text ("The page could not be found")', async () => {
  await withMockFetch(
    async () =>
      new Response('The page could not be found\n', {
        status: 404,
        headers: { 'content-type': 'text/plain; charset=utf-8' }
      }),
    async () => {
      const freelancersRes = await api.getFreelancers({ category: 'Development & IT' });
      assert.ok(freelancersRes.freelancers.length > 0);
      assert.ok(freelancersRes.freelancers.every((f) => f.category === 'Development & IT'));

      const jobsRes = await api.getJobs();
      assert.ok(jobsRes.jobs.length > 0);

      const meRes = await api.getMe();
      assert.ok(meRes.user.email.includes('@'));

      const scopeRes = await api.generateScope({
        goal: 'Build a SaaS dashboard',
        budgetTimeline: '1-3 months',
        techStack: 'React + Java Spring Boot'
      });
      assert.ok(scopeRes.recommendation.recommendedSkills.length > 0);
    }
  );
});

test('api falls back cleanly when static host serves SPA index.html with 200 OK', async () => {
  await withMockFetch(
    async () =>
      new Response('<!doctype html><html><body>SPA</body></html>', {
        status: 200,
        headers: { 'content-type': 'text/html; charset=utf-8' }
      }),
    async () => {
      const res = await api.getFreelancers();
      assert.ok(res.freelancers.length > 0);
    }
  );
});

test('api falls back cleanly on network error', async () => {
  await withMockFetch(
    async () => {
      throw new TypeError('Failed to fetch');
    },
    async () => {
      const res = await api.getJobs({ budgetType: 'FIXED' });
      assert.ok(res.jobs.length > 0);
      assert.ok(res.jobs.every((j) => j.budgetType === 'FIXED'));
    }
  );
});

test('api preserves structured JSON error messages from live backend (e.g. 401)', async () => {
  await withMockFetch(
    async () =>
      new Response(JSON.stringify({ error: 'Account not found. Please register or pick a demo user.' }), {
        status: 401,
        headers: { 'content-type': 'application/json' }
      }),
    async () => {
      await assert.rejects(
        () => api.login('nobody@example.com'),
        /Account not found/
      );
    }
  );
});
