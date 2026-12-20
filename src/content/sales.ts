// Text of the pages that ask for a conversation: demo, pilot, referral and
// customer stories. Don't state demo lengths, time slots, referral terms or
// customer results here; none of them has been approved or exists yet.
import { integrations } from "@/lib/config/integrations";
import { pilotTerms } from "./pricing";
import type { PageContent } from "./types";

export const bookDemoPage: PageContent = {
  path: "/book-demo",
  updated: "2026-12-20",
  meta: {
    title: "Book a Demo: Activity Booking Software",
    description:
      "Book a live demo of RidgeHQ, activity booking software for dive, surf, sailing and rental operators. See a day shaped like yours, gaps included.",
  },
  crumbs: [{ label: "Book a Demo", href: "/book-demo" }],
  hero: {
    eyebrow: "Book a Demo",
    title: "See your own day in RidgeHQ.",
    accent: "in RidgeHQ.",
    lead: "Tell us how your operation runs, and we'll walk through our activity booking software against a day shaped like yours. A working session, not a slide deck.",
    bullets: ["A live demo on video", "Founder-led: you talk to the person who builds it", "Shaped like your operation: your activities, boats and gear as example data"],
    primary: false,
    chips: ["0% commission on direct bookings", "AI asks before risky changes"],
    note: "Not ready for a call? Read about the [Design Partner pilot](/design-partners) or [see the plans](/pricing).",
  },
  sections: [
    {
      id: "day",
      step: "What you'll see",
      tone: "soft",
      title: "One ordinary day, from the booking at 22:14 to the close.",
      body: "This is the walkthrough we run, with example data from a dive center on Koh Tao. Step through it; every screen uses the same orders.",
      photo: { src: "BOOK-DEMO-P2.webp", alt: "An instructor briefs a Discover Scuba group at the pool edge before their first dive." },
    },
    {
      id: "ai",
      tone: "dark",
      step: "The Copilot, live",
      title: "The Copilot, on a day shaped like yours.",
      accent: "on a day shaped like yours.",
      body: "We ask it real questions about the example day, and you watch it propose changes that wait for a confirm. Try it here first.",
      links: [{ label: "Everything the Copilot can do", href: "/ai-copilot" }],
    },
    {
      id: "steps",
      title: "The demo, step by step.",
      body: "We spend the time where you lose the most of it today, and finish with what RidgeHQ doesn't do yet.",
      cards: [
        { label: "01 · Listen", title: "How your week runs", body: "Activities, staff, boats or vehicles, gear, and the tools you juggle today." },
        { label: "02 · Sell", title: "Your booking flow", body: "Website, desk and agent bookings landing on one order and one session." },
        { label: "03 · Run", title: "The day plan", body: "The planner, instructor overlaps, gear by unit and size, and conditions for your spots." },
        { label: "04 · Close", title: "Money and the gaps", body: "The daily close and reports, then an honest look at what isn't built yet." },
      ],
    },
    {
      id: "founder",
      tone: "soft",
      title: "You talk to the founder.",
      body: "RidgeHQ is founder-led. The person on the call builds the product, so detailed questions get real answers, and the gaps you find go straight into the roadmap discussion.",
      bullets: ["The same person helps you get set up", "An honest look at what isn't built yet"],
      links: [{ label: "About RidgeHQ", href: "/about" }],
      photo: { src: "BOOK-DEMO-P1.webp", alt: "Kedar Vijay Kulkarni, founder of RidgeHQ", portrait: true },
    },
  ],
  faqTitle: "Before you book a demo",
  faqs: [
    {
      question: "What should I have ready?",
      answer:
        "A rough picture of a typical week: the activities you run, how many staff and boats or vehicles you schedule, the gear you rent, and the tools you use today.",
    },
    {
      question: "Who runs the demo?",
      answer: "The founder. You talk to the person who builds the product and can answer detailed questions about how it works.",
    },
    {
      question: "Will you show it with our own data?",
      answer:
        "The demo uses example data shaped like your kind of operation. Bringing in your own data, such as your customer list from a CSV file, is part of onboarding if you go ahead.",
    },
    {
      question: "Is there a free trial?",
      answer: "No. There is no free plan or self-service signup: every plan starts with a demo. The [pricing page](/pricing) lists the monthly plans and the paid Design Partner pilot.",
    },
    {
      question: "Is the AI Copilot on every plan?",
      answer: "The Copilot and MCP are on the Grow and Scale plans. We'll show them in the demo either way, so you can decide whether you need them.",
    },
  ],
  cta: {
    title: "Ready when you are.",
    body: "Send the form and we'll reply to arrange a time that suits your time zone.",
    primary: { label: "Request your demo", href: "#lead-form" },
  },
};

