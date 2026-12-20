import { designPartnerPilot, formatEur, oneTimeServices, planPriceSummary } from "@/lib/config/plans";
import type { PageContent } from "./types";

export const pilotTerms = `${formatEur(designPartnerPilot.monthlyPrice)} a month for ${designPartnerPilot.days} days with Grow features, then ${formatEur(designPartnerPilot.thenMonthlyPrice)} a month`;

export const pricingPage: PageContent = {
  path: "/pricing",
  updated: "2026-12-20",
  meta: {
    title: "Pricing: Activity Booking Software Plans",
    description:
      "RidgeHQ activity booking software pricing: Starter €49, Grow €89 and Scale €149 a month, with 0% platform commission on direct bookings.",
  },
  crumbs: [{ label: "Pricing", href: "/pricing" }],
  hero: {
    eyebrow: "Pricing",
    title: "Simple pricing for real operators. 0% on direct bookings.",
    accent: "0% on direct bookings.",
    center: true,
    lead: "Activity booking software on three flat monthly plans. RidgeHQ takes no cut of the sales your own website makes. Every plan starts with a demo set up for your operation.",
    chips: ["0% commission on direct bookings", "AI asks before risky changes", "Set up with you, no self-service signup"],
    secondary: { label: "Compare every plan", href: "#compare" },
  },
  sections: [
    {
      id: "commission",
      step: "What 0% means",
      tone: "soft",
      title: "Your growth shouldn't raise your software bill.",
      body: "A per-booking fee grows with every sale your own marketing earns. A flat plan doesn't. Put in your numbers and see the difference over a year, with the plan itself counted.",
      photo: { src: "PRICING-P2.webp", alt: "Divers kit up on the boat deck as the morning trip heads out." },
      links: [{ label: "How commission platforms compare", href: "/compare/commission-based-booking-platforms" }],
    },
    {
      id: "ai",
      tone: "dark",
      step: "Included on Grow and Scale",
      title: "A Copilot that reads the day and asks before risky changes.",
      accent: "asks before risky changes.",
      body: "Ask what needs attention and it checks sessions, gear and conditions. Medium- and high-risk actions wait for your confirm, and every action is logged. Claude and ChatGPT can connect over MCP on the same plans.",
      links: [
        { label: "Everything the Copilot can do", href: "/ai-copilot" },
        { label: "All integrations", href: "/integrations" },
      ],
    },
    {
      id: "compare",
      wide: true,
      title: "Compare every plan.",
      body: "What each plan includes today. Plans also differ in how many staff accounts, gear items, and boats or vehicles they cover. Tell us your numbers and we'll say which one fits.",
    },
    {
      id: "onboarding",
      tone: "soft",
      step: "Onboarding",
      title: "Set up with you, not by a ticket queue.",
      body: "There is no signup form to fight with on your own. Your account is set up with the people who build RidgeHQ.",
      steps: [
        { title: "Demo", body: "A live look at RidgeHQ with your activities, boats and gear in mind." },
        { title: "Import", body: "Your customers come in from a CSV file." },
        { title: "Configure", body: "Activities, staff, gear units and your booking widget." },
        { title: "Go live", body: "Embed the widget and open the register." },
      ],
    },
    {
      id: "services",
      title: "One-time services.",
      body: "Optional, and invoiced separately from your plan. Founder onboarding is already included in the Design Partner pilot.",
      cards: oneTimeServices.map((s) => ({ label: formatEur(s.price), title: s.name, body: s.includes })),
    },
  ],
  faqTitle: "RidgeHQ pricing questions",
  faqs: [
    {
      question: "How much does RidgeHQ cost?",
      answer: `${planPriceSummary}, billed monthly in euros. Fees are exclusive of applicable taxes, and your payment processor's own fees are separate.`,
    },
    {
      question: "Do you take a commission on bookings?",
      answer:
        "No. RidgeHQ charges 0% platform commission on your direct website bookings, on every plan. If a partner or reseller brings you a booking, the commission you agreed with that partner still applies.",
    },
    {
      question: "Which plans include the AI Copilot?",
      answer: "Grow and Scale. Starter doesn't include the AI Copilot or connecting Claude and ChatGPT over MCP. We go through how it works on your plan in the demo.",
    },
    {
      question: "Can I sign up without a demo?",
      answer: "No. Every plan is sold through a demo, so your account is set up with you. There is no self-service signup and no free plan.",
    },
    {
      question: "What is the Design Partner pilot?",
      answer: `A separate offer for a small group of operators who help shape the product: ${pilotTerms}. The later price is agreed before you start. [About the pilot](/design-partners).`,
    },
    {
      question: "Can I cancel?",
      answer:
        "Yes, at any time. Cancellation takes effect at the end of the current billing period, and partial months aren't refunded except where the law requires it. The [terms](/terms) have the full wording.",
    },
    {
      question: "Are there limits on each plan?",
      answer: "Yes. Plans differ in how many staff accounts, gear items, and boats or vehicles they cover. Tell us your numbers in the demo and we'll tell you which plan fits.",
    },
  ],
  cta: {
    title: "Find the plan that fits your season.",
    body: "A demo set up with your activities, and a straight answer on which plan you need.",
  },
};
