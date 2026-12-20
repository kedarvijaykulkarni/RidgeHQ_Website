/**
 * Comparison-page content (Phase 15 of the AI-discoverability initiative).
 *
 * Two kinds of page live here:
 * - category comparisons (commission platforms, spreadsheets), which name no
 *   product and come from the Brain's competitors.md;
 * - the three vendor comparisons the owner approved by name on 2026-12-19
 *   (decision D1): Dive Shop 360, Sailia and Viking Bookings. Don't name any
 *   other competitor without a new owner decision.
 *
 * Every vendor cell states only what that vendor's own public pages said on
 * `vendor.checkedOn`, and those pages are listed in `vendor.sources`. Say "Not
 * mentioned on the pages we read" rather than "doesn't have". Re-read the
 * sources before changing a cell, then move `checkedOn` and `lastUpdated`.
 *
 * Every row must be honest about RidgeHQ's own limitations too (Phase 15
 * rule): state what the category does well, not just where RidgeHQ wins.
 */
export interface ComparisonRow {
  dimension: string;
  category: string; // how the compared category typically works
  ridgehq: string; // how RidgeHQ works
  /** RidgeHQ lacks this, or has only part of it. Shown and filterable in the table. */
  gap?: true;
}

export interface ComparisonVendor {
  name: string;
  /** ISO date the vendor's public pages were last read. */
  checkedOn: string;
  sources: { title: string; url: string }[];
  /** /solutions pages that link to this comparison. */
  relevantVerticalSlugs: string[];
  /**
   * The vendor's published pay-as-you-go percentage, used as the calculator's
   * starting value, and the other published options it leaves out.
   */
  percentFee?: { rate: number; /** Bookings a month the calculator opens with, inside the tier of this rate. */ bookings?: number; otherOptions: string };
}

export interface Comparison {
  slug: string;
  title: string;
  /** Search title, at most 50 characters; " | RidgeHQ" is added. */
  metaTitle: string;
  /** Short label for the compared category, used as a table column header. */
  categoryLabel: string;
  heroHeadline: string;
  heroTagline: string;
  /** Meta description (the heroTagline is too long for search results). Keep within 160 characters. */
  metaDescription: string;
  lastUpdated: string; // ISO date — comparison content ages, date it
  categoryStrengths: string; // honest: what this category does well
  ridgehqLimitations: string; // honest: where RidgeHQ currently falls short
  rows: ComparisonRow[];
  whoShouldChooseCategory: string;
  whoShouldChooseRidgeHq: string;
  /** Optional link to a relevant /tools/[slug] calculator, rendered as a real link on the page. */
  relatedToolSlug?: string;
  relatedToolTitle?: string;
  /** Set on the pages that compare with one named product. */
  vendor?: ComparisonVendor;
}

