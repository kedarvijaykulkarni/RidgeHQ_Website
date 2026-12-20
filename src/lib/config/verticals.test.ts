import { platformPages } from "../../content/platform";
import { solutionPages } from "../../content/solutions";
import { platformCapabilities } from "./platform";
import { verticals } from "./verticals";

describe("facts for /ai and the public API", () => {
  it("names exactly the industries that have a page", () => {
    expect(verticals.map((v) => `/solutions/${v.slug}`).sort()).toEqual(solutionPages.map((p) => p.path).sort());
  });

  it("names only capabilities that have a page", () => {
    const paths = platformPages.map((p) => p.path);
    for (const c of platformCapabilities) expect(paths).toContain(c.href);
  });
});
