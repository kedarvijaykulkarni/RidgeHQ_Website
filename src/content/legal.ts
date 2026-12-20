// Legal text, unchanged from the published documents. Only the owner changes it.
export interface LegalDoc {
  path: string;
  title: string;
  meta: { title: string; description: string };
  updated: string;
  note: string;
  sections: { heading: string; body: string[] }[];
}

export const privacyPolicy: LegalDoc = {
  path: "/privacy",
  title: "Privacy Policy",
  meta: { title: "RidgeHQ Privacy Policy", description: "How RidgeHQ collects, uses, and protects data for dive centers, watersports schools, rental operators, and their customers." },
  updated: "July 2026",
  note: "This policy is written to reflect how RidgeHQ actually collects and uses data during our design partner and early access phase. It should still be reviewed by qualified legal counsel before general availability.",
  sections: [
  {
    heading: "1. Overview",
    body: [
      "RidgeHQ (\"RidgeHQ\", \"we\", \"us\", \"our\") provides a live operations platform for dive centers, watersports schools, and rental operators, covering scheduling, staff management, participant records, gear tracking, point-of-sale, online booking, payments, trip manifests, notifications, and reporting.",
      "This Privacy Policy explains what data we collect, how we use it, and the choices available to you — both as a visitor to this website and as a business or end customer using the RidgeHQ platform.",
    ],
  },
  {
    heading: "2. Controller and processor roles",
    body: [
      "For website and prospect data (contact forms, demo requests, design partner applications), RidgeHQ is the data controller.",
      "For operational data entered into the platform by a dive center, watersports school, or rental operator (an \"Operator\") about its own staff and customers/participants, the Operator is the data controller and RidgeHQ acts as a data processor, handling that data only on the Operator’s instructions and under a data processing agreement. If you are a participant or customer of an Operator and want to exercise your data rights, please contact that Operator directly — we support them in responding to your request.",
    ],
  },
  {
    heading: "3. Information we collect",
    body: [
      "Information you provide to us: name, business name, email, website, country, business type, staff count, current tools, and message content submitted through our contact and design partner forms; account details if you register to use the platform.",
      "Information Operators enter into the platform: participant and customer records (name, contact details, date of birth, certification and license numbers, documents, booking and payment history, notes), staff records, gear and inventory records, and session or trip data.",
      "Payment information: processed through third-party payment processors (such as Stripe, PayPal, or Redsys); we do not store full card numbers on our own servers.",
      "Automatically collected information: standard log data (IP address, browser type, pages visited, referring page) and, where enabled, privacy-respecting analytics.",
      "Cookies: see the Cookies section below.",
    ],
  },
  {
    heading: "4. How we use information",
    body: [
      "To respond to inquiries and evaluate design partner applications.",
      "To provide, operate, secure, and improve the RidgeHQ platform.",
      "To process bookings, payments, notifications, and reports on behalf of Operators.",
      "To send service-related communications, such as confirmations, reminders, receipts, and security notices.",
      "To send marketing communications where permitted, with an easy way to opt out.",
      "To prevent fraud and comply with applicable legal obligations.",
    ],
  },
  {
    heading: "5. Legal basis for processing",
    body: [
      "Where the GDPR or UK GDPR applies, we rely on: performance of a contract (to provide services you or your Operator requested); legitimate interests (to secure, operate, and improve the platform, and for reasonable direct marketing); consent (for optional cookies or marketing where required); and legal obligation (for example, retaining invoicing records).",
    ],
  },
  {
    heading: "6. Sharing and sub-processors",
    body: [
      "We do not sell personal data. We share data, as needed, with: cloud hosting and infrastructure providers; payment processors that handle transactions on our behalf; email and SMS providers used to deliver booking confirmations, reminders, and notifications; analytics providers, in aggregated or pseudonymized form; and professional advisors or authorities where required by law.",
      "A current list of sub-processors is available on request via the contact details below.",
    ],
  },
  {
    heading: "7. International data transfers",
    body: [
      "Where personal data is transferred outside the country or region in which it was collected, including outside the EEA or UK, we use appropriate safeguards such as Standard Contractual Clauses and work with providers that offer equivalent data protection commitments.",
    ],
  },
  {
    heading: "8. Data retention",
    body: [
      "We retain website and prospect data for as long as needed to respond to your inquiry and for a reasonable period afterward for record-keeping.",
      "Operators control the retention of the operational data they enter into the platform, subject to their subscription terms and any legal retention requirements that apply to their business (for example, financial or safety records).",
    ],
  },
  {
    heading: "9. Security",
    body: [
      "We use reasonable technical and organizational measures — including encryption in transit and access controls that restrict staff access to what is needed — to protect personal data. No system is completely secure, and we cannot guarantee absolute security.",
    ],
  },
  {
    heading: "10. Your rights",
    body: [
      "Depending on your location, you may have the right to access, correct, or delete your personal data; object to or restrict certain processing; request data portability; withdraw consent; and lodge a complaint with your local data protection authority.",
      "If your data was entered into RidgeHQ by an Operator (for example, as a course or trip participant), please contact that Operator directly, as they control that data.",
    ],
  },
  {
    heading: "11. Cookies",
    body: [
      "This website uses essential cookies required for it to function, and may use analytics cookies to understand aggregate usage. You can control or disable cookies through your browser settings.",
    ],
  },
  {
    heading: "12. Children’s privacy",
    body: [
      "This website and the RidgeHQ platform are intended for business use by adults operating activity centers. We do not knowingly collect personal data directly from children. Where an Operator records details of a minor (for example, a participant on a diving or kitesurf course), that record is entered and controlled by the Operator, not collected directly from the child by RidgeHQ.",
    ],
  },
  {
    heading: "13. Changes to this policy",
    body: [
      "We may update this Privacy Policy from time to time. Material changes will be reflected by an updated \"Last updated\" date on this page.",
    ],
  },
  {
    heading: "14. Contact us",
    body: [
      "Questions about this policy can be sent to privacy@ridgehq.app or through the contact page.",
    ],
  },
],
};

