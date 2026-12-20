import { solutionPages } from "@/content/solutions";
import type { BlogPillar, BlogPost } from "@/lib/config/blog";

/** What an article card shows on top: a photo of its industry, or a small panel for its subject. */
export type Cover = { kind: "photo"; src: string } | { kind: "copilot" } | { kind: "commission" } | { kind: "rows" };

export interface BlogCardData {
  slug: string;
  title: string;
  excerpt: string;
  pillar: BlogPillar;
  industry: string;
  date: string;
  readingTime: string;
  cover: Cover;
}

const PHOTOS: Record<string, string[]> = {
  "dive-centers": ["DIVE-CENTERS-P2.webp", "DIVE-CENTERS-P3.webp", "DIVE-CENTERS-P4.webp"],
  "dive-resorts": ["DIVE-RESORTS-P2.webp", "DIVE-RESORTS-P3.webp"],
  "surf-schools": ["SURF-SCHOOLS-P2.webp"],
  "surf-camps": ["SURF-CAMPS-P2.webp"],
  "kitesurf-schools": ["KITESURF-P2.webp"],
  "ski-schools": ["SKI-P2.webp"],
  "outdoor-whitewater": ["OUTDOOR-P2.webp"],
};
const ANY = ["PLATFORM-SCHEDULING-P2.webp", "PLATFORM-AUTOMATE-P1.webp"];

const industryPage = (post: BlogPost) => solutionPages.find((p) => p.path === `/solutions/${post.industries[0]}`);

/** The industry page a post belongs to, for its tag and its link up. */
export function postIndustry(post: BlogPost) {
  const page = industryPage(post);
  return page ? { label: page.crumbs.at(-1)!.label, href: page.path } : undefined;
}

/** Cards for a list of posts. Photos rotate, so neighbours of one industry differ. */
export function blogCards(posts: BlogPost[]): BlogCardData[] {
  const used: Record<string, number> = {};
  return posts.map((post) => {
    const key = post.industries[0] ?? "any";
    let cover: Cover;
    if (/(^|-)ai-/.test(post.slug)) cover = { kind: "copilot" };
    else if (/commission|direct-payments/.test(post.slug)) cover = { kind: "commission" };
    else if (/tenancy/.test(post.slug)) cover = { kind: "rows" };
    else {
      const set = PHOTOS[key] ?? ANY;
      used[key] = (used[key] ?? -1) + 1;
      cover = { kind: "photo", src: set[used[key] % set.length] };
    }
    return {
      slug: post.slug,
      title: post.title,
      excerpt: post.excerpt,
      pillar: post.pillar,
      industry: postIndustry(post)?.label ?? "All industries",
      date: post.publishedAt,
      readingTime: post.readingTime,
      cover,
    };
  });
}
