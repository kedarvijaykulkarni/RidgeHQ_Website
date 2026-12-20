#!/usr/bin/env node
// Compare a candidate deployment against the production SEO/URL contract.
//
//   node scripts/seo-contract/check.mjs --base <url> [--env production|preview|local]
//        [--manifest-ref origin/develop | --manifest <file>] [--report <file.md>]
//
// The manifest is read from a git ref (default origin/$GITHUB_BASE_REF, else
// origin/develop) so a PR can't edit its own contract. Exit 1 on any FAIL.
//
// FAIL  (URL freeze): status, first-hop Location, hop count, final status/URL,
//       canonical, meta robots, X-Robots-Tag (production), h1 count, a JSON-LD
//       block that no longer parses, a type required for that kind of page
//       (schema.mjs) missing, a type removed from a page not yet rebuilt, OG/Twitter image URL
//       changed or not 200, sitemap membership, robots.txt, host/slash variants
//       (production), internal links that don't resolve or end in a slash,
//       new sitemap URLs that aren't 200 + self-canonical + indexable.
//       Only the candidate origin is fetched (production: plus apex/http
//       variants); an off-site redirect or image is a FAIL, never a request.
// REPORT (approved copy changes, never fail): title, description, h1 text,
//       JSON-LD values, internal links, llms.txt/openapi/API/sitemap bodies, lastmod.
import fs from 'node:fs';
import { execFileSync } from 'node:child_process';
import { allowOrigins, capture, chain, headStatus, parseSitemap, pool, relOrigin, SITE_ORIGINS } from './lib.mjs';
import { API_FIELDS, apiProblems, isRebuilt, missingTypes, priceProblems } from './schema.mjs';

const args = Object.fromEntries(process.argv.slice(2).reduce((a, v, i, arr) => (v.startsWith('--') ? [...a, [v.slice(2), arr[i + 1]]] : a), []));
const base = (args.base || '').replace(/\/$/, '');
const env = args.env || 'preview';
if (!base || !['production', 'preview', 'local'].includes(env)) {
  console.error('usage: check.mjs --base <url> [--env production|preview|local] [--manifest-ref <ref> | --manifest <file>] [--report <file>]');
  process.exit(2);
}
let baseUrl;
try { baseUrl = new URL(base); } catch { baseUrl = null; }
if (!baseUrl || !/^https?:$/.test(baseUrl.protocol) || baseUrl.pathname !== '/' || baseUrl.search || baseUrl.hash || baseUrl.username || baseUrl.password) {
  console.error(`✗ --base must be a bare http(s) origin, got ${base}`);
  process.exit(2);
}
// Only the candidate is fetched; production also needs its apex/http variants.
allowOrigins([baseUrl.origin, ...(env === 'production' ? SITE_ORIGINS : [])]);
// Vercel deployment protection: the bypass secret is read from the environment by name only.
const headers = process.env.VERCEL_AUTOMATION_BYPASS_SECRET ? { 'x-vercel-protection-bypass': process.env.VERCEL_AUTOMATION_BYPASS_SECRET } : {};

let manifestText;
if (args.manifest) {
  // A local file is for experiments only: in CI the contract always comes from the base branch.
  if (process.env.CI || process.env.GITHUB_ACTIONS || process.env.VERCEL) { console.error('✗ --manifest is not allowed in CI; the contract is read from the base branch.'); process.exit(2); }
  console.warn(`! Local manifest file: an experiment, NOT a gate result. Gate runs read the contract from a git ref.`);
  manifestText = fs.readFileSync(args.manifest, 'utf8');
}
else {
  // The same branch ci.yml picks: a pull request's base, or the branch that was pushed.
  const baseRef = `origin/${process.env.GITHUB_BASE_REF || process.env.GITHUB_REF_NAME || 'develop'}`;
  const ref = args['manifest-ref'] || baseRef;
  // origin/develop is allowed as well: main has no contract before its first release.
  if ((process.env.CI || process.env.GITHUB_ACTIONS) && ref !== baseRef && ref !== 'origin/develop') {
    console.error(`✗ In CI the contract is read only from the base branch (${baseRef}) or origin/develop, not ${ref}.`);
    process.exit(2);
  }
  manifestText = execFileSync('git', ['show', `${ref}:seo-contract/production-manifest.json`], { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });
}
const M = JSON.parse(manifestText);

const fails = [];
const reports = [];
const fail = (p, field, was, now) => fails.push({ p, field, was, now });
const report = (p, field, detail) => reports.push({ p, field, detail });
const eq = (a, b) => JSON.stringify(a) === JSON.stringify(b);

const paths = Object.keys(M.urls);
const cand = {};
await pool(paths, 6, async (p) => { cand[p] = await capture(p, base, { headers }); });
const trustedChain = (u) => chain(u, headers, base);

