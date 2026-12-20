import { notFound } from "next/navigation";
import { DesignPage, type Visuals } from "@/components/site/DesignPage";
import { platformVisuals } from "@/content/platform/visuals";
import { useCasePages, useCaseSlug } from "@/content/use-cases";
import { pageMeta } from "@/lib/config/seo";

export const dynamicParams = false;

// The same boards as on the platform pages each guide is about.
const VISUALS: Record<string, Visuals> = {
  "instructor-scheduling": { hero: platformVisuals.staff!.hero },
  "equipment-coordination": { hero: platformVisuals["gear-rentals"]!.hero, limits: platformVisuals["gear-rentals"]!.units },
};

const find = (slug: string) => useCasePages.find((p) => useCaseSlug(p) === slug);

export function generateStaticParams() {
  return useCasePages.map((p) => ({ slug: useCaseSlug(p) }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const page = find((await params).slug);
  return page ? pageMeta({ path: page.path, ...page.meta }) : {};
}

export default async function UseCasePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = find(slug);
  if (!page) notFound();
  return <DesignPage content={page} visuals={VISUALS[slug]} />;
}
