import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { AdminTimeCostCalculator } from "@/components/marketing/tools/AdminTimeCostCalculator";
import { BreakEvenCalculator } from "@/components/marketing/tools/BreakEvenCalculator";
import { CacLtvCalculator } from "@/components/marketing/tools/CacLtvCalculator";
import { CancellationCostCalculator } from "@/components/marketing/tools/CancellationCostCalculator";
import { CapacityUtilizationCalculator } from "@/components/marketing/tools/CapacityUtilizationCalculator";
import { InstructorUtilizationCalculator } from "@/components/marketing/tools/InstructorUtilizationCalculator";
import { NoShowCostCalculator } from "@/components/marketing/tools/NoShowCostCalculator";
import { RevenueLeakageCalculator } from "@/components/marketing/tools/RevenueLeakageCalculator";
import { RoiCalculator } from "@/components/marketing/tools/RoiCalculator";
import { ReadinessAssessment } from "@/components/marketing/tools/ReadinessAssessment";
import { DesignPage } from "@/components/site/DesignPage";
import { toolPages, toolSlug } from "@/content/tools";
import { pageMeta } from "@/lib/config/seo";
import { webApplicationJsonLd } from "@/lib/webApplicationJsonLd";

export const dynamicParams = false;

const CALCULATORS: Record<string, ReactNode> = {
  "no-show-cost-calculator": <NoShowCostCalculator />,
  "admin-time-cost-calculator": <AdminTimeCostCalculator />,
  "cancellation-cost-calculator": <CancellationCostCalculator />,
  "revenue-leakage-calculator": <RevenueLeakageCalculator />,
  "break-even-calculator": <BreakEvenCalculator />,
  "roi-calculator": <RoiCalculator />,
  "cac-ltv-calculator": <CacLtvCalculator />,
  "instructor-utilization-calculator": <InstructorUtilizationCalculator />,
  "capacity-utilization-calculator": <CapacityUtilizationCalculator />,
  "spreadsheet-readiness-assessment": <ReadinessAssessment />,
};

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
  return <DesignPage content={page} visuals={{ hero: CALCULATORS[slug] }} jsonLd={webApplicationJsonLd(page)} />;
}
