import { CallCard } from "@/components/site/CallLinks";
import { BarChart3, Bot, CalendarDays, CreditCard, Globe, Handshake, Package, Plug, Ship, Users, Wrench, Zap, type LucideIcon } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { PageBreadcrumbs } from "@/components/seo/PageBreadcrumbs";
import { StructuredData } from "@/components/seo/StructuredData";
import { ArrowLink, Bullets, Eyebrow, FaqSection, FinalCta, Photo } from "@/components/site/blocks";
import { AppBadge } from "@/components/widgets/app";
import { RichText } from "@/components/site/RichText";
import type { CardItem, ContentSection, Outcome, PageContent } from "@/content/types";
import { webPageJsonLd, type WebPageType } from "@/lib/webPageJsonLd";

export type Visuals = Partial<Record<string, ReactNode>>;

/** Icon of a card, by the page it opens. */
const ICONS: Record<string, LucideIcon> = {
  "/platform/scheduling": CalendarDays,
  "/platform/resources": Wrench,
  "/platform/gear-rentals": Package,
  "/platform/customers-participants": Users,
  "/platform/bookings-pos": Globe,
  "/platform/payments": CreditCard,
  "/platform/agents-channels": Handshake,
  "/platform/automation": Zap,
  "/platform/analytics": BarChart3,
  "/platform/fleet": Ship,
  "/ai-copilot": Bot,
  "/integrations": Plug,
};

function Title({ text, accent, className }: { text: string; accent?: string; className: string }) {
  if (!accent || !text.endsWith(accent)) return <>{text}</>;
  return (
    <>
      {text.slice(0, -accent.length)}
      <span className={className}>{accent}</span>
    </>
  );
}

const ROW_TONE: Record<Outcome["rows"][number]["tone"], string> = {
  danger: "bg-st-danger/10 text-st-danger-text",
  warning: "bg-st-warning/10 text-st-warning-text",
  success: "bg-st-success/10 text-st-success-text",
  info: "bg-st-info/10 text-st-info-text",
  ai: "bg-app-bg",
  neutral: "bg-app-bg",
};

function OutcomeBox({ rows, note }: Outcome) {
  return (
    <div data-theme="light" className="rounded-xl border border-white/10 bg-white p-4 text-app-text">
      <p className="mb-3 text-right">
        <span className="demo-badge">Demo data</span>
      </p>
      <ul className="space-y-2 text-[13px]">
        {rows.map((r) => (
          <li key={r.text} className={`flex items-center justify-between gap-3 rounded-md px-3 py-2.5 ${r.tag ? "bg-app-bg" : ROW_TONE[r.tone]}`}>
            <span>{r.text}</span>
            {r.tag ? <AppBadge tone={r.tone}>{r.tag}</AppBadge> : null}
          </li>
        ))}
      </ul>
      {note ? <p className="mt-3 text-[12px] text-app-muted">{note}</p> : null}
    </div>
  );
}

function Cards({ cards }: { cards: CardItem[] }) {
  const cols = cards.length === 4 && cards[0].photo ? "sm:grid-cols-2 lg:grid-cols-4" : cards.length === 2 || cards.length === 4 ? "md:grid-cols-2" : "md:grid-cols-2 lg:grid-cols-3";
  // One icon alone in a row looks like a mistake.
  const icons = cards.filter((c) => c.link && ICONS[c.link.href]).length > 1;
  return (
    <div className={`mt-10 grid gap-6 ${cols}`}>
      {cards.map((c) => {
        const Icon = icons && c.link && !c.label && !c.photo ? ICONS[c.link.href] : undefined;
        const inner = (
          <>
            {Icon ? (
              <span className="mb-4 grid h-10 w-10 place-items-center rounded-lg bg-accent/10 text-accent">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
            ) : null}
            {c.photo ? <Photo {...c.photo} className="mb-5 aspect-[3/2]" sizes="(min-width: 1024px) 33vw, 100vw" /> : null}
            {c.label ? <p className="num text-xs font-semibold text-accent">{c.label}</p> : null}
            <h3 className={`font-semibold ${c.label ? "mt-2" : ""}`}>{c.title}</h3>
            <p className="mt-2 text-sm leading-6 text-ink-2">{c.link ? c.body : <RichText text={c.body} />}</p>
            {c.link ? <span className="mt-auto pt-5 text-sm font-semibold text-accent">{c.link.label} →</span> : null}
          </>
        );
        return c.link ? (
          <Link key={c.title} href={c.link.href} className="card flex flex-col p-6 transition hover:border-accent/40">
            {inner}
          </Link>
        ) : (
          <div key={c.title} className={`card p-6 ${cards.some((x) => x.link) ? "bg-soft" : ""}`}>
            {inner}
          </div>
        );
      })}
    </div>
  );
}

