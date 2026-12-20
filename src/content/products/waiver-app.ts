import type { PageContent } from "@/content/types";

export const waiverApp: PageContent = {
  path: "/products/waiver-app",
  meta: {
    title: "Waiver App With Per-Participant E-Signatures",
    description: "Digital waiver app built into the booking: each participant signs their own form, with no per-signature fee. Conditional questions on Grow and Scale."
  },
  crumbs: [
    {
      label: "Products",
      href: "/products"
    },
    {
      label: "Waiver App",
      href: "/products/waiver-app"
    }
  ],
  hero: {
    eyebrow: "Waiver App",
    title: "A waiver for every participant, built into the booking.",
    lead: "A digital waiver app inside your booking system. Each person on a booking signs their own form with a typed e-signature, and on Grow and Scale the questions adapt to their answers. The guide sees who is ready before the raft goes in.",
    accent: "built into the booking.",
    chips: [
      "Included, no per-signature fee",
      "0% commission on direct bookings"
    ],
    secondary: {
      label: "Become a design partner",
      href: "/design-partners"
    }
  },
  facts: [
    [
      "Price",
      "Built in, not an add-on"
    ],
    [
      "Signing",
      "One waiver per person"
    ],
    [
      "Questions",
      "Conditional on Grow and Scale"
    ],
    [
      "Records",
      "Isolated per business"
    ]
  ],
  sections: [
    {
      id: "s1",
      step: "01 — Smart form",
      title: "Questions that only appear when they matter.",
      body: "A medical question answered \"yes\" opens the follow-up; a \"no\" skips it. Each product has its own template, so a rafting trip asks what a kayak rental doesn't. Sign as Arjun on the phone and watch the roster above turn green.",
      bullets: [
        "Show or hide questions on earlier answers (Grow and Scale)",
        "Separate medical questionnaire",
        "Typed e-signature, stored with every answer"
      ]
    },
    {
      id: "s2",
      step: "02 — Sign anywhere",
      title: "At checkout, from a link, or at the desk.",
      body: "Online bookings collect each signature during checkout. A missing or expired form gets a renewal link for that one person, and walk-ins sign at the counter. On the day, guests can check themselves in from a code your desk shows them.",
      bullets: [
        "Phone, tablet or laptop",
        "Renewal link for one participant",
        "Guest self-check-in from the booking code"
      ],
      links: [
        {
          label: "Online booking checkout",
          href: "/platform/bookings-pos"
        }
      ],
      photo: {
        src: "PRODUCT-WAIVER-P1.webp",
        alt: "Rafters in helmets and life vests sign their waivers on their phones at the riverside check-in."
      },
      tone: "soft"
    },
    {
      id: "s3",
      step: "03 — Records",
      title: "One record, easy to find later.",
      body: "Signed waivers stay on the booking and the participant's profile, with each answer stored beside the signature. Managers edit or deactivate templates; an old template is never silently deleted.",
      bullets: [
        "Waiver and medical status per participant",
        "Templates per product: trip, lesson, rental",
        "Row-level isolation: only your team sees them"
      ],
      links: [
        {
          label: "Security",
          href: "/security"
        }
      ]
    },
    {
      id: "industries",
      title: "Built for activities where a signature matters.",
      body: "Whitewater, dives, lessons on the water and rentals all need the right form from the right person.",
      links: [
        {
          label: "Outdoor & whitewater",
          href: "/solutions/outdoor-whitewater"
        },
        {
          label: "Dive centers",
          href: "/solutions/dive-centers"
        },
        {
          label: "Surf schools",
          href: "/solutions/surf-schools"
        },
        {
          label: "Kitesurf schools",
          href: "/solutions/kitesurf-schools"
        },
        {
          label: "Kayak rental & tours",
          href: "/solutions/kayak-rental-tours"
        }
      ],
      photo: {
        src: "PRODUCT-WAIVER-P2.webp",
        alt: "A rafting guide gives a safety briefing to a group in helmets and life vests on the riverbank."
      },
      tone: "soft"
    }
  ],
  faqTitle: "Digital waivers: common questions",
  faqs: [
    {
      question: "Is the waiver feature really built in?",
      answer: "Yes. Per-participant digital waivers are part of RidgeHQ. There's no per-signature or separate monthly waiver fee."
    },
    {
      question: "How are minors handled?",
      answer: "There's no dedicated guardian-signature flow today. You can add questions to the template for a parent or guardian to complete, but RidgeHQ doesn't verify the signer's relationship."
    },
    {
      question: "Do returning customers fill everything in again?",
      answer: "Yes, today each booking collects its own signature and answers, which keeps every waiver tied to the activity it was signed for. Carrying answers forward isn't available yet."
    },
    {
      question: "Can we use different waivers for different activities?",
      answer: "Yes. Each product defines its own waiver and questions, so a trip, a lesson and a rental each collect only what they need."
    },
    {
      question: "Where do signed waivers go?",
      answer: "Onto the booking and the participant's profile, with the answer to each question stored alongside the signature, isolated to your business at the database level."
    }
  ],
  cta: {
    title: "Bring your current waiver. We'll rebuild it with you.",
    body: "A live demo where your form becomes a per-participant template.",
    outcome: {
      rows: [
        {
          text: "4/4 waivers valid",
          tag: "Ready to start",
          tone: "success"
        }
      ],
      note: "Raft 2 · River Rafting · 09:30"
    }
  },
  updated: "2026-12-20",
  related: {
    title: "Keep exploring",
    groups: [
      {
        links: [
          {
            label: "Customers & participants",
            href: "/platform/customers-participants"
          },
          {
            label: "AI Copilot",
            href: "/ai-copilot"
          },
          {
            label: "MCP for Claude & ChatGPT",
            href: "/docs"
          }
        ]
      }
    ]
  }
};
