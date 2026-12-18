// Shared helpers for the SEO/URL contract: capture one URL's contract fields
// with redirects disabled, and compare two captures field by field.
// No dependencies: Node 20+ fetch only.
import crypto from 'node:crypto';

export const PROD_ORIGIN = 'https://www.ridgehq.app';
// Hosts whose links count as internal (apex and http variants redirect to www).
export const SITE_ORIGINS = [PROD_ORIGIN, 'https://ridgehq.app', 'http://www.ridgehq.app', 'http://ridgehq.app'];
const UA = 'RidgeHQ-SEO-Contract/1.0';
const MAX_HOPS = 10;

export const sha256 = (s) => crypto.createHash('sha256').update(s).digest('hex');

/** Replace the candidate origin with a placeholder so captures from different hosts compare. */
export function relOrigin(url, origin, { prodToo = true } = {}) {
  if (!url) return url;
  for (const o of prodToo ? [origin, PROD_ORIGIN] : [origin]) if (url.startsWith(o)) return '{origin}' + url.slice(o.length);
  return url;
}
/** Redirects must stay on the candidate host: a preview redirect to www is a change. */
const relLoc = (url, origin) => relOrigin(url, origin, { prodToo: false });

// One HTML start tag, allowing '>' inside quoted attribute values.
const TAG = (name) => new RegExp(`<${name}\\b(?:[^>"']|"[^"]*"|'[^']*')*>?`, 'gi');

/**
 * Headers (e.g. the Vercel bypass secret) are sent only to `trusted`, the
 * candidate's own origin: never to an off-site image URL or redirect target.
 */
export function headersFor(url, headers = {}, trusted) {
  return trusted && new URL(url).origin === new URL(trusted).origin ? headers : {};
}

// Fetch allowlist (SSRF guard). When set, a URL on any other origin, or any
// non-http(s) URL, is never requested: get() answers with a status-0 stub, so a
// redirect or image pointing off-site shows up as a FAIL instead of a fetch.
let ALLOWED = null;
export function allowOrigins(origins) {
  ALLOWED = origins ? new Set(origins.map((o) => new URL(o).origin)) : null;
}
export function isAllowed(url) {
  let u;
  try { u = new URL(url); } catch { return false; }
  if (!/^https?:$/.test(u.protocol)) return false;
  return !ALLOWED || ALLOWED.has(u.origin);
}
const OFFSITE = () => ({ status: 0, offsite: true, headers: new Headers(), body: null, text: async () => '' });

async function get(url, { method = 'GET', headers = {}, trusted } = {}) {
  if (!isAllowed(url)) return OFFSITE();
  for (let attempt = 1; ; attempt++) {
    try {
      return await fetch(url, { method, redirect: 'manual', headers: { 'user-agent': UA, ...headersFor(url, headers, trusted) } });
    } catch (e) {
      if (attempt >= 3) throw e;
      await new Promise((r) => setTimeout(r, 500 * attempt));
    }
  }
}

/** Follow a redirect chain by hand and record every hop. */
export async function chain(url, headers, trusted) {
  const hops = [];
  let cur = url;
  let res;
  for (let i = 0; i <= MAX_HOPS; i++) {
    res = await get(cur, { headers, trusted });
    const loc = res.headers.get('location');
    if (res.status >= 300 && res.status < 400 && loc) {
      const next = new URL(loc, cur).toString();
      hops.push({ status: res.status, location: next });
      await res.body?.cancel();
      cur = next;
      continue;
    }
    break;
  }
  return { hops, final: res, finalUrl: cur };
}

// Next appends a per-build ?hash to generated OG/Twitter image URLs; identity is the path.
const noQuery = (u) => (u ? u.replace(/\?.*$/, '') : u);
const attr = (tag, name) => {
  // Quoted or unquoted attribute values.
  const m = tag.match(new RegExp(`\\s${name}\\s*=\\s*(?:"([^"]*)"|'([^']*)'|([^\\s"'>]+))`, 'i'));
  return m ? (m[1] ?? m[2] ?? m[3]) : null;
};
const decode = (s) => s == null ? s : s.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#x27;|&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>');

/** Sort object keys recursively so JSON-LD compares by value, not key order. */
export function normalize(v) {
  if (Array.isArray(v)) return v.map(normalize);
  if (v && typeof v === 'object') return Object.fromEntries(Object.keys(v).sort().map((k) => [k, normalize(v[k])]));
  return typeof v === 'string' ? v.trim() : v;
}

/** Every @type in a JSON-LD block, including nested and @graph members. */
export function ldTypes(v, out = new Set()) {
  if (Array.isArray(v)) v.forEach((x) => ldTypes(x, out));
  else if (v && typeof v === 'object') {
    const t = v['@type'];
    // @type must be a string or an array of strings; anything else is invalid markup.
    if (t !== undefined) [].concat(t).forEach((x) => out.add(typeof x === 'string' ? x : '__invalid-type'));
    Object.values(v).forEach((x) => ldTypes(x, out));
  }
  return out;
}