export const designPartnersPage: PageContent = {
  path: "/design-partners",
  updated: "2026-12-20",
  meta: {
    title: "Design Partner Program for Activity Operators",
    description:
      "Join RidgeHQ's Founding Operator Pilot: founder-led onboarding, data migration help, regular feedback calls and early influence over the product.",
  },
  crumbs: [{ label: "Design Partners", href: "/design-partners" }],
  hero: {
    eyebrow: "Founding Operator Pilot",
    title: "Build RidgeHQ with us.",
    accent: "with us.",
    lead: "The design partner program is for a small group of operators before the broad launch. RidgeHQ runs bookings, scheduling, staff, gear and payments for dive centers, surf schools and other activity businesses, and we work with each partner directly.",
    bullets: [
      "Founder-led onboarding, with the person who builds it",
      "Help migrating your existing data",
      "Regular feedback calls and early influence over the roadmap",
      `Early pricing: ${pilotTerms}`,
    ],
    primary: false,
    note: "Just want to look first? [Book a demo](/book-demo) or [see the plans](/pricing).",
  },
  sections: [
    {
      id: "who",
      step: "Who it's for",
      tone: "soft",
      title: "Operators with a real day to coordinate.",
      body: "Owner-operated and growing activity businesses that need more than a booking button. Dive centers and watersports operators are the first focus.",
      cards: [
        { title: "Staff to schedule", body: "Instructors, guides and crew across sessions, boats or vehicles." },
        { title: "Gear to rent or allocate", body: "Units by size, rentals at the desk, and kit held back for maintenance." },
        { title: "Waivers and certifications", body: "Paperwork to collect and check before anyone gets on the water." },
        { title: "Partners and agents", body: "Hotels and agents who send bookings and expect a commission." },
      ],
      note: "You're willing to give structured, honest feedback: that feedback is the point of the program. And you're open to trying AI Copilot workflows, where medium- and high-risk actions wait for your confirm.",
    },
    {
      id: "why",
      title: "Why a design partner program.",
      body: "Activity businesses lose hours every week being the link between a booking widget, a spreadsheet, a whiteboard and a group chat. The fastest way to remove that work is to build it alongside operators running real days. A small group means every partner works with the founder directly.",
      steps: [
        { title: "Apply", body: "Tell us about your operation: what you run, how many staff and bookings, and the tools you use today." },
        { title: "Talk it through", body: "A conversation with the founder about where your day goes wrong and whether RidgeHQ is a fit right now. If it isn't, we'll say so." },
        { title: "Set up together", body: "Your activities, staff, gear and customers set up with you, with help bringing existing data across." },
        { title: "Shape the product", body: "Regular feedback calls while you run real days on RidgeHQ. What you find shapes the roadmap." },
      ],
    },
  ],
  faqTitle: "Questions about the design partner pilot",
  faqs: [
    {
      question: "Who is the Design Partner Program for?",
      answer:
        "Owner-operated and growing activity businesses that need more than a booking button: typically with staff to schedule, gear to rent or allocate, waivers or certifications to track, and partners or agents who send bookings. Dive centers and watersports operators are the first focus.",
    },
    {
      question: "What do design partners get?",
      answer: "Founder-led onboarding, help migrating your existing data, regular feedback calls, early pricing access, and a direct line into what gets built next.",
    },
    {
      question: "What do you expect from a design partner?",
      answer: "Running real operational days on RidgeHQ and giving structured, honest feedback about what works and what doesn't.",
    },
    {
      question: "How much does it cost?",
      answer: `${pilotTerms}. Both prices are agreed before you start, and founder onboarding is included.`,
    },
    {
      question: "Is RidgeHQ only for dive centers?",
      answer:
        "No. Dive centers are the first focus, but RidgeHQ also runs surf, kite, sailing and windsurf schools, ski schools, outdoor and whitewater operators, resorts, camps, and rental and tour businesses. See [all industries](/solutions).",
    },
  ],
  cta: {
    title: "A small group, working with the founder.",
    body: "Apply now, or see RidgeHQ run first in a live demo.",
    primary: { label: "Apply to the pilot", href: "#lead-form" },
    secondary: { label: "Book a Demo", href: "/book-demo" },
  },
};

