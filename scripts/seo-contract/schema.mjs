// Structured data each kind of page must carry in the 2026 site design.
// A page counts as rebuilt once it has a WebPage-family node; until then the
// old rule applies (no JSON-LD type may disappear).
const PAGE_TYPES = ['WebPage', 'CollectionPage', 'AboutPage', 'ContactPage'];
const HUBS = ['/platform', '/products', '/solutions', '/tools', '/use-cases', '/compare', '/blog'];

export const isRebuilt = (types) => types.some((t) => PAGE_TYPES.includes(t));

export function requiredTypes(path) {
  const base = ['Organization', 'WebSite', path === '/' ? 'WebPage' : 'BreadcrumbList'];
  if (path === '/') return [...base, 'SoftwareApplication', 'VideoObject', 'FAQPage'];
  if (path === '/about' || path === '/press') return [...base, 'AboutPage'];
  if (path === '/contact') return [...base, 'ContactPage'];
  if (HUBS.includes(path)) return [...base, 'CollectionPage', 'ItemList'];
  base.push('WebPage');
  if (path === '/pricing') return [...base, 'SoftwareApplication', 'Offer', 'FAQPage'];
  if (/^\/products\/[^/]+$/.test(path)) return [...base, 'SoftwareApplication', 'FAQPage'];
  if (/^\/(platform|solutions)\/[^/]+$/.test(path)) return [...base, 'FAQPage'];
  if (/^\/blog\/[^/]+$/.test(path)) return [...base, 'BlogPosting'];
  if (/^\/tools\/[^/]+$/.test(path)) return [...base, 'WebApplication'];
  return base;
}

/** Required types the page lacks. */
export const missingTypes = (path, types) => requiredTypes(path).filter((t) => !types.includes(t));

/** Fields each public API answer must keep. `list[]` means a non-empty list whose items all have what follows. */
export const API_FIELDS = {
  '/api/public/product': ['lastUpdated', 'product.name', 'product.description', 'product.url', 'security.summary', 'security.url', 'idealCustomerProfile', 'poorFitCustomerProfile', 'company.founder', 'routes.bookDemo', 'routes.pricing'],
  '/api/public/features': ['lastUpdated', 'platformCapabilities[].title', 'platformCapabilities[].url', 'products[].title', 'products[].status', 'integrations[].name', 'integrations[].state'],
  '/api/public/industries': ['lastUpdated', 'industries[].name', 'industries[].slug', 'industries[].url'],
  '/api/public/pricing': ['lastUpdated', 'pricing.mode', 'pricing.currency', 'pricing.url', 'pricing.plans[].name', 'pricing.plans[].monthlyPrice'],
};

function has(value, path) {
  if (!path) return value !== undefined && value !== null && value !== '';
  const [key, ...rest] = path.split('.');
  if (key.endsWith('[]')) {
    const list = value?.[key.slice(0, -2)];
    return Array.isArray(list) && list.length > 0 && list.every((item) => has(item, rest.join('.')));
  }
  return has(value?.[key], rest.join('.'));
}

export const apiProblems = (path, body) => (API_FIELDS[path] ?? []).filter((f) => !has(body, f)).map((f) => `${f} missing`);

/** Differences between the API's plan prices and the Offers in /pricing's JSON-LD. */
export function priceProblems(api, jsonld) {
  const offers = (jsonld ?? []).flatMap((n) => n['@graph'] ?? [n]).flatMap((n) => n.offers ?? []).filter((o) => o?.price !== undefined);
  const shown = new Map(offers.map((o) => [String(o.name).replace(/^RidgeHQ /, ''), `${Number(o.price)} ${o.priceCurrency}`]));
  const plans = api?.pricing?.plans ?? [];
  const names = new Set(plans.map((p) => p.name));
  if (names.size !== plans.length) return ['a plan is listed twice in the API'];
  if (!shown.size || shown.size !== plans.length) return [`${plans.length} plans in the API, ${shown.size} on the page`];
  return plans.filter((p) => shown.get(p.name) !== `${p.monthlyPrice} ${api.pricing.currency}`).map((p) => `${p.name}: API ${p.monthlyPrice}, page ${shown.get(p.name)}`);
}
