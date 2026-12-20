import { cardFor, pageMeta } from "./seo";

describe("social images", () => {
  it.each([
    ["/pricing", "pricing"],
    ["/solutions/ski-schools/no-shows", "solutions"],
    ["/ai-copilot", "platform"],
    ["/use-cases/instructor-scheduling", "tools"],
    ["/about", "company"],
    ["/blog", "blog"],
  ])("%s shares the %s card", (path, group) => {
    expect(cardFor(path)).toBe(group);
    expect(pageMeta({ path, title: "T", description: "D" }).openGraph).toMatchObject({ images: [{ url: `/og/${group}`, width: 1200, height: 630 }] });
  });

  it.each(["/", "/blog/some-article"])("%s keeps its own image file", (path) => {
    expect(cardFor(path)).toBeUndefined();
    expect(pageMeta({ path, title: "T", description: "D" }).openGraph).not.toHaveProperty("images");
  });
});
