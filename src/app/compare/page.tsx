import { CommissionCalculator } from "@/components/marketing/pricing/CommissionCalculator";
import { CompareMatrix } from "@/components/site/CompareMatrix";
import { DesignPage } from "@/components/site/DesignPage";
import { compareHub } from "@/content/compare";
import { comparisons } from "@/lib/config/comparisons";
import { pageMeta } from "@/lib/config/seo";

export const metadata = pageMeta({ path: compareHub.path, ...compareHub.meta });

const RULES = [
  "Only public, dated sources for any other product.",
  "Rows where the other option is ahead stay visible.",
  "RidgeHQ's planned or partial features are labelled, never shown as live.",
];

export default function ComparePage() {
  return (
    <DesignPage
      content={compareHub}
      list={comparisons.map((c) => ({ name: c.title, href: `/compare/${c.slug}` }))}
      visuals={{
        hero: (
          <div className="card p-6 md:p-8">
            <h2 className="text-lg font-bold">How we compare</h2>
            <ol className="mt-4 space-y-4">
              {RULES.map((r, i) => (
                <li key={r} className="flex gap-4">
                  <span className="num grid h-7 w-7 shrink-0 place-items-center rounded-full bg-accent/10 text-sm font-semibold text-accent" aria-hidden="true">
                    {i + 1}
                  </span>
                  <span className="text-ink-2">{r}</span>
                </li>
              ))}
            </ol>
            <p className="mt-6 border-t border-line pt-4 text-sm text-ink-2">
              &ldquo;Not mentioned on the pages we read&rdquo; means exactly that. It doesn&rsquo;t mean the product lacks it.
            </p>
          </div>
        ),
        matrix: <CompareMatrix tabs={comparisons.filter((c) => !c.vendor).map((c) => ({ label: c.categoryLabel, href: `/compare/${c.slug}`, rows: c.rows }))} />,
        price: <CommissionCalculator />,
      }}
    />
  );
}
