// Field Core Web Vitals → GA4 (MIGRATION-PLAN §8: per-template p75 INP/LCP/CLS
// baseline and regression watch). Pure helpers; the client hook lives in
// components/analytics/WebVitalsReporter.tsx.

export const REPORTED_METRICS = ["LCP", "CLS", "INP"] as const;
export type ReportedMetric = (typeof REPORTED_METRICS)[number];

export interface VitalInput {
  name: string;
  value: number;
  delta: number;
  id: string;
  rating?: string;
}

/** Template bucket the plan judges regressions by. */
export function pageTemplate(pathname: string): string {
  const path = pathname.replace(/\/+$/, "") || "/";
  if (path === "/") return "home";
  const [, first, second] = path.split("/");
  const sections: Record<string, string> = {
    solutions: "solution",
    platform: "platform",
    products: "product",
    blog: "blog",
  };
  const section = sections[first];
  if (!section) return "other";
  return second ? section : `${section}-index`;
}

export function isReportedMetric(name: string): name is ReportedMetric {
  return (REPORTED_METRICS as readonly string[]).includes(name);
}

/**
 * GA4 event params, following Google's web-vitals → GA4 recipe: `value` is an
 * integer (CLS scaled ×1000), `metric_id` groups deltas of one page view.
 */
export function webVitalParams(metric: VitalInput, pathname: string) {
  const scale = metric.name === "CLS" ? 1000 : 1;
  return {
    value: Math.round(metric.delta * scale),
    metric_id: metric.id,
    metric_value: metric.value,
    metric_delta: metric.delta,
    metric_rating: metric.rating ?? "unknown",
    page_template: pageTemplate(pathname),
    non_interaction: true,
  };
}
