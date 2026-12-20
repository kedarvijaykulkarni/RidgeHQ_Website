import type { Metadata } from "next";
import { solutionPages, solutionSlug } from "@/content/solutions";
import { CHAPTERS } from "@/content/solutions/ski-chapters";
import { comparisons } from "@/lib/config/comparisons";
import { toolPages, toolSlug } from "@/content/tools";
import { products } from "@/lib/config/products";
import { platformPages, platformSlug } from "@/content/platform";
import { useCases } from "@/lib/config/use-cases";
import { generateMetadata as solutionMetadata } from "./solutions/[slug]/page";
import { generateMetadata as compareMetadata } from "./compare/[slug]/page";
import { generateMetadata as toolMetadata } from "./tools/[slug]/page";
import { generateMetadata as postMetadata } from "./blog/[slug]/page";
import { visibleBlogPosts } from "@/lib/config/blog";

// ESM-only package; the metadata under test never renders an article.
jest.mock("react-markdown", () => ({ __esModule: true, default: () => null }));

// The highest search-intent pages: every one needs its own title and a
// description that fits in a search result.
interface PageMeta {
  path: string;
  title: string;
  description: string;
  keyword: string;
}

/** The page's own title, without the " | RidgeHQ" suffix. */
const plainTitle = (t: Metadata["title"]) => String((t as { absolute?: string })?.absolute ?? t).replace(/ \| RidgeHQ$/, "");

async function collect(): Promise<PageMeta[]> {
  const pages: PageMeta[] = [];
  for (const p of solutionPages) {
    const m: Metadata = await solutionMetadata({ params: Promise.resolve({ slug: solutionSlug(p) }) });
    pages.push({ path: p.path, title: plainTitle(m.title), description: String(m.description), keyword: p.hero.eyebrow });
  }
  for (const c of comparisons) {
    const m: Metadata = await compareMetadata({ params: Promise.resolve({ slug: c.slug }) });
    pages.push({ path: `/compare/${c.slug}`, title: plainTitle(m.title), description: String(m.description), keyword: c.title.replace(/^RidgeHQ vs\. /, "") });
  }
  for (const p of toolPages) {
    const m: Metadata = await toolMetadata({ params: Promise.resolve({ slug: toolSlug(p) }) });
    pages.push({ path: p.path, title: plainTitle(m.title), description: String(m.description), keyword: "" });
  }
  return pages;
}

describe("search metadata", () => {
  let pages: PageMeta[];
  beforeAll(async () => {
    pages = await collect();
  });

  it("gives every page a unique title and description", () => {
    expect(new Set(pages.map((p) => p.title)).size).toBe(pages.length);
    expect(new Set(pages.map((p) => p.description)).size).toBe(pages.length);
  });

  it("keeps descriptions within 160 characters", () => {
    const long = pages.filter((p) => p.description.length > 160).map((p) => `${p.path} (${p.description.length})`);
    expect(long).toEqual([]);
  });

  it("keeps full titles within 60 characters", () => {
    const long = pages
      .map((p) => ({ path: p.path, length: `${p.title} | RidgeHQ`.length }))
      .filter((p) => p.length > 60)
      .map((p) => `${p.path} (${p.length})`);
    expect(long).toEqual([]);
  });

  it("puts the target keyword in the title and description", () => {
    const missing = pages
      .filter((p) => {
        // Every word counts, in any order: "Online booking system for kitesurf schools" covers the term too.
        const words = p.keyword.toLowerCase().split(" ");
        return [p.title, p.description].some((text) => words.some((w) => !text.toLowerCase().includes(w)));
      })
      .map((p) => `${p.path} [${p.keyword}]`);
    expect(missing).toEqual([]);
  });
});

// Every other indexable page: descriptions must fit a search result and the
// full title (with the " | RidgeHQ" template) must be 25–60 characters.
describe("site-wide search metadata", () => {
  const SUFFIX = " | RidgeHQ";
  const fullTitle = (title: Metadata["title"]): string =>
    typeof title === "string" ? title + SUFFIX : String((title as { absolute?: string })?.absolute ?? title);
  const STATIC_PAGES = [
    "platform", "products", "ai-copilot", "ai", "docs", "tools", "use-cases",
    "compare", "integrations", "pricing", "solutions", "blog", "contact",
    "book-demo", "design-partners", "referral", "about", "press", "security", "privacy", "terms",
  ];

  async function collectAll(): Promise<{ path: string; title: string; description: string }[]> {
    const out: { path: string; title: string; description: string }[] = [];
    for (const dir of STATIC_PAGES) {
      const { metadata } = await import(`./${dir}/page`);
      out.push({ path: `/${dir}`, title: fullTitle(metadata.title), description: String(metadata.description) });
    }
    const dynamic: [string, { slug: string }[]][] = [
      ["products", products],
      ["platform", platformPages.map((p) => ({ slug: platformSlug(p) }))],
      ["use-cases", useCases],
    ];
    for (const [dir, items] of dynamic) {
      const { generateMetadata } = await import(`./${dir}/[slug]/page`);
      for (const item of items) {
        const m: Metadata = await generateMetadata({ params: Promise.resolve({ slug: item.slug }) });
        out.push({ path: `/${dir}/${item.slug}`, title: fullTitle(m.title), description: String(m.description) });
      }
    }
    const { generateMetadata: chapterMetadata } = await import("./solutions/ski-schools/[chapter]/page");
    for (const { slug } of CHAPTERS) {
      const m: Metadata = await chapterMetadata({ params: Promise.resolve({ chapter: slug }) });
      out.push({ path: `/solutions/ski-schools/${slug}`, title: fullTitle(m.title), description: String(m.description) });
    }
    for (const { slug } of visibleBlogPosts) {
      const m: Metadata = await postMetadata({ params: Promise.resolve({ slug }) });
      out.push({ path: `/blog/${slug}`, title: fullTitle(m.title), description: String(m.description) });
    }
    return out;
  }

  let pages: { path: string; title: string; description: string }[];
  beforeAll(async () => {
    pages = await collectAll();
  });

  it("keeps descriptions within 160 characters", () => {
    const long = pages.filter((p) => p.description.length > 160).map((p) => `${p.path} (${p.description.length})`);
    expect(long).toEqual([]);
  });

  it("keeps full titles between 25 and 60 characters", () => {
    const off = pages
      .map((p) => ({ path: p.path, length: p.title.length }))
      .filter((p) => p.length < 25 || p.length > 60)
      .map((p) => `${p.path} (${p.length})`);
    expect(off).toEqual([]);
  });
});
