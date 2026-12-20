import fs from "fs";
import path from "path";
import sitemap from "./sitemap";
import nextConfig from "../../next.config";
import { BLOG_REDIRECTS } from "@/lib/config/blog-redirects";
import { skiChapters } from "@/content/solutions/ski-chapters";
import { verticals } from "@/lib/config/verticals";
import { products } from "@/lib/config/products";
import { platformPages } from "@/content/platform";
import { visibleBlogPosts } from "@/lib/config/blog";
import { toolPages } from "@/content/tools";
import { useCases } from "@/lib/config/use-cases";
import { comparisons } from "@/lib/config/comparisons";
import { siteUrl } from "@/lib/config/site";
import { caseStudies } from "@/lib/config/case-studies";

describe("sitemap", () => {
  const urls = sitemap().map((entry) => entry.url);

  const EXPECTED_STATIC_ROUTES = [
    "",
    "/platform",
    "/products",
    "/ai-copilot",
    "/ai",
    "/tools",
    "/tools/no-show-cost-calculator",
    "/tools/admin-time-cost-calculator",
    "/tools/cancellation-cost-calculator",
    "/tools/revenue-leakage-calculator",
    "/tools/break-even-calculator",
    "/tools/roi-calculator",
    "/tools/cac-ltv-calculator",
    "/tools/instructor-utilization-calculator",
    "/tools/capacity-utilization-calculator",
    "/tools/spreadsheet-readiness-assessment",
    "/use-cases",
    "/compare",
    "/integrations",
    "/pricing",
    "/solutions",
    "/blog",
    "/contact",
    "/book-demo",
    "/design-partners",
    "/referral",
    "/about",
    "/security",
    "/privacy",
    "/terms",
  ];

  it("includes every expected static route", () => {
    for (const route of EXPECTED_STATIC_ROUTES) {
      expect(urls).toContain(`${siteUrl}${route}`);
    }
  });

  it("includes one entry per vertical", () => {
    for (const v of verticals) {
      expect(urls).toContain(`${siteUrl}/solutions/${v.slug}`);
    }
  });

  it("includes one entry per product", () => {
    for (const p of products) {
      expect(urls).toContain(`${siteUrl}/products/${p.slug}`);
    }
  });

  it("includes one entry per platform page", () => {
    for (const c of platformPages) {
      expect(urls).toContain(`${siteUrl}${c.path}`);
    }
  });

  it("includes one entry per visible blog post", () => {
    for (const post of visibleBlogPosts) {
      expect(urls).toContain(`${siteUrl}/blog/${post.slug}`);
    }
  });

  it("carries a video entry for every blog post with an embedded video", () => {
    const entries = sitemap();
    const withVideo = visibleBlogPosts.filter((p) => p.video);
    expect(withVideo.length).toBeGreaterThan(0);
    for (const post of withVideo) {
      const entry = entries.find((e) => e.url === `${siteUrl}/blog/${post.slug}`);
      expect(entry?.videos?.[0]).toMatchObject({
        title: post.video!.title,
        player_loc: `https://www.youtube-nocookie.com/embed/${post.video!.youtubeId}`,
        publication_date: post.video!.uploadDate,
      });
    }
  });

  it("includes one entry per use case", () => {
    for (const u of useCases) {
      expect(urls).toContain(`${siteUrl}/use-cases/${u.slug}`);
    }
  });

  it("includes one entry per comparison", () => {
    for (const c of comparisons) {
      expect(urls).toContain(`${siteUrl}/compare/${c.slug}`);
    }
  });

  // Static (non-[slug]) page routes, found by walking src/app for page.tsx.
  function staticPageRoutes(dir = __dirname, prefix = ""): string[] {
    const routes: string[] = [];
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      if (entry.isFile() && entry.name === "page.tsx") routes.push(prefix);
      if (!entry.isDirectory() || entry.name.startsWith("[") || entry.name.startsWith("_") || entry.name === "api") continue;
      // Route groups like (marketing) don't add a URL segment.
      const segment = entry.name.startsWith("(") ? "" : `/${entry.name}`;
      routes.push(...staticPageRoutes(path.join(dir, entry.name), `${prefix}${segment}`));
    }
    return routes;
  }

  // Deliberately kept out of the sitemap — each is `robots: { index: false }`
  // in its page.tsx. /case-studies only while caseStudies is empty.
  const NOINDEX_ROUTES = ["/thank-you", ...(caseStudies.length === 0 ? ["/case-studies"] : [])];

  it("lists every static page route, except deliberately noindexed ones", () => {
    const missing = staticPageRoutes().filter(
      (route) => !NOINDEX_ROUTES.includes(route) && !urls.includes(`${siteUrl}${route}`),
    );
    expect(missing).toEqual([]);
  });

  it("has no URL without a page behind it", () => {
    const pages = staticPageRoutes();
    // Each [slug] route renders exactly its config's entries (generateStaticParams).
    const dynamicRoutes = [
      ...verticals.map((v) => `/solutions/${v.slug}`),
      ...skiChapters.map((p) => p.path),
      ...products.map((p) => `/products/${p.slug}`),
      ...platformPages.map((p) => p.path),
      ...visibleBlogPosts.map((p) => `/blog/${p.slug}`),
      ...useCases.map((u) => `/use-cases/${u.slug}`),
      ...toolPages.map((p) => p.path),
      ...comparisons.map((c) => `/compare/${c.slug}`),
      ...caseStudies.map((cs) => `/case-studies/${cs.slug}`),
    ];
    const stale = urls
      .map((url) => url.slice(siteUrl.length))
      .filter((route) => !pages.includes(route) && !dynamicRoutes.includes(route));
    expect(stale).toEqual([]);
  });

  it("has no duplicate URLs", () => {
    expect(new Set(urls).size).toBe(urls.length);
  });
});

describe("redirects", () => {
  it("permanently redirects stray paths seen in analytics to their real targets", async () => {
    const redirects = await nextConfig.redirects!();
    expect(redirects).toEqual(
      expect.arrayContaining([
        { source: "/demo", destination: "/book-demo", permanent: true },
        { source: "/llm.txt", destination: "/llms.txt", permanent: true },
      ]),
    );
  });

  it("permanently redirects every merged blog post to a live canonical post", async () => {
    const redirects = await nextConfig.redirects!();
    const liveSlugs = new Set(visibleBlogPosts.map((p) => p.slug));
    const urls = sitemap().map((entry) => entry.url);
    for (const [from, to] of BLOG_REDIRECTS) {
      expect(liveSlugs.has(from)).toBe(false);
      expect(liveSlugs.has(to)).toBe(true);
      expect(redirects).toContainEqual({ source: `/blog/${from}`, destination: `/blog/${to}`, permanent: true });
      expect(urls).not.toContain(`${siteUrl}/blog/${from}`);
    }
  });
});
