import { notFound } from "next/navigation";
import { PageBreadcrumbs } from "@/components/seo/PageBreadcrumbs";
import { StructuredData } from "@/components/seo/StructuredData";
import { Eyebrow, FinalCta } from "@/components/site/blocks";
import { caseStudies } from "@/lib/config/case-studies";
import { pageMeta } from "@/lib/config/seo";
import { webPageJsonLd } from "@/lib/webPageJsonLd";

// Ready for the first real customer story; there is none yet, so no page is built.
const find = (slug: string) => caseStudies.find((c) => c.slug === slug);

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const story = find((await params).slug);
  return story ? pageMeta({ path: `/case-studies/${story.slug}`, title: `${story.businessType} Case Study`, description: story.problem }) : {};
}

export default async function CaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const story = find((await params).slug);
  if (!story) notFound();
  const path = `/case-studies/${story.slug}`;
  const parts = [
    ["Before", story.previousWorkflow],
    ["The challenge", story.operationalChallenge],
    ["Why RidgeHQ", story.whyEvaluated],
    ["How it went", story.implementation],
    ["Observed result", story.observedResult],
  ];
  return (
    <>
      <StructuredData data={webPageJsonLd({ path, name: `${story.businessType} Case Study`, description: story.problem })} />
      <article className="container-rh pt-6 pb-16 md:pb-24">
        <PageBreadcrumbs trail={[{ label: "Case studies", href: "/case-studies" }, { label: story.businessType, href: path }]} />
        <div className="mt-8 max-w-[760px] md:mt-12">
          <Eyebrow>Case study</Eyebrow>
          <h1 className="mt-5 text-[36px] leading-[1.07] font-extrabold md:text-[48px]">{story.businessType}</h1>
          <p className="mt-5 text-[17px] leading-7 text-ink-2">{story.problem}</p>
          {parts.map(([title, body]) => (
            <section key={title} className="mt-10">
              <h2 className="text-xl font-bold">{title}</h2>
              <p className="mt-3 leading-7 text-ink-2">{body}</p>
            </section>
          ))}
          {story.customerQuote ? <blockquote className="mt-10 border-l-2 border-accent pl-4 text-ink-2">&ldquo;{story.customerQuote}&rdquo;</blockquote> : null}
        </div>
      </article>
      <FinalCta title="See if RidgeHQ fits your operation the same way." body="A live demo, set up with activities, staff and gear like yours." />
    </>
  );
}
