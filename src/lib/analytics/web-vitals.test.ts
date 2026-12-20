import { isReportedMetric, pageTemplate, webVitalParams } from "./web-vitals";

describe("pageTemplate", () => {
  it.each([
    ["/", "home"],
    ["/solutions", "solution-index"],
    ["/solutions/dive-centers", "solution"],
    ["/solutions/ski-schools/morning-assignment", "solution"],
    ["/platform/", "platform-index"],
    ["/platform/payments", "platform"],
    ["/products/rental-app", "product"],
    ["/blog", "blog-index"],
    ["/blog/some-post", "blog"],
    ["/pricing", "other"],
  ])("%s → %s", (path, template) => {
    expect(pageTemplate(path)).toBe(template);
  });
});

describe("webVitalParams", () => {
  it("scales CLS ×1000 and rounds", () => {
    const p = webVitalParams({ name: "CLS", value: 0.12, delta: 0.0456, id: "v1", rating: "needs-improvement" }, "/");
    expect(p.value).toBe(46);
    expect(p.metric_value).toBe(0.12);
    expect(p.page_template).toBe("home");
    expect(p.non_interaction).toBe(true);
  });

  it("keeps ms metrics as integer delta", () => {
    const p = webVitalParams({ name: "INP", value: 184.4, delta: 184.4, id: "v2" }, "/platform/payments");
    expect(p).toMatchObject({ value: 184, metric_id: "v2", metric_rating: "unknown", page_template: "platform" });
  });
});

describe("isReportedMetric", () => {
  it("reports only LCP, CLS and INP", () => {
    expect(["LCP", "CLS", "INP", "FCP", "TTFB", "FID"].filter(isReportedMetric)).toEqual(["LCP", "CLS", "INP"]);
  });
});
