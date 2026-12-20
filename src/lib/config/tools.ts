/** Calculators and the industries they speak to. Their page text is in src/content/tools.ts. */
export interface Tool {
  title: string;
  slug: string;
  /**
   * Verticals whose day-to-day economics this calculator speaks to. Drives
   * the cross-links in both directions: the tool page's "Built for" list and
   * each /solutions/<vertical> page's "Run the numbers" list.
   */
  relatedVerticalSlugs: string[];
}

export const tools: Tool[] = [
  {
    title: "No-Show Cost Calculator",
    slug: "no-show-cost-calculator",
    relatedVerticalSlugs: ["surf-schools", "kitesurf-schools", "dive-centers", "ski-schools", "kayak-rental-tours", "bike-rental-tours"],
  },
  {
    title: "Admin Time Cost Calculator",
    slug: "admin-time-cost-calculator",
    relatedVerticalSlugs: ["dive-centers", "sailing-schools", "outdoor-whitewater", "dive-resorts", "surf-camps"],
  },
  {
    title: "Cancellation Cost Calculator",
    slug: "cancellation-cost-calculator",
    relatedVerticalSlugs: ["surf-schools", "kitesurf-schools", "windsurf-schools", "outdoor-whitewater", "boat-rental-courses"],
  },
  {
    title: "Revenue Leakage Calculator",
    slug: "revenue-leakage-calculator",
    relatedVerticalSlugs: ["dive-resorts", "surf-camps", "dive-centers", "bike-rental-tours", "kayak-rental-tours"],
  },
  {
    title: "Break-Even Calculator",
    slug: "break-even-calculator",
    relatedVerticalSlugs: ["boat-rental-courses", "kayak-rental-tours", "bike-rental-tours", "sailing-schools"],
  },
  {
    title: "ROI Calculator",
    slug: "roi-calculator",
    relatedVerticalSlugs: ["dive-centers", "dive-resorts", "ski-schools", "surf-camps"],
  },
  {
    title: "CAC:LTV Calculator",
    slug: "cac-ltv-calculator",
    relatedVerticalSlugs: ["surf-schools", "sailing-schools", "ski-schools", "dive-centers"],
  },
  {
    title: "Instructor Utilization Calculator",
    slug: "instructor-utilization-calculator",
    relatedVerticalSlugs: ["ski-schools", "surf-schools", "kitesurf-schools", "windsurf-schools", "sailing-schools", "outdoor-whitewater"],
  },
  {
    title: "Capacity Utilization Calculator",
    slug: "capacity-utilization-calculator",
    relatedVerticalSlugs: ["boat-rental-courses", "kayak-rental-tours", "bike-rental-tours", "dive-resorts", "surf-camps", "windsurf-schools"],
  },
  {
    title: "Spreadsheet Readiness Assessment",
    slug: "spreadsheet-readiness-assessment",
    relatedVerticalSlugs: ["outdoor-whitewater", "windsurf-schools", "kayak-rental-tours", "boat-rental-courses", "kitesurf-schools"],
  },
];
