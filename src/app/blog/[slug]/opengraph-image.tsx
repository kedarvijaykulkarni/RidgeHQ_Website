import { visibleBlogPosts } from "@/lib/config/blog";
import { CARD_SIZE, socialCard } from "@/lib/socialCard";

// Each article has its own card, with its title.
export const alt = "RidgeHQ article";
export const size = CARD_SIZE;
export const contentType = "image/png";

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = visibleBlogPosts.find((p) => p.slug === slug);
  return socialCard({ label: post?.pillar ?? "RidgeHQ Academy", title: post?.title ?? "Notes for people who run the day.", group: "blog" });
}
