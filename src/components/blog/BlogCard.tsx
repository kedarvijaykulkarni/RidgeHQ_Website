import Image from "next/image";
import Link from "next/link";
import type { BlogCardData, Cover } from "@/lib/blogCards";
import { longDate } from "@/lib/dates";

/** Decorative top of a card; the title below says what the article is about. */
function CardCover({ cover }: { cover: Cover }) {
  const base = "relative h-40 overflow-hidden border-b border-line";
  if (cover.kind === "photo")
    return (
      <div className={`${base} bg-soft`}>
        <Image src={`/images/photos/${cover.src}`} alt="" fill sizes="(min-width: 1024px) 400px, (min-width: 768px) calc(50vw - 36px), 100vw" className="object-cover" />
      </div>
    );
  if (cover.kind === "copilot")
    return (
      <div className={`${base} bg-obsidian p-5 text-white`} aria-hidden="true">
        <div className="absolute -top-16 -right-10 h-48 w-48 rounded-full bg-accent-2/40 blur-[60px]" />
        <div className="relative rounded-lg border border-white/10 bg-white/5 p-3 text-xs">
          <p className="text-white/70">Copilot · confirm</p>
          <p className="num mt-2">reschedule_session</p>
          <p className="mt-3 text-white/80">✓ Confirmed · logged</p>
        </div>
      </div>
    );
  if (cover.kind === "commission")
    return (
      <div className={`${base} bg-soft p-5`} aria-hidden="true">
        <p className="text-xs text-ink-2">Commission on direct bookings</p>
        <p className="num mt-1 text-5xl font-bold text-ink">0%</p>
        <div className="absolute right-5 bottom-0 flex items-end gap-1.5">
          {[24, 36, 50, 68].map((h) => (
            <span key={h} className="w-5 rounded-t bg-accent/30" style={{ height: h }} />
          ))}
        </div>
      </div>
    );
  return (
    <div className={`${base} bg-soft p-5`} aria-hidden="true">
      <p className="text-xs text-ink-2">One business, its own rows</p>
      <div className="mt-4 space-y-2">
        {["w-full", "w-4/5", "w-11/12"].map((width, i) => (
          <div key={width} className={`h-5 rounded ${width} ${i === 0 ? "bg-accent/40" : "bg-line"}`} />
        ))}
      </div>
    </div>
  );
}

export function BlogCard({ post }: { post: BlogCardData }) {
  return (
    <Link href={`/blog/${post.slug}`} className="card group flex h-full flex-col overflow-hidden transition hover:border-accent/40">
      <CardCover cover={post.cover} />
      <div className="flex flex-1 flex-col p-5">
        <p className="flex flex-wrap gap-x-2 text-xs">
          <span className="font-semibold text-accent">{post.pillar}</span>
          <span className="text-ink-3">{post.industry}</span>
        </p>
        <h3 className="mt-2 leading-snug font-semibold group-hover:text-accent">{post.title}</h3>
        <p className="mt-2 line-clamp-3 text-sm leading-6 text-ink-2">{post.excerpt}</p>
        <p className="num mt-auto pt-4 text-xs text-ink-3">
          <time dateTime={post.date}>{longDate(post.date)}</time> · {post.readingTime}
        </p>
      </div>
    </Link>
  );
}
