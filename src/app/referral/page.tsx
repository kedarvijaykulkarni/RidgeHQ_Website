import Image from "next/image";
import Link from "next/link";
import { CustomLeadForm } from "@/components/forms/CustomLeadForm";
import { LeadPageHero } from "@/components/marketing/LeadPageHero";
import { PageFaq } from "@/components/marketing/PageFaq";
import { PageBreadcrumbs } from "@/components/seo/PageBreadcrumbs";
import type { FAQ } from "@/lib/config/faq";
import { pageSeo } from "@/lib/config/seo";

export const metadata = {
  ...pageSeo("/referral"),
  title: "Referral Program (Coming Soon)",
  description:
    "RidgeHQ is designing a referral program for people who introduce another activity business. Terms aren't set yet. Ask to hear when it opens.",
};

// Owner decision D5 (2026-12-19) approved this page without any terms. Don't
// state a reward, an eligibility rule or a date here until the owner sets them.
const faqs: FAQ[] = [
  {
    question: "Is there a referral reward today?",
    answer: "No. The program isn't open and no reward is offered yet. Ask to hear about it and we'll write when the terms are set.",
  },
  {
    question: "Can I introduce an operator now?",
    answer:
      "Yes, and we'd be glad of it. Send them to Book a Demo or the Design Partner pilot and ask them to mention your name. There is no reward for it today.",
  },
  {
    question: "Who will be able to refer?",
    answer: "That isn't decided yet. Tell us in the form whether you run a business, teach or advise operators, because it helps us decide.",
  },
  {
    question: "Is this the same as partner and agent commission?",
    answer:
      "No. Partners and resellers in RidgeHQ, on the Scale plan, are agents who sell your activities, with their commission recorded on each booking. A referral program would be about introducing RidgeHQ itself to another business.",
  },
];

const reasons = [
  {
    title: "One plan for the day",
    body: "Bookings, staff, gear and conditions sit on one board, instead of a widget, a spreadsheet and a group chat.",
    href: "/platform/scheduling",
    link: "See scheduling",
  },
  {
    title: "A Copilot that asks first",
    body: "It reads the live day and suggests changes. Medium- and high-risk actions wait for a yes, and every action is logged.",
    href: "/ai-copilot",
    link: "See the AI Copilot",
  },
  {
    title: "0% on direct bookings",
    body: "Flat monthly plans, with no platform commission on the bookings their own website makes.",
    href: "/pricing",
    link: "See pricing",
  },
];

export default function ReferralPage() {
  return (
    <div className="flex w-full flex-col">
      <LeadPageHero
        breadcrumbs={<PageBreadcrumbs className="mb-6" trail={[{ label: "Referral Program", href: "/referral" }]} />}
        eyebrow="Coming soon"
        title="Referral program, coming soon"
        lead={
          <p>
            Operators trust each other more than they trust ads. We&rsquo;re designing a referral program for people who introduce
            another activity business to RidgeHQ. The terms aren&rsquo;t set yet, so this page doesn&rsquo;t promise any.
          </p>
        }
        form={
          <CustomLeadForm
            title="Hear when it opens"
            description="Leave your details and we'll write when the terms are set."
            buttonText="Keep me posted"
            defaultMessage="Please tell me when the referral program opens."
          />
        }
      >
        <figure className="relative mt-8 aspect-[4/3] overflow-hidden rounded-xl">
          <Image
            src="/images/photos/REFERRAL-P1.webp"
            alt="Two activity-business owners chat on a jetty at the end of the day, boats and kayaks behind them."
            fill
            priority
            sizes="(min-width: 1024px) 45vw, 100vw"
            className="object-cover"
          />
        </figure>
        <p className="mt-6 text-ink-2">
          Know someone who should see RidgeHQ now? Send them to{" "}
          <Link href="/book-demo" className="link-inline">
            Book a Demo
          </Link>{" "}
          or the{" "}
          <Link href="/design-partners" className="link-inline">
            Design Partner pilot
          </Link>
          .
        </p>
      </LeadPageHero>

      <section className="bg-soft py-16 md:py-24" aria-labelledby="reasons-title">
        <div className="container-rh">
          <h2 id="reasons-title" className="section-title max-w-[680px]">
            What to tell a friend who runs five tools
          </h2>
          <ul className="mt-10 grid gap-5 md:grid-cols-3">
            {reasons.map((r) => (
              <li key={r.title} className="card flex flex-col p-6">
                <h3 className="text-lg font-bold">{r.title}</h3>
                <p className="mt-2 flex-1 text-[15px] leading-relaxed text-ink-2">{r.body}</p>
                <Link href={r.href} className="link-inline mt-4 self-start text-sm">
                  {r.link}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <PageFaq heading="Referral questions" faqs={faqs} />
    </div>
  );
}
