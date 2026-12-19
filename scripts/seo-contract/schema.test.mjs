import assert from 'node:assert/strict';
import test from 'node:test';
import { isRebuilt, missingTypes, requiredTypes } from './schema.mjs';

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
