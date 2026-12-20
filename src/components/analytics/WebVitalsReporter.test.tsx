/** @jest-environment jsdom */
import { render } from "@testing-library/react";

type Cb = (m: { name: string; value: number; delta: number; id: string; rating?: string; navigationURL?: string }) => void;
let reported: Cb | undefined;

jest.mock("next/web-vitals", () => ({
  useReportWebVitals: (cb: Cb) => {
    reported = cb;
  },
}));

const event = jest.fn();
jest.mock("../../lib/analytics/google-analytics", () => ({
  event: (...args: unknown[]) => event(...args),
}));

import { WebVitalsReporter } from "./WebVitalsReporter";

beforeEach(() => {
  event.mockClear();
  reported = undefined;
  window.history.replaceState(null, "", "/solutions/dive-centers");
});

it("attributes a late report to the landing page's template, not the current one", () => {
  render(<WebVitalsReporter />);
  // Client-side navigation before the tab is hidden and the metric reports.
  window.history.pushState(null, "", "/blog/some-post");
  reported!({ name: "INP", value: 240, delta: 240, id: "v1", rating: "poor" });

  expect(event).toHaveBeenCalledTimes(1);
  expect(event).toHaveBeenCalledWith("INP", expect.objectContaining({ page_template: "solution", value: 240 }));
});

it("uses the page a soft navigation metric names", () => {
  render(<WebVitalsReporter />);
  reported!({ name: "LCP", value: 900, delta: 900, id: "v4", navigationURL: "http://localhost/blog/some-post" });
  expect(event).toHaveBeenCalledWith("LCP", expect.objectContaining({ page_template: "blog" }));
});

it("ignores metrics other than LCP, CLS and INP", () => {
  render(<WebVitalsReporter />);
  reported!({ name: "TTFB", value: 80, delta: 80, id: "v2" });
  reported!({ name: "FCP", value: 900, delta: 900, id: "v3" });
  expect(event).not.toHaveBeenCalled();
});
