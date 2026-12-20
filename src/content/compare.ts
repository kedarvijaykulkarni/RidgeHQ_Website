// Page content of /compare and its comparison pages, built from the sourced
// facts in lib/config/comparisons.ts so a fact is only ever written once.
import { comparisons, type Comparison } from "@/lib/config/comparisons";
import { formatEur, oneTimeServices } from "@/lib/config/plans";
import type { ContentSection, LinkItem, PageContent } from "./types";

const migration = oneTimeServices.find((s) => s.name === "Migration Only")!;
const setup = oneTimeServices.find((s) => s.name === "Founder Setup")!;

interface Extra {
  /** Closing words of the headline, in the accent style. */
  accent: string;
  chips: string[];
  priceTitle: string;
  /** Left out when the vendor publishes a percentage: the text is then built from it. */
  priceBody?: string;
  ai: string;
  photo?: ContentSection["photo"];
  next: LinkItem[];
  /** Card on the /compare page, for named products. */
  card?: { label: string; body: string };
}

const EXTRA: Record<string, Extra> = {
  "commission-based-booking-platforms": {
    photo: { src: "COMPARE-COMMISSION-P1.webp", alt: "A kayak centre owner takes a card payment from a couple at the beach counter." },
    accent: "a share of every booking?",
    chips: ["Direct bookings", "Marketplaces", "Pricing models"],
    priceTitle: "Work out what the percentage costs you.",
    priceBody:
      "Use the fee from your own contract. With few bookings a percentage can be the cheaper choice, and the result will say so. Some flat-fee tools also charge 0% on direct bookings.",
    ai: "Whatever you pay for bookings, the day still has to be run. This is the Copilot at a fictional dive center: it reads the schedule, the gear and the conditions, then proposes a fix and waits.",
    next: [
      { label: "Revenue leakage calculator", href: "/tools/revenue-leakage-calculator" },
      { label: "Agents and channels", href: "/platform/agents-channels" },
      { label: "Plans and pricing", href: "/pricing" },
    ],
  },
  "spreadsheets-and-manual-tools": {
    photo: { src: "COMPARE-SPREADSHEETS-P1.webp", alt: "Staff at a sailing club wipe the old schedule off the whiteboard." },
    accent: "or one plan for the day?",
    chips: ["Double entry", "Conflicts", "Reports"],
    priceTitle: "Put a number on the re-typing.",
    priceBody:
      "Count the hours your team spends copying bookings into the rota, the gear list and the till. If the total is small, keep the spreadsheet. It's a fair answer.",
    ai: "A spreadsheet won't tell you that a regulator is overdue for service. This is the Copilot at a fictional dive center: it reads the schedule, the gear and the conditions, then proposes a fix and waits.",
    next: [
      { label: "Admin time cost calculator", href: "/tools/admin-time-cost-calculator" },
      { label: "Spreadsheet readiness assessment", href: "/tools/spreadsheet-readiness-assessment" },
      { label: "Plans and pricing", href: "/pricing" },
    ],
  },
  "dive-shop-360": {
    photo: { src: "COMPARE-DS360-P2.webp", alt: "A dive shop owner and a colleague move the customer ledger onto a laptop." },
    accent: "the shop counter or the dive day?",
    chips: ["Dive", "Retail POS", "Courses"],
    priceTitle: "Put in what you pay today.",
    priceBody:
      "Enter your current monthly fee and any percentage from your own invoice. The starting values are examples, not Dive Shop 360's prices. RidgeHQ bills in euros, so convert your total at your bank's rate.",
    ai: "It reads the live day at a fictional dive center: sessions, gear and conditions. It proposes changes, and medium- and high-risk ones run only after someone confirms.",
    next: [{ label: "Dive center software", href: "/solutions/dive-centers" }],
    card: { label: "Dive centers", body: "For dive shops weighing a retail-first system against one built around the dive day." },
  },
  sailia: {
    photo: { src: "COMPARE-SAILIA-P2.webp", alt: "A chief instructor enters the dinghy inspection log on a laptop in the club office." },
    accent: "a flat plan or a share of bookings?",
    chips: ["Sailing", "Fleet", "Courses"],
    priceTitle: "Price it on your own season.",
    ai: "It reads the live day at a fictional sailing school: courses, boats and wind. It proposes changes, and medium- and high-risk ones run only after someone confirms.",
    next: [{ label: "Sailing school software", href: "/solutions/sailing-schools" }],
    card: { label: "Sailing schools and clubs", body: "For schools with courses and a fleet, deciding between a percentage and a flat plan." },
  },
  "viking-bookings": {
    accent: "lessons, wind and how you pay",
    chips: ["Kitesurf", "Surf", "Lessons"],
    priceTitle: "Price it on your own season.",
    ai: "It reads the live day at a fictional kite school: lessons, kites and wind. It proposes changes, and medium- and high-risk ones run only after someone confirms.",
    photo: { src: "COMPARE-VIKING-P1.webp", alt: "A kite school instructor moves the lesson sheet and gear list into one system after the last lesson." },
    next: [
      { label: "Kitesurf school software", href: "/solutions/kitesurf-schools" },
      { label: "Surf school software", href: "/solutions/surf-schools" },
    ],
    card: { label: "Kite, surf and lesson schools", body: "For lesson-based schools comparing pricing models and wind-dependent planning." },
  },
};