for (const p of paths) {
  const a = M.urls[p];
  const b = cand[p];
  for (const f of ['status', 'location', 'hops', 'chain', 'finalStatus', 'finalUrl']) if (!eq(a[f], b[f])) fail(p, f, a[f], b[f]);
  if (a.finalStatus !== 200 || b.finalStatus !== 200) continue;
  // X-Robots-Tag is frozen exactly; a preview may only add Vercel's own 'noindex'.
  if (env === 'preview') {
    const want = a.xRobotsTag ? [...new Set(['noindex', ...a.xRobotsTag.split(/\s*,\s*/)])].sort().join(', ') : 'noindex';
    const got = (b.xRobotsTag || '').split(/\s*,\s*/).filter(Boolean).sort().join(', ');
    if (got !== want) fail(p, 'xRobotsTag', want, b.xRobotsTag);
  } else if (!eq(a.xRobotsTag, b.xRobotsTag)) fail(p, 'xRobotsTag', a.xRobotsTag, b.xRobotsTag);

  if (a.contentType === 'text/html') {
    for (const f of ['canonical', 'robots', 'h1Count', 'twitterImage']) if (!eq(a[f], b[f])) fail(p, f, a[f], b[f]);
    // Most production pages have no og:image; adding one is reported, changing or losing one fails.
    if (!a.ogImage && b.ogImage) report(p, 'ogImage added', b.ogImage);
    else if (!eq(a.ogImage, b.ogImage)) fail(p, 'ogImage', a.ogImage, b.ogImage);
    const types = b.jsonldTypes || [];
    const lost = (a.jsonldTypes || []).filter((t) => !types.includes(t));
    if (isRebuilt(types)) {
      // A redirected path is judged by the page it lands on (finalUrl is frozen above).
      const missing = missingTypes(a.finalUrl.replace('{origin}', '').split(/[?#]/)[0] || '/', types);
      if (missing.length) fail(p, 'jsonldTypes required', missing, types);
      if (lost.length) report(p, 'jsonldTypes removed', lost.join(', '));
    } else if (lost.length) fail(p, 'jsonldTypes removed', lost, null);
    if ((b.jsonld || []).some((j) => j.__invalid)) fail(p, 'jsonld', 'valid JSON', 'unparseable block');
    if ((b.jsonldTypes || []).includes('__invalid-type')) fail(p, 'jsonld @type', 'string types', 'non-string @type');
    const added = (b.jsonldTypes || []).filter((t) => !(a.jsonldTypes || []).includes(t));
    if (added.length) report(p, 'jsonldTypes added', added.join(', '));
    for (const f of ['title', 'description']) if (!eq(a[f], b[f])) report(p, f, `${JSON.stringify(a[f])} → ${JSON.stringify(b[f])}`);
    if (!eq(a.h1, b.h1)) report(p, 'h1', `${JSON.stringify(a.h1)} → ${JSON.stringify(b.h1)}`);
    if (!eq(a.jsonld, b.jsonld)) report(p, 'jsonld values', 'changed');
    const la = new Set(a.links), lb = new Set(b.links);
    const plus = [...lb].filter((x) => !la.has(x)), minus = [...la].filter((x) => !lb.has(x));
    if (plus.length || minus.length) report(p, 'links', `+${plus.length} −${minus.length}${minus.length ? ' (removed: ' + minus.slice(0, 5).join(', ') + ')' : ''}`);
  }
  if (!eq(a.bodyHash, b.bodyHash)) {
    if (p === '/robots.txt' || (a.sources || []).includes('verification')) fail(p, 'body', 'unchanged', 'changed');
    else if (a.contentType !== 'text/html') report(p, 'body', 'changed');
  }
}

// Sitemap membership and new URLs.
const sm = await trustedChain(base + '/sitemap.xml');
const candSitemap = parseSitemap(await sm.final.text()).map((u) => ({ ...u, loc: relOrigin(u.loc, base) }));
const was = new Map(M.sitemap.map((u) => [u.loc, u]));
const now = new Map(candSitemap.map((u) => [u.loc, u]));
for (const loc of was.keys()) if (!now.has(loc)) fail(loc, 'sitemap', 'listed', 'missing');
for (const [loc, u] of now) {
  if (was.has(loc)) {
    if (was.get(loc).lastmod !== u.lastmod) report(loc, 'lastmod', `${was.get(loc).lastmod} → ${u.lastmod}`);
    if (!eq(was.get(loc).videos, u.videos)) fail(loc, 'sitemap videos', was.get(loc).videos, u.videos);
    continue;
  }
  const p = loc.replace('{origin}', '') || '/';
  const c = await capture(p, base, { headers });
  if (c.status !== 200) fail(p, 'new URL status', 200, c.status);
  else if (c.canonical !== loc) fail(p, 'new URL canonical', loc, c.canonical);
  else if (/noindex/i.test(c.robots || '')) fail(p, 'new URL robots', 'indexable', c.robots);
  else if (env !== 'preview' && /noindex/i.test(c.xRobotsTag || '')) fail(p, 'new URL X-Robots-Tag', 'indexable', c.xRobotsTag);
  else if (isRebuilt(c.jsonldTypes || []) && missingTypes(p, c.jsonldTypes || []).length) fail(p, 'new URL jsonldTypes', missingTypes(p, c.jsonldTypes || []), c.jsonldTypes);
  else report(p, 'new URL', 'in sitemap, 200, self-canonical');
  cand[p] = c;
}

// OG/Twitter images must still serve, those of new sitemap pages included.
const imgs = [...new Set(Object.values(cand).flatMap((u) => [u.ogImage, u.twitterImage]).filter(Boolean))];
await pool(imgs, 6, async (u) => {
  const s = await headStatus(u.replace('{origin}', base), headers, base);
  if (s !== 200) fail(u, 'image status', 200, s);
});

// The public API is documented in llms.txt and openapi.json: each answer must
// still carry its fields, and its prices must be the ones on /pricing.
const api = {};
await pool(Object.keys(API_FIELDS), 4, async (p) => {
  const { final } = await trustedChain(base + p);
  try { api[p] = await final.json(); } catch { api[p] = null; }
  for (const problem of apiProblems(p, api[p])) fail(p, 'public API', 'documented fields', problem);
});
for (const problem of priceProblems(api['/api/public/pricing'], cand['/pricing']?.jsonld)) fail('/api/public/pricing', 'prices', 'same as /pricing', problem);

// Internal links: every link from every candidate page resolves; no trailing slashes.
const known = new Set(Object.keys(cand));
const linkTargets = new Set();
for (const [from, c] of Object.entries(cand)) for (const l of c.links || []) {
  const pathOnly = l.split('?')[0];
  if (pathOnly.length > 1 && pathOnly.endsWith('/')) fail(from, 'trailing-slash link', pathOnly.slice(0, -1), pathOnly);
  else if (!known.has(l)) linkTargets.add(l); // with its query string: /x?q can fail where /x works
}
await pool([...linkTargets], 6, async (l) => {
  const { hops, final } = await trustedChain(base + l);
  await final.body?.cancel();
  if (final.status !== 200) fail(l, 'broken internal link', 200, final.status);
  else if (hops.length) report(l, 'link via redirect', `${hops.length} hop(s)`);
});

// Host and slash variants only exist on the production domain.
if (env === 'production') {
  const host = new URL(base).host, apex = host.replace(/^www\./, '');
  await pool(Object.keys(M.variants), 6, async (p) => {
    const tries = { apex: `https://${apex}${p}`, http: `http://${host}${p}` };
    if (p !== '/') tries.slash = `${base}${p}/`;
    for (const [k, u] of Object.entries(tries)) {
      const { hops, final, finalUrl } = await trustedChain(u);
      await final.body?.cancel();
      const got = { status: hops[0]?.status ?? final.status, location: hops[0] ? relOrigin(hops[0].location, base) : null, hops: hops.length, chain: hops.map((h) => ({ status: h.status, location: relOrigin(h.location, base) })), finalStatus: final.status, finalUrl: relOrigin(finalUrl, base) };
      if (!eq(M.variants[p][k], got)) fail(`${p} [${k}]`, 'variant', M.variants[p][k], got);
    }
  });
}

const fmt = (v) => '`' + JSON.stringify(v) + '`';
let md = `## SEO/URL contract check\n\nCandidate: ${base} (${env}) · manifest captured ${M.capturedAt} from ${M.origin}${args.manifest ? ' · **local manifest file: not a gate result**' : ''}\n\n`;
md += `**${fails.length ? '❌ ' + fails.length + ' FAIL' : '✅ 0 FAIL'}** · ${reports.length} reported change(s) · ${paths.length} contract paths\n\n`;
if (fails.length) md += '### Failures (URL freeze)\n\n| Path | Field | Production | Candidate |\n|---|---|---|---|\n' + fails.map((f) => `| ${f.p} | ${f.field} | ${fmt(f.was)} | ${fmt(f.now)} |`).join('\n') + '\n\n';
if (reports.length) md += '<details><summary>Reported changes (not failures)</summary>\n\n| Path | Field | Detail |\n|---|---|---|\n' + reports.map((r) => `| ${r.p} | ${r.field} | ${String(r.detail).replace(/\|/g, '\\|').slice(0, 300)} |`).join('\n') + '\n\n</details>\n';
if (args.report) fs.writeFileSync(args.report, md);
console.log(md);
// exitCode, not process.exit(): exiting with open fetch sockets crashes Node on Windows (libuv async.c assertion).
process.exitCode = fails.length ? 1 : 0;
