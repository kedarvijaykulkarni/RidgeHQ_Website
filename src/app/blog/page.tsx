import { PageHero } from "@/components/marketing/PageHero";
import { PageBreadcrumbs } from "@/components/seo/PageBreadcrumbs";
import { BlogCard } from "@/components/blog/BlogCard";
import { visibleBlogPosts, type BlogPillar } from "@/lib/config/blog";
import { CTASection } from "@/components/marketing/CTASection";
import { pageSeo } from "@/lib/config/seo";

export const metadata = {
  ...pageSeo("/blog"),
  title: "Blog & Resources",
  description: "RidgeHQ Academy: guides on the economics, operations and technology of running a connected activity business, plus deep-dives into RidgeHQ itself.",
};

const PILLARS: BlogPillar[] = ["Business Economics", "Operations", "Technology"];

export default function BlogIndexPage() {
  return (
    <div className="flex w-full flex-col">
      <PageHero
        breadcrumbs={<PageBreadcrumbs trail={[{ label: "Blog", href: "/blog" }]} />}
        title="RidgeHQ Academy"
        lead={
          <p>
            Guides organized around three pillars: the business economics of running an activity
            operation, the operational workflows behind it, and the technology that connects them.
          </p>
        }
      />

      <div className="flex min-h-[50vh] flex-col">
        {PILLARS.map((pillar) => ({
          pillar,
          posts: visibleBlogPosts.filter((post) => post.pillar === pillar),
        }))
          .filter(({ posts }) => posts.length > 0)
          .map(({ pillar, posts }, idx) => {
          return (
            <section key={pillar} className={idx % 2 === 1 ? "bg-soft py-14 md:py-20" : "py-14 md:py-20"}>
              <div className="container-rh">
                <h2 className="section-title">{pillar}</h2>
                <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                  {posts.map((post) => (
                    <BlogCard key={post.slug} post={post} />
                  ))}
                </div>
              </div>
            </section>
          );
        })}
      </div>

      <CTASection
        headline="See how this looks running on RidgeHQ"
        description="Explore the platform capabilities these posts describe, or book a demo when you're ready to see your own operation."
        primaryCtaText="Explore the Platform"
        primaryCtaHref="/platform"
        secondaryCtaText="Book a Demo"
        secondaryCtaHref="/book-demo"
      />
    </div>
  );
}
