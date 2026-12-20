// Text of the company, AI and trust pages. Product statements come from the
// app's own documentation (roles, audit log, Copilot, MCP, tenancy); don't
// widen them here.
import { phone } from "@/lib/config/site";
import { planPriceSummary } from "@/lib/config/plans";
import type { PageContent } from "./types";

const UPDATED = "2026-12-20";

export const aboutPage: PageContent = {
  path: "/about",
  meta: {
    title: "About RidgeHQ: Software for Activity Businesses",
    description: "RidgeHQ builds one system for running activity businesses: bookings, schedule, staff, gear and payments. Founder-led, shaped with early operators.",
  },
  crumbs: [{ label: "About", href: "/about" }],
  hero: {
    eyebrow: "About RidgeHQ",
    title: "The activity is the easy part to see.",
    accent: "easy part to see.",
    lead: "Guests see a dive, a lesson or a day on the river. Behind it are bookings, people, gear, weather and payments that have to agree. We build software for activity businesses that keeps them in agreement.",
    primary: { label: "See the platform", href: "/platform" },
    secondary: { label: "Talk to us", href: "/contact" },
    photo: { src: "HOME-P3.webp", alt: "An activity team gets a group ready for the day." },
  },
  sections: [
    {
      id: "why",
      tone: "soft",
      title: "Why RidgeHQ exists.",
      body: "Most operators run the day on a booking widget, a spreadsheet, a group chat and a whiteboard. None of them talk to each other, so a person does. Usually it's the owner, usually at night.",
      pairs: [
        { before: "The operator connects the tools by hand", after: "One booking reaches the schedule, the gear and the till" },
        { before: "A change means telling four places", after: "A change is made once, and everyone sees it" },
        { before: "The numbers arrive at the end of the season", after: "The day closes with its own totals" },
      ],
    },
    {
      id: "direction",
      title: "What we're working towards.",
      cards: [
        { label: "Mission", title: "One trusted system for running the day", body: "Connect bookings, schedules, people, gear, payments and decisions, so operators get their time back and can change plans quickly." },
        { label: "Vision", title: "The operating system for activity businesses", body: "A small dive center or ski school should be able to run its day as well as a much larger company, without a large office." },
      ],
    },
    {
      id: "principles",
      tone: "soft",
      title: "How we decide what to build.",
      cards: [
        { title: "Operator value first", body: "A feature has to solve a problem worth more than the complexity it adds. We'd rather solve one problem well than fill a checklist." },
        { title: "Time is a real cost", body: "If a person has to copy something from one screen to another, that is our problem to remove." },
        { title: "Earn the renewal", body: "Keep RidgeHQ because it's useful, not because leaving is hard. Customers, fee statements and the gear maintenance register export as CSV." },
        { title: "Prices you can predict", body: "A flat monthly plan and 0% platform commission on direct bookings. A good month doesn't cost you more." },
        { title: "Trust before automation", body: "The AI works inside your team's roles. Medium- and high-risk changes wait for a confirm, and every action is logged." },
        { title: "Say what's missing", body: "Planned and partial features are labelled on this site. We lose some sales that way, and keep better ones." },
      ],
    },
    {
      id: "founder",
      title: "Who builds it.",
      body: "RidgeHQ is built and run by Kedar Vijay Kulkarni, a software engineer with more than 20 years of experience, based in Thane, Mumbai, India. As a solo founder, Kedar builds the product with AI coding assistants and works with early operators directly.",
      links: [
        { label: "Work with us as a design partner", href: "/design-partners" },
        { label: "Press kit", href: "/press" },
      ],
      photo: { src: "BOOK-DEMO-P1.webp", alt: "Kedar Vijay Kulkarni, founder of RidgeHQ", portrait: true },
    },
  ],
  faqTitle: "Questions about RidgeHQ, the company",
  faqs: [
    { question: "Who is behind RidgeHQ?", answer: "Kedar Vijay Kulkarni, a software engineer and solo founder in Thane, Mumbai, India. If you book a demo, that's who you talk to." },
    { question: "How far along is the product?", answer: "RidgeHQ is live and is recruiting its first operators through a paid Design Partner pilot. [What's live and what's planned](/integrations) is listed openly." },
    { question: "Which businesses is it for?", answer: "Operators who juggle people, time and gear: dive centers, surf, kite, sail and ski schools, outdoor operators, and kayak, bike and boat rental. See [all industries](/solutions)." },
    { question: "What happens if the company stays small?", answer: "Being small is why pilots get direct access to the founder. It's also a fair risk to weigh, so ask about data exports and your plan for leaving before you sign. We'll answer plainly." },
  ],
  cta: { title: "Help us build the next part.", body: "Show us how your day runs now. Design partners shape what we build first.", primary: { label: "Become a design partner", href: "/design-partners" }, secondary: { label: "Book a Demo", href: "/book-demo" } },
  updated: UPDATED,
};