// Owner decision D5 (2026-12-19) approved this page without any terms. Don't
// state a reward, an eligibility rule or a date here until the owner sets them.
export const referralPage: PageContent = {
  path: "/referral",
  updated: "2026-12-20",
  meta: {
    title: "Referral Program (Coming Soon)",
    description:
      "RidgeHQ is designing a referral program for people who introduce another activity business. Terms aren't set yet. Ask to hear when it opens.",
  },
  crumbs: [{ label: "Referral Program", href: "/referral" }],
  hero: {
    eyebrow: "Coming soon · proposal",
    title: "Referral program, coming soon.",
    accent: "coming soon.",
    lead: "Operators talk to each other more than they read ads. We're designing a referral program for people who introduce another activity business to RidgeHQ. The terms aren't set yet, so this page doesn't promise any.",
    primary: false,
    photo: { src: "REFERRAL-P1.webp", alt: "Two activity-business owners chat on a jetty at the end of the day, boats and kayaks behind them." },
    note: "Know an operator who should see RidgeHQ now? Send them to [Book a Demo](/book-demo) or the [Design Partner pilot](/design-partners).",
  },
  sections: [
    {
      id: "how",
      step: "Proposal · not live",
      title: "How it would work.",
      cards: [
        { label: "1", title: "You introduce an operator", body: "A dive center, school or rental business you know, with their permission." },
        { label: "2", title: "They see their own day", body: "A live demo with the founder, set up for their activities and gear." },
        { label: "3", title: "We settle the terms first", body: "What happens after an introduction isn't decided. We'll publish it here before the program opens." },
      ],
    },
    {
      id: "reasons",
      tone: "soft",
      wide: true,
      title: "Why they'll thank you for it.",
      body: "Three things a friend running five tools would notice early on. Try them: confirm the Copilot's suggestion and watch the gear list change.",
      links: [
        { label: "See scheduling", href: "/platform/scheduling" },
        { label: "See the AI Copilot", href: "/ai-copilot" },
        { label: "See pricing", href: "/pricing" },
      ],
    },
  ],
  faqTitle: "Referral program questions",
  faqs: [
    {
      question: "Is there a referral reward today?",
      answer: "No. The program isn't open and no reward is offered yet. Ask to hear about it and we'll write when the terms are set.",
    },
    {
      question: "Can I introduce an operator now?",
      answer:
        "Yes, and we'd be glad of it. Send them to [Book a Demo](/book-demo) or the [Design Partner pilot](/design-partners) and ask them to mention your name. There is no reward for it today.",
    },
    {
      question: "Who will be able to refer?",
      answer: "That isn't decided yet. Tell us in the form whether you run a business, teach or advise operators, because it helps us decide.",
    },
    {
      question: "Is this the same as partner and agent commission?",
      answer:
        "No. Partners and resellers in RidgeHQ, on the Scale plan, are agents who sell your activities, with their commission recorded on each booking. A referral program would be about introducing RidgeHQ itself to another business.",
    },
  ],
  cta: { title: "Not a customer yet?", body: "See your own day in RidgeHQ first, in a live demo set up with your activities and gear." },
};

