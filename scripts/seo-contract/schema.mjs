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
