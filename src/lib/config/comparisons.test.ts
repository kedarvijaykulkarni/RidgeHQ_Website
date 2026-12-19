import { comparisons, comparisonsForVertical } from "./comparisons";
import { verticals } from "./verticals";

const vendors = comparisons.filter((c) => c.vendor);

describe("named vendor comparisons", () => {
  it("names only the three products the owner approved", () => {
    expect(vendors.map((c) => c.slug)).toEqual(["dive-shop-360", "sailia", "viking-bookings"]);
  });

  it.each(vendors.map((c) => [c.slug, c] as const))("%s has dated https sources and real verticals", (_slug, c) => {
    const { sources, checkedOn, relevantVerticalSlugs } = c.vendor!;
    expect(sources.length).toBeGreaterThan(0);
    for (const s of sources) expect(s.url).toMatch(/^https:\/\//);
    expect(checkedOn).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    expect(c.lastUpdated >= checkedOn).toBe(true);
    const known = verticals.map((v) => v.slug);
    for (const v of relevantVerticalSlugs) expect(known).toContain(v);
  });

  it("links each vendor from exactly the verticals it serves", () => {
    const linked = Object.fromEntries(
      verticals
        .map((v) => [v.slug, comparisonsForVertical(v.slug).filter((c) => c.vendor).map((c) => c.slug)] as const)
        .filter(([, slugs]) => slugs.length > 0),
    );
    expect(linked).toEqual({
      "dive-centers": ["dive-shop-360"],
      "surf-schools": ["viking-bookings"],
      "kitesurf-schools": ["viking-bookings"],
      "sailing-schools": ["sailia"],
      "windsurf-schools": ["viking-bookings"],
    });
  });
});
