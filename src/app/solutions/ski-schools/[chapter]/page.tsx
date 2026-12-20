import Link from "next/link";
import { notFound } from "next/navigation";
import { DesignPage } from "@/components/site/DesignPage";
import { StoryScope } from "@/components/widgets/live";
import { CHAPTERS, skiChapters } from "@/content/solutions/ski-chapters";
import { skiVisuals } from "@/content/solutions/ski-visuals";
import { pageMeta } from "@/lib/config/seo";

type Params = { params: Promise<{ chapter: string }> };

const BASE = "/solutions/ski-schools";
const find = (chapter: string) => skiChapters.find((p) => p.path === `${BASE}/${chapter}`);

export const dynamicParams = false;

export function generateStaticParams() {
  return CHAPTERS.map((c) => ({ chapter: c.slug }));
}

export async function generateMetadata({ params }: Params) {
  const page = find((await params).chapter);
  return page ? pageMeta({ path: page.path, ...page.meta }) : {};
}

export default async function SkiChapterPage({ params }: Params) {
  const { chapter } = await params;
  const page = find(chapter);
  if (!page) notFound();
  return (
    <StoryScope>
      <DesignPage content={page} visuals={skiVisuals[chapter]}>
        <nav aria-labelledby="chapters-nav" className="container-rh py-12">
          <p id="chapters-nav" className="text-lg font-bold">
            Ski playbook
          </p>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {CHAPTERS.map((c) => (
              <li key={c.slug}>
                <Link
                  href={`${BASE}/${c.slug}`}
                  aria-current={c.slug === chapter ? "page" : undefined}
                  className="card flex h-full flex-col p-4 transition hover:border-accent/40 aria-[current=page]:border-accent"
                >
                  <span className="num text-xs font-semibold text-accent">{c.step}</span>
                  <span className="mt-1 font-semibold">{c.title}</span>
                  {c.slug === chapter ? <span className="mt-1 text-xs text-ink-3">You are here</span> : null}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </DesignPage>
    </StoryScope>
  );
}
