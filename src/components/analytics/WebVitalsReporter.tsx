"use client";

import { useReportWebVitals } from "next/web-vitals";
import { event } from "@/lib/analytics/google-analytics";
import { isReportedMetric, webVitalParams } from "@/lib/analytics/web-vitals";

// Sends LCP, CLS and INP to GA4 as events named after the metric. `event()` is
// a no-op outside production, on localhost, or when GA is not configured.
export function WebVitalsReporter() {
  useReportWebVitals((metric) => {
    if (!isReportedMetric(metric.name)) return;
    event(metric.name, webVitalParams(metric, window.location.pathname));
  });
  return null;
}
