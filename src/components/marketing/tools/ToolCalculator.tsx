"use client";

import dynamic from "next/dynamic";
import type { ComponentType } from "react";

// One chunk per calculator, so a page only loads its own.
const CALCULATORS: Record<string, ComponentType> = {
  "no-show-cost-calculator": dynamic(() => import("./NoShowCostCalculator").then((m) => m.NoShowCostCalculator)),
  "admin-time-cost-calculator": dynamic(() => import("./AdminTimeCostCalculator").then((m) => m.AdminTimeCostCalculator)),
  "cancellation-cost-calculator": dynamic(() => import("./CancellationCostCalculator").then((m) => m.CancellationCostCalculator)),
  "revenue-leakage-calculator": dynamic(() => import("./RevenueLeakageCalculator").then((m) => m.RevenueLeakageCalculator)),
  "break-even-calculator": dynamic(() => import("./BreakEvenCalculator").then((m) => m.BreakEvenCalculator)),
  "roi-calculator": dynamic(() => import("./RoiCalculator").then((m) => m.RoiCalculator)),
  "cac-ltv-calculator": dynamic(() => import("./CacLtvCalculator").then((m) => m.CacLtvCalculator)),
  "instructor-utilization-calculator": dynamic(() => import("./InstructorUtilizationCalculator").then((m) => m.InstructorUtilizationCalculator)),
  "capacity-utilization-calculator": dynamic(() => import("./CapacityUtilizationCalculator").then((m) => m.CapacityUtilizationCalculator)),
  "spreadsheet-readiness-assessment": dynamic(() => import("./ReadinessAssessment").then((m) => m.ReadinessAssessment)),
};

export function ToolCalculator({ slug }: { slug: string }) {
  const Calculator = CALCULATORS[slug];
  return Calculator ? <Calculator /> : null;
}
