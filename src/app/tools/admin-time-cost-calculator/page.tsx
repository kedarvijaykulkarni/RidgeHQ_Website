import { CalculatorPageShell } from "@/components/marketing/tools/CalculatorPageShell";
import { AdminTimeCostCalculator } from "@/components/marketing/tools/AdminTimeCostCalculator";
import { pageSeo } from "@/lib/config/seo";

export const metadata = {
  ...pageSeo("/tools/admin-time-cost-calculator"),
  title: "Admin Time Cost Calculator for Operators",
  description:
    "Free admin time cost calculator: estimate the annual cost of manually re-keying bookings, waivers, and schedules across separate tools.",
};

export default function AdminTimeCostCalculatorPage() {
  return (
    <CalculatorPageShell
      slug="admin-time-cost-calculator"
      title="Admin Time Cost Calculator"
      intro="When a booking widget, a spreadsheet, and a schedule don’t talk to each other, someone becomes the API between them — retyping the same booking two or three times. Estimate what that time is actually worth."
      calculator={<AdminTimeCostCalculator />}
      whyHeading="What counts as this time"
      whyBody={
        <>
          <p>
            Typical examples: copying an online booking onto a whiteboard or manifest, checking gear
            sizing from a separate spreadsheet, chasing a waiver by email, or reconciling the day&rsquo;s
            takings across a booking widget and a card reader that don&rsquo;t share a ledger.
          </p>
          <p>
            This estimate is only as accurate as the hours and hourly cost you enter — it isn&rsquo;t a
            measured result, and it isn&rsquo;t a claim about how much time RidgeHQ specifically will
            save your operation.
          </p>
        </>
      }
      ctaHeadline="See how RidgeHQ connects the operation"
      ctaDescription="A booking on RidgeHQ updates the schedule, staff, gear, and reporting from the same record — nothing to re-key."
      ctaSecondaryText="Explore the Platform"
      ctaSecondaryHref="/platform"
    />
  );
}
