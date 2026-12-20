import { products } from "@/lib/config/products";
import type { PageContent } from "../types";

const PHOTO: Record<string, { src: string; alt: string }> = {
  "activity-platform": { src: "PRODUCT-ACTIVITY-P1.webp", alt: "Divers kit up on a dive boat deck with tanks racked along the side." },
  "rental-app": { src: "PRODUCT-RENTAL-P1.webp", alt: "A mechanic fits a customer to a road bike at the rental counter." },
  "waiver-app": { src: "PRODUCT-WAIVER-P1.webp", alt: "Rafters in helmets and life vests complete their forms on their phones at the riverside." },
  "channel-manager": { src: "PRODUCT-CHANNEL-P1.webp", alt: "A guide leads a group of kayaks across a misty lake at sunrise." },
};

export const productsHub: PageContent = {
  path: "/products",
  updated: "2026-12-20",
  meta: {
    title: "Activity, Rental & Waiver Software Products",
    description:
      "RidgeHQ products for activity businesses: the Activity Platform, Rental App and Waiver App share one system. A Channel Manager is in development.",
  },
  crumbs: [{ label: "Products", href: "/products" }],
  hero: {
    eyebrow: "Products",
    title: "One system, named by the job it does.",
    accent: "by the job it does.",
    lead: "RidgeHQ is activity, rental and waiver software in one platform. Start from the job that hurts most today. The rest is already connected when you need it.",
    chips: ["One calendar and one customer record", "0% commission on direct bookings", "Waivers included"],
    secondary: { label: "See plans and pricing", href: "/pricing" },
  },
  facts: [
    ["Available today", "Platform, rentals, waivers"],
    ["In development", "Channel Manager"],
    ["Direct bookings", "0% platform commission"],
    ["Onboarding", "Set up with the founder"],
  ],
  sections: [
    {
      id: "lineup",
      title: "Pick the part you came for.",
      body: "These aren't separate apps to connect. Each one is a view of the same orders, people and gear.",
      tone: "soft",
      cards: products.map((p) => ({
        label: p.status === "early-access" ? "In development" : "Available today",
        title: p.title,
        body: p.description,
        photo: PHOTO[p.slug],
        link: { label: p.status === "early-access" ? "See what works today" : "See how it works", href: p.href },
      })),
    },
    {
      id: "one-order",
      step: "One order",
      title: "A bike hire, a lesson and a signature on the same order.",
      body: "Sell a guided ride with a rented bike and the app holds the seat, reserves the actual bike and asks each rider to sign. Nobody copies it from one tool to the next.",
      bullets: ["The seat leaves every sales channel at once", "The unit is reserved in the right size", "Each rider has their own form"],
      links: [{ label: "See the platform", href: "/platform" }],
    },
  ],
  faqTitle: "Choosing a RidgeHQ product: common questions",
  faqs: [
    {
      question: "Do I need to buy the Rental App or Waiver App separately?",
      answer:
        "No. Rentals and waivers are parts of the same RidgeHQ platform, sharing one calendar, one customer record and one order with bookings and scheduling. Which parts you get depends on your plan. [See plans and pricing](/pricing).",
    },
    {
      question: "Is the Channel Manager available today?",
      answer:
        "Not yet. Orders already record where they came from, and partner bookings work today, but the live connectors to external sales channels are still being built with design partners.",
    },
    {
      question: "Which product is right for a dive center or surf school?",
      answer:
        "The Activity Platform. It covers lessons, courses, trips, staff, gear, waivers and payments together. The Rental App and Waiver App pages go deeper on those two parts.",
    },
    {
      question: "Do you take commission on bookings?",
      answer:
        "No. Direct bookings through your own website carry 0% RidgeHQ commission. Your payment provider's normal processing fee still applies.",
    },
  ],
  cta: {
    title: "Not sure which part you need first?",
    body: "Tell us how your day runs. We'll show you the parts that matter in a live demo, and say so if you don't need one of them.",
  },
};