export const contactPage: PageContent = {
  path: "/contact",
  meta: {
    title: "Contact RidgeHQ: Sales, Pilot and Security",
    description: "Contact RidgeHQ about a demo, the Design Partner pilot, security or a partnership. RidgeHQ is founder-led, so the person who builds it reads your message.",
  },
  crumbs: [{ label: "Contact", href: "/contact" }],
  hero: {
    eyebrow: "Contact RidgeHQ",
    title: "Ask the person who builds it.",
    accent: "who builds it.",
    lead: "Contact RidgeHQ with a question about the product, the pilot, security or a partnership. Write, and the founder reads it. Call, and our AI assistant answers and sets a time for a person to follow up.",
    primary: false,
    bullets: ["Say what you run and where", "Ask for the feature you can't live without", "If RidgeHQ isn't a fit, we'll tell you"],
    note: "For press, write to social@ridgehq.app or open the [press kit](/press).",
  },
  sections: [
    {
      id: "routes",
      photo: { src: "CONTACT-P1.webp", alt: "A rental shop owner types a message on the step of her shop at closing time." },
      tone: "soft",
      title: "Maybe the answer is already here.",
      cards: [
        { title: "See it working", body: "A live walkthrough set up like your operation.", link: { label: "Book a demo", href: "/book-demo" } },
        { title: "Join the pilot", body: "For operators who want to shape the product.", link: { label: "Design Partner pilot", href: "/design-partners" } },
        { title: "Check the price", body: "Three monthly plans, 0% commission on direct bookings.", link: { label: "See pricing", href: "/pricing" } },
        { title: "Security questions", body: "Roles, audit log, data separation and what isn't in place yet.", link: { label: "Security at RidgeHQ", href: "/security" } },
        { title: "Connect Claude or ChatGPT", body: "Setup steps for your own AI assistant.", link: { label: "Read the MCP guide", href: "/docs" } },
        { title: "A missing integration", body: "Tell us which tool you need and why.", link: { label: "Integrations", href: "/integrations" } },
      ],
    },
  ],
  faqTitle: "Before you write to RidgeHQ",
  faqs: [
    { question: "Can I call RidgeHQ?", answer: `Yes, on ${phone.display}. It's a US number, so your carrier's rates for calling the US apply. An AI assistant answers and says so at the start. It answers questions about the product and agrees a time for a demo or a callback, which a person then confirms.` },
    { question: "I booked an activity with a business that uses RidgeHQ. Can you help?", answer: "Please contact that business directly. They hold your booking and decide on changes and refunds. We can't change a booking for you." },
    { question: "What should I put in the message?", answer: "What you run, roughly how many staff and bookings you have, the tools you use today, and the one thing that costs you the most time." },
    { question: "Can I sign up without talking to anyone?", answer: "No. Every plan starts with a demo. Setup is done with you, so we both need to know it fits first." },
  ],
  cta: { title: "Rather see it than read about it?", body: "Book a demo and watch a day like yours run in RidgeHQ." },
  updated: UPDATED,
};

