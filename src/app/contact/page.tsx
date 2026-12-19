import Link from "next/link";
import { LeadPageHero } from "@/components/marketing/LeadPageHero";
import { PageBreadcrumbs } from "@/components/seo/PageBreadcrumbs";
import { CustomLeadForm } from "@/components/forms/CustomLeadForm";
import { pageSeo } from "@/lib/config/seo";

export const metadata = {
  ...pageSeo("/contact"),
  title: "Contact the RidgeHQ Team",
  description: "Questions about RidgeHQ, the Founding Operator Pilot, security, or a partnership — reach the RidgeHQ team directly, or find the page that already answers it.",
};

const routes = [
  { title: "See it working", detail: "Want a walkthrough mapped to your operation?", href: "/book-demo", link: "Book a demo" },
  { title: "Join the pilot", detail: "Running an activity business and want to shape the product?", href: "/design-partners", link: "Apply as a design partner" },
  { title: "Check pricing", detail: "Current pilot terms and the 0% direct-booking commission model.", href: "/pricing", link: "View pricing" },
  { title: "Security questions", detail: "Permissions, audit log, AI safeguards, and what isn't in place yet.", href: "/security", link: "Read the security page" },
  { title: "Press and media", detail: "Boilerplate, fact sheet, founder bio, and brand assets.", href: "/press", link: "Open the press kit" },
  { title: "Connect an AI assistant", detail: "Using Claude, ChatGPT, or Claude Code with your RidgeHQ account.", href: "/docs", link: "Read the docs" },
];

export default function ContactPage() {
  return (
    <div className="flex w-full flex-col">
      <LeadPageHero
        breadcrumbs={<PageBreadcrumbs className="mb-6" trail={[{ label: "Contact", href: "/contact" }]} />}
        eyebrow="Founder-led"
        title="Contact Us"
        lead={
          <p>
            Have a question about RidgeHQ, our pilot program, or a potential partnership? Reach out below. RidgeHQ is founder-led, so your message reaches the person building the product.
          </p>
        }
        form={
          <CustomLeadForm
            title="Contact our team"
            description="Let us know how we can help and we'll get back to you shortly."
            buttonText="Send Message"
          />
        }
      />

      <section className="bg-soft py-16 md:py-24" aria-labelledby="routes-title">
        <div className="container-rh">
          <h2 id="routes-title" className="section-title">
            Looking for something specific?
          </h2>
          <ul className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {routes.map((r) => (
              <li key={r.href} className="card flex flex-col p-6">
                <h3 className="font-semibold">{r.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-2">{r.detail}</p>
                <Link href={r.href} className="link-inline mt-4 inline-block text-sm">
                  {r.link} &rarr;
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