export const caseStudiesPage: PageContent = {
  path: "/case-studies",
  updated: "2026-12-20",
  meta: {
    title: "Customer Stories From Activity Operators",
    description:
      "RidgeHQ customer stories are published only with a design partner's approval. See what each one will measure and how to become the first.",
  },
  crumbs: [{ label: "Case Studies", href: "/case-studies" }],
  hero: {
    eyebrow: "Customer stories",
    title: "Customer stories, published only when they're real.",
    accent: "only when they're real.",
    lead: "RidgeHQ is onboarding its first Design Partner pilot operators. There are no published stories yet, and we won't invent one. Here is what each story will contain, how its numbers are measured, and how yours could be the first.",
    secondary: { label: "Be our first story", href: "/design-partners" },
    chips: ["0% commission on direct bookings", "AI asks before risky changes", "Works with Claude and ChatGPT over MCP"],
  },
  facts: [
    ["Published stories", "0 so far"],
    ["Design Partner pilot", "Now onboarding"],
    ["Industries", "12 activity verticals"],
    ["Integrations", `${integrations.filter((i) => i.state === "implemented").length} live today`],
  ],
  sections: [
    {
      id: "numbers",
      tone: "soft",
      step: "What every pilot story reports",
      title: "Three numbers, measured the same way for every partner.",
      body: "Each value stays empty until the partner has checked it and agreed to publish it. Nothing below is a result.",
      cards: [
        { label: "Admin time · awaiting partner approval", title: "Hours of admin per week", body: "How it's measured: the partner logs re-keying, rota and reconciliation time for a week before and a week after the switch." },
        { label: "No-shows · awaiting partner approval", title: "No-show rate", body: "How it's measured: booked participants against attendance on the session roster, over the same weeks of the season." },
        { label: "Direct share · awaiting partner approval", title: "Share of revenue booked direct", body: "How it's measured: revenue by order origin in RidgeHQ's own reports, split by website, desk and partner." },
      ],
    },
    {
      id: "report",
      title: "The numbers come from the same reports you'd run yourself.",
      body: "No special analytics for marketing. A story's direct share and session fill are read from RidgeHQ's own reports, and the partner sees exactly the same screen. This one shows demo data.",
      links: [{ label: "Reports and analytics", href: "/platform/analytics" }],
    },
    {
      id: "stories",
      title: "Stories.",
      body: "The first stories will appear here as partners approve them. Until then, these places are open.",
      cards: [
        {
          label: "Open place",
          title: "Your story here",
          body: "Run your season on RidgeHQ as a design partner, and tell it in your own words.",
          link: { label: "Become a design partner", href: "/design-partners" },
          photo: { src: "CASE-STUDIES-P1.webp", alt: "Two divers practise on a descent line over a reef." },
        },
        {
          label: "Open place",
          title: "Surf, ski, rental or tours",
          body: "We're looking for operators with real scheduling, staff and gear coordination to do.",
          link: { label: "See who we're looking for", href: "/design-partners#who" },
          photo: { src: "CASE-STUDIES-P2.webp", alt: "A wooden dive boat loads at a jetty at sunset." },
        },
      ],
    },
    {
      id: "template",
      tone: "soft",
      step: "Story template",
      title: "What a story will contain.",
      body: "Every story uses the same structure, so you can compare one operation with another. Each field is filled by the partner, or left out.",
      wide: true,
    },
    {
      id: "path",
      title: "From pilot to published story.",
      steps: [
        { title: "Join the pilot", body: "Founder-led onboarding, with help migrating your existing data." },
        { title: "Run your season", body: "Regular feedback calls, and early influence over the roadmap." },
        { title: "Check every number", body: "You review each figure and each sentence before anything is published." },
        { title: "Publish, if you want to", body: "Only with your written consent. Saying no is fine, and changes nothing about your pilot." },
      ],
    },
  ],
  faqTitle: "Questions about customer stories",
  faqs: [
    { question: "Why are there no stories yet?", answer: "Because the first pilot operators are still being onboarded. We'd rather show an empty page than a made-up customer." },
    { question: "Do design partners have to publish a story?", answer: "No. A story is optional, needs your written consent, and doesn't affect your pilot either way." },
    { question: "Are the demos on this site real customers?", answer: "No. Every business, person and number in a demo is fictional, and each demo is labelled as demo data." },
  ],
  cta: {
    title: "Be our first story.",
    body: "We're looking for operators with real scheduling, staff and gear coordination to do, who will give structured, honest feedback. Design partners get early pricing access.",
  },
};