export const aiCopilotPage: PageContent = {
  path: "/ai-copilot",
  meta: {
    title: "AI Copilot for Activity Businesses",
    description: "An AI copilot for activity businesses: it reads today's sessions, gear, waivers and bookings, and asks you to confirm medium- and high-risk changes.",
  },
  crumbs: [{ label: "AI Copilot", href: "/ai-copilot" }],
  hero: {
    eyebrow: "AI Copilot · Grow and Scale plans",
    title: "It reads the whole day. You make the call.",
    accent: "You make the call.",
    lead: "RidgeHQ's AI copilot for activity businesses works on your live bookings, staff, gear and conditions. It finds what needs attention, prepares the change, and waits for your confirm when the change matters.",
    tone: "dark",
    secondary: { label: "Try the demo below", href: "#demo" },
    chips: ["Works inside staff roles", "Every action logged", "Your choice of AI model"],
  },
  sections: [
    {
      id: "demo",
      tone: "dark",
      step: "Try it",
      title: "Ask about the morning, then confirm one change.",
      accent: "then confirm one change.",
      body: "A fictional dive center before the boats go out. The tool names are the ones the app uses. Confirm or cancel, and watch the log.",
    },
    {
      id: "reads",
      photo: { src: "AI-COPILOT-P1.webp", alt: "A dive center manager reads the morning brief on a tablet while the crew loads cylinders." },
      title: "What you can ask.",
      body: "The answers come from the same records your team works on, not from a summary made last night.",
      cards: [
        { label: "The morning", title: "What needs attention today?", body: "A brief of the day: alerts, sessions without an instructor, weather outside your limits." },
        { label: "People", title: "Who still has no waiver?", body: "Unsigned and expired waivers on a trip, by name." },
        { label: "Gear", title: "Why is the prep list short?", body: "What is in service, what is on another trip, and what you don't have in that size." },
        { label: "Money", title: "Which orders are still unpaid?", body: "Recent bookings and open balances, if your role may see them." },
        { label: "Season", title: "Which days are slow?", body: "Quiet days, boats that stay empty and guests who come back." },
        { label: "Conditions", title: "Can we run the 16:00?", body: "Wind, swell and tide for the spot, next to your own limits." },
      ],
    },
    {
      id: "risk",
      tone: "soft",
      wide: true,
      title: "What happens before anything changes.",
      body: "Every tool has a risk level and a minimum role. Both are checked each time, and an Owner confirms like everyone else.",
    },
    {
      id: "limits",
      title: "What it won't do.",
      body: "The limits are part of the design, not a setting someone forgot.",
      bullets: [
        "Go beyond the role of the person using it. Revenue follows your visibility rule here too",
        "Skip the confirm on a medium- or high-risk change",
        "Send a drafted message to a guest by itself",
        "Let an outside assistant create or cancel a booking, or refund money",
      ],
      links: [{ label: "How we handle security", href: "/security" }],
    },
    {
      id: "model",
      tone: "soft",
      title: "Your choice of model.",
      body: "The Copilot runs on Anthropic by default. On the Scale plan, a manager can switch to OpenAI or to an Ollama model on your own server, or use your own API key. The log records which model carried out each action.",
      links: [{ label: "Use it from Claude or ChatGPT", href: "/docs" }],
    },
    {
      id: "app",
      title: "The same thing in the real app.",
      body: "A recording of the Copilot adding a session. It drafts the program, time, staff and capacity, shows the whole change, and writes nothing until you confirm.",
    },
  ],
  faqTitle: "AI copilot: common questions",
  faqs: [
    { question: "Can the AI change bookings by itself?", answer: "No. Creating, cancelling or refunding a booking is high risk: it's limited to senior roles and always waits for a confirm. Low-risk actions, such as suggesting a new time, run straight away and are logged." },
    { question: "Can I undo what it did?", answer: "Some actions, for one hour: moving or cancelling a session, assigning a participant or an instructor, and moving a rental or room block. Refunds, bookings and maintenance blocks have no undo, so they ask first." },
    { question: "Can it see things my staff shouldn't?", answer: "No. It works with the role of the person asking, and money figures follow the same visibility setting as your reports." },
    { question: "Which AI models can I use?", answer: "Anthropic by default. On the Scale plan, a manager can switch to OpenAI or to an Ollama model you host yourself, or use your own API key." },
    { question: "Which plans include it?", answer: "Grow and Scale. Starter doesn't include the Copilot or the connection to outside assistants. [Compare the plans](/pricing)." },
    { question: "Can I use it from Claude or ChatGPT?", answer: "Yes, over MCP, with access you can revoke. It can't create or cancel a booking or refund money that way. The [MCP guide](/docs) has the steps." },
  ],
  cta: { title: "Ask it about your own kind of day.", body: "In the demo we load activities like yours, and you ask the questions." },
  related: {
    title: "Read next",
    groups: [
      {
        links: [
          { label: "Role checks, confirmations and undo", href: "/blog/ai-permission-gating-safe-operations" },
          { label: "AI copilot for dive center scheduling", href: "/blog/ai-copilot-for-dive-center-scheduling-operations" },
          { label: "AI copilot in kayak booking software", href: "/blog/operational-ai-core-kayak-booking-software" },
          { label: "Automation", href: "/platform/automation" },
        ],
      },
    ],
  },
  updated: UPDATED,
};

