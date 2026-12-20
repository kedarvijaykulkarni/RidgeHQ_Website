import type { PageContent } from "./types";

/** The article shown first on /blog. */
export const FEATURED = "core-scheduling-for-activity-businesses";

export const blogPage: PageContent = {
  path: "/blog",
  meta: {
    title: "Blog: Notes for Activity Business Operators",
    description: "Practical notes for dive centers, surf and ski schools, rentals and tours: what bookings cost, how schedules and waivers hold together, and AI that asks.",
  },
  crumbs: [{ label: "Blog", href: "/blog" }],
  hero: {
    eyebrow: "RidgeHQ Academy",
    title: "Notes for people who run the day.",
    accent: "run the day.",
    lead: "What a booking really costs, how schedules and waivers hold together, and how AI can help without taking over. For operators of activity businesses: dive centers, surf and ski schools, rentals and tours.",
    primary: { label: "Browse the articles", href: "#articles" },
    secondary: { label: "Free calculators", href: "/tools" },
    chips: ["0% direct booking commission", "AI asks before risky changes", "Works with Claude and ChatGPT (MCP)"],
  },
  sections: [
    {
      id: "numbers",
      title: "Read it, then put in your own numbers.",
      body: "Free calculators for the questions these articles raise. Formulas shown, no sign-up.",
      links: [
        { label: "Admin time cost", href: "/tools/admin-time-cost-calculator" },
        { label: "Revenue leakage", href: "/tools/revenue-leakage-calculator" },
        { label: "Instructor utilization", href: "/tools/instructor-utilization-calculator" },
        { label: "All calculators", href: "/tools" },
      ],
    },
  ],
  faqTitle: "",
  faqs: [],
  cta: {
    title: "See how this looks running on RidgeHQ.",
    body: "A live demo, set up with activities, staff and gear like yours.",
    secondary: { label: "Explore the platform", href: "/platform" },
  },
  updated: "2026-12-20",
};
