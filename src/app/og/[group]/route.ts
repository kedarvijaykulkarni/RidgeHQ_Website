import { CARDS, socialCard, type CardGroup } from "@/lib/socialCard";

// One picture per page group, built once; og:image points here (see cardFor in seo.ts).
export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(CARDS).map((group) => ({ group }));
}

export async function GET(_: Request, { params }: { params: Promise<{ group: string }> }) {
  const group = (await params).group as CardGroup;
  return socialCard({ ...CARDS[group], group });
}