export const docsPage: PageContent = {
  path: "/docs",
  meta: {
    title: "Connect Claude or ChatGPT to RidgeHQ (MCP)",
    description: "Connect Claude, ChatGPT or Claude Code to RidgeHQ over MCP: setup steps, what the assistant can and can't do, and how to take access away.",
  },
  crumbs: [{ label: "MCP guide", href: "/docs" }],
  hero: {
    eyebrow: "Docs · Model Context Protocol (MCP)",
    title: "Run your day from Claude or ChatGPT.",
    accent: "Claude or ChatGPT.",
    lead: "Connect an AI assistant you already use to your RidgeHQ account over MCP. Ask who is on Saturday's boat and get the answer from live data. It asks you to confirm before it moves anything.",
    primary: { label: "Set it up", href: "#connect" },
    secondary: { label: "What it can do", href: "#can" },
    note: "Needs a RidgeHQ account on the Grow or Scale plan. This isn't a public service.",
  },
  sections: [
    {
      id: "connect",
      tone: "soft",
      title: "Connect Claude or ChatGPT.",
      body: "The recommended way. You sign in with your own staff account, so there is no token to copy.",
      steps: [
        { title: "Open the page", body: "An Owner or Manager opens Settings, Access tokens, Connect an AI assistant. The server address is there." },
        { title: "Add a connector", body: "In your assistant, add a custom connector (custom MCP server) and paste the address." },
        { title: "Sign in", body: "Choose Connect and sign in to RidgeHQ with your staff account." },
        { title: "Allow", body: "Check the application name and the redirect address on the consent screen, then press Allow." },
      ],
      note: "The assistant gets exactly your permissions. A platform administrator account can't be used, because it doesn't belong to one business.",
    },
    {
      id: "token",
      title: "Connect Claude Code or a script.",
      body: "Command-line clients use a personal access token. Treat it like a password: one token per person or tool, never in a chat or a shared document.",
      steps: [
        { title: "Create it", body: "Settings, Access tokens, Create token." },
        { title: "Name and limit it", body: "Name it for the person and the tool, and choose the lowest role that does the job." },
        { title: "Copy it once", body: "The token is shown one time. RidgeHQ stores only a hash of it." },
        { title: "Add it to the client", body: "Send it in the Authorization header, for example with claude mcp add in Claude Code." },
      ],
    },
    {
      id: "can",
      tone: "soft",
      title: "What it can do.",
      body: "Reading never changes anything. Low-risk actions run straight away and are logged. Everything above that asks you first.",
      cards: [
        { label: "Reads", title: "The day and the records", body: "Morning brief, sessions, bookings, customers, availability of gear and rooms, spots and conditions, waivers, partners, staff and the audit log." },
        { label: "Runs and logs", title: "Small steps", body: "Check a participant in, show or hide a session on your booking page, suggest a new time for weather." },
        { label: "Asks first", title: "Scheduling changes", body: "Create or move a session, move a participant, move a rental or room block, hold gear for maintenance, cancel a trip." },
      ],
    },
    {
      id: "cannot",
      title: "What it can never do.",
      body: "These stay on the normal RidgeHQ screens, whatever role or token is used.",
      bullets: ["Create or cancel a booking", "Take a payment or give a refund", "Change settings, staff, partners or waiver templates", "Delete records", "See another business's data"],
      links: [{ label: "Security at RidgeHQ", href: "/security" }],
    },
    {
      id: "control",
      tone: "soft",
      title: "Who is in control.",
      cards: [
        { title: "One business per request", body: "Every request is tied to your business, and the database enforces it, not only the app." },
        { title: "Standard sign-in", body: "OAuth 2.1 with PKCE and a consent screen that shows the exact redirect address." },
        { title: "A visible trail", body: "Changes made through an assistant are in your audit log, with the assistant named as the origin." },
        { title: "Off in one step", body: "Revoke a personal access token and its next request is refused. An assistant connected by sign-in can keep access it already holds for a while after you disconnect it. To cut that off at once, deactivate the staff account." },
      ],
      note: "Answers pass through the assistant you chose, under that provider's terms. Share only what you're comfortable sharing with them. See our [privacy policy](/privacy).",
    },
  ],
  faqTitle: "Connecting an AI assistant: questions",
  faqs: [
    { question: "Do I need a RidgeHQ account?", answer: "Yes, on the Grow or Scale plan. Starter doesn't include the AI features." },
    { question: "Which assistants work?", answer: "Claude on the web or desktop and ChatGPT, through a custom connector. Claude Code and other command-line MCP clients use a personal access token." },
    { question: "Can it book, cancel or refund?", answer: "No. Those tools aren't offered over MCP at all." },
    { question: "How do I take access away?", answer: "For a personal access token: Settings, Access tokens, Revoke. For a connected assistant: disconnect it in Claude or ChatGPT; access it already holds can last a while longer. Deactivating the staff account that approved it ends access at once." },
    { question: "Is the server listed in an MCP directory?", answer: "Yes. It is in the [official MCP Registry](https://registry.modelcontextprotocol.io/v0/servers?search=app.ridgehq) as app.ridgehq/mcp, and [on Glama](https://glama.ai/mcp/connectors/app.ridgehq/mcp)." },
  ],
  cta: { title: "See it answer about a real-looking day.", body: "In the demo we connect an assistant to example data and ask it about Saturday's boat.", secondary: { label: "Meet the Copilot", href: "/ai-copilot" } },
  updated: UPDATED,
};

