// Content model of the designed pages. Text lives in src/content/**, widgets
// are attached by slot id in the page's visuals file, and <DesignPage> lays
// both out. Strings may contain [label](/path) links; see plainText().

export interface LinkItem {
  label: string;
  href: string;
}

export interface CardItem {
  /** Small line above the title. */
  label?: string;
  title: string;
  body: string;
  link?: LinkItem;
  photo?: PhotoItem;
}

export interface PhotoItem {
  src: string;
  alt: string;
  /** A person: shown square, so the head is never cropped. */
  portrait?: boolean;
}

export interface ContentSection {
  /** Slot id: the page's visuals map can attach a widget to it. */
  id: string;
  step?: string;
  title: string;
  /** End of the title, shown in the accent style. */
  accent?: string;
  body?: string;
  bullets?: string[];
  links?: LinkItem[];
  pairs?: Pair[];
  steps?: FlowStepItem[];
  photo?: PhotoItem;
  cards?: CardItem[];
  /** Small print under the section. */
  note?: string;
  /** Page surface behind the section. Dark sections hold Copilot demos. */
  tone?: "soft" | "dark";
  /** Text above a full-width visual, instead of beside it. */
  wide?: boolean;
}

export interface FaqItem {
  question: string;
  answer: string;
}

/** Small "this is what you end up with" box in the closing panel. */
export interface Outcome {
  rows: { text: string; tag?: string; tone: "danger" | "warning" | "success" | "info" | "ai" | "neutral" }[];
  note?: string;
}

/** "Before" and "with RidgeHQ", side by side. */
export interface Pair {
  before: string;
  after: string;
}
/** One step of a numbered flow, with the label the app shows at that point. */
export interface FlowStepItem {
  title: string;
  body: string;
  badge?: string;
}

export interface PageContent {
  path: string;
  meta: { title: string; description: string };
  /** Breadcrumb after Home; the last entry is this page. */
  crumbs: LinkItem[];
  hero: {
    eyebrow: string;
    title: string;
    accent?: string;
    lead: string;
    tone?: "dark";
    /** Centre the text of a hero without a widget. */
    center?: boolean;
    chips?: string[];
    bullets?: string[];
    /** Main button; "Book a Demo" when left out, none when false (pages whose hero holds the form). */
    primary?: LinkItem | false;
    secondary?: LinkItem;
    /** Small print under the buttons. */
    note?: string;
    photo?: PhotoItem;
    /** Full photo with the widget overlapping its lower edge, instead of behind the widget. */
    photoFirst?: boolean;
  };
  facts?: [label: string, value: string][];
  sections: ContentSection[];
  faqTitle: string;
  faqs: FaqItem[];
  cta: { title: string; body: string; primary?: LinkItem; secondary?: LinkItem; outcome?: Outcome };
  /** ISO date of the last real content change; used as the sitemap lastmod. */
  /** Links after the closing panel. */
  related?: { title: string; groups: { label?: string; links: LinkItem[] }[] };
  updated: string;
}

/** Text with [label](/path) links reduced to their labels, for JSON-LD and metadata. */
export const plainText = (s: string) => s.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1");
