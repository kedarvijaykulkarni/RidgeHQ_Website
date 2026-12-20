import type { PageContent } from "@/content/types";

export const channelManager: PageContent = {
  path: "/products/channel-manager",
  meta: {
    title: "Channel Manager for Activities (In Development)",
    description: "A channel manager for activity businesses, in development. One availability, booking origin and partner commission work today; connectors come next."
  },
  crumbs: [
    {
      label: "Products",
      href: "/products"
    },
    {
      label: "Channel Manager",
      href: "/products/channel-manager"
    }
  ],
  hero: {
    eyebrow: "Channel Manager · In development",
    title: "Channel distribution is on the roadmap.",
    lead: "A channel manager for activity businesses, so your live availability can drive external sales channels without a second calendar. The foundations are in place today; the connectors aren't available yet and are being built with the operators who need them first.",
    accent: "is on the roadmap.",
    secondary: {
      label: "Join the pilot",
      href: "/design-partners"
    },
    photo: {
      src: "PRODUCT-CHANNEL-P1.webp",
      alt: "A guide leads a group of kayaks across a misty lake at sunrise."
    },
    chips: [
      "Not available yet",
      "Partner bookings work today",
      "One channel at a time"
    ]
  },
  sections: [
    {
      id: "live",
      step: "Live today",
      title: "What already works, before any connector.",
      body: "These parts ship in RidgeHQ now and are what the connectors will build on.",
      cards: [
        {
          title: "One availability",
          body: "Website widget, front desk and partner bookings sell the same seats. Nothing is double-sold between them."
        },
        {
          title: "Origin on every order",
          body: "Each order records where it came from (Online, POS or Partner) and can carry an external reference."
        },
        {
          title: "Partner commissions",
          body: "Commission groups and rules per product. RidgeHQ calculates what's owed per order and generates partner invoices."
        }
      ]
    },
    {
      id: "roadmap",
      title: "Why it isn't a checkbox yet.",
      body: "Every channel has its own model: per-slot or schedule-based availability, different authentication, different cancellation rules. We're building connectors one at a time, each with a real operator, instead of shipping a shallow list.",
      tone: "soft",
      cards: [
        {
          label: "Shipped · in the product today",
          title: "The foundations",
          body: "Booking origin and external reference on every order, channel credentials stored per business, partner and agent bookings with commission and invoices."
        },
        {
          label: "Building · with design partners",
          title: "The first connectors",
          body: "Chosen by the channels pilot operators actually sell on."
        },
        {
          label: "Next · what it will do",
          title: "Availability out, bookings in",
          body: "Availability pushed to connected channels, external bookings imported onto the same schedule, cancellations reflected back, and net revenue per channel."
        }
      ]
    },
    {
      id: "early-access",
      step: "Early access",
      title: "Help shape the first connectors.",
      body: "If external distribution matters to your operation, tell us which channel and how you sell on it. Design partners get the first integrations and a direct line to the build.",
      bullets: [
        "Bring your channel mix and volume to a short call",
        "Early integrations prioritised for design partners",
        "A direct feedback loop with the team building it"
      ]
    }
  ],
  faqTitle: "Activity channel manager: common questions",
  faqs: [
    {
      question: "Can I sell on external channels through RidgeHQ today?",
      answer: "Not yet. The data foundations (booking origin, external references and per-business channel credentials) are in place, but the live connectors are still being built."
    },
    {
      question: "Which channels will you support first?",
      answer: "The ones our design partners actually sell on. Tell us your channel mix and it factors into the build order."
    },
    {
      question: "Will external bookings land on the same schedule as direct sales?",
      answer: "That's the design: one availability, one order model, external bookings on the same day plan as everything else."
    },
    {
      question: "Can partners and agents sell for us now?",
      answer: "Yes. Partner and agent bookings are recorded against the same availability with their commission, ready for settlement and partner invoices."
    },
    {
      question: "Will it replace our direct booking widget?",
      answer: "No. Your own widget stays the primary, commission-free channel, with external channels reading the same availability."
    }
  ],
  cta: {
    title: "Start with the channels that work today.",
    body: "See your website, desk and partner bookings sell from one availability in a live demo."
  },
  updated: "2026-12-20",
  related: {
    title: "Keep exploring",
    groups: [
      {
        links: [
          {
            label: "Agents & channels",
            href: "/platform/agents-channels"
          },
          {
            label: "Online booking",
            href: "/platform/bookings-pos"
          },
          {
            label: "AI Copilot",
            href: "/ai-copilot"
          },
          {
            label: "MCP",
            href: "/docs"
          }
        ]
      }
    ]
  }
};
