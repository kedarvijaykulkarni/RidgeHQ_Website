import assert from 'node:assert/strict';
import test from 'node:test';
import { apiProblems, isRebuilt, missingTypes, priceProblems, requiredTypes } from './schema.mjs';

test('only pages with a page node are held to the new table', () => {
  assert.equal(isRebuilt(['Organization', 'WebSite', 'FAQPage']), false);
  assert.equal(isRebuilt(['Organization', 'CollectionPage']), true);
});

test('each page kind asks for its own types', () => {
  assert.ok(requiredTypes('/').includes('VideoObject'));
  assert.ok(requiredTypes('/pricing').includes('Offer'));
  assert.ok(requiredTypes('/solutions').includes('ItemList'));
  assert.ok(requiredTypes('/solutions/dive-centers').includes('FAQPage'));
  assert.ok(!requiredTypes('/solutions/ski-schools/no-shows').includes('FAQPage'));
  assert.ok(requiredTypes('/blog/x').includes('BlogPosting'));
  assert.ok(requiredTypes('/tools/x').includes('WebApplication'));
  assert.ok(!requiredTypes('/').includes('BreadcrumbList'));
});

test('reports what is missing', () => {
  assert.deepEqual(missingTypes('/about', ['Organization', 'WebSite', 'AboutPage']), ['BreadcrumbList']);
});

test('an empty or thin public API answer is a problem', () => {
  assert.ok(apiProblems('/api/public/pricing', {}).length > 3);
  assert.ok(apiProblems('/api/public/industries', null).length > 0);
  assert.deepEqual(apiProblems('/api/public/industries', { lastUpdated: 'x', industries: [{ name: 'a', slug: 'b' }] }), ['industries[].url missing']);
  assert.deepEqual(apiProblems('/api/public/industries', { lastUpdated: 'x', industries: [{ name: 'a', slug: 'b', url: 'c' }] }), []);
});

test('API prices must match the pricing page', () => {
  const api = { pricing: { currency: 'EUR', plans: [{ name: 'Grow', monthlyPrice: 89 }] } };
  const page = (price) => [{ '@type': 'SoftwareApplication', offers: [{ name: 'RidgeHQ Grow', price, priceCurrency: 'EUR' }] }];
  assert.deepEqual(priceProblems(api, page(89)), []);
  assert.equal(priceProblems(api, page(99)).length, 1);
  assert.equal(priceProblems({}, page(89)).length, 1);
  assert.equal(priceProblems(api, []).length, 1);
  const twice = { pricing: { currency: 'EUR', plans: [...api.pricing.plans, ...api.pricing.plans] } };
  assert.deepEqual(priceProblems(twice, page(89)), ['a plan is listed twice in the API']);
});
