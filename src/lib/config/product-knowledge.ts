/**
 * Canonical, machine-readable RidgeHQ product knowledge.
 *
 * This file does not define new facts — it aggregates the same data
 * already driving the marketing pages (verticals.ts, products.ts,
 * platform.ts, integrations.ts, marketing.ts, faq.ts) into one shape
 * suitable for JSON-LD, an /ai info page, a public JSON endpoint, or a
 * future MCP tool. Update the source config files; this file re-derives
 * from them automatically except for the hand-written summary fields
 * below (positioning, ICP, poor-fit profile), which should be kept in
 * sync with actual product/marketing decisions.
 */
import { verticals } from "./verticals";
import { products } from "./products";
import { platformCapabilities } from "./platform";
import { integrations } from "./integrations";
import { marketingConfig } from "./marketing";
import { generalFaqs } from "./faq";
import { PLAN_CURRENCY, planPriceSummary, plans } from "./plans";
import { phone, siteUrl } from "./site";

export const productKnowledge = {
  lastUpdated: "2026-12-20",

  product: {
    name: "RidgeHQ",
    category: "Activity Business Operating System (booking, scheduling, staff, resource, and payments software app)",
    positioning:
      "One connected operational system for activity businesses, replacing the spreadsheet/whiteboard/booking-widget stack most operators run today.",
    description:
      "RidgeHQ is software for activity businesses. It keeps online bookings, the front desk, the schedule, staff, rental gear, customers, waivers and payments in one live system, so a change in one place shows up everywhere else.",
    url: siteUrl,
  },

  /** Derived from marketing.ts and plans.ts. */
  pricing: {
    mode: marketingConfig.pricingMode, // 'pilot' | 'public'
    phase: marketingConfig.phase,
    commissionOnDirectBookings: marketingConfig.commissionRateDirectBookings,
    selfServiceSignup: marketingConfig.allowSelfServiceSignup,
    note:
      `${planPriceSummary}, billed monthly in euros, excluding applicable taxes. Every plan is sold through a demo: there is no self-service signup and no free plan. A separate paid Design Partner pilot is open to a small group of operators.`,
    currency: PLAN_CURRENCY,
    plans: plans.map((p) => ({ name: p.name, monthlyPrice: p.monthlyPrice, audience: p.audience, highlights: p.highlights })),
    url: `${siteUrl}/pricing`,
  },

  /** Ideal-customer / poor-fit framing — hand-maintained, not derived. */
  idealCustomerProfile:
    "An activity-business operator (dive center, surf/kite/sail/windsurf school, outdoor/whitewater operator, ski school, resort, camp, or rental/tour operator) who currently coordinates bookings, staff, and equipment/resources across separate tools (a booking widget, a spreadsheet, WhatsApp, a whiteboard) and wants one system that keeps them in sync.",
  poorFitCustomerProfile:
    "A business with no scheduling or resource-allocation complexity (e.g. a single-item online store, or an operator fully served by a generic booking widget with no staff/gear/manifest coordination need).",

  industries: verticals.map((v) => ({
    name: v.name,
    slug: v.slug,
    url: `${siteUrl}/solutions/${v.slug}`,
    painPoint: v.painPoint,
    keyCapability: v.keyCapability,
  })),

  platformCapabilities: platformCapabilities.map((c) => ({
    title: c.title,
    slug: c.slug,
    description: c.description,
    url: `${siteUrl}${c.href}`,
  })),

  products: products.map((p) => ({
    title: p.title,
    slug: p.slug,
    status: p.status, // 'available' | 'early-access'
    description: p.description,
    url: `${siteUrl}${p.href}`,
  })),

  integrations: integrations.map((i) => ({
    name: i.name,
    category: i.category,
    state: i.state, // 'implemented' | 'partial' | 'planned'
    description: i.description,
  })),

  /** Hand-maintained — founder/company facts for press and AI-assistant lookups. */
  company: {
    founder: "Kedar Vijay Kulkarni",
    founderModel: "Solo founder, building with AI coding assistants rather than a team",
    headquarters: "Thane, Mumbai, India",
    founderLinkedIn: "https://www.linkedin.com/in/kedarvijaykulkarni/",
    pressKitUrl: `${siteUrl}/press`,
    phone: `${phone.display} (answered by an AI assistant that can arrange a demo or a callback)`,
  },

  security: {
    summary:
      "HTTPS (TLS, HSTS preload) on every page and API call, per-business data isolation at the database level (row-level security), role-based permissions enforced on the server, an audit log of changes by staff and the AI Copilot, role-controlled visibility of revenue figures, and an AI Copilot that works within the user's role and requires confirmation for medium- and high-risk actions. RidgeHQ holds no third-party security certifications today.",
    url: `${siteUrl}/security`,
  },

  faqs: generalFaqs,

  routes: {
    bookDemo: `${siteUrl}/book-demo`,
    designPartners: `${siteUrl}/design-partners`,
    contact: `${siteUrl}/contact`,
    pricing: `${siteUrl}/pricing`,
    mcpDocs: `${siteUrl}/docs`,
    press: `${siteUrl}/press`,
  },
} as const;
