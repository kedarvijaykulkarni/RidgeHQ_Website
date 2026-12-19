import Link from "next/link";
import { DesignPage } from "@/components/site/DesignPage";
import { FlowDemo } from "@/components/widgets/Boards";
import { platformGroups, platformPages } from "@/content/platform";
import { platformHub } from "@/content/platform/hub";
import { platformVisuals } from "@/content/platform/visuals";
import { pageMeta } from "@/lib/config/seo";

export const metadata = pageMeta({ path: platformHub.path, ...platformHub.meta });

const label = (p: (typeof platformPages)[number]) => p.crumbs[p.crumbs.length - 1].label;

export default function PlatformPage() {
  return (
    <DesignPage
      content={platformHub}
      list={platformPages.map((p) => ({ name: label(p), href: p.path }))}
      visuals={{
        hero: platformVisuals.manage.hero,
        connected: (
          <FlowDemo
            id="one-booking"
            title="Order #2061 · one booking"
            steps={[
              { label: "Booked", title: "Two seats sold on the website", badge: { tone: "success", text: "Confirmed" }, rows: [["Session", "Improver Group, Sat 10:00"], ["Paid", "€90"]] },
              { label: "Planned", title: "The session fills up", rows: [["Occupancy", "8 / 12"], ["Coach", "Rui"], ["Wetsuits held", "M and L"]] },
              { label: "Signed", title: "Both riders are ready", badge: { tone: "success", text: "2 of 2 signed" }, rows: [["Levels", "Improver"], ["Medical", "Nothing to note"]] },
              { label: "Closed", title: "In the daily close", rows: [["Origin", "Website"], ["Platform commission", "€0"], ["Coach fee", "Added from the session"]] },
            ]}
          />
        ),
        ai: platformVisuals.manage.ai,
      }}
    >
      <section className="bg-soft py-16 md:py-24" aria-labelledby="every-part">
        <div className="container-rh">
          <h2 id="every-part" className="text-[28px] leading-tight font-bold md:text-[36px]">
            Every part of the platform
          </h2>
          <div className="mt-10 grid gap-10 lg:grid-cols-3">
            {platformGroups.map((g) => (
              <div key={g.title}>
                <h3 className="text-lg font-semibold">
                  <Link href={g.overview.path} className="link inline-flex min-h-11 items-center">
                    {g.title}
                  </Link>
                </h3>
                <p className="text-sm leading-6 text-ink-2">{g.body}</p>
                <ul className="mt-4 divide-y divide-line border-y border-line">
                  {g.pages.map((p) => (
                    <li key={p.path}>
                      <Link href={p.path} className="flex min-h-12 items-center justify-between gap-3 py-2 font-medium hover:text-accent">
                        {label(p)} <span aria-hidden="true">→</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
    </DesignPage>
  );
}