export const securityPage: PageContent = {
  path: "/security",
  meta: {
    title: "Security and Data Protection at RidgeHQ",
    description: "Security at RidgeHQ: server-checked roles, data kept separate per business in the database, an audit log, HTTPS everywhere, and what isn't in place yet.",
  },
  crumbs: [{ label: "Security", href: "/security" }],
  hero: {
    eyebrow: "Security and data protection",
    title: "Who can see it, who changed it, and what's missing.",
    accent: "and what's missing.",
    lead: "You trust your software with guest details, waivers, staff pay and revenue. This page explains RidgeHQ's security in plain words, including the parts that aren't there yet.",
    primary: { label: "Ask a security question", href: "/contact" },
    secondary: { label: "What isn't in place", href: "#missing" },
  },
  facts: [
    ["Connections", "HTTPS only, HSTS preload"],
    ["Data separation", "Enforced in the database"],
    ["Staff roles", "Seven, checked on the server"],
    ["Certifications", "None yet"],
  ],
  sections: [
    {
      id: "roles",
      tone: "soft",
      title: "Roles are checked on the server.",
      body: "There are seven: Owner, Manager, Head Instructor, Instructor, Assistant, Divemaster and Pilot. Hiding a button is never the only protection. A guessed link or a direct API call gets the same check.",
      bullets: ["One ranking for the app, the Copilot and outside assistants", "Only an Owner can grant or change the Owner role", "Settings, staff and access tokens are for managers"],
      links: [{ label: "Staff and roles", href: "/platform/staff" }],
    },
    {
      id: "revenue",
      title: "You decide who sees money.",
      body: "One setting per business says which roles see revenue, payments and other money figures. Reports, the dashboard and AI answers all follow it. Trip counts and participant numbers carry no money, so the whole team can see them.",
    },
    {
      id: "more",
      tone: "soft",
      title: "The rest of the controls.",
      cards: [
        { title: "A record of changes", body: "Changes by staff and by the Copilot go into an audit log. Managers and instructors can filter it and open each entry." },
        { title: "One business, its own rows", body: "Row-level security in PostgreSQL means a query for one business can't return another's records, even if the app code were wrong." },
        { title: "AI with two gates", body: "The role of the person asking, and the risk of the action. Medium- and high-risk changes also wait for a confirm, Owners included." },
        { title: "Revocable access", body: "An access token for an outside assistant carries a role no higher than Manager, is stored as a hash, and stops on the next request after you revoke it. An assistant connected by sign-in uses that person's own role." },
        { title: "Encrypted connections", body: "Every page and API call uses HTTPS. Plain HTTP is redirected, and HSTS preload is on." },
        { title: "Controlled embedding", body: "The admin app can't be shown inside another site. Your booking widget can, and you can limit it to your own domains." },
      ],
      links: [
        { label: "How outside assistants connect", href: "/docs" },
        { label: "Data separation explained", href: "/blog/database-level-multi-tenancy-for-dive-centers" },
      ],
    },
    {
      id: "missing",
      title: "What isn't in place yet.",
      body: "RidgeHQ is an early-stage product, and we'd rather tell you than let you assume.",
      bullets: ["No SOC 2 or ISO 27001 certification", "If you need a specific control before you can switch, ask. We'll say whether it exists"],
      links: [
        { label: "Privacy policy", href: "/privacy" },
        { label: "Ask us", href: "/contact" },
      ],
    },
  ],
  faqTitle: "Security: common questions",
  faqs: [
    { question: "Can an instructor see our revenue?", answer: "Only if you allow it. You choose which roles see money figures, and the rule covers reports, the dashboard and Copilot answers." },
    { question: "Can the Copilot change things without asking?", answer: "Only low-risk steps, such as suggesting a new time, and those are logged. Anything rated medium or high risk shows you the change and waits." },
    { question: "What can an outside AI assistant do?", answer: "What its role allows, from a fixed list of tools. It can't create or cancel a booking or refund money over MCP." },
    { question: "Can we see who changed a session?", answer: "Yes. The audit log shows what changed and whether a person or the AI did it." },
    { question: "Can we get our data out?", answer: "Yes. Customers, staff fee statements and the gear maintenance register export as CSV, and invoices print as PDF." },
    { question: "Are you SOC 2 or ISO 27001 certified?", answer: "No. RidgeHQ holds no third-party security certification today." },
  ],
  cta: { title: "Bring your security questions.", body: "Put them in the demo request, and we'll go through them with the product open." },
  updated: UPDATED,
};

