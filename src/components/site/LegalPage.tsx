import { PageBreadcrumbs } from "@/components/seo/PageBreadcrumbs";
import { StructuredData } from "@/components/seo/StructuredData";
import { Eyebrow } from "@/components/site/blocks";
import type { LegalDoc } from "@/content/legal";
import { webPageJsonLd } from "@/lib/webPageJsonLd";

const id = (heading: string) => heading.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

/** A legal document: contents on the left, text on the right. */
export function LegalPage({ doc }: { doc: LegalDoc }) {
  return (
    <div className="container-rh pt-6 pb-20 md:pb-28">
      <StructuredData data={webPageJsonLd({ path: doc.path, name: doc.meta.title, description: doc.meta.description })} />
      <PageBreadcrumbs trail={[{ label: doc.title, href: doc.path }]} />
      <header className="mt-8 max-w-[760px] md:mt-12">
        <Eyebrow>Legal</Eyebrow>
        <h1 className="mt-5 text-[36px] leading-[1.07] font-extrabold md:text-[48px]">{doc.title}</h1>
        <p className="mt-5 text-sm text-ink-2">Last updated: {doc.updated}</p>
        <p className="mt-3 text-[15px] leading-7 text-ink-2">{doc.note}</p>
      </header>
      <div className="mt-12 grid gap-10 border-t border-line pt-10 lg:grid-cols-12 [&>*]:min-w-0">
        <nav aria-label="Contents" className="lg:col-span-4">
          <ol className="text-sm lg:sticky lg:top-24">
            {doc.sections.map((s) => (
              <li key={s.heading}>
                <a href={`#${id(s.heading)}`} className="inline-flex min-h-11 items-center text-ink-2 hover:text-ink lg:min-h-8">
                  {s.heading}
                </a>
              </li>
            ))}
          </ol>
        </nav>
        <div className="max-w-[720px] space-y-10 lg:col-span-8">
          {doc.sections.map((s) => (
            <section key={s.heading} id={id(s.heading)} className="scroll-mt-24">
              <h2 className="text-xl font-bold">{s.heading}</h2>
              {s.body.map((p) => (
                <p key={p} className="mt-3 leading-7 text-ink-2">
                  {p}
                </p>
              ))}
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
