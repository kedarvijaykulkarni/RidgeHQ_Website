import { siteUrl } from "@/lib/config/site";
import { marketingConfig } from "@/lib/config/marketing";
import { platformCapabilities } from "@/lib/config/platform";
import { PLAN_CURRENCY, plans } from "@/lib/config/plans";
import type { Product } from "@/lib/config/products";

const ORG_ID = `${siteUrl}/#organization`;
export const SOFTWARE_ID = `${siteUrl}/#software`;

const abs = (path: string) => `${siteUrl}${path.startsWith("/") ? path : `/${path}`}`;

/**
 * Offer for a single product module. No `price`: modules aren't sold on their
 * own, and which plan a module needs varies, so it points to /pricing.
 */
function ridgeHqOffer() {
  return {
    "@type": "Offer",
    url: `${siteUrl}/pricing`,
    priceCurrency: PLAN_CURRENCY,
    category: "Subscription",
    availability: "https://schema.org/InStock",
    description: `Flat monthly subscription with ${marketingConfig.commissionRateDirectBookings} platform commission on direct bookings. You pay only your payment-gateway fee.`,
  };
}

/** One Offer per public plan, priced per month in euros (excluding tax). */
function planOffers() {
  return plans.map((p) => ({
    ...ridgeHqOffer(),
    name: `RidgeHQ ${p.name}`,
    price: p.monthlyPrice,
    priceSpecification: {
      "@type": "UnitPriceSpecification",
      price: p.monthlyPrice,
      priceCurrency: PLAN_CURRENCY,
      unitCode: "MON",
      valueAddedTaxIncluded: false,
    },
  }));
}

/** Full SoftwareApplication entity for RidgeHQ. Emit once, on the homepage. */
export function softwareApplicationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": ["SoftwareApplication", "WebApplication"],
    "@id": SOFTWARE_ID,
    name: "RidgeHQ App",
    alternateName: ["RidgeHQ", "RidgeHQ Software", "The Activity Business OS"],
    description:
      "Run your entire activity business from one HQ. The RidgeHQ app connects bookings, schedules, staff, customers, gear, rentals, trips and payments in one live software platform, with an AI copilot built into the operational core.",
    url: siteUrl,
    image: abs("/opengraph-image"),
    screenshot: abs("/images/product/dash-responsive-desktop.webp"),
    applicationCategory: "BusinessApplication",
    applicationSubCategory: "Booking & Operations Management Software",
    operatingSystem: "Web browser, All",
    browserRequirements: "Requires JavaScript. Requires HTML5.",
    featureList: platformCapabilities.map((c) => c.title),
    audience: {
      "@type": "BusinessAudience",
      name: "Activity, tour and rental operators",
    },
    publisher: { "@id": ORG_ID },
    provider: { "@id": ORG_ID },
    offers: planOffers(),
    // aggregateRating / review: add once genuine customer reviews exist.
  };
}

/**
 * Lightweight reference to the RidgeHQ SoftwareApplication carrying the
 * plan Offers. Use on /pricing so they sit on the page that is about it.
 */
export function softwareOfferJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "@id": SOFTWARE_ID,
    name: "RidgeHQ",
    url: siteUrl,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web browser",
    offers: planOffers(),
  };
}

/** Per-module SoftwareApplication for a /products/[slug] page. */
export function productSoftwareJsonLd(product: Product, screenshotPath: string) {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "@id": `${siteUrl}${product.href}#software`,
    name: `RidgeHQ ${product.title}`,
    description: product.description,
    url: `${siteUrl}${product.href}`,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web browser",
    screenshot: abs(screenshotPath),
    isPartOf: { "@id": SOFTWARE_ID },
    publisher: { "@id": ORG_ID },
    offers: {
      ...ridgeHqOffer(),
      availability:
        product.status === "early-access"
          ? "https://schema.org/PreOrder"
          : ridgeHqOffer().availability,
    },
  };
}

/** ItemList of the product modules for the /products index. */
export function productsItemListJsonLd(products: Product[]) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "RidgeHQ products",
    itemListElement: products.map((p, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "SoftwareApplication",
        "@id": `${siteUrl}${p.href}#software`,
        name: `RidgeHQ ${p.title}`,
        url: `${siteUrl}${p.href}`,
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web browser",
      },
    })),
  };
}