function SectionBlock({ s, visual, flip }: { s: ContentSection; visual?: ReactNode; flip: boolean }) {
  const dark = s.tone === "dark";
  const text = (
    <>
      {s.step ? (
        dark ? (
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-medium text-white/80">
            {s.step}
          </span>
        ) : (
          <p className="num text-sm font-semibold text-accent">{s.step}</p>
        )
      ) : null}
      <h2 className={`${s.step ? "mt-3" : ""} text-[28px] leading-tight font-bold md:text-[36px]`}>
        <Title text={s.title} accent={s.accent} className={dark ? "text-white/60" : "text-gradient"} />
      </h2>
      {s.body ? (
        <p className={`mt-4 text-[17px] leading-7 ${dark ? "text-white/70" : "text-ink-2"}`}>
          <RichText text={s.body} dark={dark} />
        </p>
      ) : null}
      {s.bullets ? <Bullets items={s.bullets.map((b) => <RichText key={b} text={b} />)} /> : null}
      {s.links?.length ? (
        <div className="mt-5 flex flex-wrap gap-x-6">
          {s.links.map((l) =>
            dark ? (
              <Link
                key={l.href + l.label}
                href={l.href}
                className="inline-flex min-h-11 items-center gap-1 font-semibold text-white underline decoration-white/40 underline-offset-4 hover:decoration-white"
              >
                {l.label} <span aria-hidden="true">→</span>
              </Link>
            ) : (
              <ArrowLink key={l.href + l.label} href={l.href} className="">
                {l.label}
              </ArrowLink>
            ),
          )}
        </div>
      ) : null}
      {s.note && !s.cards ? (
        <p className={`mt-4 text-sm ${dark ? "text-white/70" : "text-ink-3"}`}>
          <RichText text={s.note} dark={dark} />
        </p>
      ) : null}
    </>
  );
  const surface = dark ? "relative overflow-hidden bg-obsidian text-white" : s.tone === "soft" ? "bg-soft" : "";
  const glow = dark ? (
    <div
      className="pointer-events-none absolute -top-40 left-1/3 h-[480px] w-[480px] rounded-full bg-accent-2/30 blur-[120px]"
      aria-hidden="true"
    />
  ) : null;

  if (s.pairs)
    return (
      <section id={s.id} className={`${surface} scroll-mt-20 py-16 md:py-24`}>
        <div className="container-rh grid items-center gap-10 lg:grid-cols-12 [&>*]:min-w-0">
          <div className="lg:col-span-5">
            {text}
            {s.photo ? <Photo {...s.photo} className="mt-8 aspect-[4/3]" sizes="(min-width: 1024px) 40vw, 100vw" /> : null}
          </div>
          <ol className="grid gap-4 lg:col-span-7">
            {s.pairs.map((p) => (
              <li key={p.before} className="card grid gap-4 p-5 sm:grid-cols-2 sm:p-6">
                <div>
                  <p className="text-xs font-semibold tracking-wider text-ink-3 uppercase">Before</p>
                  <p className="mt-2 text-[15px] text-ink-2">{p.before}</p>
                </div>
                <div className="border-t border-line pt-4 sm:border-t-0 sm:border-l sm:pt-0 sm:pl-5">
                  <p className="text-xs font-semibold tracking-wider text-ok-text uppercase">With RidgeHQ</p>
                  <p className="mt-2 text-[15px] font-medium">{p.after}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
    );
  if (s.steps)
    return (
      <section id={s.id} className={`${surface} scroll-mt-20 py-16 md:py-24`}>
        <div className="container-rh">
          <div className="grid items-end gap-8 lg:grid-cols-12 [&>*]:min-w-0">
            <div className="lg:col-span-7">{text}</div>
            {s.photo ? (
              <div className="lg:col-span-5">
                <Photo {...s.photo} className="aspect-[3/2]" sizes="(min-width: 1024px) 40vw, 100vw" />
              </div>
            ) : null}
          </div>
          <ol className={`mt-10 grid gap-3 sm:grid-cols-2 ${s.steps.length > 5 ? "lg:grid-cols-3" : s.steps.length === 4 ? "lg:grid-cols-4" : "lg:grid-cols-5"}`}>
            {s.steps.map((p, i) => (
              <li key={p.title} className="card flex flex-col p-5">
                <p className="num text-xs font-semibold text-accent">Step {i + 1}</p>
                <h3 className="mt-2 font-semibold">{p.title}</h3>
                <p className="mt-2 flex-1 text-[14px] leading-6 text-ink-2">{p.body}</p>
                {p.badge ? (
                  <p className="mt-4 w-fit rounded-full bg-white" data-theme="light">
                    <span className="sr-only">In the app: </span>
                    <AppBadge tone={i === s.steps!.length - 1 ? "success" : "info"}>{p.badge}</AppBadge>
                  </p>
                ) : null}
              </li>
            ))}
          </ol>
          {s.steps.some((p) => p.badge) ? <p className="mt-4 text-xs text-ink-3">Labels show how each step appears in the app, with demo data.</p> : null}
        </div>
      </section>
    );

  // Cards, dark Copilot bands and text-only sections run full width; the rest is text beside a visual.
  if (s.cards || dark || s.wide || (!visual && !s.photo)) {
    return (
      <section id={s.id} data-theme={dark ? "dark" : undefined} className={`${surface} scroll-mt-20 py-16 md:py-24`}>
        {glow}
        <div className="container-rh relative">
          <div className="max-w-[720px]">{text}</div>
          {s.photo ? <Photo {...s.photo} className="mt-8 aspect-[21/9]" sizes="100vw" /> : null}
          {s.cards ? <Cards cards={s.cards} /> : null}
          {s.cards && s.note ? (
            <p className={`mt-6 text-sm leading-6 ${dark ? "text-white/70" : "text-ink-2"}`}>
              <RichText text={s.note} dark={dark} />
            </p>
          ) : null}
          {visual ? <div className="mt-10">{visual}</div> : null}
        </div>
      </section>
    );
  }
  return (
    <section id={s.id} className={`${surface} scroll-mt-20 py-14 md:py-20`}>
      <div className="container-rh grid items-center gap-12 lg:grid-cols-2 [&>*]:min-w-0">
        <div className={flip ? "lg:order-2" : ""}>
          {text}
          {s.photo && visual ? <Photo {...s.photo} className="mt-8 aspect-[3/2] max-w-md" sizes="(min-width: 480px) 448px, 100vw" /> : null}
        </div>
        <div className={flip ? "lg:order-1" : ""}>{visual ?? (s.photo ? <Photo src={s.photo.src} alt={s.photo.alt} className={s.photo.portrait ? "mx-auto aspect-square max-w-sm" : "aspect-[3/2]"} /> : null)}</div>
      </div>
    </section>
  );
}

/** A designed page: hero, facts, sections with their widgets, FAQ and closing panel. */
export function DesignPage({
  content: c,
  visuals = {},
  jsonLd,
  closing,
  nav,
  list,
  type,
  intro,
  children,
}: {
  content: PageContent;
  /** Widgets by section id; "hero" sits in the hero. */
  visuals?: Visuals;
  /** Page-type structured data beyond WebPage, BreadcrumbList and FAQPage. */
  jsonLd?: Record<string, unknown>;
  /** Widget in the closing panel. */
  closing?: ReactNode;
  /** Links between sibling pages, above the hero text. */
  nav?: { label: string; href: string }[];
  /** Pages a hub lists: makes the page a CollectionPage with an ItemList. */
  list?: { name: string; href: string }[];
  /** Schema type of a page that isn't a plain WebPage or a hub. */
  type?: WebPageType;
  /** Section right after the hero, e.g. the plan cards. */
  intro?: ReactNode;
  /** Extra sections before the FAQ. */
  children?: ReactNode;
}) {
  // A page whose hero holds a form keeps its photo under the text.
  const form = c.hero.primary === false;
  const hero =
    form ? (
      visuals.hero
    ) : visuals.hero && c.hero.photo && c.hero.photoFirst ? (
      <div>
        <Photo {...c.hero.photo} priority />
        <div className="relative -mt-10 px-3 sm:-mt-20 sm:px-10">{visuals.hero}</div>
      </div>
    ) : visuals.hero && c.hero.photo ? (
      // The photo shows behind the widget, as on the design.
      <div className="relative lg:pt-10">
        <Photo {...c.hero.photo} priority className="aspect-[16/7] lg:absolute lg:top-0 lg:-right-8 lg:aspect-auto lg:h-[70%] lg:w-3/5" />
        <div className="relative -mt-8 px-2 lg:mt-0 lg:px-0">{visuals.hero}</div>
      </div>
    ) : (
      (visuals.hero ?? (c.hero.photo ? <Photo {...c.hero.photo} priority /> : null))
    );
  const dark = c.hero.tone === "dark";
  const primary = c.hero.primary ?? { label: "Book a Demo", href: "/book-demo" };
  const flips = c.sections.map((s) => !s.cards && !s.pairs && !s.steps && !s.wide && s.tone !== "dark" && Boolean(visuals[s.id] || s.photo));
  return (
    <>
      <StructuredData data={webPageJsonLd({ path: c.path, name: c.meta.title, description: c.meta.description, ...(list ? { type: "CollectionPage" as const, items: list } : { type }) })} />
      {jsonLd ? <StructuredData data={jsonLd} /> : null}

      <section data-theme={dark ? "dark" : undefined} className={`relative overflow-clip pt-6 pb-14 md:pb-20 ${dark ? "bg-obsidian text-white" : ""}`}>
        {dark ? null : <div className="grid-texture pointer-events-none absolute inset-0" aria-hidden="true" />}
        <div
          className={`pointer-events-none absolute -top-40 h-[520px] w-[520px] rounded-full ${dark ? "left-1/3 bg-accent-2/30 blur-[120px]" : "right-[-10%] bg-accent/10 blur-3xl"}`}
          aria-hidden="true"
        />
        <div className="container-rh relative">
          <PageBreadcrumbs trail={c.crumbs} />
          <div className={`mt-6 grid gap-10 md:mt-10 ${form ? "items-start" : "items-center"} [&>*]:min-w-0 ${hero ? "lg:grid-cols-12 lg:gap-12" : ""}`}>
            <div className={hero ? `lg:col-span-5 ${form && !c.hero.photo ? "lg:sticky lg:top-24" : ""}` : c.hero.center ? "mx-auto max-w-[760px] text-center" : "max-w-[760px]"}>
              {nav ? (
                <nav aria-label="Parts of the platform" className="mb-5">
                  <ul className="inline-flex rounded-full border border-line bg-bg p-1 text-sm font-medium">
                    {nav.map((n) => (
                      <li key={n.href}>
                        <Link
                          href={n.href}
                          aria-current={n.href === c.path ? "page" : undefined}
                          className="inline-flex min-h-11 items-center rounded-full px-4 text-ink-2 hover:text-ink aria-[current=page]:bg-ink aria-[current=page]:text-bg"
                        >
                          {n.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </nav>
              ) : null}
              <div>
                <Eyebrow>{c.hero.eyebrow}</Eyebrow>
              </div>
              <h1 className="mt-5 text-[36px] leading-[1.07] font-extrabold md:text-[48px]">
                <Title text={c.hero.title} accent={c.hero.accent} className={dark ? "text-white/60" : "text-gradient"} />
              </h1>
              <p className="mt-5 text-[17px] leading-7 text-ink-2">{c.hero.lead}</p>
              {c.hero.bullets ? <Bullets items={c.hero.bullets.map((b) => <RichText key={b} text={b} />)} /> : null}
              {primary || c.hero.secondary ? (
                <div className={`mt-8 flex flex-wrap items-center gap-3 ${c.hero.center ? "justify-center" : ""}`}>
                  {primary ? (
                    <Link href={primary.href} className="btn-cta tap">
                      {primary.label} <span aria-hidden="true">→</span>
                    </Link>
                  ) : null}
                  {c.hero.secondary ? (
                    <Link href={c.hero.secondary.href} className="btn-ghost tap">
                      {c.hero.secondary.label}
                    </Link>
                  ) : null}
                </div>
              ) : null}
              {c.hero.note ? (
                <p className="mt-5 text-sm text-ink-2">
                  <RichText text={c.hero.note} />
                </p>
              ) : null}
              {form ? <CallCard /> : null}
              {form && c.hero.photo ? <Photo src={c.hero.photo.src} alt={c.hero.photo.alt} priority className="mt-8 aspect-[4/3]" /> : null}
              {c.hero.chips ? (
                <ul className={`mt-6 flex flex-wrap gap-2 text-xs font-medium text-ink-2 ${c.hero.center ? "justify-center" : ""}`} aria-label="Key facts">
                  {c.hero.chips.map((chip) => (
                    <li key={chip} className="inline-flex items-center gap-1.5 rounded-full border border-line bg-bg px-3 py-1.5">
                      <span className="text-ok-text" aria-hidden="true">
                        ●
                      </span>
                      {chip}
                    </li>
                  ))}
                </ul>
              ) : null}
            </div>
            {hero ? <div className="lg:col-span-7">{hero}</div> : null}
          </div>
        </div>
      </section>

      {c.facts ? (
        <section className="border-y border-line bg-bg py-6" aria-label="Facts">
          <dl className="container-rh grid grid-cols-2 gap-x-6 gap-y-4 text-sm md:grid-cols-4">
            {c.facts.map(([k, v]) => (
              <div key={k}>
                <dt className="text-xs tracking-wider text-ink-3 uppercase">{k}</dt>
                <dd className="mt-0.5 font-semibold">{v}</dd>
              </div>
            ))}
          </dl>
        </section>
      ) : null}

      {intro}
      {c.sections.map((s, i) => (
        <SectionBlock key={s.id} s={s} visual={visuals[s.id]} flip={flips.slice(0, i + 1).filter(Boolean).length % 2 === 0} />
      ))}
      {children}
      {c.faqs.length ? <FaqSection title={c.faqTitle} faqs={c.faqs} /> : null}
      <FinalCta title={c.cta.title} body={c.cta.body} primary={c.cta.primary} secondary={c.cta.secondary} aside={closing ?? (c.cta.outcome ? <OutcomeBox {...c.cta.outcome} /> : undefined)} />
      {c.related ? (
        <section className="border-t border-line py-12" aria-labelledby="related-title">
          <div className="container-rh">
            <h2 id="related-title" className="text-lg font-bold">
              {c.related.title}
            </h2>
            <div className="mt-5 grid gap-8 md:grid-cols-3">
              {c.related.groups.map((g, i) => (
                <div key={g.label ?? i} className={g.label ? "" : "md:col-span-3"}>
                  {g.label ? <h3 className="text-xs font-semibold tracking-wider text-ink-3 uppercase">{g.label}</h3> : null}
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {g.links.map((l) => (
                      <li key={l.href}>
                        <Link
                          href={l.href}
                          className="inline-flex min-h-11 items-center rounded-full border border-line px-4 text-sm font-medium text-ink-2 hover:border-ink hover:text-ink"
                        >
                          {l.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>
      ) : null}
    </>
  );
}
