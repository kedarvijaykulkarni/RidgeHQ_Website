import Link from "next/link";
import { BlogPost } from "@/lib/config/blog";
import { ArrowRight } from "lucide-react";

export function BlogCard({ post }: { post: BlogPost }) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      className="card group flex h-full flex-col p-6 transition hover:-translate-y-0.5 hover:shadow-lg"
    >
      <p className="flex items-center gap-2 text-xs text-ink-3">
        <span className="font-semibold uppercase tracking-wide text-accent">{post.pillar}</span>
        <span aria-hidden="true">·</span>
        <span>{post.readingTime}</span>
      </p>

      <h3 className="mt-3 text-xl font-bold text-ink transition-colors group-hover:text-accent">
        {post.title}
      </h3>

      <p className="mt-3 flex-grow text-sm text-ink-2">{post.excerpt}</p>

      <div className="mt-6 flex items-center justify-between border-t border-line pt-4">
        <div className="flex flex-col">
          <span className="text-sm font-medium text-ink">{post.author}</span>
          <span className="mt-0.5 text-xs text-ink-3">
            {new Date(post.publishedAt).toLocaleDateString("en-US", {
              month: "short",
              day: "numeric",
              year: "numeric"
            })}
          </span>
        </div>
        <ArrowRight
          className="h-5 w-5 text-accent transition-transform group-hover:translate-x-1"
          aria-hidden
        />
      </div>
    </Link>
  );
}
