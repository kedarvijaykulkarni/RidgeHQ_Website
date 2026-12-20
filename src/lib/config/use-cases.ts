/** Problem guides and the industries they matter to. Their page text is in src/content/use-cases.ts. */
export interface UseCase {
  slug: string;
  /** ISO date of the last real content change; the sitemap lastmod. */
  lastUpdated: string;
  title: string;
  /** /solutions slugs that link to this guide. */
  relatedVerticalSlugs: string[];
}

export const useCases: UseCase[] = [
  {
    slug: "instructor-scheduling",
    lastUpdated: "2026-12-20",
    title: "Instructor & Guide Scheduling",
    relatedVerticalSlugs: ["ski-schools", "outdoor-whitewater", "surf-schools"],
  },
  {
    slug: "equipment-coordination",
    lastUpdated: "2026-12-20",
    title: "Equipment & Gear Coordination",
    relatedVerticalSlugs: ["kayak-rental-tours", "windsurf-schools", "bike-rental-tours"],
  },
];
