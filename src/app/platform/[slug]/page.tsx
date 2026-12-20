import { notFound } from "next/navigation";
import { DesignPage } from "@/components/site/DesignPage";
import { platformGroups, platformPage, platformPages, platformSlug } from "@/content/platform";
import { platformVisuals } from "@/content/platform/visuals";
import { pageMeta } from "@/lib/config/seo";

type Params = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return platformPages.map((p) => ({ slug: platformSlug(p) }));
}

export async function generateMetadata({ params }: Params) {
  const page = platformPage((await params).slug);
  return page ? pageMeta({ path: page.path, ...page.meta }) : {};
}

export default async function PlatformPage({ params }: Params) {
  const { slug } = await params;
  const page = platformPage(slug);
  if (!page) notFound();
  const nav = platformGroups.some((g) => g.overview === page)
    ? platformGroups.map((g) => ({ label: g.title, href: g.overview.path }))
    : undefined;
  return <DesignPage content={page} visuals={platformVisuals[slug]} nav={nav} />;
}
