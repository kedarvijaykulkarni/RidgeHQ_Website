// pnpm seo:test  (node --test scripts/seo-contract/*.test.mjs)
import test from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import { spawn, spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { allowOrigins, capture, headersFor, isAllowed, ldTypes, normalize, parseHtml, relOrigin } from './lib.mjs';

const O = 'http://127.0.0.1:1';

test('headersFor only sends secrets to the trusted origin', () => {
  const h = { 'x-vercel-protection-bypass': 's' };
  assert.deepEqual(headersFor('https://preview.example/a', h, 'https://preview.example'), h);
  assert.deepEqual(headersFor('https://attacker.example/og.png', h, 'https://preview.example'), {});
  assert.deepEqual(headersFor('https://preview.example/a', h, undefined), {});
});

test('parseHtml reads unquoted attributes and links', () => {
  const r = parseHtml('<html><head><link rel=canonical href=/x><meta name=robots content=noindex></head><body><h1>A</h1><a href=/removed/>x</a><a href="/ok">y</a><a href=https://other.example/z>z</a></body></html>', O);
  assert.equal(r.canonical, '/x'); // kept as written: absolute→relative is a visible change
  assert.equal(r.robots, 'noindex');
  assert.deepEqual(r.links, ['/ok', '/removed/']);
  assert.equal(r.h1Count, 1);
});

test('relative links resolve against the page, not the root', () => {
  const r = parseHtml('<a href="child">c</a><a href="../up">u</a><a href="/abs">a</a>', O, O + '/blog/post');
  assert.deepEqual(r.links, ['/abs', '/blog/child', '/up']);
});

test('check.mjs refuses a non-base --manifest-ref in CI', () => {
  const r = spawnSync(process.execPath, ['scripts/seo-contract/check.mjs', '--base', 'http://127.0.0.1:1', '--env', 'local', '--manifest-ref', 'HEAD'], { env: { ...process.env, CI: 'true', GITHUB_BASE_REF: 'develop' }, encoding: 'utf8' });
  assert.equal(r.status, 2);
  assert.match(r.stderr, /only from the base branch/);
});

test('a > inside a quoted attribute does not hide the href', () => {
  const r = parseHtml('<a aria-label="x > y" href="/missing">m</a><meta content="a > b" name="description">', O);
  assert.deepEqual(r.links, ['/missing']);
  assert.equal(r.description, 'a > b');
});

test('a preview redirect to the production host is a change', async () => {
  const s1 = await serve({ '/demo': { status: 308, location: '/book-demo' }, '/book-demo': { status: 200, body: '<h1>b</h1>' } });
  const s2 = await serve({ '/demo': { status: 308, location: 'https://www.ridgehq.app/book-demo' } });
  const a = await capture('/demo', s1.origin);
  s1.srv.close();
  const r2 = await fetch(s2.origin + '/demo', { redirect: 'manual' });
  s2.srv.close();
  assert.equal(a.location, '{origin}/book-demo');
  assert.notEqual(relOrigin(r2.headers.get('location'), s2.origin, { prodToo: false }), a.location);
});

test('JSON-LD with spaced type attribute and apex links are seen', () => {
  const r = parseHtml('<script type = "application/ld+json">{bad</script><a href="https://ridgehq.app/deleted">d</a>', O);
  assert.ok(r.jsonld[0].__invalid);
  assert.deepEqual(r.links, ['/deleted']);
});

test('a non-string @type is flagged', () => {
  assert.deepEqual([...ldTypes({ '@type': { value: 'Article' } })], ['__invalid-type']);
});

test('parseHtml does not confuse data-content with content', () => {
  const r = parseHtml('<meta name="description" data-content="wrong" content="right">', O);
  assert.equal(r.description, 'right');
});

test('OG image identity drops the per-build query hash', () => {
  const r = parseHtml(`<meta property="og:image" content="${O}/opengraph-image?abc123">`, O);
  assert.equal(r.ogImage, '{origin}/opengraph-image');
});

test('JSON-LD: types include @graph and nested members; invalid blocks are flagged', () => {
  const r = parseHtml('<script type="application/ld+json">{"@graph":[{"@type":"Organization","address":{"@type":"PostalAddress"}}]}</script><script type="application/ld+json">{bad</script>', O);
  assert.deepEqual(r.jsonldTypes, ['Organization', 'PostalAddress']);
  assert.ok(r.jsonld[1].__invalid);
  assert.deepEqual([...ldTypes({ '@type': ['A', 'B'] })], ['A', 'B']);
  assert.equal(JSON.stringify(normalize({ b: 1, a: { d: 1, c: 2 } })), '{"a":{"c":2,"d":1},"b":1}');
});

test('relOrigin maps candidate and production origins to a placeholder', () => {
  assert.equal(relOrigin('https://www.ridgehq.app/a', O), '{origin}/a');
  assert.equal(relOrigin(O + '/a', O), '{origin}/a');
  assert.equal(relOrigin('https://other.example/a', O), 'https://other.example/a');
});

// A tiny server to prove the checker fails on intermediate-hop changes and off-origin secrets.
function serve(routes) {
  const seen = [];
  const srv = http.createServer((req, res) => {
    seen.push({ url: req.url, bypass: req.headers['x-vercel-protection-bypass'] || null });
    const r = routes[req.url] || { status: 404, body: 'nf' };
    res.writeHead(r.status, { 'content-type': r.type || 'text/html', ...(r.location ? { location: r.location } : {}) });
    res.end(r.body || '');
  });
  return new Promise((ok) => srv.listen(0, '127.0.0.1', () => ok({ srv, seen, origin: `http://127.0.0.1:${srv.address().port}` })));
}

test('capture records every redirect hop, so an intermediate change is visible', async () => {
  const a = await serve({ '/a': { status: 308, location: '/b' }, '/b': { status: 308, location: '/c' }, '/c': { status: 200, body: '<h1>c</h1>' } });
  const b = await serve({ '/a': { status: 308, location: '/b' }, '/b': { status: 301, location: '/c' }, '/c': { status: 200, body: '<h1>c</h1>' } });
  const ca = await capture('/a', a.origin), cb = await capture('/a', b.origin);
  a.srv.close(); b.srv.close();
  assert.equal(ca.hops, cb.hops);
  assert.equal(ca.location, cb.location);
  assert.notDeepEqual(ca.chain, cb.chain);
});

test('check.mjs refuses --manifest in CI', () => {
  const r = spawnSync(process.execPath, ['scripts/seo-contract/check.mjs', '--base', 'http://127.0.0.1:1', '--env', 'local', '--manifest', 'x.json'], { env: { ...process.env, CI: 'true' }, encoding: 'utf8' });
  assert.equal(r.status, 2);
  assert.match(r.stderr, /not allowed in CI/);
});

test('check.mjs fails a changed intermediate hop and never leaks the bypass header off-origin', async () => {
  const site = await serve({});
  const attacker = await serve({ '/og.png': { status: 200, type: 'image/png' } });
  const html = (og) => `<html><head><link rel="canonical" href="${site.origin}/p"><meta property="og:image" content="${og}"></head><body><h1>p</h1></body></html>`;
  const routes = {
    '/p': { status: 200, body: html(`${attacker.origin}/og.png`) },
    '/r': { status: 308, location: '/r2' }, '/r2': { status: 301, location: '/p' },
    '/sitemap.xml': { status: 200, type: 'application/xml', body: `<urlset><url><loc>${site.origin}/p</loc></url></urlset>` },
  };
  site.srv.removeAllListeners('request');
  site.srv.on('request', (req, res) => {
    site.seen.push({ url: req.url, bypass: req.headers['x-vercel-protection-bypass'] || null });
    const r = routes[req.url] || { status: 404 };
    res.writeHead(r.status, { 'content-type': r.type || 'text/html', ...(r.location ? { location: r.location } : {}) });
    res.end(r.body || '');
  });
  const manifest = {
    capturedAt: 't', origin: site.origin, sitemap: [{ loc: '{origin}/p', lastmod: null, videos: [] }], variants: {},
    urls: {
      '/p': await capture('/p', site.origin),
      '/r': { ...(await capture('/r', site.origin)), chain: [{ status: 308, location: '{origin}/r2' }, { status: 308, location: '{origin}/p' }] },
    },
  };
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'seo-'));
  fs.writeFileSync(path.join(tmp, 'm.json'), JSON.stringify(manifest));
  const env = { ...process.env, VERCEL_AUTOMATION_BYPASS_SECRET: 'sekret' };
  delete env.CI; delete env.GITHUB_ACTIONS; delete env.VERCEL; // this test runs a local-manifest experiment on purpose
  const r = await new Promise((ok) => {
    const ch = spawn(process.execPath, ['scripts/seo-contract/check.mjs', '--base', site.origin, '--env', 'local', '--manifest', path.join(tmp, 'm.json')], { env });
    let out = '';
    ch.stdout.on('data', (d) => { out += d; });
    ch.on('close', (status) => ok({ status, out }));
  });
  site.srv.close(); attacker.srv.close();
  assert.equal(r.status, 1);
  assert.match(r.out, /\| \/r \| chain \|/);
  assert.ok(site.seen.some((s) => s.bypass === 'sekret'), 'own origin gets the header');
  assert.equal(attacker.seen.length, 0, 'off-origin image is never requested');
  assert.match(r.out, /og\.png \| image status \| `200` \| `0` \|/);
});

