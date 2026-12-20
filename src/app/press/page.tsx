import Image from "next/image";
import Link from "next/link";
import { DesignPage } from "@/components/site/DesignPage";
import { pressPage } from "@/content/company";
import { visibleBlogPosts } from "@/lib/config/blog";
import { longDate } from "@/lib/dates";
import { planPriceSummary } from "@/lib/config/plans";
import { pageMeta } from "@/lib/config/seo";

export const metadata = pageMeta({ path: pressPage.path, ...pressPage.meta });

const FACTS = [
  ["Product", "RidgeHQ, software for activity businesses"],
  ["Founder", "Kedar Vijay Kulkarni"],
  ["Team", "Solo founder, working with AI coding assistants"],
  ["Based in", "Thane, Mumbai, India"],
  ["Stage", "Paid Design Partner pilot; plans sold through a demo"],
  ["Plans", planPriceSummary],
  ["Commission on direct bookings", "0%"],
  ["Website", "www.ridgehq.app"],
];

const LOGOS = [
  { label: "Logo, SVG", href: "/images/logo/RidgeHQ-logo-responsive.svg" },
  { label: "Logo, PNG 512 × 512", href: "/images/logo/ridgehq-logo-512x512.png" },
];

export default function PressPage() {
  return (
    <DesignPage content={pressPage} type="AboutPage">
      <section id="facts" className="scroll-mt-20 bg-soft py-16 md:py-24" aria-labelledby="facts-title">
        <div className="container-rh grid gap-12 lg:grid-cols-2 [&>*]:min-w-0">
          <div>
            <h2 id="facts-title" className="section-title">
              Fact sheet.
            </h2>
            <dl className="mt-8 divide-y divide-line border-y border-line text-sm">
              {FACTS.map(([k, v]) => (
                <div key={k} className="grid gap-1 py-3.5 sm:grid-cols-[200px_1fr] sm:gap-6">
                  <dt className="text-ink-3">{k}</dt>
                  <dd className="font-medium">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div id="brand" className="scroll-mt-24">
            <h2 className="section-title">Brand files.</h2>
            <p className="mt-4 text-ink-2">Write the name as one word: RidgeHQ. Please keep the logo&rsquo;s colors and proportions.</p>
            <div className="card mt-8 flex flex-wrap items-center gap-6 p-6">
              <Image src="/images/logo/ridgehq-logo-512x512.png" alt="RidgeHQ logo" width={96} height={96} className="rounded-lg bg-white p-2" />
              <ul>
                {LOGOS.map((l) => (
                  <li key={l.href}>
                    <a href={l.href} download className="link inline-flex min-h-11 items-center">
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <p className="mt-6 text-sm text-ink-2">
              Press contact:{" "}
              <a href="mailto:social@ridgehq.app" className="link">
                social@ridgehq.app
              </a>
              {" · "}
              <a href="https://www.linkedin.com/in/kedarvijaykulkarni/" target="_blank" rel="noopener noreferrer" className="link">
                Founder on LinkedIn
              </a>
            </p>
          </div>
        </div>
      </section>
      <section className="py-16 md:py-24" aria-labelledby="latest-title">
        <div className="container-rh">
          <h2 id="latest-title" className="section-title">
            Latest from the blog.
          </h2>
          <ul className="mt-8 divide-y divide-line border-y border-line">
            {visibleBlogPosts.slice(0, 5).map((p) => (
              <li key={p.slug} className="grid gap-1 py-4 sm:grid-cols-[160px_1fr] sm:items-center sm:gap-6">
                <time dateTime={p.publishedAt} className="num text-xs text-ink-3">
                  {longDate(p.publishedAt)}
                </time>
                <Link href={`/blog/${p.slug}`} className="inline-flex min-h-11 items-center font-semibold hover:text-accent">
                  {p.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </DesignPage>
  );
}
