import { MetadataRoute } from 'next'
import { verticals } from '@/lib/config/verticals'
import { products } from '@/lib/config/products'
import { platformCapabilities } from '@/lib/config/platform'
import { visibleBlogPosts } from '@/lib/config/blog'
import { useCases } from '@/lib/config/use-cases'
import { comparisons } from '@/lib/config/comparisons'
import { caseStudies } from '@/lib/config/case-studies'
import { siteUrl } from '@/lib/config/site'
import { homeVideo, youtubeEmbedUrl, youtubeThumbnailUrl, type YouTubeVideo } from '@/lib/config/videos'

/** Video sitemap entry — mirrors the page's player and VideoObject JSON-LD. */
const videoEntry = (video: YouTubeVideo) => ({
  title: video.title,
  description: video.description,
  thumbnail_loc: youtubeThumbnailUrl(video),
  player_loc: youtubeEmbedUrl(video),
  duration: video.durationSeconds,
  publication_date: video.uploadDate,
  family_friendly: 'yes' as const,
})

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteUrl

  // `lastModified` reflects the last commit that actually touched each
  // route's content (a static page's file, or the config entry's own
  // `lastUpdated` field) — never `new Date()` at build time, which would
  // make every `<lastmod>` change on every crawl and teach Google to ignore it.

  const staticRoutes = (
    [
      ['', '2026-12-19'],
      ['/platform', '2026-12-15'],
      ['/products', '2026-10-06'],
      ['/ai-copilot', '2026-12-15'],
      ['/ai', '2026-12-19'],
      ['/docs', '2026-12-15'],
      ['/tools', '2026-10-05'],
      ['/tools/no-show-cost-calculator', '2026-12-15'],
      ['/tools/admin-time-cost-calculator', '2026-12-15'],
      ['/tools/cancellation-cost-calculator', '2026-12-15'],
      ['/tools/revenue-leakage-calculator', '2026-12-15'],
      ['/tools/break-even-calculator', '2026-10-05'],
      ['/tools/roi-calculator', '2026-10-05'],
      ['/tools/cac-ltv-calculator', '2026-10-05'],
      ['/tools/instructor-utilization-calculator', '2026-10-05'],
      ['/tools/capacity-utilization-calculator', '2026-12-15'],
      ['/tools/spreadsheet-readiness-assessment', '2026-10-05'],
      ['/use-cases', '2026-12-15'],
      ['/compare', '2026-12-19'],
      ['/integrations', '2026-12-15'],
      ['/pricing', '2026-12-19'],
      ['/solutions', '2026-10-06'],
      ['/blog', '2026-12-15'],
      ['/contact', '2026-12-15'],
      ['/book-demo', '2026-12-19'],
      ['/design-partners', '2026-12-19'],
      ['/referral', '2026-12-19'],
      ['/about', '2026-10-06'],
      ['/press', '2026-12-19'],
      ['/security', '2026-12-15'],
      ['/privacy', '2026-12-15'],
      ['/terms', '2026-10-06'],
    ] as const
  ).map(([route, lastModified]) => ({
    url: `${baseUrl}${route}`,
    lastModified,
    changeFrequency: 'weekly' as const,
    priority: route === '' ? 1 : 0.8,
    // Video sitemap entry for the home page's embedded demo — same record as
    // its VideoObject JSON-LD, so Search Console sees one consistent video.
    ...(route === ''
      ? {
          videos: [videoEntry(homeVideo)],
        }
      : {}),
  }))

  const solutionRoutes = verticals.map((v) => ({
    url: `${baseUrl}/solutions/${v.slug}`,
    lastModified: v.lastUpdated,
    changeFrequency: 'weekly' as const,
    priority: 0.9,
  }))

  // Ski-school playbook chapters (Wave 4b): static pages under /solutions/ski-schools.
  const skiPlaybookRoutes = ['playbook', 'multi-channel-sales', 'morning-assignment', 'no-shows', 'ai-ready'].map((topic) => ({
    url: `${baseUrl}/solutions/ski-schools/${topic}`,
    lastModified: '2026-12-19',
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }))

  const productRoutes = products.map((p) => ({
    url: `${baseUrl}/products/${p.slug}`,
    lastModified: p.lastUpdated,
    changeFrequency: 'weekly' as const,
    priority: 0.9,
  }))

  const platformRoutes = platformCapabilities.map((c) => ({
    url: `${baseUrl}/platform/${c.slug}`,
    lastModified: c.lastUpdated,
    changeFrequency: 'weekly' as const,
    priority: 0.8,
  }))

  const blogRoutes = visibleBlogPosts.map((p) => ({
    url: `${baseUrl}/blog/${p.slug}`,
    lastModified: p.updatedAt ?? p.publishedAt,
    changeFrequency: 'monthly' as const,
    priority: 0.6,
    // Same record as the post's player and VideoObject JSON-LD.
    ...(p.video
      ? {
          videos: [videoEntry(p.video)],
        }
      : {}),
  }))

  const useCaseRoutes = useCases.map((u) => ({
    url: `${baseUrl}/use-cases/${u.slug}`,
    lastModified: u.lastUpdated,
    changeFrequency: 'weekly' as const,
    priority: 0.8,
  }))

  const comparisonRoutes = comparisons.map((c) => ({
    url: `${baseUrl}/compare/${c.slug}`,
    lastModified: c.lastUpdated,
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }))

  // /case-studies is noindex while caseStudies is empty (see its page.tsx) —
  // kept out of the sitemap the same way /thank-you is, and included
  // automatically the moment a real entry is added, no further code change.
  const caseStudyRoutes =
    caseStudies.length > 0
      ? [
          { url: `${baseUrl}/case-studies`, changeFrequency: 'weekly' as const, priority: 0.7 },
          ...caseStudies.map((cs) => ({
            url: `${baseUrl}/case-studies/${cs.slug}`,
            changeFrequency: 'monthly' as const,
            priority: 0.7,
          })),
        ]
      : []

  return [
    ...staticRoutes,
    ...solutionRoutes,
    ...skiPlaybookRoutes,
    ...productRoutes,
    ...platformRoutes,
    ...blogRoutes,
    ...useCaseRoutes,
    ...comparisonRoutes,
    ...caseStudyRoutes,
  ]
}
