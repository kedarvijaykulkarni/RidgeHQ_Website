#!/usr/bin/env node
// Capture the production SEO/URL contract into seo-contract/production-manifest.json.
//
//   node scripts/seo-contract/capture.mjs [--origin https://www.ridgehq.app] [--build-dir .next]
//
// The inventory is the union of: the live sitemap, the GSC page baseline,
// every redirects() source in next.config.ts (incl. BLOG_REDIRECTS), the static
// endpoints and public API, verification files in public/, and every route the
// built source can serve (.next prerender manifest). Each URL is requested with
// redirects disabled. Re-run only from production, after a release (owner step).
import fs from 'node:fs';
import path from 'node:path';
import { allowOrigins, capture, chain, headStatus, parseSitemap, pool, PROD_ORIGIN, relOrigin, SITE_ORIGINS } from './lib.mjs';

const args = Object.fromEntries(process.argv.slice(2).reduce((a, v, i, arr) => (v.startsWith('--') ? [...a, [v.slice(2), arr[i + 1]]] : a), []));
const origin = (args.origin || PROD_ORIGIN).replace(/\/$/, '');
// Fetch only the origin under capture and the production host variants.
allowOrigins([origin, ...SITE_ORIGINS]);
const root = process.cwd();
const buildDir = path.join(root, args['build-dir'] || '.next');
const out = path.join(root, 'seo-contract', 'production-manifest.json');

const sources = new Map(); // path -> Set(source)
const add = (p, src) => {
  if (!p) return;
  p = p.replace(/^https?:\/\/(www\.)?ridgehq\.app/, '') || '/';
  if (!sources.has(p)) sources.set(p, new Set());
  sources.get(p).add(src);
};

// 1. Live sitemap
const smRes = await chain(origin + '/sitemap.xml');
const sitemapXml = await smRes.final.text();
const sitemap = parseSitemap(sitemapXml).map((u) => ({ ...u, loc: relOrigin(u.loc, origin) }));
sitemap.forEach((u) => add(u.loc.replace('{origin}', ''), 'sitemap'));

// 2. GSC baseline pages
const gsc = path.join(root, 'seo-contract', 'inputs', 'gsc-pages-2026-12-15.txt');
fs.readFileSync(gsc, 'utf8').split(/\r?\n/).filter(Boolean).forEach((p) => add(p, 'gsc'));

const readJson = (f) => (fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, 'utf8')) : null);
const routesManifest = readJson(path.join(buildDir, 'routes-manifest.json'));
const appRoutes = readJson(path.join(buildDir, 'app-path-routes-manifest.json'));
const prerender = readJson(path.join(buildDir, 'prerender-manifest.json'));
if (!routesManifest || !appRoutes || !prerender) {
  console.error(`✗ ${buildDir} has no route manifests. Run "pnpm build" on the baseline commit first.`);
  process.exit(2);
}
// OG/Twitter image routes are covered through each page's image URL; every
// other route (icons, favicon, manifest) is captured directly.
const isAsset = (r) => /^\/_|opengraph-image|twitter-image/.test(r);
// Pages Router routes would be missed by the App Router manifests: stop if any appear.
const pagesManifest = readJson(path.join(buildDir, 'server', 'pages-manifest.json')) || {};
const pagesRoutes = Object.keys(pagesManifest).filter((r) => !/^\/(_app|_document|_error|404|500)$/.test(r));
if (pagesRoutes.length) {
  console.error(`✗ Pages Router routes found (${pagesRoutes.join(', ')}): extend the inventory before capturing.`);
  process.exit(2);
}

// 3. Redirect sources, from the built routes manifest (authoritative: covers
//    every redirects() entry however it is written). Next's own trailing-slash
//    rule is internal and covered by the slash variants below.
const patterned = [];
for (const r of routesManifest.redirects) {
  if (r.internal) continue;
  // Patterned or conditional (has/missing) rules need explicit sample requests.
  if (/[:(*]/.test(r.source) || r.has || r.missing) patterned.push(r);
  else add(r.source, 'redirect');
}
// A patterned source (/old/:slug, /x/*) has no single URL to freeze: add a
// representative path to SAMPLE_REDIRECT_PATHS before capturing.
const SAMPLE_REDIRECT_PATHS = {};
// Each needs a non-empty list, and every sample must match Next's own regex for that rule.
const badSamples = patterned.filter((r) => {
  const samples = SAMPLE_REDIRECT_PATHS[r.source];
  return !Array.isArray(samples) || !samples.length || !samples.every((p) => new RegExp(r.regex).test(p));
});
if (badSamples.length) {
  console.error(`✗ Patterned redirect sources need a non-empty, matching sample list in SAMPLE_REDIRECT_PATHS: ${badSamples.map((r) => r.source).join(', ')}`);
  process.exit(2);
}
patterned.forEach((r) => SAMPLE_REDIRECT_PATHS[r.source].forEach((p) => add(p, 'redirect')));

// 4. Static endpoints and verification files
['/robots.txt', '/sitemap.xml', '/llms.txt', '/openapi.json'].forEach((p) => add(p, 'endpoint'));
// Every file in public/ (nested and .well-known included) is a production URL.
const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]));
for (const f of walk(path.join(root, 'public'))) {
  const url = '/' + path.relative(path.join(root, 'public'), f).split(path.sep).join('/');
  add(url, /^\/(google[0-9a-f]+\.html|BingSiteAuth\.xml|[0-9a-f]{32}\.txt|yandex_.*\.html)$/i.test(url) ? 'verification' : 'public');
}