export const termsOfService: LegalDoc = {
  path: "/terms",
  title: "Terms of Service",
  meta: { title: "Terms of Service", description: "The terms that govern use of the RidgeHQ website and live operations platform for dive centers, watersports schools, and rental operators." },
  updated: "July 2026",
  note: "These terms are written to reflect RidgeHQ's actual subscription plans and business model during our design partner and early access phase. They should still be reviewed by qualified legal counsel before general availability.",
  sections: [
  {
    heading: "1. Acceptance of terms",
    body: [
      "By accessing or using the RidgeHQ website or platform (the \"Service\"), you agree to these Terms of Service (\"Terms\"). If you do not agree, do not use the Service.",
    ],
  },
  {
    heading: "2. Description of service",
    body: [
      "RidgeHQ provides a live operations platform for dive centers, watersports schools, and rental operators, including a live agenda and scheduling, staff management, participant records, gear and rental tracking, point-of-sale and payments, online booking, trip manifests, notifications, reporting, and audit history.",
    ],
  },
  {
    heading: "3. Design partner and early access phase",
    body: [
      "RidgeHQ is currently in a design partner and early access phase. Features, pricing, and availability may change as the product develops. Access granted during this phase does not guarantee continued access to, or the availability of, specific features at general availability.",
    ],
  },
  {
    heading: "4. Accounts",
    body: [
      "You must provide accurate information when registering for the Service, are responsible for safeguarding your account credentials, and must notify us promptly of any unauthorized use of your account.",
    ],
  },
  {
    heading: "5. Subscription plans and pricing",
    body: [
      "RidgeHQ offers three monthly subscription plans — Starter (€49/month), Grow (€89/month), and Scale (€149/month) — each with 0% commission on direct bookings made through the platform.",
      "Plans, features, and pricing may change with reasonable notice. Design partners may receive separate founder pricing or extended free access, as described on our Design Partners page.",
    ],
  },
  {
    heading: "6. Billing and payment",
    body: [
      "Subscriptions are billed monthly in advance. Fees are exclusive of applicable taxes unless stated otherwise. Failure to pay may result in suspension or termination of access to the Service.",
      "You may cancel your subscription at any time; cancellation takes effect at the end of the current billing period. We do not provide prorated refunds for partial months, except where required by law.",
    ],
  },
  {
    heading: "7. Your data and Operator responsibilities",
    body: [
      "As an Operator (a dive center, watersports school, or rental operator using the Service), you are responsible for the accuracy, legality, and appropriate handling of any data you enter about your staff and customers or participants, including certification, license, and payment-related information.",
      "You act as the data controller for that information, and RidgeHQ acts as a data processor, as described in our Privacy Policy and, where applicable, a separate data processing agreement.",
    ],
  },
  {
    heading: "8. Acceptable use",
    body: [
      "You agree not to: use the Service for unlawful purposes; attempt to gain unauthorized access to the Service or to other accounts; interfere with or disrupt the Service’s operation; misuse participant or customer data collected through the Service; or resell or white-label the Service without our prior written consent.",
    ],
  },
  {
    heading: "9. Intellectual property",
    body: [
      "RidgeHQ, our logos, product names, and platform design are the property of RidgeHQ. These Terms do not grant you any rights to our trademarks or branding beyond what is necessary to use the Service. You retain ownership of the data you or your organization enters into the platform.",
    ],
  },
  {
    heading: "10. Third-party services",
    body: [
      "The Service may integrate with third-party payment processors, email and SMS providers, and other tools. Your use of those integrations may also be subject to the relevant third party’s own terms.",
    ],
  },
  {
    heading: "11. Service availability",
    body: [
      "We aim to keep the Service available and reliable, but we do not guarantee uninterrupted or error-free operation, particularly during the design partner and early access phase. We may perform maintenance, and features may be added, changed, or removed at any time.",
    ],
  },
  {
    heading: "12. Termination",
    body: [
      "We may suspend or terminate your access to the Service for breach of these Terms, non-payment, or as reasonably needed to protect the Service or other users. You may stop using the Service and close your account at any time.",
    ],
  },
  {
    heading: "13. Disclaimer of warranties",
    body: [
      "The Service is provided \"as is\" and \"as available,\" without warranties of any kind, express or implied, to the maximum extent permitted by applicable law.",
    ],
  },
  {
    heading: "14. Limitation of liability",
    body: [
      "To the maximum extent permitted by law, RidgeHQ will not be liable for indirect, incidental, special, or consequential damages arising from your use of the Service. Our total liability for any claim relating to the Service will not exceed the amount you paid us in the twelve (12) months preceding the claim.",
    ],
  },
  {
    heading: "15. Indemnification",
    body: [
      "You agree to indemnify and hold RidgeHQ harmless from claims, damages, or expenses arising out of your misuse of the Service or violation of these Terms.",
    ],
  },
  {
    heading: "16. Governing law",
    body: [
      "These Terms are governed by the laws of Spain, without regard to conflict-of-law principles, except where a different governing law is required by the mandatory consumer protection or data protection laws applicable to you.",
    ],
  },
  {
    heading: "17. Changes to these terms",
    body: [
      "We may update these Terms from time to time. Continued use of the Service after changes take effect constitutes acceptance of the revised Terms.",
    ],
  },
  {
    heading: "18. Contact",
    body: [
      "Questions about these Terms can be sent to legal@ridgehq.app or through the contact page.",
    ],
  },
],
};
