import Link from "next/link";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { CommissionCalculator } from "@/components/marketing/pricing/CommissionCalculator";
import { DesignPage } from "@/components/site/DesignPage";
import { StackTable } from "@/components/site/StackTable";
import { EstimateCard } from "@/components/widgets/Estimates";
import { IndustryCopilot } from "@/components/widgets/IndustryCopilot";
import { comparePages } from "@/content/compare";
import { diveCentersDemo } from "@/content/solutions/demos/dive-centers";
import { kitesurfSchoolsDemo } from "@/content/solutions/demos/kitesurf-schools";
import { sailingSchoolsDemo } from "@/content/solutions/demos/sailing-schools";
import type { IndustryDemo } from "@/content/solutions/demos/types";
import type { Comparison, ComparisonVendor } from "@/lib/config/comparisons";
import { pageMeta } from "@/lib/config/seo";

export const dynamicParams = false;
export const generateStaticParams = () => comparePages.map((p) => ({ slug: p.comparison.slug }));

type Props = { params: Promise<{ slug: string }> };
const find = (slug: string) => comparePages.find((p) => p.comparison.slug === slug);

export async function generateMetadata({ params }: Props) {
  const p = find((await params).slug);
  return p ? pageMeta({ path: p.content.path, ...p.content.meta }) : {};
}

const DEMO: Partial<Record<string, IndustryDemo>> = { sailia: sailingSchoolsDemo, "viking-bookings": kitesurfSchoolsDemo };

const PRICE: Partial<Record<string, ReactNode>> = {
  "commission-based-booking-platforms": <CommissionCalculator />,
  "spreadsheets-and-manual-tools": (
    <EstimateCard
      id="admin-time"
      title="Cost of re-typing, per year"
      inputs={[
        { key: "hours", label: "Hours a week spent copying and checking", min: 0, max: 40, step: 1, value: 8 },
        { key: "rate", label: "Cost of an hour (€)", min: 5, max: 60, step: 1, value: 18 },
        { key: "weeks", label: "Operating weeks a year", min: 4, max: 52, step: 1, value: 40 },
      ]}
      results={[{ formula: "adminTime", label: "Staff time spent on it per year", prefix: "€" }]}
      how="Hours × cost of an hour × weeks."
      link={{ label: "Full calculator (in US dollars)", href: "/tools/admin-time-cost-calculator" }}
      source="compare_spreadsheets"
    />
  ),
  "dive-shop-360": <CommissionCalculator defaultFee={0} monthlyFee={100} />,
};

function Chips({ items }: { items: string[] }) {
  return (
    <ul className="mt-2 flex flex-wrap gap-2">
      {items.map((i) => (
        <li key={i} className="rounded-full border border-line px-3 py-1 text-sm text-ink-2">
          {i}
        </li>
      ))}
    </ul>
  );
}

/** The comparison in a few lines, taken from the same rows as the table. */
function Glance({ c }: { c: Comparison }) {
  const them = c.vendor?.name ?? c.categoryLabel;
  const first = c.rows[0];
  const behind = c.rows.filter((r) => r.gap).map((r) => r.dimension);
  const unmentioned = c.rows.filter((r) => r.category.startsWith("Not mentioned")).map((r) => r.dimension);
  return (
    <div className="card p-6 md:p-8">
      <h2 className="text-lg font-bold">At a glance</h2>
      <p className="mt-4 text-sm font-semibold">{first.dimension}</p>
      <dl className="mt-2 grid gap-3 sm:grid-cols-2">
        <div className="rounded-lg bg-soft p-4">
          <dt className="text-xs font-semibold text-ink-2">{them}</dt>
          <dd className="mt-1 text-sm text-ink-2">{first.category}</dd>
        </div>
        <div className="rounded-lg border border-accent/40 p-4">
          <dt className="text-xs font-semibold text-accent">RidgeHQ</dt>
          <dd className="mt-1 text-sm text-ink-2">{first.ridgehq}</dd>
        </div>
      </dl>
      <p className="mt-5 text-sm font-semibold">Where RidgeHQ is behind today</p>
      <Chips items={behind} />
      {unmentioned.length ? (
        <>
          <p className="mt-5 text-sm font-semibold">RidgeHQ has it; the {them} pages we read don&apos;t mention it</p>
          <Chips items={unmentioned} />
        </>
      ) : null}
      <p className="num mt-6 text-xs text-ink-3">Last updated {c.lastUpdated}</p>
    </div>
  );
}

function Sources({ vendor }: { vendor: ComparisonVendor }) {
  return (
    <section id="sources" className="scroll-mt-20 py-14 md:py-20" aria-labelledby="sources-title">
      <div className="container-rh">
        <div className="max-w-3xl">
          <h2 id="sources-title" className="text-2xl font-bold">
            Sources and method
          </h2>
          <p className="mt-3 text-ink-2">
            {vendor.name}&rsquo;s public pages, read on {vendor.checkedOn}. The RidgeHQ column follows the current plans and product.
          </p>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-ink-2">
            {vendor.sources.map((s) => (
              <li key={s.url} className="break-words">
                <a href={s.url} rel="noopener noreferrer nofollow" target="_blank" className="link-inline">
                  {s.title}
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm text-ink-2">
            {vendor.name} is a product of its own company, which isn&rsquo;t connected with RidgeHQ. Spotted something out of date?{" "}
            <Link href="/contact" className="link-inline">
              Tell us
            </Link>{" "}
            and we&rsquo;ll correct it.
          </p>
        </div>
      </div>
    </section>
  );
}

export default async function ComparisonPage({ params }: Props) {
  const { slug } = await params;
  const found = find(slug);
  if (!found) notFound();
  const { comparison: c, content } = found;
  return (
    <DesignPage
      content={content}
      visuals={{
        hero: <Glance c={c} />,
        points: (
          <StackTable
            label={c.title}
            head={["Point", c.categoryLabel, "RidgeHQ"]}
            groups={[{ rows: c.rows.map((r) => ({ name: r.dimension, cells: [r.category, r.ridgehq], gap: r.gap })) }]}
            filter
          />
        ),
        price: PRICE[slug] ?? <CommissionCalculator defaultFee={c.vendor?.percentFee?.rate} defaultBookings={c.vendor?.percentFee?.bookings} monthlyFee={0} />,
        ai: <IndustryCopilot demo={DEMO[slug] ?? diveCentersDemo} />,
      }}
    >
      {c.vendor ? <Sources vendor={c.vendor} /> : null}
    </DesignPage>
  );
}
