/**
 * The public monthly plans, shown on /pricing and reused by the Offer
 * JSON-LD, product-knowledge.ts (the /ai page and public API) and the
 * commission calculator.
 *
 * Prices: RidgeHQAPP DECISIONS.md #165/#166; the owner approved publishing
 * them here on 2026-12-19. brain-facts.test.ts checks them against the pinned
 * fact export. Plan contents follow the app's entitlements.py and the Brain's
 * pricing.md §3.
 *
 * Deliberately not listed, because no approved website fact backs them yet:
 * AI action allowances and overage prices, numeric plan limits, Starter and
 * Grow support terms, the annual price, multi-location support (the app has
 * no locations model) and SMS (not included in any plan).
 */
export type PlanId = "starter" | "grow" | "scale";

export interface Plan {
  id: PlanId;
  name: string;
  /** EUR per month. */
  monthlyPrice: number;
  audience: string;
  highlights: string[];
  recommended?: boolean;
}

export const PLAN_CURRENCY = "EUR";

export const plans: Plan[] = [
  {
    id: "starter",
    name: "Starter",
    monthlyPrice: 49,
    audience: "Single instructors and small operators",
    highlights: [
      "Event Planner and core scheduling",
      "Online booking widget on your site",
      "Basic POS",
      "Basic digital waivers",
    ],
  },
  {
    id: "grow",
    name: "Grow",
    monthlyPrice: 89,
    audience: "Growing schools with staff and gear",
    recommended: true,
    highlights: [
      "Everything in Starter, with full POS",
      "Staff workflows, gear inventory and reports",
      "Accommodation",
      "Waivers with conditional questions",
      "AI Copilot, plus Claude and ChatGPT over MCP",
    ],
  },
  {
    id: "scale",
    name: "Scale",
    monthlyPrice: 149,
    audience: "Larger operators who sell through partners",
    highlights: [
      "Everything in Grow",
      "Partners and resellers with commission",
      "Custom branding",
      "Priority support: a response by the next business day",
      "Two team training sessions a year",
    ],
  },
];

/** A cell is included (true), not included (false) or a short description. */
export type PlanCell = boolean | string;

export interface PlanFeatureGroup {
  group: string;
  rows: { feature: string; cells: Record<PlanId, PlanCell> }[];
}

const row = (feature: string, starter: PlanCell, grow: PlanCell, scale: PlanCell) => ({
  feature,
  cells: { starter, grow, scale },
});

export const planFeatureGroups: PlanFeatureGroup[] = [
  {
    group: "Run the day",
    rows: [
      row("Event Planner and scheduling", true, true, true),
      row("Online booking widget", true, true, true),
      row("POS", "Basic", "Full", "Full"),
      row("Digital waivers", "Basic", "With conditional questions", "With conditional questions"),
      row("Staff workflows and roles", false, true, true),
      row("Gear inventory and rentals", false, true, true),
      row("Accommodation", false, true, true),
    ],
  },
  {
    group: "Grow the business",
    rows: [
      row("Reports", false, true, true),
      row("Partners and resellers", false, false, true),
      row("Custom branding", false, false, true),
      row("Platform commission on direct bookings", "0%", "0%", "0%"),
    ],
  },
  {
    group: "AI",
    rows: [
      row("AI Copilot", false, true, true),
      row("Claude and ChatGPT over MCP", false, true, true),
    ],
  },
];

/** Design Partner pilot: separate from the plans above (DECISIONS.md #166). */
export const designPartnerPilot = { monthlyPrice: 49, days: 90, thenMonthlyPrice: 89 };

/** One-time services approved for the website; invoiced by hand. */
export const oneTimeServices = [
  {
    name: "Founder Setup",
    price: 750,
    includes:
      "Full configuration, data migration from your current system, the booking widget embedded, two training sessions and a 30-day check-in.",
  },
  {
    name: "Migration Only",
    price: 450,
    includes: "Import from another platform or spreadsheets, with field mapping and validation.",
  },
];

export const formatEur = (amount: number) =>
  `${amount < 0 ? "−" : ""}€${Math.abs(Math.round(amount)).toLocaleString("en-US")}`;

/** "Starter €49, Grow €89 and Scale €149 a month", for prose surfaces. */
export const planPriceSummary = `${plans
  .map((p) => `${p.name} ${formatEur(p.monthlyPrice)}`)
  .join(", ")
  .replace(/, ([^,]*)$/, " and $1")} a month`;
