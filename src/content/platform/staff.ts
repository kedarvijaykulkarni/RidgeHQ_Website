import type { PageContent } from "@/content/types";

export const staff: PageContent = {
  path: "/platform/staff",
  meta: {
    title: "Instructor & Staff Scheduling Software",
    description:
      "Assign instructors with overlap checks, give each role the right access, and calculate fees from the sessions your staff actually taught.",
  },
  crumbs: [
    { label: "Platform", href: "/platform" },
    { label: "Staff", href: "/platform/staff" },
  ],
  hero: {
    eyebrow: "Staff",
    title: "The right person on every session, and paid for it.",
    accent: "and paid for it.",
    lead: "Instructor scheduling, roles and fee rules live with the sessions themselves. Who can do what, who is working when and what each person is owed come from one record.",
    chips: ["Overlaps refused at assignment", "7 roles, checked on the server", "Fees from sessions taught"],
    secondary: { label: "Explore scheduling", href: "/platform/scheduling" },
  },
  facts: [
    ["Roles", "7 built in"],
    ["Overlap checks", "Instructors and pilots"],
    ["Fee rules", "Per session, hour or commission"],
    ["Statements", "By date range, as CSV"],
  ],
  sections: [
    {
      id: "roles",
      step: "01 — Roles",
      title: "Access that matches the job.",
      body: "A divemaster, a boat pilot and a front-desk manager need different things. Permissions are checked on the server for every action, including the Copilot's, so a hidden button is never the only lock.",
      bullets: [
        "Owner, Manager, Head Instructor, Instructor, Assistant, Divemaster, Pilot",
        "You choose which roles see money figures",
        "Login invites, with a record of who changed what",
      ],
      tone: "soft",
    },
    {
      id: "fees",
      step: "02 — Fees",
      title: "Payday without recounting the month.",
      body: "Fee groups hold each person's rates with start and end dates, plus optional bonuses. Fees are calculated from the sessions people were assigned to, and a missing rate is flagged instead of paid as zero.",
      bullets: ["Per session, per hour or commission, per activity", "Bonus per hour or per session", "Statements by date range with paid status"],
      links: [{ label: "Analytics & reports", href: "/platform/analytics" }],
      photo: { src: "PLATFORM-SCHEDULING-P2.webp", alt: "An instructor holds a 9 m kite for a student's launch on the beach." },
    },
    {
      id: "self",
      step: "03 — For your team",
      title: "Fewer “what time am I on?” messages.",
      body: "Staff sign in to see their next session and their hours this month, and keep their own phone, bio and languages up to date. A private calendar feed puts their sessions on their phone.",
      bullets: ["Read-only iCal link with time, spot and booked capacity", "No customer or staff personal data in the feed", "Role, pay and access stay with managers"],
      tone: "soft",
    },
    {
      id: "next",
      title: "Staff work across the whole plan",
      cards: [
        { title: "Scheduling & dispatch", body: "Assign from the planner, by activity, by person or by trip.", link: { label: "Scheduling", href: "/platform/scheduling" } },
        { title: "Fleet", body: "Crew for boats and vehicles come from your staff list.", link: { label: "Fleet", href: "/platform/fleet" } },
        { title: "Ski schools", body: "Assign a full line-up of instructors before the lifts open.", link: { label: "Morning assignment", href: "/solutions/ski-schools/morning-assignment" } },
      ],
    },
  ],
  faqTitle: "Questions about staff",
  faqs: [
    { question: "Which staff roles does RidgeHQ support?", answer: "Owner, Manager, Head Instructor, Instructor, Assistant, Divemaster and Pilot. Permissions are enforced on the server for each role, and only an Owner can grant or change the Owner role." },
    { question: "Can instructors see revenue figures?", answer: "Only if you allow it. One setting decides which roles may see money figures, and it applies everywhere: reports, dashboards and Copilot answers." },
    { question: "How are instructor fees calculated?", answer: "You define fee groups with per-session and per-hour rates for each activity, plus optional bonuses. A commission rate can be stored with them, but fees don't include it yet. RidgeHQ calculates each person's fees from the sessions they were assigned to and notes any session missing a rate." },
    { question: "Does RidgeHQ track time off?", answer: "Not as a separate availability calendar today. It prevents overlapping assignments and shows each person's upcoming sessions and monthly hours; days off are still planned by your team." },
    { question: "Can staff log in themselves?", answer: "Yes. You send an invite, and they can sign in and update their own phone, bio and languages." },
  ],
  cta: {
    title: "See your own team on the plan.",
    body: "A live demo with your instructors, your activities and your fee rules.",
  },
  updated: "2026-12-19",
};
