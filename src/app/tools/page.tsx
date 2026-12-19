import Link from "next/link";
import { PageHero } from "@/components/marketing/PageHero";
import { PageBreadcrumbs } from "@/components/seo/PageBreadcrumbs";
import { pageSeo } from "@/lib/config/seo";
import { tools } from "@/lib/config/tools";
import { ArrowRight } from "lucide-react";

export const metadata = {
  ...pageSeo("/tools"),
  title: "Free Calculators for Activity Businesses",
  description:
    "Free, editable calculators for activity-business operators — estimate what no-shows and manual admin actually cost your operation, with the formulas shown.",
};

export default function ToolsPage() {
  return (
    <div className="flex w-full flex-col">
      <PageHero
        breadcrumbs={<PageBreadcrumbs trail={[{ label: "Tools", href: "/tools" }]} />}
        title="Free calculators for activity businesses."
        lead={
          <p>
            Educational tools with the formulas exposed and every input editable — these estimate the
            cost of a problem, they don&rsquo;t claim a guaranteed RidgeHQ saving.
          </p>
        }
      />

      <section className="pb-16 md:pb-24">
        <div className="container-rh grid gap-4 md:grid-cols-2">
          {tools.map((tool) => (
            <Link
              key={tool.slug}
              href={`/tools/${tool.slug}`}
              className="card group flex flex-col p-6 transition hover:-translate-y-0.5 hover:shadow-lg md:p-8"
            >
              <h2 className="text-xl font-bold text-ink transition-colors group-hover:text-accent">{tool.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-ink-2">{tool.description}</p>
              <span className="mt-auto inline-flex items-center gap-1 pt-4 text-sm text-accent">
                Open calculator <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
              </span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
