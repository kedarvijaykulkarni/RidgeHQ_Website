import type { PageContent } from "@/content/types";
import { siteUrl } from "@/lib/config/site";

/** A free calculator that runs in the browser. */
export function webApplicationJsonLd(page: PageContent) {
  const url = `${siteUrl}${page.path}`;
  return {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    "@id": `${url}#app`,
    name: page.meta.title,
    description: page.meta.description,
    url,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web browser",
    browserRequirements: "Requires JavaScript.",
    isAccessibleForFree: true,
    offers: { "@type": "Offer", price: 0, priceCurrency: "EUR" },
    publisher: { "@id": `${siteUrl}/#organization` },
  };
}
