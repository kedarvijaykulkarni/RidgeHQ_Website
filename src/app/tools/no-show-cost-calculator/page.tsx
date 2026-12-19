import { CalculatorPageShell } from "@/components/marketing/tools/CalculatorPageShell";
import { NoShowCostCalculator } from "@/components/marketing/tools/NoShowCostCalculator";
import { pageSeo } from "@/lib/config/seo";

export const metadata = {
  ...pageSeo("/tools/no-show-cost-calculator"),
  title: "No-Show Cost Calculator for Activity Operators",
  description:
    "Free no-show cost calculator: estimate what no-shows cost your activity business per year, from your own booking volume and no-show rate.",
};

export default function NoShowCostCalculatorPage() {
  return (
    <CalculatorPageShell
      slug="no-show-cost-calculator"
      title="No-Show Cost Calculator"
      intro="A booking that no-shows still held a seat, a slot, an instructor, or a boat spot that someone else could have taken. Enter your own numbers below to see what that adds up to over a year."
      calculator={<NoShowCostCalculator />}
      whyHeading="Why this happens"
      whyBody={
        <>
          <p>
            No-shows are more common when there is friction between booking and arrival — no deposit,
            no reminder, or a booking that lives in a system your team never actually looks at day to
            day. Reducing the rate usually comes from tightening whichever of those is weakest for
            your operation, not from a single fix.
          </p>
          <p>
            RidgeHQ doesn&rsquo;t claim a specific reduction in no-shows for your business — the
            calculator above only estimates the cost of the problem as it stands today.
          </p>
        </>
      }
      ctaHeadline="See how RidgeHQ handles bookings and reminders"
      ctaDescription="Confirmation emails and deposits are part of every booking on RidgeHQ, not a separate step."
      ctaSecondaryText="Explore Bookings & POS"
      ctaSecondaryHref="/platform/bookings-pos"
    />
  );
}
