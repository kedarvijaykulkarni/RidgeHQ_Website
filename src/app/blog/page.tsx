import Link from "next/link";
import { BlogBrowser } from "@/components/blog/BlogBrowser";
import { Photo } from "@/components/site/blocks";
import { DesignPage } from "@/components/site/DesignPage";
import { AppBadge } from "@/components/widgets/app";
import { EstimateCard } from "@/components/widgets/Estimates";
import { blogPage, FEATURED } from "@/content/blog";
import { blogCards } from "@/lib/blogCards";
import { visibleBlogPosts } from "@/lib/config/blog";
import { pageMeta } from "@/lib/config/seo";
import { longDate } from "@/lib/dates";

export const metadata = pageMeta({ path: blogPage.path, ...blogPage.meta });

const MANIFEST = [
  { label: "Divers confirmed", value: "9/10" },
  { label: "Certs checked", value: "9 of 9" },
  { label: "BCD sizes reserved", value: "M×4 · L×3 · XL×2" },
];

function Featured() {
  const post = visibleBlogPosts.find((p) => p.slug === FEATURED);
  if (!post) return null;
  return (
    <section className="pb-16 md:pb-24" aria-labelledby="featured-title">
      <div className="container-rh">
        <h2 id="featured-title" className="sr-only">
          Featured article
        </h2>
        <Link href={`/blog/${post.slug}`} className="card group grid overflow-hidden lg:grid-cols-12 [&>*]:min-w-0">
          <div className="relative lg:col-span-7">
            <Photo src="BLOG-P1.webp" alt="Divers kit up on the boat deck while the guide checks the tanks against a list." className="aspect-[4/3] rounded-none md:aspect-[16/9] lg:h-full" priority />
            <div data-theme="light" className="mx-4 -mt-16 mb-4 rounded-xl border border-app-border bg-white p-4 text-[13px] text-app-text shadow-lg sm:absolute sm:bottom-5 sm:left-5 sm:m-0 sm:w-80">
              <p className="flex items-center justify-between gap-3 font-semibold">
                Manifest · Night Dive <span className="demo-badge">Demo data</span>
              </p>
              <ul className="mt-3 space-y-2">
                {MANIFEST.map((m) => (
                  <li key={m.label} className="flex items-center justify-between gap-3">
                    <span className="text-app-muted">{m.label}</span>
                    <AppBadge tone="success">{m.value}</AppBadge>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="flex flex-col justify-center p-6 md:p-10 lg:col-span-5">
            <p className="flex flex-wrap gap-x-3 text-xs">
              <span className="font-semibold text-accent">Featured</span>
              <span className="text-ink-3">{post.pillar}</span>
              <span className="text-ink-3">Dive centers</span>
            </p>
            <h3 className="mt-3 text-2xl leading-tight font-bold group-hover:text-accent md:text-[28px]">{post.title}</h3>
            <p className="mt-4 leading-7 text-ink-2">{post.excerpt}</p>
            <p className="num mt-5 text-xs text-ink-3">
              <time dateTime={post.publishedAt}>{longDate(post.publishedAt)}</time> · {post.readingTime}
            </p>
            <span className="mt-5 font-semibold text-accent">Read the article →</span>
          </div>
        </Link>
      </div>
    </section>
  );
}

export default function BlogIndexPage() {
  return (
    <DesignPage
      content={blogPage}
      list={visibleBlogPosts.map((p) => ({ name: p.title, href: `/blog/${p.slug}` }))}
      intro={
        <>
          <Featured />
          <BlogBrowser posts={blogCards(visibleBlogPosts.filter((p) => p.slug !== FEATURED))} />
        </>
      }
      visuals={{
        numbers: (
          <EstimateCard
            id="no-show"
            title="No-show cost per season"
            inputs={[
              { key: "bookings", label: "Bookings a week", min: 10, max: 1000, step: 10, value: 120 },
              { key: "value", label: "Average booking value (€)", min: 5, max: 500, step: 5, value: 60 },
              { key: "rate", label: "No-show rate (%)", min: 0, max: 25, step: 1, value: 6 },
              { key: "weeks", label: "Operating weeks", min: 4, max: 52, step: 1, value: 30 },
            ]}
            results={[{ formula: "noShow", label: "Revenue tied up in no-shows per season", prefix: "€" }]}
            how="Bookings × value × rate × weeks."
            link={{ label: "Full calculator", href: "/tools/no-show-cost-calculator" }}
            source="blog"
          />
        ),
      }}
      closing={
        <Link href="/design-partners" className="block rounded-xl border border-white/10 bg-white/5 p-6 hover:border-white/30">
          <p className="text-xs text-white/70">Design Partner pilot</p>
          <p className="mt-2 text-lg font-semibold">Shape what we write about next.</p>
          <p className="mt-2 text-sm leading-6 text-white/70">Founder-led onboarding, regular feedback calls and early influence over the roadmap.</p>
          <p className="mt-4 text-sm font-semibold">Become a design partner →</p>
        </Link>
      }
    />
  );
}
