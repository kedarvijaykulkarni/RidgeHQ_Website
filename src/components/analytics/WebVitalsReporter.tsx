"use client";

import { useEffect, useRef } from "react";
import { useReportWebVitals } from "next/web-vitals";
import { event } from "@/lib/analytics/google-analytics";
import { isReportedMetric, webVitalParams } from "@/lib/analytics/web-vitals";

// Sends LCP, CLS and INP to GA4 as events named after the metric. `event()` is
// a no-op outside production, on localhost, or when GA is not configured.
//
// Web Vitals are measured per document load, and LCP/CLS/INP often report only
// when the tab is hidden, possibly after client-side navigations. The root
// layout mounts once per document, so the template is taken from the path at
// mount (the landing page the metrics describe), not the path at report time.
// A browser that measures soft navigations names the page in `navigationURL`.
function measuredPath(metric: object): string | null {
  const url = "navigationURL" in metric ? metric.navigationURL : null;
  try {
    return typeof url === "string" ? new URL(url, window.location.origin).pathname : null;
  } catch {
    return null;
  }
}

export function WebVitalsReporter() {
  const landingPath = useRef<string | null>(null);

  useEffect(() => {
    if (landingPath.current === null) landingPath.current = window.location.pathname;
  }, []);

  useReportWebVitals((metric) => {
    if (!isReportedMetric(metric.name)) return;
    event(metric.name, webVitalParams(metric, measuredPath(metric) ?? landingPath.current ?? window.location.pathname));
  });
  return null;
}
