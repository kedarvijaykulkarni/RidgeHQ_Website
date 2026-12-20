import Link from "next/link";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import ReactMarkdown from "react-markdown";
import { BlogCard } from "@/components/blog/BlogCard";
import { YouTubeEmbed } from "@/components/marketing/YouTubeEmbed";
import { PageBreadcrumbs } from "@/components/seo/PageBreadcrumbs";
import { StructuredData } from "@/components/seo/StructuredData";
import { Eyebrow, FinalCta } from "@/components/site/blocks";
import { blogCards, postIndustry } from "@/lib/blogCards";
import { blogPostingJsonLd } from "@/lib/blogPostingJsonLd";
import { visibleBlogPosts } from "@/lib/config/blog";
import { pageMeta } from "@/lib/config/seo";
import { longDate } from "@/lib/dates";
import { videoObjectJsonLd } from "@/lib/videoObjectJsonLd";
import { webPageJsonLd } from "@/lib/webPageJsonLd";

export const dynamicParams = false;

const find = (slug: string) => visibleBlogPosts.find((p) => p.slug === slug);

export function generateStaticParams() {
  return visibleBlogPosts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const post = find((await params).slug);
  if (!post) return {};
  const meta = pageMeta({ path: `/blog/${post.slug}`, title: post.seoTitle ?? post.title, description: post.excerpt });
  const image = `/blog/${post.slug}/opengraph-image`;
  return {
    ...meta,
    openGraph: { ...meta.openGraph, type: "article", publishedTime: post.publishedAt, modifiedTime: post.updatedAt ?? post.publishedAt },
    twitter: { ...meta.twitter, images: [image] },
  };
}

const anchor = (text: string) => text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const textOf = (node: ReactNode): string =>
  typeof node === "string" || typeof node === "number" ? String(node) : Array.isArray(node) ? node.map(textOf).join("") : node && typeof node === "object" && "props" in node ? textOf((node.props as { children?: ReactNode }).children) : "";

const prose =
  "prose max-w-none prose-headings:scroll-mt-24 prose-headings:break-words prose-h2:text-[26px] prose-h2:leading-tight prose-p:leading-8 prose-a:text-accent prose-a:underline-offset-4 md:prose-lg";

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = find(slug);
  if (!post) notFound();

  const path = `/blog/${post.slug}`;
  const industry = postIndustry(post);
  const headings = [...post.content.matchAll(/^## (.+)$/gm)].map((m) => m[1].replace(/[*_`]|\[([^\]]+)\]\([^)]+\)/g, "$1").trim());
  // Same industry first, then the same subject, then the newest.
  const rank = (p: (typeof visibleBlogPosts)[number]) => (p.industries.some((i) => post.industries.includes(i)) ? 0 : p.pillar === post.pillar ? 1 : 2);
  const related = visibleBlogPosts
    .filter((p) => p.slug !== post.slug)
    .sort((a, b) => rank(a) - rank(b))
    .slice(0, 3);

  return (
    <>
      <StructuredData data={webPageJsonLd({ path, name: post.seoTitle ?? post.title, description: post.excerpt })} />
      <StructuredData data={blogPostingJsonLd(post)} />
      {post.video ? <StructuredData data={videoObjectJsonLd(post.video)} /> : null}

      <article>
        <header className="relative overflow-clip pt-6 pb-12 md:pb-16">
          <div className="grid-texture pointer-events-none absolute inset-0" aria-hidden="true" />
          <div className="container-rh relative">
            <PageBreadcrumbs trail={[{ label: "Blog", href: "/blog" }, { label: post.title, href: path }]} />
            <div className="mt-8 max-w-[820px] md:mt-12">
              <Eyebrow>{industry ? `${post.pillar} · ${industry.label}` : post.pillar}</Eyebrow>
              <h1 className="mt-5 text-[32px] leading-[1.1] font-extrabold break-words md:text-[46px]">{post.title}</h1>
              <p className="mt-5 text-[17px] leading-7 text-ink-2">{post.excerpt}</p>
              <p className="num mt-6 flex flex-wrap gap-x-3 gap-y-1 text-xs text-ink-3">
                <span>{post.author}</span>
                <time dateTime={post.publishedAt}>{longDate(post.publishedAt)}</time>
                {post.updatedAt && post.updatedAt !== post.publishedAt ? (
                  <span>
                    Updated <time dateTime={post.updatedAt}>{longDate(post.updatedAt)}</time>
                  </span>
                ) : null}
                <span>{post.readingTime}</span>
              </p>
            </div>
          </div>
        </header>

        <div className="border-t border-line py-12 md:py-16">
          <div className="container-rh grid gap-12 lg:grid-cols-12 [&>*]:min-w-0">
            <div className="lg:col-span-8">
              {post.video ? (
                <div className="mb-10">
                  <YouTubeEmbed video={post.video} />
                </div>
              ) : null}
              <div className={prose}>
                <ReactMarkdown
                  components={{
                    h2: ({ children }) => <h2 id={anchor(textOf(children))}>{children}</h2>,
                    a: ({ href = "", children }) => (href.startsWith("/") ? <Link href={href}>{children}</Link> : <a href={href}>{children}</a>),
                  }}
                >
                  {post.content}
                </ReactMarkdown>
              </div>
            </div>
            <aside className="lg:col-span-4" aria-label="About this article">
              <div className="space-y-8 lg:sticky lg:top-24">
                {headings.length > 2 ? (
                  <nav aria-label="In this article" className="hidden lg:block">
                    <p className="text-sm font-semibold">In this article</p>
                    <ol className="mt-3 border-l border-line text-sm">
                      {headings.map((h) => (
                        <li key={h}>
                          <a href={`#${anchor(h)}`} className="block py-1.5 pl-4 leading-5 text-ink-2 hover:text-ink">
                            {h}
                          </a>
                        </li>
                      ))}
                    </ol>
                  </nav>
                ) : null}
                <div className="card bg-soft p-6">
                  <p className="font-semibold">{industry ? `RidgeHQ for ${industry.label.toLowerCase()}` : "RidgeHQ for activity businesses"}</p>
                  <p className="mt-2 text-sm leading-6 text-ink-2">See bookings, schedule, gear and waivers working on one day, with example data.</p>
                  <Link href={industry?.href ?? "/solutions"} className="link mt-3 inline-flex min-h-11 items-center text-sm">
                    {industry ? "See how it works" : "Find your industry"} →
                  </Link>
                  <Link href="/book-demo" className="btn-cta tap mt-2 w-full justify-center">
                    Book a Demo
                  </Link>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </article>

      <section className="bg-soft py-16 md:py-24" aria-labelledby="related-title">
        <div className="container-rh">
          <h2 id="related-title" className="section-title">
            Related reading
          </h2>
          <ul className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {blogCards(related).map((p) => (
              <li key={p.slug}>
                <BlogCard post={p} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <FinalCta title="See how this looks running on RidgeHQ." body="A live demo, set up with activities, staff and gear like yours." secondary={{ label: "Explore the platform", href: "/platform" }} />
    </>
  );
}
