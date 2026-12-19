import Link from "next/link";
import { PageHero } from "@/components/marketing/PageHero";
import { PageBreadcrumbs } from "@/components/seo/PageBreadcrumbs";
import { pageSeo } from "@/lib/config/seo";
import { comparisons } from "@/lib/config/comparisons";
import { ArrowRight } from "lucide-react";
import { PageFaq } from "@/components/marketing/PageFaq";

export const metadata = {
  ...pageSeo("/compare"),
  title: "Compare RidgeHQ to Your Current Tools",
  description:
    "Compare RidgeHQ with Dive Shop 360, Sailia, Viking Bookings, commission-based platforms and spreadsheets, with strengths and limits on both sides.",
};

export default function ComparePage() {
  return (
    <div className="flex w-full flex-col">
      <PageHero
        breadcrumbs={<PageBreadcrumbs trail={[{ label: "Compare", href: "/compare" }]} />}
        title="How RidgeHQ compares"
        lead={
          <p>
            RidgeHQ next to three named products, and next to the two common ways of working: a
            commission-based booking platform, or spreadsheets and chat. Each page says where the
            alternative is the better choice.
          </p>
        }
      />

      <section className="pb-16 md:pb-24">
        <ul className="container-rh grid gap-4 md:grid-cols-2">
          {[...comparisons.filter((c) => c.vendor), ...comparisons.filter((c) => !c.vendor)].map((c) => (
            <li key={c.slug}>
              <Link href={`/compare/${c.slug}`} className="card group flex h-full flex-col p-6 transition hover:-translate-y-0.5 hover:shadow-lg md:p-8">
                <h2 className="text-xl font-bold text-ink transition-colors group-hover:text-accent">{c.title}</h2>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-2">{c.heroTagline}</p>
                <span className="link mt-4 inline-flex items-center gap-1 text-sm">
                  Read comparison <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-soft py-16 md:py-24" aria-labelledby="howto-title">
        <div className="container-rh">
          <div className="max-w-3xl">
          <h2 id="howto-title" className="section-title">
            How to use these comparisons
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-ink-2">
            Most activity businesses are choosing between three ways of working: a booking platform
            that takes a commission on each sale, a set of general tools held together by spreadsheets
            and chat, or one operational system. Each has real strengths. Start with
            the way of working that looks most like yours. If you already have a product in mind, its
            page uses only what that company publishes, with the sources and the date we read them.
          </p>
          <div className="card mt-8 p-6 md:p-8">
            <h3 className="text-xl font-bold text-ink">Questions worth answering before you switch</h3>
            <ul className="mt-4 list-disc space-y-3 pl-6 text-ink-2">
              <li>What share of your revenue goes to booking commission today, and on which bookings?</li>
              <li>How many times is a single booking re-typed &mdash; into the schedule, the rota, the gear list, the till?</li>
              <li>Where do you find out about a double-booked instructor or missing gear: at booking time, or at check-in?</li>
              <li>Can your current setup tell you, without an export, what you earned yesterday and from which channel?</li>
              <li>If you rely on a marketplace for discovery, would you lose bookings by moving direct sales elsewhere?</li>
            </ul>
          </div>
          </div>
        </div>
      </section>

      <PageFaq faqs={compareFaqs} className="border-t border-border" />
    </div>
  );
}

const compareFaqs = [
  {
    question: "Where do the facts about other products come from?",
    answer:
      "From each company's own public pages. Every named comparison lists those pages and the date we read them, and says so when a page doesn't mention something. If you spot anything out of date, tell us and we'll correct it.",
  },
  {
    question: "Is RidgeHQ always the better choice?",
    answer:
      "No. If most of your bookings come from a marketplace's own audience, or your operation is small enough that a shared calendar works, the alternative may suit you better. Each comparison says so.",
  },
  {
    question: "How does RidgeHQ charge, compared with commission-based platforms?",
    answer:
      "RidgeHQ takes 0% commission on direct bookings through your own website; you pay the payment provider's normal processing fee and a subscription. Current terms are on the pricing page.",
  },
];
