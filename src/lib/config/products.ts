/** The named parts of RidgeHQ, for navigation data, the sitemap and structured data. Page text: src/content/products. */
export interface Product {
  title: string;
  slug: string;
  href: string;
  status: "available" | "early-access";
  /** ISO date of the last real content change; used as the sitemap lastmod. */
  lastUpdated: string;
  /** One or two sentences for the /products page and the SoftwareApplication data. */
  description: string;
}

export const products: Product[] = [
  {
    title: "Activity Platform",
    slug: "activity-platform",
    href: "/products/activity-platform",
    status: "available",
    lastUpdated: "2026-12-20",
    description: "The whole operating day in one system: bookings, the planner, staff, gear, payments, waivers and the daily close.",
  },
  {
    title: "Rental App",
    slug: "rental-app",
    href: "/products/rental-app",
    status: "available",
    lastUpdated: "2026-12-20",
    description: "Rental gear tracked by unit and size, with the website and the front desk selling from the same stock.",
  },
  {
    title: "Waiver App",
    slug: "waiver-app",
    href: "/products/waiver-app",
    status: "available",
    lastUpdated: "2026-12-20",
    description: "A digital waiver for every participant, with a typed e-signature. Included, not a metered add-on. Conditional questions come with Grow and Scale.",
  },
  {
    title: "Channel Manager",
    slug: "channel-manager",
    href: "/products/channel-manager",
    status: "early-access",
    lastUpdated: "2026-12-20",
    description: "One live availability driving external sales channels. In development with design partners and not available yet.",
  },
];
