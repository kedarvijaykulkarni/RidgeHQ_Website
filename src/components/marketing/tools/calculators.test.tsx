/** @jest-environment jsdom */
import { render } from "@testing-library/react";
import type { ComponentType } from "react";
import { AdminTimeCostCalculator } from "./AdminTimeCostCalculator";
import { BreakEvenCalculator } from "./BreakEvenCalculator";
import { CacLtvCalculator } from "./CacLtvCalculator";
import { CancellationCostCalculator } from "./CancellationCostCalculator";
import { CapacityUtilizationCalculator } from "./CapacityUtilizationCalculator";
import { InstructorUtilizationCalculator } from "./InstructorUtilizationCalculator";
import { NoShowCostCalculator } from "./NoShowCostCalculator";
import { ReadinessAssessment } from "./ReadinessAssessment";
import { RevenueLeakageCalculator } from "./RevenueLeakageCalculator";
import { RoiCalculator } from "./RoiCalculator";

/**
 * One computed-result snapshot per calculator (MIGRATION-PLAN Wave 5d):
 * the rendered text with default inputs - labels, defaults and every
 * computed figure. A restyle must leave these unchanged; only a deliberate
 * change to the math or copy should update them.
 */
const calculators: [string, ComponentType][] = [
  ["AdminTimeCostCalculator", AdminTimeCostCalculator],
  ["BreakEvenCalculator", BreakEvenCalculator],
  ["CacLtvCalculator", CacLtvCalculator],
  ["CancellationCostCalculator", CancellationCostCalculator],
  ["CapacityUtilizationCalculator", CapacityUtilizationCalculator],
  ["InstructorUtilizationCalculator", InstructorUtilizationCalculator],
  ["NoShowCostCalculator", NoShowCostCalculator],
  ["ReadinessAssessment", ReadinessAssessment],
  ["RevenueLeakageCalculator", RevenueLeakageCalculator],
  ["RoiCalculator", RoiCalculator],
];

describe.each(calculators)("%s", (_name, Calculator) => {
  it("renders the same default inputs and computed results", () => {
    const { container } = render(<Calculator />);
    const values = Array.from(container.querySelectorAll("input, select")).map(
      (el) => `${el.id || (el as HTMLInputElement).name}=${(el as HTMLInputElement).value}${(el as HTMLInputElement).type === "radio" || (el as HTMLInputElement).type === "checkbox" ? `:${(el as HTMLInputElement).checked}` : ""}`,
    );
    const text = (container.textContent ?? "").replace(/\s+/g, " ").trim();
    expect({ values, text }).toMatchSnapshot();
  });
});