const percentText = (name: string, fee: { rate: number; otherOptions: string }) =>
  `The percentage starts at ${fee.rate}%, a rate ${name} publishes. It doesn't cover ${fee.otherOptions}. With low bookings a percentage can be the cheaper choice, and the result will say so.`;

function page(c: Comparison): PageContent {
  const x = EXTRA[c.slug];
  const v = c.vendor;
  const them = v?.name ?? c.categoryLabel;
  const others = comparisons.filter((o) => o.slug !== c.slug && Boolean(o.vendor) === Boolean(v));
  return {
    path: `/compare/${c.slug}`,
    updated: c.lastUpdated,
    meta: { title: c.metaTitle, description: c.metaDescription },
    crumbs: [
      { label: "Compare", href: "/compare" },
      { label: c.title, href: `/compare/${c.slug}` },
    ],
    hero: {
      eyebrow: v ? `Compare · Facts read on ${v.checkedOn}` : "Compare · Ways of working",
      title: c.heroHeadline,
      accent: x.accent,
      lead: c.heroTagline,
      chips: x.chips,
      secondary: { label: "See it point by point", href: "#points" },
    },
    sections: [
      {
        id: "points",
        wide: true,
        tone: "soft",
        title: v ? `${c.title}, point by point.` : "Point by point.",
        body: v
          ? `The ${them} column says only what its own public pages said on ${v.checkedOn}. Rows where RidgeHQ is behind stay in the table. See the [sources](#sources).`
          : "This describes the category in general, so check the detail with the tool you have in mind. Rows where RidgeHQ is behind stay in the table.",
      },
      {
        id: "price",
        title: x.priceTitle,
        body: x.priceBody ?? (v?.percentFee ? percentText(them, v.percentFee) : undefined),
        links: [{ label: "RidgeHQ plans", href: "/pricing" }],
      },
      { id: "ai", tone: "dark", step: "AI Copilot · Grow and Scale", title: "A Copilot inside the operation, waiting for your yes.", accent: "waiting for your yes.", body: x.ai },
      {
        id: "which",
        title: "So, which one?",
        body: "It depends on where your day gets hard. Both columns are meant seriously.",
        cards: [
          { label: them, title: v ? `${them} may suit you better` : "Staying with it may be right", body: c.whoShouldChooseCategory },
          { label: "RidgeHQ", title: "RidgeHQ may suit you better", body: c.whoShouldChooseRidgeHq },
          { label: them, title: "What it does well", body: c.categoryStrengths },
          { label: "RidgeHQ", title: "Where RidgeHQ falls short today", body: c.ridgehqLimitations },
        ],
      },
      {
        id: "switch",
        tone: "soft",
        title: "Moving over, in four steps.",
        body: `Most of the work is getting your customers in once and setting up your activities and gear. If you'd rather not do it yourself, our Migration Only service imports and checks your data for a one-time ${formatEur(migration.price)}. Setting up activities and gear for you is the separate ${formatEur(setup.price)} Founder Setup.`,
        photo: x.photo,
        steps: [
          { title: "Demo", body: "We walk through your day in RidgeHQ, gaps included." },
          { title: "Export", body: "You export your customer list from what you use today as a CSV file." },
          { title: "Import", body: "The customers go in, and your activities, staff and gear are set up." },
          { title: "Go live", body: "Embed the booking widget, open the register and run the first day." },
        ],
      },
    ],
    faqTitle: v ? `${c.title}: questions about switching` : "Questions about switching",
    faqs: [
      v
        ? {
            question: `Where do the facts about ${them} come from?`,
            answer: `From ${them}'s own public pages, read on ${v.checkedOn} and listed on this page. Prices and features change, so check with them before you decide.`,
          }
        : {
            question: "Why doesn't this page name a product?",
            answer: "Because it compares ways of working, and tools in a category differ. The pages about [named products](/compare) use only what each company publishes, with dates.",
          },
      { question: "Can we run both while we switch?", answer: "Yes. Import your customers first, then move new bookings over from a date you choose while existing bookings finish where they are." },
      { question: "What doesn't RidgeHQ do yet?", answer: c.ridgehqLimitations },
      { question: "Is there a commission on our bookings?", answer: "No. RidgeHQ charges 0% platform commission on direct bookings on every plan. Your payment provider's own fees still apply." },
    ],
    cta: { title: "See the difference on your own day.", body: "Bring your export or your spreadsheet to a live demo. We'll show the same day in RidgeHQ, gaps included." },
    related: {
      title: "Where to go next",
      groups: [{ links: [...x.next, ...others.map((o) => ({ label: o.title, href: `/compare/${o.slug}` })), { label: "All comparisons", href: "/compare" }] }],
    },
  };
}