export function parseHtml(html, origin, pageUrl = origin + '/') {
  const metas = html.match(TAG('meta')) || [];
  const links = html.match(TAG('link')) || [];
  const meta = (key, val) => {
    const t = metas.find((m) => (attr(m, key) || '').toLowerCase() === val);
    return t ? decode(attr(t, 'content')) : null;
  };
  const canonTag = links.find((l) => (attr(l, 'rel') || '').toLowerCase() === 'canonical');
  const title = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
  const h1s = [...html.matchAll(/<h1\b[^>]*>([\s\S]*?)<\/h1>/gi)].map((m) => decode(m[1].replace(/<[^>]+>/g, '')).replace(/\s+/g, ' ').trim());
  const jsonld = [...html.matchAll(/(<script\b(?:[^>"']|"[^"]*"|'[^']*')*>)([\s\S]*?)<\/script>/gi)]
    .filter((m) => (attr(m[1], 'type') || '').trim().toLowerCase() === 'application/ld+json')
    .map((m) => {
      try { return normalize(JSON.parse(m[2])); } catch { return { __invalid: sha256(m[2]) }; }
    });
  const hrefs = new Set();
  for (const m of html.matchAll(TAG('a'))) {
    const h = decode(attr(m[0], 'href'));
    if (!h || h.startsWith('#') || /^(mailto|tel|javascript):/i.test(h)) continue;
    let u;
    try { u = new URL(h, pageUrl); } catch { continue; } // relative to the page, not the root
    if (u.origin === origin || SITE_ORIGINS.includes(u.origin)) hrefs.add(u.pathname + u.search);
  }
  return {
    title: title ? decode(title[1]).trim() : null,
    description: meta('name', 'description'),
    canonical: relOrigin(canonTag ? attr(canonTag, 'href') : null, origin),
    robots: meta('name', 'robots'),
    ogImage: noQuery(relOrigin(meta('property', 'og:image'), origin)),
    twitterImage: noQuery(relOrigin(meta('name', 'twitter:image'), origin)),
    h1Count: h1s.length,
    h1: h1s,
    jsonldTypes: [...new Set(jsonld.flatMap((b) => [...ldTypes(b)]))].sort(),
    jsonld,
    links: [...hrefs].sort(),
  };
}

/** Capture the contract fields for one path against one origin. */
export async function capture(path, origin, { headers } = {}) {
  const url = origin + path;
  const { hops, final, finalUrl } = await chain(url, headers, origin);
  const rec = {
    status: hops.length ? hops[0].status : final.status,
    location: hops.length ? relLoc(hops[0].location, origin) : null,
    hops: hops.length,
    chain: hops.map((h) => ({ status: h.status, location: relLoc(h.location, origin) })),
    finalStatus: final.status,
    finalUrl: relLoc(finalUrl, origin),
    xRobotsTag: final.headers.get('x-robots-tag'),
    contentType: (final.headers.get('content-type') || '').split(';')[0],
  };
  if (final.status === 200 && !/^(text\/|application\/(json|xml|javascript|manifest\+json))/.test(rec.contentType)) {
    // Binary (image, video): identity is status, type and size, not a full download.
    rec.contentLength = final.headers.get('content-length');
    await final.body?.cancel();
    return rec;
  }
  const body = await final.text();
  if (final.status === 200 && rec.contentType === 'text/html') Object.assign(rec, parseHtml(body, origin, finalUrl));
  if (final.status === 200) {
    // Every text body is hashed (origin and line endings normalised). Pages
    // report a change; endpoints like robots.txt and verification files fail.
    rec.bodyHash = sha256(body.replace(/\r\n/g, '\n').split(origin).join('{origin}').split(PROD_ORIGIN).join('{origin}'));
  }
  return rec;
}

export async function headStatus(url, headers, trusted) {
  const r = await get(url, { headers, trusted });
  await r.body?.cancel();
  return r.status;
}

/** Run fn over items with a small concurrency limit. */
export async function pool(items, n, fn) {
  const out = new Array(items.length);
  let i = 0;
  await Promise.all(Array.from({ length: n }, async () => {
    while (i < items.length) { const k = i++; out[k] = await fn(items[k], k); }
  }));
  return out;
}

export function parseSitemap(xml) {
  return [...xml.matchAll(/<url(?=[\s>])[^>]*>([\s\S]*?)<\/url>/g)].map((m) => {
    const loc = (m[1].match(/<loc>([^<]*)<\/loc>/) || [])[1];
    const lastmod = (m[1].match(/<lastmod>([^<]*)<\/lastmod>/) || [])[1] || null;
    const videos = [...m[1].matchAll(/<video:content_loc>([^<]*)<\/video:content_loc>|<video:player_loc[^>]*>([^<]*)<\/video:player_loc>/g)].map((v) => v[1] || v[2]);
    return { loc, lastmod, videos };
  });
}
