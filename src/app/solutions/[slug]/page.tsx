import { notFound } from "next/navigation";
import { DesignPage } from "@/components/site/DesignPage";
import { StoryScope } from "@/components/widgets/live";
import { solutionPage, solutionPages, solutionSlug } from "@/content/solutions";
import { solutionVisuals } from "@/content/solutions/visuals";
import type { PageContent } from "@/content/types";
import { postsForIndustry } from "@/lib/config/blog";
import { comparisonsForVertical } from "@/lib/config/comparisons";
import { pageMeta } from "@/lib/config/seo";
import { tools } from "@/lib/config/tools";
import { useCases } from "@/lib/config/use-cases";

type Params = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return solutionPages.map((p) => ({ slug: solutionSlug(p) }));
}

export async function generateMetadata({ params }: Params) {
  const page = solutionPage((await params).slug);
  return page ? pageMeta({ path: page.path, ...page.meta }) : {};
}

/** Adds this industry's calculators, use cases, guides and comparisons to the designed links. */
function withReading(page: PageContent, slug: string): PageContent {
  const groups = [
    {
      label: "Run the numbers",
      links: [...tools.filter((t) => t.relatedVerticalSlugs.includes(slug)).map((t) => ({ label: t.title, href: `/tools/${t.slug}` })), { label: "Plans and pricing", href: "/pricing" }],
    },
    { label: "Use cases", links: useCases.filter((u) => u.relatedVerticalSlugs.includes(slug)).map((u) => ({ label: u.title, href: `/use-cases/${u.slug}` })) },
    { label: "Compare", links: comparisonsForVertical(slug).map((c) => ({ label: c.title, href: `/compare/${c.slug}` })) },
    { label: "Guides", links: postsForIndustry(slug).slice(0, 6).map((p) => ({ label: p.title, href: `/blog/${p.slug}` })) },
  ];
  const merged = (page.related?.groups ?? []).map((g) => ({ ...g, links: [...g.links] }));
  const linked = new Set(merged.flatMap((g) => g.links.map((l) => l.href)));
  for (const g of groups) {
    const links = g.links.filter((l) => !linked.has(l.href));
    const same = merged.find((m) => m.label === g.label);
    if (same) same.links.push(...links);
    else if (links.length) merged.push({ ...g, links });
  }
  return { ...page, related: { title: page.related?.title ?? "Keep exploring", groups: merged } };
}

export default async function SolutionPage({ params }: Params) {
  const { slug } = await params;
  const page = solutionPage(slug);
  if (!page) notFound();
  return (
    <StoryScope>
      <DesignPage content={withReading(page, slug)} visuals={solutionVisuals[slug]} />
    </StoryScope>
  );
}
