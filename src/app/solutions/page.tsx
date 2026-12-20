import { DesignPage } from "@/components/site/DesignPage";
import { ListBoard } from "@/components/widgets/Boards";
import { solutionPages } from "@/content/solutions";
import { solutionsHub } from "@/content/solutions/hub";
import { pageMeta } from "@/lib/config/seo";

export const metadata = pageMeta({ path: solutionsHub.path, ...solutionsHub.meta });

/** One morning, four kinds of business: what each one's plan holds. */
const hero = (
  <ListBoard
    id="same-morning"
    title="Sat 19 Dec, 09:00 · four demo businesses"
    meta="One platform, four different days"
    columns={["Business", "Next up", "It needs", "State"]}
    rows={[
      { id: "dive", tags: ["Water"], cells: ["Dive center", "2-Tank Morning", "Boat, tanks, medicals", { text: "10/12 booked", tone: "info" }] },
      { id: "kite", tags: ["Water"], cells: ["Kitesurf school", "Beginner Course · Day 2", "Wind under 18 kn", { text: "Over the limit", tone: "warning" }] },
      { id: "ski", tags: ["Snow"], cells: ["Ski school", "Kids Group · Level 2", "French-speaking instructor", { text: "Needs someone", tone: "warning" }] },
      { id: "bike", tags: ["Rental"], cells: ["Bike rental", "Full-day hire", "e-MTB, size M", { text: "Available", tone: "success" }] },
    ]}
    filters={["Water", "Snow", "Rental"]}
    filterLabel="Kind of business"
  />
);

export default function SolutionsPage() {
  return (
    <DesignPage
      content={solutionsHub}
      list={solutionPages.map((p) => ({ name: p.crumbs[p.crumbs.length - 1].label, href: p.path }))}
      visuals={{ hero }}
    />
  );
}
