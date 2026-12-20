import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const CARD_SIZE = { width: 1200, height: 630 };

/** Page groups with their own picture when a link is shared. */
export const CARDS = {
  platform: { label: "Platform", title: "One system for the whole operating day." },
  solutions: { label: "Industries", title: "Built around how your activity runs." },
  products: { label: "Products", title: "Bookings, rentals and waivers on one plan." },
  pricing: { label: "Pricing", title: "Flat monthly plans. 0% commission on direct bookings." },
  compare: { label: "Comparisons", title: "What each tool does, and what it doesn't." },
  tools: { label: "Free tools and guides", title: "Put your own numbers on the problem." },
  company: { label: "RidgeHQ", title: "Software for activity businesses." },
  blog: { label: "RidgeHQ Academy", title: "Notes for people who run the day." },
} as const;
export type CardGroup = keyof typeof CARDS;

const PHOTO: Record<CardGroup, string> = { platform: "platform", solutions: "solutions", products: "products", pricing: "products", compare: "compare", tools: "tools", company: "company", blog: "blog" };

const dataUrl = async (path: string, type: string) => `data:${type};base64,${(await readFile(join(process.cwd(), path))).toString("base64")}`;

/** The shared design of every social card: words on the left, a photo on the right. */
export async function socialCard({ label, title, group }: { label: string; title: string; group: CardGroup }) {
  const [logo, photo] = await Promise.all([dataUrl("public/images/logo/ridgehq-logo-256x256.png", "image/png"), dataUrl(`src/assets/og/${PHOTO[group]}.jpg`, "image/jpeg")]);
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#08090b", color: "#ffffff" }}>
        <div
          style={{
            width: 740,
            height: "100%",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            padding: "64px 56px 60px 72px",
            backgroundImage: "radial-gradient(circle at 0% 100%, rgba(93, 63, 211, 0.45), rgba(8, 9, 11, 0) 60%)",
          }}
        >
          <div style={{ display: "flex", alignItems: "center" }}>
            <div style={{ display: "flex", background: "#ffffff", borderRadius: 14, padding: 8 }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={logo} width={48} height={48} alt="" />
            </div>
            <div style={{ marginLeft: 20, fontSize: 34 }}>RidgeHQ</div>
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 24, color: "#7cc4f5" }}>{label}</div>
            <div style={{ marginTop: 18, fontSize: title.length > 70 ? 46 : title.length > 45 ? 54 : 62, lineHeight: 1.12, letterSpacing: "-0.02em" }}>{title}</div>
          </div>
          <div style={{ fontSize: 24, color: "rgba(255, 255, 255, 0.7)" }}>www.ridgehq.app</div>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={photo} width={460} height={630} alt="" style={{ objectFit: "cover" }} />
      </div>
    ),
    CARD_SIZE,
  );
}