export const pressPage: PageContent = {
  path: "/press",
  meta: {
    title: "RidgeHQ Press Kit: Facts, Logo and Contact",
    description: "The RidgeHQ press kit: a short and a long description, a fact sheet, the founder's background, logo files and a contact for journalists.",
  },
  crumbs: [{ label: "Press", href: "/press" }],
  hero: {
    eyebrow: "RidgeHQ press kit",
    title: "Everything you need to write about us.",
    accent: "to write about us.",
    lead: "Copy the text, download the logo, check the facts. For an interview, a screenshot or anything that isn't here, write to social@ridgehq.app.",
    primary: { label: "Download the logo", href: "#brand" },
    secondary: { label: "Read the facts", href: "#facts" },
  },
  sections: [
    {
      id: "boilerplate",
      tone: "soft",
      title: "About RidgeHQ, ready to copy.",
      cards: [
        {
          label: "Short",
          title: "One sentence",
          body: "RidgeHQ is software for activity businesses that keeps bookings, schedules, staff, gear and payments in one live system for dive centers, surf schools, ski schools and other operators.",
        },
        {
          label: "Long",
          title: "One paragraph",
          body: "Dive centers, schools and rental operators often run the day on a booking widget, a spreadsheet, a messaging app and a whiteboard. RidgeHQ replaces them with one system, where a booking reaches the schedule, the gear list and the payment record. It includes a waiver for each participant, staff roles, and an AI Copilot that asks for a confirm before medium- and high-risk changes. RidgeHQ charges 0% platform commission on direct bookings and is recruiting its first operators through a paid Design Partner pilot.",
        },
      ],
    },
    {
      id: "founder",
      title: "The founder.",
      body: "Kedar Vijay Kulkarni is a software engineer with more than 20 years of experience, based in Thane, Mumbai, India. Kedar builds and runs RidgeHQ alone, with AI coding assistants instead of a team, and works with early operators through the [Design Partner pilot](/design-partners).",
      links: [{ label: "More about RidgeHQ", href: "/about" }],
      photo: { src: "BOOK-DEMO-P1.webp", alt: "Kedar Vijay Kulkarni, founder of RidgeHQ", portrait: true },
    },
  ],
  faqTitle: "Press questions",
  faqs: [
    { question: "What is RidgeHQ?", answer: "Software that runs an activity business from one system: online bookings, schedule, staff, gear, waivers and payments." },
    { question: "Who founded it?", answer: "Kedar Vijay Kulkarni, a solo founder and software engineer based in Thane, Mumbai, India." },
    { question: "Can businesses buy it today?", answer: `Yes, through a demo. ${planPriceSummary}, plus tax. There is no self-service signup.` },
    { question: "How is the name written?", answer: "RidgeHQ, one word, with a capital R, H and Q." },
  ],
  cta: { title: "Writing a story?", body: "Tell us your angle and your deadline, and we'll send what you need.", primary: { label: "Contact us", href: "/contact" }, secondary: { label: "Read the blog", href: "/blog" } },
  updated: UPDATED,
};