export const comparisons: Comparison[] = [
  {
    slug: "commission-based-booking-platforms",
    metaTitle: "Commission-Based Booking Platforms vs. a Flat Fee",
    title: "RidgeHQ vs. Commission-Based Booking Platforms",
    categoryLabel: "Commission-based platforms",
    heroHeadline: "A flat plan or a share of every booking?",
    heroTagline:
      "Commission-based booking platforms charge in different ways: some take a percentage of each booking, some a flat monthly fee, and a few charge 0% on direct bookings too. So price alone won't settle it. Look at what happens after the booking: in RidgeHQ, the schedule, staff and gear work from that same order.",
    metaDescription:
      "RidgeHQ vs. commission-based booking platforms: a flat subscription with 0% commission on direct bookings, and an AI copilot built into scheduling.",
    lastUpdated: "2026-12-20",
    categoryStrengths:
      "Commission-based platforms are genuinely easier to start with: no upfront subscription cost in many cases, and often broader out-of-the-box marketplace/OTA distribution than a smaller, newer platform can offer. For a low-volume or seasonal operation, a low-fixed-cost model can be the cheaper option in absolute terms.",
    ridgehqLimitations:
      "RidgeHQ has no live OTA or marketplace connectors yet: they are in early access, so you would enter those bookings yourself. It also has fewer payment options, so ask us which provider is live for your country. If broad third-party marketplace distribution is your primary channel today, that gap is real and worth weighing.",
    rows: [
      {
        dimension: "Pricing model",
        category: "Varies widely: some take a percentage of each booking, others charge a flat monthly fee, and some do both.",
        ridgehq: "Flat monthly subscription, 0% platform commission on direct website bookings.",
      },
      {
        dimension: "Cost at higher booking volume",
        category: "Where a commission applies, cost scales with revenue: the more you sell, the more the platform earns. Flat-fee competitors in this category don't have this effect.",
        ridgehq: "Cost stays flat regardless of booking volume. Your growth doesn't increase what you pay the platform.",
      },
      {
        dimension: "OTA / marketplace distribution",
        gap: true,
        category: "Often broad, established third-party marketplace integrations out of the box.",
        ridgehq: "No live OTA connectors yet. Staff enter those bookings by hand, a real gap for operators relying heavily on marketplace channels.",
      },
      {
        dimension: "Payment processing",
        gap: true,
        category: "Varies by platform; several support multiple gateways.",
        ridgehq: "Fewer options today. Ask us which provider is live for your country and currency.",
      },
      {
        dimension: "Getting started",
        gap: true,
        category: "Often no upfront subscription, which suits low-volume and seasonal operations.",
        ridgehq: "A monthly subscription, and a setup that starts with a demo.",
      },
    ],
    whoShouldChooseCategory:
      "An operator who sells primarily through third-party marketplaces/OTAs, has low or highly seasonal direct-booking volume, or needs broad payment-gateway options today.",
    whoShouldChooseRidgeHq:
      "An operator with meaningful and growing direct-booking volume, for whom a percentage-of-revenue fee compounds into real money, and who values a predictable, flat cost regardless of a strong month.",
  },
  {
    slug: "spreadsheets-and-manual-tools",
    metaTitle: "Spreadsheets, WhatsApp, and Paper vs. Software",
    title: "RidgeHQ vs. Spreadsheets, WhatsApp, and Paper",
    categoryLabel: "Spreadsheets / manual tools",
    heroHeadline: "A spreadsheet, a group chat and a whiteboard, or one plan for the day?",
    heroTagline:
      "Most activity businesses aren't leaving another booking platform. They run on a booking widget, a spreadsheet, a group chat and a whiteboard, each updated by hand. This page is about that gap, and about when it's small enough to live with.",
    metaDescription:
      "Booking software vs. spreadsheets, WhatsApp, and paper: where updating by hand breaks down, when it's still enough, and what connecting it changes.",
    lastUpdated: "2026-12-20",
    categoryStrengths:
      "Spreadsheets and chat tools are free, familiar, and infinitely flexible: there's no subscription, no learning curve past what your team already knows, and no risk of a vendor going away. For a very small, low-volume operation, this can genuinely be enough.",
    ridgehqLimitations:
      "RidgeHQ requires a subscription and some setup time that a spreadsheet doesn't. If your booking volume is low enough that reconciling a spreadsheet by hand takes a few minutes a week rather than hours, the switch may not be worth it yet. Check your own numbers with the Admin Time Cost Calculator rather than assume.",
    rows: [
      {
        dimension: "Setup cost",
        gap: true,
        category: "None, usually already in place.",
        ridgehq: "A subscription and initial setup, offset by removed manual admin time (see the Admin Time Cost Calculator).",
      },
      {
        dimension: "Keeping bookings, staff, and gear in sync",
        category: "Manual: someone re-types or reconciles between tools.",
        ridgehq: "One record: a booking updates the schedule and the gear plan. You assign the staff, and overlaps are refused.",
      },
      {
        dimension: "Risk of double-booking or gear conflicts",
        category: "Depends entirely on the person reconciling catching the conflict.",
        ridgehq: "Checked against session capacity and unit-level rental availability at booking time.",
      },
      {
        dimension: "Reporting",
        category: "Manual, built by hand from scattered records.",
        ridgehq: "Generated from the same live operational data.",
      },
    ],
    whoShouldChooseCategory:
      "A very low-volume, single-operator business where manual reconciliation genuinely takes minutes, not hours, each week.",
    whoShouldChooseRidgeHq:
      "An operator spending real, recurring staff time reconciling bookings, schedules, and gear across separate tools. Quantify it first with the Admin Time Cost Calculator.",
    relatedToolSlug: "admin-time-cost-calculator",
    relatedToolTitle: "Admin Time Cost Calculator",
  },
  {
    slug: "dive-shop-360",
    metaTitle: "RidgeHQ vs. Dive Shop 360 for Dive Centers",
    title: "RidgeHQ vs. Dive Shop 360",
    categoryLabel: "Dive Shop 360",
    heroHeadline: "RidgeHQ vs. Dive Shop 360: the shop counter or the dive day?",
    heroTagline:
      "Dive Shop 360 is a point-of-sale and e-commerce system built for dive shops. RidgeHQ is built around the day itself: sessions, boats, instructors, gear by size, and conditions. Which one fits depends on where your work is.",
    metaDescription:
      "RidgeHQ vs. Dive Shop 360: prices, retail, certifications, scheduling and gear side by side, with dated sources and who should choose which.",
    lastUpdated: "2026-12-20",
    vendor: {
      name: "Dive Shop 360",
      checkedOn: "2026-12-19",
      relevantVerticalSlugs: ["dive-centers"],
      sources: [
        { title: "Plans & Pricing for Dive Shops", url: "https://diveshop360.com/pricing" },
        { title: "Dive Shop Point of Sale Software", url: "https://diveshop360.com/features" },
        { title: "Dive Store POS and E-Commerce Solution", url: "https://diveshop360.com/" },
        {
          title: "PADI Certification Integrated into Dive Shop 360 (6 March 2025)",
          url: "https://diveshop360.com/blog/padi-certification-integrated-into-dive-shop-360",
        },
      ],
    },
    categoryStrengths:
      "Retail is its strong point: vendor product catalogs, purchasing and receiving, service and repair tracking, and a native e-commerce website. It also lists PADI, SSI and SDI/TDI certification tracking and QuickBooks Online, which RidgeHQ doesn't have today.",
    ridgehqLimitations:
      "RidgeHQ has no PADI or SSI integration and no accounting export; both are planned, not built. It has no vendor product catalogs, and its shop tools are simpler than a retail-first system. If agency certification or a large retail stock runs your business, that gap matters.",
    rows: [
      {
        dimension: "Published price",
        category: "Startup is shown at $149 a month, beside $199 on the homepage. Core and Plus show no price.",
        ridgehq: "Starter €49, Grow €89 and Scale €149 a month, billed monthly.",
      },
      {
        dimension: "Retail and e-commerce",
        gap: true,
        category: "Point of sale on every plan, with vendor product catalogs. A native e-commerce website comes with Core.",
        ridgehq: "Front-desk POS for activities, rentals and shop items. No vendor catalogs or full online store.",
      },
      {
        dimension: "Certification agencies",
        gap: true,
        category: "Lists PADI, SSI and SDI/TDI certification tracking on Core, and describes assigning PADI eLearning codes to students.",
        ridgehq: "Course completions are recorded on the customer's profile. PADI and SSI integrations are planned, not built.",
      },
      {
        dimension: "Scheduling the day",
        category: "Describes a calendar for courses and capacities, waitlists, and trip management.",
        ridgehq: "A weekly planner by activity, staff or trip. Overlapping instructor assignments are refused when you make them.",
      },
      {
        dimension: "Marine weather and dive spots",
        category: "Not mentioned on the pages we read.",
        ridgehq: "Marine conditions and tides for each spot, with your own limits per activity.",
      },
      {
        dimension: "Gear and servicing",
        category: "Rentals, plus service and repair tracking with repair tickets.",
        ridgehq: "Rentals reserve the actual unit and size. Maintenance records take your own gear out of availability.",
      },
      {
        dimension: "Waivers",
        category: "Lists Smart Waiver on Core.",
        ridgehq: "Digital waivers are built in on every plan, signed per participant.",
      },
      {
        dimension: "AI",
        category: "Describes AI-powered replies to customers through automated messaging.",
        ridgehq: "An AI Copilot for your staff that reads the live schedule and asks before medium- and high-risk changes (Grow and Scale).",
      },
      {
        dimension: "Accounting",
        gap: true,
        category: "Lists QuickBooks Online on Core and Avalara on Plus.",
        ridgehq: "CSV reports today. An accounting export is planned.",
      },
    ],
    whoShouldChooseCategory:
      "A dive shop where retail stock, repairs and online store sales are the centre of the business, or one that needs agency certification inside the same system today.",
    whoShouldChooseRidgeHq:
      "A dive center whose hard part is the day: boats, instructors, kit by size, waivers and the weather, all working from one schedule.",
  },
  {
    slug: "sailia",
    metaTitle: "RidgeHQ vs. Sailia for Sailing Schools",
    title: "RidgeHQ vs. Sailia",
    categoryLabel: "Sailia",
    heroHeadline: "RidgeHQ vs. Sailia: a flat plan or a share of bookings?",
    heroTagline:
      "Sailia is booking and management software for experience businesses, including sailing schools, climbing centres and aquaparks. Both products cover bookings, staff and waivers. The clearest differences are how you pay, and which kind of day each was built around.",
    metaDescription:
      "RidgeHQ vs. Sailia: percentage pricing against a flat monthly plan, plus memberships, integrations, scheduling and AI, with dated sources for every claim.",
    lastUpdated: "2026-12-20",
    vendor: {
      name: "Sailia",
      checkedOn: "2026-12-19",
      relevantVerticalSlugs: ["sailing-schools"],
      percentFee: { rate: 5, bookings: 150, otherOptions: "the 3.5% rate from £100k a year, or a fixed fee agreed above £300k" },
      sources: [
        { title: "Sailia Pricing", url: "https://sailia.com/pricing" },
        { title: "Sailia Features", url: "https://sailia.com/features" },
        { title: "Sailia: Experience booking and management software", url: "https://sailia.com/" },
      ],
    },
    categoryStrengths:
      "Starter and Growth have no monthly fee, setup fee or minimum, so a quiet month costs little. It lists memberships and subscriptions, staff qualifications and timesheets, marketplace connections such as GetYourGuide and TripAdvisor, and accounting links to Xero, QuickBooks and FreeAgent.",
    ridgehqLimitations:
      "RidgeHQ has no live marketplace connections (a channel manager is in early access), no accounting export yet, and no staff availability or time-off calendar. We don't list club memberships as a feature. If memberships or marketplace sales lead your business, weigh that first.",
    rows: [
      {
        dimension: "Published price",
        category: "5% of bookings under £100k a year and 3.5% from £100k to £300k. Above that, it says you can agree a fixed fee.",
        ridgehq: "Starter €49, Grow €89 and Scale €149 a month, with 0% platform commission on direct bookings.",
      },
      {
        dimension: "Setup fee and contract",
        category: "States no setup fee, and that you can leave whenever you want.",
        ridgehq: "No setup fee is required; optional setup and migration services have a listed price. You can cancel at the end of any billing month.",
      },
      {
        dimension: "Who it's for",
        category: "Names sailing schools, climbing centres, ski schools, aquaparks, escape rooms and event venues as customers.",
        ridgehq: "Dive centers, watersports and ski schools, and rental and outdoor operators.",
      },
      {
        dimension: "Memberships",
        gap: true,
        category: "Lists flexible memberships and subscriptions with automated renewals.",
        ridgehq: "Not a listed feature. Ask in the demo if your club depends on it.",
      },
      {
        dimension: "Staff",
        category: "Lists scheduling, qualifications and timesheets.",
        ridgehq: "Roles with server-enforced permissions, overlapping assignments refused, and staff fees worked out from the sessions each person ran.",
      },
      {
        dimension: "Marketplaces",
        gap: true,
        category: "Google Things to Do, GetYourGuide and TripAdvisor on all plans.",
        ridgehq: "Fewer built-in connections today. A channel manager is in development.",
      },
      {
        dimension: "Weather and spots",
        category: "Not mentioned on the pages we read.",
        ridgehq: "Marine conditions and tides for each spot, with your own limits per activity.",
      },
      {
        dimension: "Accounting",
        gap: true,
        category: "Xero, QuickBooks and FreeAgent.",
        ridgehq: "CSV reports today. An accounting export is planned.",
      },
      {
        dimension: "AI",
        category: "Lists AI tools built around your business. We haven't tested them.",
        ridgehq: "An AI Copilot that reads the live schedule and asks before medium- and high-risk changes (Grow and Scale).",
      },
    ],
    whoShouldChooseCategory:
      "A club or activity centre that runs on memberships, sells through marketplaces, or takes few enough bookings that a percentage costs less than a monthly plan.",
    whoShouldChooseRidgeHq:
      "A school with steady direct bookings that wants a cost that doesn't rise with sales, and a planner that puts wind, tide, boats and gear next to the roster.",
  },
  {
    slug: "viking-bookings",
    metaTitle: "RidgeHQ vs. Viking Bookings for Kite Schools",
    title: "RidgeHQ vs. Viking Bookings",
    categoryLabel: "Viking Bookings",
    heroHeadline: "RidgeHQ vs. Viking Bookings: lessons, wind and how you pay",
    heroTagline:
      "Viking Bookings is booking and management software for watersports centers such as kitesurf, surf and sailing schools. It covers much of the same ground as RidgeHQ, so the decision mostly comes down to pricing and to what else your operation runs beyond lessons.",
    metaDescription:
      "RidgeHQ vs. Viking Bookings for kite and surf schools: 3% of revenue or a flat plan, instructor planning, gear, waivers and AI, with dated sources.",
    lastUpdated: "2026-12-20",
    vendor: {
      name: "Viking Bookings",
      checkedOn: "2026-12-19",
      relevantVerticalSlugs: ["kitesurf-schools", "surf-schools", "windsurf-schools"],
      percentFee: { rate: 3, otherOptions: "the 2.25% option paid upfront for the year, or the €4,900 fixed yearly price" },
      sources: [
        { title: "Pricing", url: "https://www.vikingbookings.com/plans" },
        { title: "Watersports Booking & Management Software", url: "https://vikingbookings.com/" },
        { title: "Kitesurf School Booking & Management Software", url: "https://vikingbookings.com/kitesurfing-school-software" },
        { title: "Surf School Booking & Management Software", url: "https://vikingbookings.com/surf-school-software" },
      ],
    },
    categoryStrengths:
      "It is built for lesson-based watersports schools. It lists automatic instructor matching, a customer portal where guests manage their own bookings, multi-lesson packages, kitesurfing milestones with theory pages, and multilingual waivers. For online payments it lists its own Viking Pay, and integrations with other payment providers.",
    ridgehqLimitations:
      "RidgeHQ doesn't match instructors to bookings automatically; you assign them, and overlaps are refused. It has fewer payment options today, so ask us which provider is live for your country. It is also a younger product, still recruiting its first operators.",
    rows: [
      {
        dimension: "Published price",
        category: "3% of revenue recorded through Viking, or 2.25% of estimated yearly revenue paid upfront, or €4,900 per location a year.",
        ridgehq: "Starter €49, Grow €89 and Scale €149 a month, with 0% platform commission on direct bookings.",
      },
      {
        dimension: "Setup fee",
        category: "€380 one-time, on all three options.",
        ridgehq: "None required. Founder Setup (€750) and Migration Only (€450) are optional.",
      },
      {
        dimension: "Planning instructors",
        gap: true,
        category: "Drag-and-drop planning with automatic instructor matching.",
        ridgehq: "A weekly planner by activity, staff or trip. You assign instructors, and overlapping assignments are refused.",
      },
      {
        dimension: "Guest self-service",
        category: "A customer portal for managing bookings and signing waivers.",
        ridgehq: "A manage-booking link to cancel or reschedule under your own policy, and waivers to sign before arrival.",
      },
      {
        dimension: "Wind and spots",
        category: "Lists tides by activity and product, and weather updates. Guests can reschedule themselves after a weather cancellation.",
        ridgehq: "Wind, swell and tide for each spot, with your own limits per activity.",
      },
      {
        dimension: "Equipment",
        category: "Lists equipment availability, shared equipment and multi-day rentals.",
        ridgehq: "Rentals reserve the actual unit and size. Maintenance records take gear out of availability.",
      },
      {
        dimension: "Lesson progress",
        gap: true,
        category: "Kitesurfing milestones and ready-made theory pages.",
        ridgehq: "Multi-session courses on one roster, with certifications on the customer's profile. No ready-made theory content.",
      },
      {
        dimension: "AI",
        category: "Not mentioned on the pages we read.",
        ridgehq: "An AI Copilot that reads the live schedule and asks before medium- and high-risk changes (Grow and Scale).",
      },
    ],
    whoShouldChooseCategory:
      "A lesson-based school with low or very seasonal revenue, where 3% costs less than a monthly plan, or one that wants automatic instructor matching today.",
    whoShouldChooseRidgeHq:
      "A school with steady revenue that also runs rentals, rooms, trips or a shop, and wants a flat cost and one schedule for all of it.",
  },
];

/** Comparisons worth linking from a vertical: every category page, plus the vendors that serve it. */
export const comparisonsForVertical = (slug: string) =>
  comparisons.filter((c) => !c.vendor || c.vendor.relevantVerticalSlugs.includes(slug));
