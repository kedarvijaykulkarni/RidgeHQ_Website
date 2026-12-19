import { PageHero } from "@/components/marketing/PageHero";
import { visibleBlogPosts } from "@/lib/config/blog";
import { notFound } from "next/navigation";
import { PageBreadcrumbs } from "@/components/seo/PageBreadcrumbs";
import { CTASection } from "@/components/marketing/CTASection";
import { StructuredData } from "@/components/seo/StructuredData";
import ReactMarkdown from 'react-markdown';
import { pageSeo } from "@/lib/config/seo";
import { siteUrl } from "@/lib/config/site";
import { BlogCard } from "@/components/blog/BlogCard";
import { YouTubeEmbed } from "@/components/marketing/YouTubeEmbed";
import { videoObjectJsonLd } from "@/lib/videoObjectJsonLd";

export async function generateStaticParams() {
  return visibleBlogPosts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params;
  const post = visibleBlogPosts.find((p) => p.slug === resolvedParams.slug);
  if (!post) return {};

  return {
    ...pageSeo(`/blog/${post.slug}`),
    // Template appends " | RidgeHQ App"; seoTitle keeps the result near 60 chars.
    title: post.seoTitle ?? post.title,
    description: post.excerpt,
  };
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params;
  const post = visibleBlogPosts.find((p) => p.slug === resolvedParams.slug);

  if (!post) {
    notFound();
  }

  // Same-pillar posts first, then the most recent others — gives every post
  // crawlable internal links beyond the /blog index.
  const relatedPosts = [
    ...visibleBlogPosts.filter((p) => p.slug !== post.slug && p.pillar === post.pillar),
    ...visibleBlogPosts.filter((p) => p.slug !== post.slug && p.pillar !== post.pillar),
  ].slice(0, 3);

  return (
    <div className="flex flex-col w-full">
      <StructuredData
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Article",
              "headline": post.title,
              "description": post.excerpt,
              "image": `${siteUrl}/blog/${post.slug}/opengraph-image`,
              "url": `${siteUrl}/blog/${post.slug}`,
              "mainEntityOfPage": `${siteUrl}/blog/${post.slug}`,
              "datePublished": post.publishedAt,
              "dateModified": post.updatedAt ?? post.publishedAt,
              // Posts are written as the company ("RidgeHQ Team"), so the
              // author is the Organization entity rather than a nameless Person.
              "author": {
                "@id": `${siteUrl}/#organization`
              },
              "publisher": {
                "@id": "https://www.ridgehq.app/#organization"
              }
            }
          ]
        }}
      />
      {post.video && <StructuredData data={videoObjectJsonLd(post.video)} />}
      <PageHero
        size="md"
        breadcrumbs={<PageBreadcrumbs trail={[{ label: "Blog", href: "/blog" }, { label: post.title, href: `/blog/${post.slug}` }]} />}
        title={post.title}
      >
        <p className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-ink-2">
          <span className="font-medium">{post.author}</span>
          <span aria-hidden="true">•</span>
          <span>
            {new Date(post.publishedAt).toLocaleDateString("en-US", {
              month: "long",
              day: "numeric",
              year: "numeric"
            })}
          </span>
          <span aria-hidden="true">•</span>
          <span>{post.readingTime}</span>
        </p>
      </PageHero>

      <section className="border-t border-line py-12 md:py-16">
        <div className="container-rh">
          <div className="max-w-3xl">
            {post.video && (
              <div className="mb-10">
                <YouTubeEmbed video={post.video} />
              </div>
            )}
            <div className="prose prose-lg max-w-none prose-headings:text-[var(--ink)] prose-headings:break-words max-sm:prose-h1:text-3xl prose-a:text-[var(--accent)] prose-a:hover:text-[var(--accent-2)] prose-p:text-[var(--ink-secondary)] prose-li:text-[var(--ink-secondary)] prose-strong:text-[var(--ink)]">
              <ReactMarkdown>{post.content}</ReactMarkdown>
            </div>
          </div>
        </div>
      </section>

      {relatedPosts.length > 0 && (
        <section className="bg-soft py-16 md:py-24" aria-labelledby="related-title">
          <div className="container-rh">
            <h2 id="related-title" className="section-title">
              Related reading
            </h2>
            <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {relatedPosts.map((related) => (
                <BlogCard key={related.slug} post={related} />
              ))}
            </div>
          </div>
        </section>
      )}

      <CTASection
        headline="See how this looks running on RidgeHQ"
        description="Explore the platform capability this post describes, or book a demo when you're ready to see your own operation."
        primaryCtaText="Explore the Platform"
        primaryCtaHref="/platform"
        secondaryCtaText="Book a Demo"
        secondaryCtaHref="/book-demo"
      />
    </div>
  );
}