test('allowOrigins: off-site and non-http URLs are refused', () => {
  allowOrigins(['http://127.0.0.1:3100']);
  try {
    assert.equal(isAllowed('http://127.0.0.1:3100/a?b'), true);
    assert.equal(isAllowed('http://127.0.0.1:3101/a'), false);
    assert.equal(isAllowed('http://169.254.169.254/latest/meta-data'), false);
    assert.equal(isAllowed('file:///etc/passwd'), false);
    assert.equal(isAllowed('not a url'), false);
  } finally { allowOrigins(null); }
  assert.equal(isAllowed('https://anything.example/'), true, 'no allowlist set: unrestricted');
  assert.equal(isAllowed('file:///etc/passwd'), false, 'non-http is refused even without an allowlist');
});

test('an off-site redirect is recorded as a hop but never followed', async () => {
  const other = await serve({ '/x': { status: 200, body: 'x' } });
  const site = await serve({ '/go': { status: 302, location: `${other.origin}/x` } });
  allowOrigins([site.origin]);
  let c;
  try { c = await capture('/go', site.origin); } finally { allowOrigins(null); }
  site.srv.close(); other.srv.close();
  assert.equal(other.seen.length, 0);
  assert.equal(c.hops, 1);
  assert.equal(c.finalStatus, 0);
  assert.equal(c.finalUrl, `${other.origin}/x`);
});

test('check.mjs refuses a --base that is not a bare http(s) origin', () => {
  for (const b of ['file:///etc', 'http://127.0.0.1:1/sub', 'http://u:p@127.0.0.1:1', 'http://:p@127.0.0.1:1', 'http://127.0.0.1:1/#f', 'http://127.0.0.1:1/?q', 'nope']) {
    const r = spawnSync(process.execPath, ['scripts/seo-contract/check.mjs', '--base', b, '--env', 'local'], { encoding: 'utf8' });
    assert.equal(r.status, 2, b);
    assert.match(r.stderr, /bare http\(s\) origin/, b);
  }
});