export const comparePages = comparisons.map((c) => ({ comparison: c, content: page(c) }));

export const compareHub: PageContent = {
  path: "/compare",
  updated: "2026-12-20",
  meta: {
    title: "Compare Activity Booking Software",
    description:
      "Compare activity booking software: RidgeHQ next to Dive Shop 360, Sailia, Viking Bookings, commission platforms and spreadsheets, with its gaps shown.",
  },
  crumbs: [{ label: "Compare", href: "/compare" }],
  hero: {
    eyebrow: "Compare",
    title: "How RidgeHQ compares, including where it doesn't win.",
    accent: "including where it doesn't win.",
    lead: "Choosing activity booking software is easier when the weak spots are on the table. Each comparison here says what the other option does well and lists RidgeHQ's own gaps.",
    secondary: { label: "Run the commission calculator", href: "#price" },
  },
  sections: [
    {
      id: "matrix",
      wide: true,
      tone: "soft",
      title: "Most operators aren't switching from a platform.",
      body: "They're switching from a commission-based booking tool, or from a spreadsheet, a group chat and a whiteboard. Here are both, row by row.",
    },
    {
      id: "named",
      photo: { src: "COMPARE-P1.webp", alt: "A whiteboard, a booking book and a phone on one side of the desk, a single laptop on the other." },
      title: "Comparing a specific tool?",
      body: "These pages use only what each company publishes, with the sources and the date we read them.",
      cards: comparisons.flatMap((c) => {
        const card = EXTRA[c.slug].card;
        return card ? [{ ...card, title: c.title, link: { label: "Open the comparison", href: `/compare/${c.slug}` } }] : [];
      }),
    },
    {
      id: "price",
      tone: "soft",
      title: "The comparison that's easy to check yourself.",
      body: "Prices in this category run from commission-only to flat monthly fees, and some flat-fee tools also charge 0% on direct bookings. So run your own numbers rather than trust a headline, ours included.",
      links: [
        { label: "See the plans", href: "/pricing" },
        { label: "Full calculator", href: "/pricing#commission" },
      ],
    },
  ],
  faqTitle: "About these booking software comparisons",
  faqs: [
    {
      question: "Where do the facts about other products come from?",
      answer:
        "From each company's own public pages. Every named comparison lists those pages and the date we read them, and says so when a page doesn't mention something. If you spot anything out of date, [tell us](/contact) and we'll correct it.",
    },
    {
      question: "Where is RidgeHQ behind?",
      answer: "RidgeHQ has no live marketplace connectors yet (they are in early access) and fewer payment options than established platforms. PADI and SSI integrations and an accounting export are planned, not built.",
    },
    {
      question: "Is 0% commission unusual?",
      answer: "No. Several flat-fee tools also charge 0% on direct bookings, so it isn't a reliable difference on its own. Compare what each tool does once the booking is made.",
    },
    {
      question: "When is a spreadsheet enough?",
      answer:
        "When reconciling by hand takes minutes a week, not hours. For a very small, single-operator business it can be enough. The [spreadsheet comparison](/compare/spreadsheets-and-manual-tools) helps you check.",
    },
  ],
  cta: { title: "Compare it on your own day.", body: "Bring your current tool's export or your spreadsheet. We'll show the same day in RidgeHQ, gaps included." },
};
