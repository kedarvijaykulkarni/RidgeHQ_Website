import { integrations } from "@/lib/config/integrations";
import type { PageContent } from "./types";

const WORDS = ["Zero", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten"];
const count = (state: string) => integrations.filter((i) => i.state === state).length;

export const integrationsPage: PageContent = {
  path: "/integrations",
  updated: "2026-12-20",
  meta: {
    title: "Booking Software Integrations and Status",
    description:
      "RidgeHQ integrations: online payments, website booking widget, marine weather, email, iCal, and Claude and ChatGPT over MCP. Live and planned are labelled.",
  },
  crumbs: [{ label: "Integrations", href: "/integrations" }],
  hero: {
    eyebrow: "Integrations",
    title: "Connected where it matters, honest about the rest.",
    accent: "honest about the rest.",
    lead: `Booking software integrations for payments, your website, the weather on your spots, your calendar and your own AI assistant. ${WORDS[count("implemented")]} are live today. The partial and planned ones are labelled as exactly that.`,
    secondary: { label: "Browse all integrations", href: "#all" },
  },
  facts: [
    ["Live", String(count("implemented"))],
    ["Partial", String(count("partial"))],
    ["Planned", String(count("planned"))],
    ["Platform commission", "0% on direct bookings"],
  ],
  sections: [
    {
      id: "ai",
      tone: "dark",
      step: "AI and conditions",
      title: "Your assistant, your model, your sea state.",
      accent: "your sea state.",
      body: "Connect Claude or ChatGPT to your account, pick the model behind the Copilot, and see marine conditions next to every session. An outside assistant can't create, cancel or refund bookings.",
      links: [
        { label: "MCP setup guide", href: "/docs" },
        { label: "What the Copilot can do", href: "/ai-copilot" },
      ],
    },
    { id: "all", wide: true, title: "Every integration, with its status.", body: "What each one does today, and what it doesn't." },
    {
      id: "request",
      photo: { src: "INTEGRATIONS-P1.webp", alt: "A card terminal, a printer, a radio and a laptop in a row on an outdoor centre's desk." },
      tone: "soft",
      title: "Need one that isn't here?",
      body: "Tell us which tool and what you'd use it for. Requests from operators help decide what gets built next.",
      bullets: ["Name the tool and the job it does for you", "Say how often you move data by hand today", "We'll tell you plainly if it isn't planned"],
    },
  ],
  faqTitle: "Booking software integrations: common questions",
  faqs: [
    {
      question: "How do online payments work?",
      answer:
        "Customers pay by card during online checkout, through a payment provider connected to your account. The payment is recorded against the order, and online orders confirm after payment. Ask us which provider is live for your country and currency.",
    },
    {
      question: "Can an outside AI assistant change my bookings?",
      answer: "Over MCP an assistant works within its token's staff role, and it can't create, cancel or refund bookings. You can revoke a token at any time. See the [MCP guide](/docs).",
    },
    {
      question: "Does the iCal feed share customer data?",
      answer: "No. It's a private, read-only feed of your sessions for Google, Apple or Outlook calendars, with no customer data in it.",
    },
    {
      question: "Can the booking widget go on any website builder?",
      answer: "It works on sites that let you add custom embed code. Add each domain, including the www. version, to your allowed embed sites so the widget can load there.",
    },
    {
      question: "Do you integrate with PADI or SSI?",
      answer: "Not yet; it's planned. Today your staff record and verify certifications in RidgeHQ, and course completions add one to the customer's profile.",
    },
    {
      question: "Can we export to our accounting software?",
      answer: "A direct export is planned. Today reports and fee statements are available in RidgeHQ and as CSV files.",
    },
  ],
  cta: {
    title: "See it connected to your stack.",
    body: "Bring the list of tools you use today. We'll show what connects, and be straight about what doesn't yet.",
  },
};
