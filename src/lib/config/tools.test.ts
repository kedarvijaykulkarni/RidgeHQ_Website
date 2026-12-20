import { toolPages, toolSlug } from "../../content/tools";
import { tools } from "./tools";
import { verticals } from "./verticals";

describe("tools config", () => {
  it("lists exactly the calculators that have a page", () => {
    expect(tools.map((t) => t.slug).sort()).toEqual(toolPages.map(toolSlug).sort());
  });

  it("only relates tools to verticals that exist", () => {
    const slugs = verticals.map((v) => v.slug);
    for (const tool of tools) {
      for (const slug of tool.relatedVerticalSlugs) expect(slugs).toContain(slug);
    }
  });

  it("gives every vertical at least two calculators to link to", () => {
    for (const v of verticals) {
      const count = tools.filter((t) => t.relatedVerticalSlugs.includes(v.slug)).length;
      expect([v.slug, count >= 2]).toEqual([v.slug, true]);
    }
  });
});
