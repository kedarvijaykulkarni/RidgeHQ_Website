import Link from "next/link";

// The ski-school playbook chapters (Wave 4b), from the prototype's
// /solutions/ski-schools "playbook" section. Chapter numbers follow the
// chapter pages themselves (1 Sell, 2 Run, 3 No-shows, 4 AI-ready).
const CHAPTERS = [
  { n: 0, href: "/solutions/ski-schools/playbook", title: "The playbook", detail: "How a ski school day runs, from the first booking to the last run." },
  { n: 1, href: "/solutions/ski-schools/multi-channel-sales", title: "Multi-channel sales", detail: "Desk, website and agents selling the same places." },
  { n: 2, href: "/solutions/ski-schools/morning-assignment", title: "Morning assignment", detail: "Matching groups to instructors before 09:00." },
  { n: 3, href: "/solutions/ski-schools/no-shows", title: "No-shows", detail: "What an empty place costs, and how to keep it filled." },
  { n: 4, href: "/solutions/ski-schools/ai-ready", title: "AI-ready", detail: "Using an AI assistant on your own data, with your confirm." },
] as const;

export function SkiPlaybookChapters() {
  return (
    <section className="bg-soft py-16 md:py-24" aria-labelledby="playbook-title">
      <div className="container-rh">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-[640px]">
            <span className="eyebrow">Ski school playbook</span>
            <h2 id="playbook-title" className="section-title mt-4">
              Five chapters for the hardest parts of the season.
            </h2>
            <p className="section-lead">Practical guides for directors and desk managers, each with a working example you can try.</p>
          </div>
          <Link href="/solutions/ski-schools/playbook" className="link">
            Start with the playbook →
          </Link>
        </div>
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {CHAPTERS.map((c) => (
            <li key={c.href}>
              <Link href={c.href} className="card group flex h-full flex-col p-5 transition hover:-translate-y-0.5 hover:shadow-lg">
                <span className="num text-xs font-semibold text-accent">Chapter {c.n}</span>
                <span className="mt-2 font-semibold">{c.title}</span>
                <span className="mt-2 flex-1 text-sm text-ink-2">{c.detail}</span>
                <span className="link mt-4 text-sm">Read →</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
