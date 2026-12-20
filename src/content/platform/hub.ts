import type { PageContent } from "@/content/types";

export const platformHub: PageContent = {
  path: "/platform",
  meta: {
    title: "Activity Business Management Software",
    description:
      "One platform for activity businesses: plan sessions, staff, gear and boats, sell at the desk and online, and let the routine run itself. See every part.",
  },
  crumbs: [{ label: "Platform", href: "/platform" }],
  hero: {
    eyebrow: "The platform",
    title: "One booking. Everything else already knows.",
    accent: "Everything else already knows.",
    lead: "RidgeHQ is activity business management software built around a single record. A booking lands on its session, reserves the gear, carries the waiver, pays the partner and shows up in the daily close, without anyone typing it twice.",
    chips: ["0% commission on direct bookings", "Overlaps refused", "Every change logged"],
    secondary: { label: "See plans and pricing", href: "/pricing" },
  },
  facts: [
    ["Manage", "Sessions, staff, gear, boats"],
    ["Sell", "Desk, website and partners"],
    ["Automate", "Jobs, reports and Copilot"],
    ["Built for", "Water, snow and outdoor"],
  ],
  sections: [
    {
      id: "parts",
      photo: { src: "PLATFORM-P1.webp", alt: "A beach watersports centre opens: boards laid out, guests at the desk and wetsuits coming off the rack." },
      title: "Three parts, one set of records.",
      body: "Start with the part that hurts today. The other two read the same bookings from day one.",
      cards: [
        { label: "01 — Manage", title: "Schedule, staff and gear on one board", body: "Sessions, instructors, boats, kit and conditions.", link: { label: "Explore Manage", href: "/platform/manage" } },
        { label: "02 — Sell", title: "Desk, website and partners on one availability", body: "POS, online booking, payments and partner commissions.", link: { label: "Explore Sell", href: "/platform/sell" } },
        { label: "03 — Automate", title: "The routine runs; you approve what matters", body: "Confirmations, reminders, reports and the Copilot.", link: { label: "Explore Automate", href: "/platform/automate" } },
      ],
      tone: "soft",
    },
    {
      id: "connected",
      step: "How it connects",
      title: "Follow one booking through the day.",
      body: "Most activity businesses run on a booking widget, a spreadsheet, a whiteboard, a card terminal and a group chat, and the owner is the link between them. Here the booking is the link.",
      bullets: [
        "It lands on its session, so the planner shows real occupancy",
        "Its participants bring their waiver, sizes and level",
        "Its payment and any credit note stay on the same order",
        "The instructor's hours and fee come from the assignment",
      ],
    },
    {
      id: "ai",
      step: "Ask the day",
      title: "Ask what needs attention. Approve what changes.",
      body: "The AI Copilot reads the same records with the permissions of the person asking. Medium and high-risk actions wait for a confirm, and each one lands in the log.",
      links: [
        { label: "AI Copilot", href: "/ai-copilot" },
        { label: "MCP guide", href: "/docs" },
      ],
      tone: "dark",
    },
  ],
  faqTitle: "Questions about the platform",
  faqs: [
    { question: "Is RidgeHQ one product or several?", answer: "One connected platform. Bookings, scheduling, staff, gear, customers and payments share the same records. Each page here describes a part of that system, not a separate app to integrate." },
    { question: "Does RidgeHQ stop double-booking?", answer: "It refuses an instructor or pilot assignment that overlaps another one, checks gear by unit and size, and takes gear that's out for service out of availability. The desk and the website sell from the same session capacity." },
    { question: "Can we move a whole group when the weather turns?", answer: "Yes. Reschedule the session and its participants and instructors move with it. You can also email everyone on a session or trip from the planner." },
    { question: "What does RidgeHQ not do yet?", answer: "There is no staff time-off calendar, instructor-to-participant ratios aren't enforced automatically, messages go by email rather than SMS, and a direct export to accounting software is planned, not built." },
    { question: "How do we bring our existing data across?", answer: "Customers can be imported from a CSV file, and design partners get help with setup and migration. See [design partners](/design-partners)." },
  ],
  cta: {
    title: "See your own day on one plan.",
    body: "A live demo with your activities, your team and your gear.",
    secondary: { label: "Become a design partner", href: "/design-partners" },
  },
  updated: "2026-12-20",
};
