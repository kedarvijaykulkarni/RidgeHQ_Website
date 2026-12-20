import type { CardItem, PageContent } from "../types";
import { solutionGroups, solutionSlug } from "./index";

/** What fills the day in each industry, in one line. */
const DAY: Record<string, string> = {
  "dive-centers": "Boat manifests, certification levels, kit sizes and medical forms on one roster.",
  "dive-resorts": "Rooms, dives and rental gear planned side by side and settled in one bill.",
  "surf-schools": "Lessons that move with the swell, with boards and wetsuits reserved by size.",
  "surf-camps": "Weekly packages with beds, daily lessons, transfers and guest notes.",
  "kitesurf-schools": "Wind limits beside the schedule, kites by size and a rescue boat that is ready.",
  "windsurf-schools": "Lessons and the rental counter sharing the same boards and rigs.",
  "sailing-schools": "Multi-day courses, skippers and boats with their inspections in view.",
  "ski-schools": "Groups, levels and languages matched to instructors before the lifts open.",
  "outdoor-whitewater": "Rafts, guides, drivers and a waiver for every participant on the trip.",
  "kayak-rental-tours": "Tours and walk-in hire drawing on the same numbered boats.",
  "bike-rental-tours": "Every bike tracked as its own unit, from the booking to the workshop.",
  "boat-rental-courses": "Licence details at booking, deposits, and a fleet with its paperwork.",
};
const INTRO: Record<string, string> = {
  Dive: "Boats, levels and paperwork decide the day before anyone gets wet.",
  "Surf, wind and sail": "The forecast moves the plan. Bookings, staff and gear have to move with it.",
  "Snow and outdoor": "Many people, one short morning, and a signature needed from each of them.",
  "Rental and tours": "The same unit can't be on a tour and at the counter. One list keeps it honest.",
};

const card = (p: PageContent): CardItem => ({
  title: p.crumbs[p.crumbs.length - 1].label,
  body: DAY[solutionSlug(p)],
  photo: p.hero.photo ?? p.sections.find((s) => s.photo)?.photo,
  link: { label: "See how it works", href: p.path },
});

export const solutionsHub: PageContent = {
  path: "/solutions",
  updated: "2026-12-20",
  meta: {
    title: "Activity Booking Software by Industry",
    description:
      "Activity booking software shaped to your day: dive centers, surf, kite and sailing schools, ski schools, rafting, and kayak, bike and boat rental.",
  },
  crumbs: [{ label: "Solutions", href: "/solutions" }],
  hero: {
    eyebrow: "Solutions by industry",
    title: "Built for how your operation runs.",
    accent: "your operation runs.",
    lead: "RidgeHQ is activity booking software for operators whose day depends on people, gear and conditions. One set of records underneath, and a different day on top for each of the 12 industries below.",
    chips: ["12 industries", "0% commission on direct bookings", "Demos you can try"],
    secondary: { label: "See the platform", href: "/platform" },
  },
  facts: [
    ["Water", "Dive, surf, wind and sail"],
    ["Snow and outdoor", "Ski, rafting"],
    ["Rental", "Kayaks, bikes and boats"],
    ["Direct bookings", "0% platform commission"],
  ],
  sections: [
    ...solutionGroups.map((g, i) => ({
      id: g.title.toLowerCase().replace(/[^a-z]+/g, "-"),
      title: `${g.title}.`,
      body: INTRO[g.title],
      cards: g.pages.map(card),
      ...(i % 2 ? {} : { tone: "soft" as const }),
    })),
    {
      id: "shared",
      step: "Underneath",
      title: "What every industry shares.",
      body: "The vocabulary changes; the problems don't. These parts work the same way whichever page above is yours.",
      tone: "soft",
      cards: [
        { title: "One availability", body: "The desk, your website and partner bookings take places from the same session.", link: { label: "Online booking", href: "/platform/bookings-pos" } },
        { title: "One plan for people and gear", body: "Overlapping instructors are refused, and each unit is reserved for its own time window.", link: { label: "Scheduling", href: "/platform/scheduling" } },
        { title: "One record per guest", body: "Level, sizes and waiver stay with the person, so nobody asks twice.", link: { label: "Customers & participants", href: "/platform/customers-participants" } },
      ],
    },
  ],
  faqTitle: "Activity booking software: common questions",
  faqs: [
    {
      question: "My activity isn't on the list. Can RidgeHQ still fit?",
      answer:
        "Often, yes. RidgeHQ fits operators that sell dated sessions, rentals or courses and need staff and equipment to be free at the same time. [Tell us how your day works](/contact) and we'll say plainly if it doesn't fit.",
    },
    {
      question: "Can one account run more than one activity?",
      answer:
        "Yes. Activities, products and calendars sit side by side in one account, so a surf school can sell kite lessons, and a dive resort can sell rooms and rentals next to its dives.",
    },
    {
      question: "Does the price depend on my industry?",
      answer: "No. Plans are the same for every industry, and direct bookings carry 0% platform commission. [See plans and pricing](/pricing).",
    },
    {
      question: "Are the businesses in the demos real customers?",
      answer: "No. Every business, person and number in the demos is fictional and labelled “Demo data”. They show how the product works, not a customer's results.",
    },
  ],
  cta: {
    title: "Show us your busiest day.",
    body: "Bring your sessions, your gear list and the part that goes wrong most often. We'll set the demo up around them.",
    secondary: { label: "See plans and pricing", href: "/pricing" },
  },
};
