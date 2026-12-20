/** Which page's form a lead came from. The form sends the key; only these are accepted. */
export const LEAD_SOURCES = {
  demo: "Demo request",
  contact: "Contact form",
  pilot: "Design partner application",
  integrations: "Integration question",
  pricing: "Pricing enquiry",
  referral: "Referral program",
  channels: "Channel Manager early access",
} as const;
export type LeadSource = keyof typeof LEAD_SOURCES;
export const SOURCE_FIELD = "lead_source";
