import { notFound } from "next/navigation";
import { ToolCalculator } from "@/components/marketing/tools/ToolCalculator";
import { DesignPage } from "@/components/site/DesignPage";
import { toolPages, toolSlug } from "@/content/tools";
import { pageMeta } from "@/lib/config/seo";
import { webApplicationJsonLd } from "@/lib/webApplicationJsonLd";

export const dynamicParams = false;

const find = (slug: string) => toolPages.find((p) => toolSlug(p) === slug);

export function generateStaticParams() {
  return toolPages.map((p) => ({ slug: toolSlug(p) }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const page = find((await params).slug);
  return page ? pageMeta({ path: page.path, ...page.meta }) : {};
}

export default async function ToolPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = find(slug);
  if (!page) notFound();
  return <DesignPage content={page} visuals={{ hero: <ToolCalculator slug={slug} /> }} jsonLd={webApplicationJsonLd(page)} />;
}
