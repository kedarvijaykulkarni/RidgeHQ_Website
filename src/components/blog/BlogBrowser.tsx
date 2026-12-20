"use client";

import { useId, useState } from "react";
import type { BlogCardData } from "@/lib/blogCards";
import type { BlogPillar } from "@/lib/config/blog";
import { BlogCard } from "./BlogCard";

const PILLARS: { key: BlogPillar | "all"; label: string }[] = [
  { key: "all", label: "All" },
  { key: "Business Economics", label: "Business Economics" },
  { key: "Operations", label: "Operations" },
  { key: "Technology", label: "Technology & AI" },
];

/** All articles, with a subject filter and a text search. Searches titles, summaries, industries and subjects. */
export function BlogBrowser({ posts }: { posts: BlogCardData[] }) {
  const [pillar, setPillar] = useState<BlogPillar | "all">("all");
  const [query, setQuery] = useState("");
  const searchId = useId();
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  const found = posts.filter((p) => {
    const text = `${p.title} ${p.excerpt} ${p.industry} ${p.pillar}`.toLowerCase();
    return words.every((word) => text.includes(word));
  });
  const shown = found.filter((p) => pillar === "all" || p.pillar === pillar);
  return (
    <section id="articles" className="scroll-mt-20 bg-soft py-16 md:py-24" aria-labelledby="articles-title">
      <div className="container-rh">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <h2 id="articles-title" className="section-title">
              All articles
            </h2>
            <p className="mt-2 text-sm text-ink-2" role="status">
              {shown.length} {shown.length === 1 ? "article" : "articles"}
            </p>
          </div>
          <div className="w-full sm:w-80">
            <label htmlFor={searchId} className="text-sm font-medium">
              Search articles
            </label>
            <input
              id={searchId}
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="mt-2 min-h-11 w-full rounded-lg border border-line-strong bg-bg px-4 text-base"
            />
          </div>
        </div>
        <div className="mt-6 flex flex-wrap gap-2" role="group" aria-label="Filter by subject">
          {PILLARS.map((p) => (
            <button
              key={p.key}
              type="button"
              aria-pressed={pillar === p.key}
              onClick={() => setPillar(p.key)}
              className="min-h-11 rounded-full border border-line bg-bg px-4 text-sm font-medium text-ink-2 aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-bg"
            >
              {p.label} <span className="num text-xs">{p.key === "all" ? found.length : found.filter((x) => x.pillar === p.key).length}</span>
            </button>
          ))}
        </div>
        {shown.length ? (
          <ul className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {shown.map((p) => (
              <li key={p.slug}>
                <BlogCard post={p} />
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-10 text-ink-2">No articles match. Try &ldquo;waiver&rdquo;, &ldquo;pricing&rdquo; or &ldquo;scheduling&rdquo;.</p>
        )}
      </div>
    </section>
  );
}
