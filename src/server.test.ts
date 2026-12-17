import test from 'node:test';
import assert from 'node:assert/strict';
import {
  filterFreelancers,
  filterJobs,
  generateScopeRecommendation,
  store,
  FreelancerProfile,
  Job
} from '../server';

test('filterFreelancers returns all items when no filters applied', () => {
  const result = filterFreelancers(store.freelancers);
  assert.equal(result.length, store.freelancers.length);
});

test('filterFreelancers filters by category correctly', () => {
  const devItems = filterFreelancers(store.freelancers, undefined, 'Development & IT');
  assert.ok(devItems.length > 0);
  assert.ok(devItems.every((f) => f.category === 'Development & IT'));
});

test('filterFreelancers filters by max hourly rate', () => {
  const affordable = filterFreelancers(store.freelancers, undefined, undefined, undefined, 75);
  assert.ok(affordable.length > 0);
  assert.ok(affordable.every((f) => f.hourlyRate <= 75));
});

test('filterFreelancers searches by skill keyword', () => {
  const javaTalent = filterFreelancers(store.freelancers, 'Java');
  assert.ok(javaTalent.length > 0);
  assert.ok(javaTalent.some((f) => f.skills.some((s) => s.includes('Java'))));
});

test('filterJobs filters by budget type and experience level', () => {
  const fixedJobs = filterJobs(store.jobs, undefined, undefined, 'FIXED', 'INTERMEDIATE');
  assert.ok(fixedJobs.length > 0);
  assert.ok(fixedJobs.every((j) => j.budgetType === 'FIXED' && j.experienceLevel === 'INTERMEDIATE'));
});

test('generateScopeRecommendation produces tailored skills, budget, and talent', () => {
  const rec = generateScopeRecommendation({
    goal: 'Automate support with AI',
    budgetTimeline: '1-3 months',
    techStack: 'AI & LLM Integration'
  });
  assert.ok(rec.recommendedSkills.includes('AI & Automation'));
  assert.ok(rec.estimatedBudget.includes('$'));
  assert.ok(rec.matchingTalent.length > 0);
});