// 5. Every route the built source can serve: all static app routes (pages,
//    route handlers incl. /api/public/*), every prerendered dynamic path, and a
//    probe path per dynamic pattern so an unknown slug's response is frozen too.
const dynamicRoutes = {};
for (const r of Object.values(appRoutes)) {
  if (isAsset(r)) continue;
  if (!r.includes('[')) { add(r, r.startsWith('/api/') ? 'api' : 'build'); continue; }
  // [x] = one segment, [...x] = one or more, [[...x]] = zero or more.
  const re = new RegExp('^' + r.replace(/\/\[\[\.\.\.[^\]]+\]\]/g, '(?:/.*)?').replace(/\[\.\.\.[^\]]+\]/g, '.+').replace(/\[[^\]]+\]/g, '[^/]+') + '$');
  const served = Object.keys(prerender.routes).filter((x) => re.test(x));
  served.forEach((x) => add(x, 'build'));
  const probe = r.replace(/\[\[?\.{0,3}[^\]]+\]\]?/g, '__seo-contract-probe');
  add(probe, 'probe');
  dynamicRoutes[r] = { prerendered: served.length, probe };
}

const paths = [...sources.keys()].sort();
console.log(`Inventory: ${paths.length} paths. Capturing from ${origin} ...`);

const urls = {};
await pool(paths, 6, async (p) => {
  urls[p] = { sources: [...sources.get(p)].sort(), ...(await capture(p, origin)) };
});

// Host and slash variants for every page that serves 200 directly (production only).
const variants = {};
const pages = paths.filter((p) => urls[p].status === 200 && urls[p].contentType === 'text/html' && !p.includes('__seo-contract-probe'));
await pool(pages, 6, async (p) => {
  const v = {};
  const host = new URL(origin).host;
  const apex = host.replace(/^www\./, '');
  const tries = { apex: `https://${apex}${p}`, http: `http://${host}${p}` };
  if (p !== '/') tries.slash = `${origin}${p}/`;
  for (const [k, u] of Object.entries(tries)) {
    const { hops, final, finalUrl } = await chain(u);
    await final.body?.cancel();
    v[k] = { status: hops[0]?.status ?? final.status, location: hops[0] ? relOrigin(hops[0].location, origin) : null, hops: hops.length, chain: hops.map((h) => ({ status: h.status, location: relOrigin(h.location, origin) })), finalStatus: final.status, finalUrl: relOrigin(finalUrl, origin) };
  }
  variants[p] = v;
});

// OG/Twitter image identity and status
const images = {};
const imgUrls = [...new Set(Object.values(urls).flatMap((u) => [u.ogImage, u.twitterImage]).filter(Boolean))];
await pool(imgUrls, 6, async (u) => { images[u] = await headStatus(u.replace('{origin}', origin)); });

// Routable but not in the sitemap: listed so each one is explained.
const inSitemap = new Set(sitemap.map((u) => u.loc.replace('{origin}', '') || '/'));
const notInSitemap = paths.filter((p) => urls[p].status === 200 && urls[p].contentType === 'text/html' && !inSitemap.has(p))
  .map((p) => ({ path: p, robots: urls[p].robots, xRobotsTag: urls[p].xRobotsTag, canonical: urls[p].canonical }));

const manifest = {
  capturedAt: new Date().toISOString(),
  origin,
  baseline: { commit: process.env.BASELINE_COMMIT || null, deployment: process.env.BASELINE_DEPLOYMENT || null },
  counts: { paths: paths.length, sitemap: sitemap.length, pages: pages.length, images: imgUrls.length },
  dynamicRoutes,
  sitemap,
  // Keys sorted so a re-capture diffs only where production changed.
  urls: Object.fromEntries(Object.keys(urls).sort().map((k) => [k, urls[k]])),
  variants: Object.fromEntries(Object.keys(variants).sort().map((k) => [k, variants[k]])),
  images: Object.fromEntries(Object.keys(images).sort().map((k) => [k, images[k]])),
  notInSitemap,
};
fs.mkdirSync(path.dirname(out), { recursive: true });
fs.writeFileSync(out, JSON.stringify(manifest, null, 1) + '\n');
console.log(`Wrote ${path.relative(root, out)}: ${paths.length} paths, ${pages.length} pages with variants, ${imgUrls.length} images, ${notInSitemap.length} routable pages outside the sitemap.`);
