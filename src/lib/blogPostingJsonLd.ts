import type { BlogPost } from "@/lib/config/blog";
import { siteUrl } from "@/lib/config/site";

/** An article. The company is the author, because posts are signed "RidgeHQ Team". */
export function blogPostingJsonLd(post: BlogPost) {
  const url = `${siteUrl}/blog/${post.slug}`;
  const org = { "@id": `${siteUrl}/#organization` };
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${url}#article`,
    headline: post.title,
    description: post.excerpt,
    image: `${url}/opengraph-image`,
    url,
    mainEntityOfPage: { "@id": `${url}#webpage` },
    datePublished: post.publishedAt,
    dateModified: post.updatedAt ?? post.publishedAt,
    articleSection: post.pillar,
    wordCount: post.content.split(/\s+/).length,
    inLanguage: "en",
    author: org,
    publisher: org,
  };
}
