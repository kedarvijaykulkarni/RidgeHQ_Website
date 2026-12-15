import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { visibleBlogPosts } from "@/lib/config/blog";

// Per-post social card: the post's own title on the site-wide card design, so
// each post has a distinct og:image and Article `image` instead of all sharing
// the site card.
export const alt = "RidgeHQ blog post";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const logoSrc = await readFile(
  join(process.cwd(), "public/images/logo/ridgehq-logo-512x512.png"),
).then((buf) => `data:image/png;base64,${buf.toString("base64")}`);

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = visibleBlogPosts.find((p) => p.slug === slug);
  const title = post?.title ?? "RidgeHQ Blog";

  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#0B0F1A",
          padding: "72px 80px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={logoSrc} width={72} height={72} alt="" />
          <div style={{ marginLeft: 24, fontSize: 36, fontWeight: 700, color: "#F8FAFC" }}>
            RidgeHQ Blog
          </div>
        </div>
        <div
          style={{
            fontSize: title.length > 70 ? 54 : 64,
            fontWeight: 700,
            color: "#F8FAFC",
            lineHeight: 1.15,
            maxWidth: 1040,
          }}
        >
          {title}
        </div>
        <div style={{ fontSize: 28, color: "#94A3B8" }}>
          {post ? `${post.pillar} · ${post.readingTime}` : "The Activity Business OS"}
        </div>
      </div>
    ),
    { ...size },
  );
}
