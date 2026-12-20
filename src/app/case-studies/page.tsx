import Link from "next/link";
import { DesignPage } from "@/components/site/DesignPage";
import { StatBoard } from "@/components/widgets/Boards";
import { caseStudiesPage } from "@/content/sales";
import { caseStudies } from "@/lib/config/case-studies";
import { pageMeta } from "@/lib/config/seo";

// Noindex only while there is nothing real to show. Once a design-partner
// outcome is added to caseStudies this flips on by itself, as in sitemap.ts.
export const metadata = {
  ...pageMeta({ path: caseStudiesPage.path, ...caseStudiesPage.meta }),
  robots: { index: caseStudies.length > 0, follow: true },
};

const FIELDS = [
  "Business type",
  "The problem",
  "The previous workflow",
  "The operational challenge",
  "Why they evaluated RidgeHQ",
  "The implementation",
  "The observed result",
  "The capabilities they used",
  "A quote, only if they choose to give one",
];
const NEVER = ["A hypothetical business presented as real", "A number the partner hasn't checked", "A quote, name or logo without written consent"];

/** The empty layout of a story: every value is a labelled blank, so nothing can be read as a result. */
function StoryTemplate() {
  return (
    <div className="grid items-start gap-6 lg:grid-cols-12 [&>*]:min-w-0">
      <div className="card border-dashed p-6 md:p-8 lg:col-span-7">
        <p className="text-xs font-semibold tracking-wider text-ink-3 uppercase">Empty template</p>
        <p className="mt-4 text-sm text-ink-2">[Business type] · [Location]</p>
        <p className="mt-1 text-xl font-bold">[The problem, in the partner&rsquo;s words]</p>
        <dl className="mt-6 grid gap-3 sm:grid-cols-3">
          {["Admin time", "No-show rate", "Direct share"].map((k) => (
            <div key={k} className="rounded-lg bg-soft p-4">
              <dt className="text-xs text-ink-2">{k}</dt>
              <dd className="mt-1 text-sm font-semibold">[before → after]</dd>
            </div>
          ))}
        </dl>
        <p className="mt-6 font-semibold">The switch</p>
        <ul className="mt-2 space-y-2 text-sm text-ink-2">
          <li>Before · [Previous workflow and why they evaluated RidgeHQ]</li>
          <li>Set up · [Data migrated, widget embedded, staff invited]</li>
          <li>In use · [Observed result, with the partner&rsquo;s numbers]</li>
        </ul>
        <p className="mt-6 border-l-2 border-line pl-4 text-ink-2">[Partner quote, used only with written consent]</p>
        <p className="mt-2 pl-4 text-sm text-ink-3">[Name], [role], [business]</p>
      </div>
      <div className="lg:col-span-5">
        <h3 className="font-semibold">The fields every story fills</h3>
        <ol className="mt-3 divide-y divide-line border-y border-line text-sm">
          {FIELDS.map((f, i) => (
            <li key={f} className="flex gap-4 py-2.5">
              <span className="num text-accent" aria-hidden="true">
                {String(i + 1).padStart(2, "0")}
              </span>
              {f}
            </li>
          ))}
        </ol>
        <h3 className="mt-8 font-semibold">What a story will never contain</h3>
        <ul className="mt-3 space-y-2 text-sm text-ink-2">
          {NEVER.map((n) => (
            <li key={n} className="flex gap-3">
              <span className="text-st-danger-text" aria-hidden="true">
                ✕
              </span>
              {n}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default function CaseStudiesIndexPage() {
  return (
    <DesignPage
      content={caseStudiesPage}
      visuals={{
        report: (
          <StatBoard
            id="report-demo"
            title="Reports · Demo Dive Co."
            meta="Koh Tao · last 8 weeks"
            views={[
              {
                label: "Revenue by origin",
                tiles: [["Orders", "474"], ["Revenue", "฿1,083,500"]],
                barsTitle: "Share of revenue",
                bars: [
                  { label: "Online", value: "฿498,400 · 46%", share: 100 },
                  { label: "POS", value: "฿335,900 · 31%", share: 67 },
                  { label: "Partner", value: "฿249,200 · 23%", share: 50 },
                ],
              },
              {
                label: "Session fill",
                barsTitle: "Booked places against capacity",
                bars: [
                  { label: "2-Tank Morning", value: "84%", share: 84 },
                  { label: "Open Water course", value: "71%", share: 71 },
                  { label: "Night Dive", value: "62%", share: 62 },
                ],
              },
            ]}
          />
        ),
        template: <StoryTemplate />,
      }}
    >
      {caseStudies.length ? (
        <section className="py-16" aria-labelledby="published">
          <div className="container-rh">
            <h2 id="published" className="section-title">
              Published stories
            </h2>
            <ul className="mt-8 grid gap-5 md:grid-cols-2">
              {caseStudies.map((s) => (
                <li key={s.slug}>
                  <Link href={`/case-studies/${s.slug}`} className="card block p-6 transition hover:border-accent/40">
                    <h3 className="font-semibold">{s.businessType}</h3>
                    <p className="mt-2 text-sm text-ink-2">{s.problem}</p>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}
    </DesignPage>
  );
}
