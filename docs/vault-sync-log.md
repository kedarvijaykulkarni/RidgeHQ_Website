# Vault ↔ Website Sync Log

This is the website repo's half of a two-way channel with the Brain vault at
`D:\work\RidgeHQAPP\Brain\RidgeHQAPP\wiki` (see the `ai-discoverability-sync` skill for the
full procedure). Append-only, newest entry first.

- **Pull** (vault → website): read `wiki/index.md`'s dated update sections and `wiki/log.md`
  newer than this file's last entry date; diff against the 7 AI-discoverability surfaces;
  apply what's safe and non-consequential (copy accuracy fixes); flag anything consequential
  (pricing, positioning pivots, claims that need a business decision) instead of publishing
  it unasked.
- **Push** (website → vault): when work on the website surfaces something the app/business
  side should know — a pending idea, a confirmed-accurate or confirmed-inaccurate claim, a
  content gap that depends on a product decision — append an entry to `wiki/log.md` in the
  vault (type `query`, matching its existing format) so the next session working in that vault
  sees it.

---

## [2026-09-12] pull check — MCP-Server.md / AI-Copilot.md read for #14 proposal

**Read:** `wiki/development-reference/Modules/MCP-Server.md`,
`wiki/development-reference/Modules/AI-Copilot.md` (in full).

**Finding:** RidgeHQAPP already has a shipped, production MCP server (PAT +
OAuth 2.1, role/risk-gated tool allowlist via the same registry the AI
Copilot uses, tenant isolation, audit-origin labelling, no high-risk tool
ever MCP-reachable). This changed the shape of the website repo's #14
proposal significantly — the "authenticated customer tools, future work"
half the tracking issue asked that document to scope turned out to already
exist in the product, not need designing from scratch. `docs/mcp-chatgpt-integration.md`
was written accordingly: it references the existing implementation as
precedent rather than re-proposing it, and scopes new proposal content to a
public/pre-sales-only tool surface for `ridgehq.app` specifically.

Nothing here needs a vault-side change — this is a pull, not a correction to
anything recorded there.

**Pushed to vault:** see `wiki/log.md` `[2026-09-12] query` entry (paired
write-back, same finding).

**Next sync should start from:** whatever is dated after `MCP-Server.md`'s
`last_reviewed: 2026-09-12 (updated: #166 publish/list repo prep)` note.

---

## [2026-09-12] pull check — competitors.md sourced for comparison pages (#11)

**Read:** `wiki/competitors.md` (2026-09-04 revision) §2–5, in full.

**Findings:**

1. **Comparison pages built as unnamed categories, not named competitors.** Issue #11
   originally asked for named pages (e.g. "RidgeHQ vs. FareHarbor"). This vault's own
   convention (leaving even the market leader unnamed, §1 note) plus this repo's standing
   `marketing-copy-guardrails` rule ("never name it or any competitor on the site" — founder
   is ex-incumbent, strict IP/non-compete line) meant named pages weren't safe to build
   without an explicit decision. The user was asked and chose unnamed category comparisons
   instead — `/compare/commission-based-booking-platforms` and
   `/compare/spreadsheets-and-manual-tools` — sourced from §3 (Set B) and §4 (Set C) without
   attributing any figure to a specific company.
2. **Standing rule applied: don't lead with 0% commission.** §5 explicitly states 0% commission
   is "table stakes, not differentiation" and already claimed by roughly half the named
   market — leading with it was flagged in code review and corrected; the commission
   comparison page now leads with the AI-copilot-in-the-core differentiator (§5's one
   genuinely unclaimed positioning) and treats commission/pricing as a supporting row, not
   the headline.
3. **Set B pricing accurately reflects a mixed market, not a single pattern.** §3's table
   shows some platforms at $0/month + commission, others at $49–$295/month flat fee, and two
   (Rezdy, Checkfront) at 0% commission on direct bookings already — the comparison page's
   copy was corrected (also via code review) to reflect that range rather than implying every
   platform in the category is $0/month + commission.

**Pushed to vault:** see `wiki/log.md` `[2026-09-12] query` entry (this same batch's
case-study and comparison-scope notes, written back for visibility).

**Next sync should start from:** the `[2026-09-04]` competitive-brief revision noted above —
nothing newer in `competitors.md` as of this pass.

---

## [2026-09-05] pull check — pricing page is behind the vault's published ladder

**Read:** `wiki/pricing.md` §3, `wiki/index.md` "Pricing update — 2026-08-28" and "Competitive +
positioning update — 2026-09-04", `wiki/log.md`'s `[2026-08-28]` and `[2026-09-04]` entries.

**Findings:**

1. **Pricing gap (consequential — not applied, needs a decision).** The vault records a
   founder decision, confirmed 2026-08-28, to publish a real public pricing page: flat
   monthly **Starter €49 / Grow €89 ⭐ recommended / Scale €149**, 0% commission on direct
   bookings, **"Book a Demo" as the only CTA** (no self-service signup — still compatible
   with `marketingConfig.allowSelfServiceSignup: false`). This repo's `/pricing` page still
   renders `marketingConfig.pricingMode === 'pilot'` — the Founding Operator Pilot copy only,
   no tier ladder. **Not changed by this pass** — publishing real €/month figures is
   consequential and outward-facing, so it needs an explicit go-ahead rather than an
   unprompted edit. See the tier table and footnotes in `wiki/pricing.md` §3 before
   implementing: AI copilot is Grow+ only (not Starter, and scoped to "read + scheduling
   actions" — matches the AI Copilot claim fix already made on this site), Partners/resellers
   is Scale-only, custom branding/priority support/advanced reporting are Scale
   differentiators, Reports is Grow+.
2. **Positioning — already accurate, no action needed.** "The Activity Business OS" + the
   "human API" framing (vault: `business-context.md` §1) already matches this site's
   homepage tagline and "you spend your day acting as the API between them" copy.
3. **Waivers — already accurate, no action needed.** Vault confirms waivers + conditional/
   branching logic shipped (2026-08-06 / 2026-08-27) and explicitly rejects a stale
   "roadmap / Q4 2026" claim from another source. This site's "digital waivers... included,
   not a metered add-on" claims are correct as published; QR-linked signing and check-in are
   correctly *not* claimed anywhere on this site (confirmed not built).
4. **Design Partner Program naming — already accurate.** Vault: "the pilot is now the public
   Design Partner Program (`ridgehq.app/design-partners`)" — matches this site's existing
   `/design-partners` page and its use as the pilot's public face.

**Pushed to vault:** see `wiki/log.md` `[2026-09-05] query` entry in the vault for the
corresponding write-back (this same pricing-gap flag, phrased for that side).

**Next sync should start from:** the `[2026-09-04]` competitive/positioning ingest and
anything dated after it in `wiki/index.md` / `wiki/log.md`.

## 2026-09-25 — SEO content + internal-linking pass (push only)

No pull this pass (no vault changes read beyond claim checks). Claims checked against the
vault before publishing: gear types are tenant-defined (`Modules/Gear.md`), so "kayak and
canoe" copy is accurate; waivers implemented (`Modules/Bookings.md`: templates,
requirements, captures). All 7 surfaces walked: product-knowledge, llms.txt and /ai already
in sync; vertical FAQs, page metadata and sitemap lastmod updated on this branch.

**Pushed to vault:** `wiki/log.md` `[2026-09-25] query` entry. It covers the Search Console
buyer phrases now targeted, the open question of what "ski school tracking software"
searchers expect, and the /ai-copilot and /design-partners bounce diagnosis.

## 2026-10-03 — Six new blog drafts published (pull-verification only)

Six AI-generated blog drafts landed in `content/blog/` missing required `pillar`
frontmatter (build-breaking — `loadBlogPosts()` throws without it) and still flagged
`draft: true`. Before flipping `draft: false`, checked each post's claims against the
vault per its own `REVIEW BEFORE PUBLISHING` note and `business-context.md` §2:

- `ai-risk-confirmation-dive-center-operations` — AI permission gating + risk-tiered
  confirmation is shipped (`Modules/AI-Copilot.md`), but the draft's framing ("every
  executed action" is reversible) overgeneralized a scoped capability — undo only
  applies to reversible-by-nature actions (reschedule, assign/unassign, move a rental/
  accommodation block), not every action. Reworded the frontmatter description and
  opening paragraph to state the scope; left the rest of the post (which already
  qualified this correctly) unchanged.
- `database-level-multi-tenancy-data-security`, `integrated-waiver-system-dive-operations`,
  `operational-core-dive-center-management`, `order-immutability-credit-note-on-change`,
  `role-based-permissions-dive-center-operations` — claims matched
  `business-context.md` §2 and the relevant `Modules/*.md` docs as written; no wording
  changes needed beyond adding `pillar` and un-drafting.

All 7 AI-discoverability surfaces walked: sitemap/llms.txt/`/ai`/JSON-LD are all derived
from `visibleBlogPosts` or link to `/blog` generically, so no hand-edit was needed beyond
bumping `/blog`'s sitemap `lastModified`. Verified with `next build` that all 6 posts
render, appear in `sitemap.xml`, and carry correct `Article` JSON-LD.

**No push to vault this pass** — nothing new surfaced; all claims already supported.

## 2026-10-03 — Press kit page + founder attribution (push)

Added `/press` (boilerplate, fact sheet, founder bio, brand assets, media contact) and
founder (Kedar Vijay Kulkarni, LinkedIn) attribution to the Organization JSON-LD
(`layout.tsx`), `/ai` page, `product-knowledge.ts`'s new `company` field, the public
`/api/public/product` endpoint, `llms.txt`, and `/about`. All facts sourced from
`business-context.md` §"Founder model" (solo founder, Thane/Mumbai, AI-assisted
development) — no new facts invented. `diveops.ai/press` (a competitor's press page)
was used only as structural inspiration for section layout, per the standing
no-competitor-copy rule — no text or stats were copied, and no competitor is named on
the site. Updated `sitemap.ts` (`/press` static route) and `navigation.ts` footer.

**Pushed to vault:** `wiki/log.md` entry noting the site now has a public press kit at
`ridgehq.app/press` with founder attribution, in case that changes how founder-identity
questions should be answered elsewhere (e.g. if the founder later wants to stay
pseudonymous for a specific channel, this page would need to be reconsidered).

## 2026-10-06 — Content-depth pass, batch 1: platform capabilities (pull + push)

**Pulled:** vault `wiki/log.md` entries 2026-09-17 → 2026-09-29 (SLA table, product decisions #97–#99, first production deploy and sync release, Easyriders prospect findings, currency fix), `public-page-source-brief.md` (2026-09-21), and the module docs for Staff, Event Planner, Weather, Gear, Fleet, Rooms, Clients, Bookings, Reports, Partners, Settings, and AI-Copilot.

**Applied (copy/claim accuracy, safe):**
- `/platform/scheduling`, `/gear-rentals`, `/staff`, `/customers-participants`, `/payments` went from 160–185 words with no FAQs to 697–821 words with 5–6 FAQs each (FAQPage JSON-LD). Every statement is traced to a module doc; honest limits are stated as FAQs (no availability/time-off calendar; bookings blocked on bad weather only if you opt in, and never when forecast data is missing).
- **False claim removed:** "real-time availability" staff matching (Staff nav description, the instructor-scheduling use case, and the `instructor-and-guide-scheduling-at-scale` post). The vault has no availability/time-off feature. The use case's ratio FAQ now says ratios aren't enforced automatically.
- **False claim removed:** "encrypted … at rest" (home trust card, `/security`, `product-knowledge.ts` security summary). Replaced with what's documented: TLS/HSTS and per-business isolation at the database level (row-level security, enforced in production since 2026-09-30 per `Production-Deployment.md`). GAP-004 records no at-rest encryption. **Correction (same day):** an earlier draft also claimed "encrypted off-server backups"; removed, because `operations.md` (2026-09-26) says backups are unverified, restore is untested, and backups are deferred by owner decision until real tenants exist.
- The `llms.txt` platform links gained one-line factual descriptions.
- Sitemap `lastmod` set to 2026-10-06 for `/`, `/ai`, `/security`, the 5 capability pages, and the use case.

**Flagged, not applied (consequential or unverified):**
- **Ratio enforcement** ("instructor-to-diver ratios enforced per course type before a session can confirm", and guide ratios on outdoor/whitewater) on vertical pages: no vault support. To be fixed in the solutions-page claim audit (next batch).
- **Stripe Connect**: unclear whether each business uses its own Stripe account (`stripe_connect_status` exists, Development-Index says post-MVP). New copy avoids saying so; the existing `bookings-pos` phrase "through your own gateway" is left for owner confirmation.
- **Pricing**: the source brief lists Starter €49 / Grow €89 / Scale €149 as public, and decision #97 removes AI from Starter. The site stays in pilot mode until the owner approves (#53).

**Pushed to vault:** `wiki/log.md` `[2026-10-06] query` entry with the corrections and the three open questions above.

All 7 surfaces walked: `platform.ts` (source) → nav menu descriptions (derived), `product-knowledge.ts` (derived capabilities + hand-edited security summary), `/ai` (derived), FAQPage JSON-LD (new capability FAQs), sitemap (config dates + 3 static routes), page metadata (capability pages use the new hero taglines; `/security` description corrected), `llms.txt` (descriptions added).

## 2026-10-06 — Content-depth pass, batch 2: trust, index, and conversion pages (pull only)

**Pulled:** Brain vault `Modules/AI-Copilot.md`, `MCP-Server.md`, `Logs.md`, `Courses.md`, `Settings.md`; `Architecture/Integration-Architecture.md`; `Operations/Production-Deployment.md`, `Tenant-Onboarding.md`; `operations.md`; `business-context.md`; `launch-plan.md`; `public-page-source-brief.md`.

**Applied:**
- `/security` was rewritten from 118 words of generic claims ("top priority", "secure, compliant infrastructure", "encrypted at rest") to about 980 words. It now states only what is verified in production: server-enforced RBAC, role-controlled revenue visibility, the audit log, AI Copilot role and risk gates with a one-hour undo on reversible scheduling actions, hashed and revocable MCP tokens capped at Manager, HTTPS with HSTS preload, admin framing protection, and the embed allow-list. A "What isn't in place yet" section and FAQ say plainly that there are no third-party certifications.
- `/ai-copilot`, `/integrations`, `/platform`, `/products`, `/use-cases`, `/compare`, `/contact`, `/book-demo`, and `/design-partners` were expanded with FAQ sections (FAQPage JSON-LD) through a new shared `PageFaq` component.
- `integrations.ts` was corrected against Integration-Architecture.md:
  - Removed "Xero" (no specific accounting target is decided), "Smartwaiver" (no basis, and waivers are built in), and Stripe "in-person payments" (no Terminal support).
  - Added the implemented surfaces: the booking-widget embed, AI providers, MCP, Stormglass, email, and the iCal feed.
  - PayPal/Redsys are marked partial. PADI/SSI and an accounting export are marked planned.
- `/platform`: removed "never … assign an unqualified instructor" and the staff screenshot alt text claiming qualification/availability matching.
- `Accordion` now force-mounts closed FAQ answers (hidden until opened), so every FAQ answer site-wide is in the HTML for crawlers rather than only in JSON-LD.
- `product-knowledge.ts` security summary, the home trust card, and `llms.txt` (Copilot, Security, Integrations, Design Partner lines) now match the verified wording.
- Sitemap `lastmod` set to 2026-10-06 for `/`, `/ai`, `/use-cases`, and `/compare`; the other touched routes were already 2026-10-06.

**Flagged for the owner (not applied):**
- **RLS wording (resolved when merging develop into this branch):** this entry originally said production RLS isn't enforced, citing Production-Deployment.md's "Still owed" list. That line is stale: the same page's header records RLS enforced in production since 2026-09-30 (#683 cutover; api/worker on `ridgehqapp_app`, web on `ridgehqapp_web`), and batch 1 relied on it. Per-business isolation at the database level is restored on `/security`, the home trust card, and `product-knowledge.ts`. Batch 1 had already removed the "encrypted off-server backups" claim.
- `products.ts` (owned by the solutions/products claim audit) still has unsupported claims: staff mobile use, accounting-ready exports, security-deposit pre-authorisation and damage charges, automatic seasonal pricing, per-unit utilisation reporting, waiver answers carried forward, guardian signing for minors, and "isolated to your account at the database level".

## 2026-10-06 — Content-depth pass, batch 3: solutions + products claim audit (owner chose "vault-only rewrite")

**Pulled:** Modules docs Bookings, Catalog, Courses, Weather, Gear, Fleet, Rooms, Clients, Event Planner, Reports, Partners; `Architecture/Integration-Architecture.md`; `Operations/Production-Deployment.md` / `Production-Operations-Playbook.md`.

**Applied:** the claim-bearing fields of all 12 verticals (proof points, key capability, representative flow, 3 feature sections, workflow, outcomes, FAQs; metas/hero copy where they overclaimed) were regenerated from verified facts only. Problem framing (pain points, operator constraints) was kept, and the solutions template heading "Core Constraints Managed" became "What your day has to balance" so constraints read as the operator's reality, not product claims. Pages stay 815–1,025 words with 8–9 FAQs each. Honest-limit FAQs were added where buyers will ask: no automatic ratio enforcement; no instructor auto-matching; no automatic kite-size pick; no hour-package drawdown; no automatic messaging on reschedule (manual session email; a cancellation notice does go out); no pre-authorised security deposits; no ID collection; no package-dive countdown; not a hotel PMS; no lift passes.
- **Removed as unsupported:** ratio enforcement (dive, outdoor, kayak, use case, comparison); instructor matching by level/language; auto-reserving kit by size or weight; cylinder stock drawdown; manifest weight/ratio checks; automated pre-arrival reminders, joining instructions, and packing lists; staff mobile app; accounting exports; pre-paid hour packages; IKO/VDWS progression tracking; safety-boat linkage; rafting headcount auto-allocating rafts, guides, and shuttle seats; client storage racks; package dives drawn down; guest folio; pre-authorised deposits; ID checks; rental turnaround buffers, payment links, and per-unit utilisation; half-day/multi-day pricing rules; waiver guardian flow, shareable waiver link, carried-forward answers, and waiver search/export; "dietary questions at checkout" (now custom waiver questions).
- **New guard:** `src/lib/config/claims.test.ts` fails if any unsupported-claim phrase reappears in the config copy (FAQ questions and negated answers are allowed). It also checks each vertical's meta description contains its keyword and fits in 160 characters. A built-HTML scan of all 75 sitemap pages found 0 hits.
- Nav menu descriptions corrected (kitesurf "gear match", ski "instructor match", outdoor "shuttles"); `llms.txt` industry links gained factual one-liners; sitemap `lastmod` updated via the 12 vertical, 3 product, 1 comparison, and 1 use-case config dates, plus `/solutions` and `/tools/no-show-cost-calculator`.

**Corrections found during the pass:**
- `payment_gateways_config` is per business (Stripe/PayPal/Redsys adapters), so "through your own gateway" **is** supported. Kept.
- A scheduled `send_pending_session_reminders` job exists, but its content and recipients aren't documented. The website makes no reminder claim until the vault documents it.
- **Backups:** an earlier batch-1 draft said "encrypted off-server backups"; removed (backups unverified/deferred per `operations.md`). **RLS:** `operations.md` says not enforced, while the newer `Production-Deployment.md` says enforced since 2026-09-30. The website follows the newer page. Both pushed to vault `log.md`.

**Flagged for the owner:** `comparisons.ts` says "Stripe is currently the only supported payment gateway", but PayPal/Redsys adapters exist (Integration-Architecture says "Partial"). This understates rather than overclaims, so it's left for the owner to confirm.

## 2026-10-06 — Post-deploy Search Console pass (#69)

Release PR #118 (`develop` → `main`, 49 commits, 38 PRs) merged as `5163214`; the Vercel production deploy succeeded.

**Verified on production:** `sitemap.xml` has 75 URLs, byte-for-byte the same URL/`lastmod` set as the verified `develop` build. All 75 return 200, and `robots.txt` references the sitemap. The new copy is live (for example the `/security` database-isolation section and the `/platform/staff` Owner-role FAQ).

**Diff against the pre-release production sitemap:** no URLs added or removed (no redirects needed), and every URL has a new `lastmod` (2026-10-05 or 2026-10-06).

**Asked of the owner:** resubmit `sitemap.xml` in Google Search Console and request indexing, materially changed pages first: `/`, `/security`, `/ai`, `/ai-copilot`, `/integrations`, `/platform` and its 6 capability pages, `/solutions` and its 12 verticals, `/products` and its 4 products, `/use-cases` (+2), `/compare` (+2), `/contact`, `/book-demo`, `/design-partners`, and `/tools/no-show-cost-calculator`. The remaining URLs (blog, tools, legal, about, press, docs, pricing) changed visually only; the sitemap resubmission covers them.

## 2026-10-09 — Publish 3 blog posts; Search Console indexing fixes

**Pulled:** `business-context.md` §2, `goals.md` §7, `development-reference/Modules/Bookings.md` (waiver, conditional-question, check-in, guest self-check-in rules), `Modules/AI-Copilot.md`.

**Published** (added `pillar`, `draft: false`, stripped internal review comments):
- `ai-copilot-for-dive-center-operations`. Removed unsupported claims: cross-referencing staff availability, time off, and certifications; the copilot adjusting roster, gear, and billing in one workflow; the copilot generating credit notes and updating the ledger; "learns your operational patterns". Reworded to the documented tools: availability, bookings, gear, morning brief, create/reschedule session, instructor assignment, participant transfer, weather reschedule suggestion, trip waiver compliance, and operational insights.
- `ai-core-intelligence-operational-os` (kayak). Removed guide certification-level checks, partner-commission and minimum-group-size scheduling, "voiding a day's inventory", and automatic gear and payment adjustments. Added the two missing target keywords.
- `future-waiver-system-digital-compliance`. The draft framed conditional questions and check-in as future work. Both have shipped: conditional questions in #52, staff check-in in #51, and guest QR self-check-in in #813/#814, per `Bookings.md`. These are now stated in present tense. QR-linked *signing* stays roadmap; it is not built.

**SEO:** blog posts now show a "Related reading" block (3 posts, same pillar first). Article JSON-LD gains `url`, `mainEntityOfPage`, and `dateModified`. `/press` gains a "Latest from RidgeHQ" list of the 5 newest posts. `llms.txt` gains a "Blog (RidgeHQ Academy)" section listing every published post, guarded by `src/app/llms.test.ts`. Sitemap: 78 URLs (+3); `/blog` and `/press` lastmod set to 2026-10-09.

**Flagged for the owner (not applied):**
- **Vault contradiction:** `goals.md` §7, `pricing.md`, and `business-context.md` §2 still say participant check-in is NOT built, while `Modules/Bookings.md` documents it as implemented (#51, #813, #814). The website follows the module doc. Pushed to vault `log.md`.
- Check-in is now claimed in a blog post but on no other surface (platform/products/llms.txt). Run `ai-discoverability-sync` if it should be.
- Published posts that are now stale or overclaim: `enhancing-waivers-for-center-operations` still frames conditional questions and check-in as future work. `ai-copilot-for-dive-center-scheduling-operations` claims the copilot "checks staff availability" and certification expiry.
- Topic overlap: about 6 AI-copilot posts, 2 multi-tenancy, 2 role-based permissions, 2 order immutability, and 4 waiver posts. Near-duplicate posts are a likely reason Google leaves some at "Discovered/Crawled – currently not indexed". Consider consolidating with 308 redirects.

## 2026-10-09 — Blog consolidation: 21 posts → 11, near-duplicates merged with 308 redirects

**Why:** near-duplicate topics (6 AI-copilot, 4 waiver, and 2 each for multi-tenancy, RBAC, and order immutability) were a likely reason Google left several posts at "Discovered/Crawled – currently not indexed". Two published posts were also wrong: `enhancing-waivers-for-center-operations` presented shipped features as future work, and `ai-copilot-for-dive-center-scheduling-operations` claimed staff availability and certification-expiry checks.

**Canonical choice:** for each topic, the surviving URL is one that a site search showed as already indexed. The merged-away URLs redirect permanently (308) through `src/lib/config/blog-redirects.ts`, wired into `next.config.ts`.
- AI Copilot → `ai-copilot-for-dive-center-scheduling-operations`. Absorbed `ai-copilot-for-dive-center-operations`, `ai-copilot-operational-core-dive-management`, `ai-copilot-scheduling-operations-aqua-roster` (which still used the old "AquaRoster" name), and `native-ai-operational-intelligence-ridgehq`.
- Waivers → `waiver-system-dive-center-operations`. Absorbed `enhancing-waivers-for-center-operations`, `integrated-waiver-system-dive-operations`, and `future-waiver-system-digital-compliance`.
- Multi-tenancy → `database-level-multi-tenancy-for-dive-centers`, absorbing `database-level-multi-tenancy-data-security`.
- RBAC → `role-based-permissions-dive-center-saas`, absorbing `role-based-permissions-dive-center-operations`.
- Order immutability → `order-immutability-credit-note-on-change`, absorbing `order-immutability-credit-notes-divescenes`.

**Pulled to verify claims:** `business-context.md` §2, `Modules/AI-Copilot.md`, `Bookings.md`, `Staff.md`, and `Operations/Production-Deployment.md`. All five canonicals were rewritten to supported claims only. Dropped as unsupported:
- staff availability and time-off checks, certification-expiry checks, and instructor matching
- AI-generated credit notes and AI billing adjustments
- waivers blocking scheduling, POS, or gear
- custom or user-defined roles, and a "Compliance Officer" role (RidgeHQ has 7 fixed roles)
- "absolute", "physically separated", and "unshakeable" isolation
- predictive staffing and stock levels
- detailed credit-note reversal mechanics (the vault still marks credit-note commercial rules as needing product confirmation)
- QR-linked signing, kept as roadmap only

**Surfaces:** `llms.txt` Blog section regenerated (11 posts). New tests require that each redirect targets a live post, that removed slugs are absent from the sitemap and `llms.txt`, and that redirects are permanent. Sitemap: 68 URLs.

**Asked of the owner:** check Search Console for clicks and impressions on the 10 redirected URLs. Redirects are in place either way, so none of them 404.

## 2026-10-11 — Publish surf + kitesurf waiver/check-in posts; YouTube video embeds on blog posts

**Pulled:** `business-context.md` §2 (waiver ✅ row, "QR-linked signing" ❌ row re-verified 2026-10-09), plus the vault-vetted copy already on `verticals.ts` (`surf-schools`, `kitesurf-schools`) and the canonical `waiver-system-dive-center-operations` post.

**Published** (both drafts came from the same vault topic, `waiver-system-lacks-qr-linked-signing`, which #127 had just consolidated). To avoid re-creating that cannibalization, each was rewritten to its vertical and renamed before ever going live, so no redirects are needed:
- `qr-linked-waivers-for-surf-schools` → `surf-school-waivers-and-check-in`
- `waiver-system-qr-linked-signing-roadmap` → `kitesurf-school-waivers-gear-check-in`

QR-linked signing gets one roadmap section per post, linking to the canonical waiver post. Dropped as unsupported or wrong: "check-in flows shipping soon" (check-in is live: #51, #813/#814); "gear rental tracking is upcoming" (it is live); "waiver gates session activation"; waiver linked to "the staff member who processes the sign-in"; "AI adjusting billing rates"; "indisputable/impenetrable audit trail".

**Video:** blog frontmatter gains an optional `video:` block (same `YouTubeVideo` record as `videos.ts`), rendering the player, VideoObject JSON-LD, and a sitemap `<video:video>` entry. Embedded on the surf post (iewqB6rm5zw), the kitesurf post (gIH568hKNkc), and `ai-copilot-for-dive-center-scheduling-operations` (lYLXlXNhKzY; `updatedAt` → 2026-10-11).

**Surfaces:** `llms.txt` Blog section +2. Sitemap: 70 URLs (+2), 4 video entries; `/blog` and `/press` lastmod 2026-10-11. No product-truth change, so the other surfaces are untouched.

**Flagged for the owner:** both waiver videos are titled "Waiver system lacks: QR-linked signing" on YouTube, which is the vault's internal gap label. The title is what appears in Google video results. Consider renaming them on YouTube, then update the `video.title` frontmatter to match.

## 2026-10-12 — Payment-gateway wording correction (push)

**Fixed (issue #130, from the 2026-10-12 AI/SEO discoverability audit):** `comparisons.ts`'s `commission-based-booking-platforms` page said "Stripe is currently the only supported payment gateway," which understated what's built — `Architecture/Integration-Architecture.md` and `integrations.ts` both already document PayPal/Redsys as partial gateway adapters ("exist alongside Stripe; talk to us before relying on them for your checkout"). Corrected to state Stripe as primary with PayPal/Redsys as not-yet-reliable adapters, matching `integrations.ts`'s existing wording. No overclaim either direction. `lastUpdated` bumped to 2026-10-12 (sitemap `lastmod` for `/compare/commission-based-booking-platforms`).

**No other surface affected** — this line existed only on the one comparison page; `product-knowledge.ts`, `llms.txt`, and `/ai` don't list per-gateway support, so no further 7-surface sync was needed.

**No vault change needed** — the vault's own `Integration-Architecture.md` "Partial" status for PayPal/Redsys was the source of this fix and is already accurate.

## 2026-10-19 — Pinned facts and source-pack alignment (issue #137, WEB-02 docs slice)

**Pulled:** RidgeHQAPP `DECISIONS.md` #165/#166 and the public fact export (9 facts, Brain revision `6b13403`, manifest `c143fdbf`), pinned at `docs/brain-facts/export.json`.

**Changed:** `RidgeHQ_Website_AI_Prompt/` (01, 03, 04, 07, 10): the €49/€89/€149 ladder, the €49-for-90-days pilot with the €89 post-pilot price, waivers as the only feature claim, and the bounded Scale support wording now follow #165/#166. New `src/lib/brain-facts.test.ts` checks the export hash, that no AI or SMS fact is exported, and that site content does not use the retired brand name.

**Not changed:** nothing the live site publishes. `pricingMode` stays `pilot`; the registry holds the ladder until the operator pricing calls are done, so publishing it (#54/#55/#56) needs a separate owner go. The 7 AI-discoverability surfaces are untouched.

**Not done (later WEB-02 slices):** seven-surface fact validation and the route/focus manifest.

## 2026-10-21 — Publish 5 shipped-topic blog posts; OpenAPI description of the public API

**Pulled:** `business-context.md` §2 (✅ rows for core scheduling, RLS, role-based permissions, AI permission gating + undo, waivers; ❌ row for QR-linked signing) and the already-published canonical posts for each topic.

**Published** (the raw drafts carried unsupported specifics, so each was rewritten to its vertical and limited to claims the vault and the live canonical posts already make): `core-scheduling-for-activity-businesses` (dive centers), `rls-multi-tenancy-data-security-sailing-schools`, `ai-permission-gating-safe-operations` (windsurf), `role-based-staff-permissions-dive-resort-software`, `integrated-waiver-systems-for-surf-camps`. Dropped from the drafts: "tank counts", "unique serial number" gear tracking, "waiver re-created on booking change", "industry-leading", "absolute/ironclad" security wording, billing changes as AI-gated actions, competitor add-on pricing.

**Not published:** three more QR-linked-signing drafts (`qr-linked-waivers-for-surf-schools`, `waiver-system-qr-linked-signing-roadmap`, `uture-of-waivers-bike-rental-software`). The first two were already superseded by the live surf and kitesurf waiver posts (#128), and #127 merged this same topic once. QR-linked signing is still not built; publishing a third angle on it would re-create the cannibalization. They stay out of the repo.

**Surfaces:** `llms.txt` Blog section +5; new `public/openapi.json` describing the four `/api/public/*` routes, linked from `llms.txt`. Sitemap: blog posts are generated from content; `/blog` lastmod 2026-10-21. No product-truth change, so the other surfaces are untouched.

## 2026-11-15 — Publish 8 blog posts; attach YouTube videos to 2 live posts

**Pulled:** `business-context.md` §2 (incl. the nine ✅ bullets added 2026-11-14, DECISIONS #216) and `ai-operations/facts/registry.json` scopes for `feature.gear-maintenance-hold`, `feature.direct-card-payments`, `feature.waivers`, `feature.guest-self-check-in`, `commission.direct-bookings`, `commercial.sales-led`, `ai.undo-limited`.

**Published** (raw generator drafts rewritten to their vertical and limited to ✅ claims; generator comments, padding and TODOs removed): `gear-maintenance-hold-dive-resorts` (video), `retaining-financial-visibility-direct-payments` (sailing, video), `managing-waivers-in-ski-school-software`, `rafting-booking-software-waivers` (renamed from the vague `managing-participant-waivers-ridgehq` before first publish), `flat-pricing-zero-commission-windsurf-schools` (no prices or plan names — pricing mode stays `pilot`), `ai-permission-gating-operations-surf-schools` (video), `operational-ai-core-kayak-booking-software`, `ai-copilot-for-boat-rental-operations` (video). Dropped from the drafts: daily-close reporting, AI "fully reversible"/auto-optimising/simulation claims, reconciliation claims, plan tiers, roles that aren't among the seven, "unmatched"/"seamless" wording.

**Videos:** `uploadDate`, `durationSeconds` and `title` taken from each public YouTube page (Google cross-checks them). Added to live posts: `waiver-system-dive-center-operations` ("Waiver system", Nzw_ohWO6mY — the local draft had flipped it to `draft: true`, which would have unpublished an indexed page; kept `draft: false`) and `role-based-staff-permissions-dive-resort-software` ("Role-based staff permissions", xEpaCqGXcOw). Both `updatedAt` 2026-11-15.

**Not published (11 drafts, moved out of the repo to `D:\work\RidgeHQ_excluded_blog_drafts\2026-11-15\`):** 5 reuse slugs merged away in #127 and redirected by `blog-redirects.ts` (`ai-copilot-for-dive-center-operations`, `native-ai-operational-intelligence-ridgehq`, `integrated-waiver-system-dive-operations`, `future-waiver-system-digital-compliance`, `role-based-permissions-dive-center-operations`); 3 are the QR-linked-signing drafts declined on 2026-10-21 (`qr-linked-waivers-for-surf-schools`, `waiver-system-qr-linked-signing-roadmap`, `future-of-waivers-bike-rental-software`); 3 duplicate posts published 2026-10-21 for the same vertical and topic (`ai-permission-gating-safety-booking-operations` vs windsurf gating, `core-scheduling-for-activity-businesses-oprations` vs dive scheduling, `digital-waivers-dive-center-operations` vs the dive waiver canonical).

**Surfaces:** `llms.txt` Blog +8; sitemap 83 URLs (+8, blog routes generated from content), `/blog` lastmod 2026-11-15, 10 video entries. No product-truth change, so the other surfaces are untouched.

**Open for the vault (not pushed — the vault checkout was on another session's feature branch):** `products.ts` Waiver App FAQ says returning customers re-sign on each booking, while the live surf posts publish waiver validity windows; one of them is stale. The new rafting/ski posts mention neither.

## 2026-11-15 — Waiver validity-window copy correction (follow-up to #140)

**Pulled:** `Modules/Bookings.md` rules #188 (validity windows), #189 (status by customer email across bookings), #190 (roster-add block, Manager override), #219 (staff capture / renewal link), and `create_basket_order` in `apps/api/app/modules/bookings/service.py` (RidgeHQAPP `origin/main`): checkout requires a signature from every participant for every required template on every booking, with no reuse of an earlier valid capture.

**Resolved:** the `products.ts` Waiver App FAQ ("each booking collects its own signature") is correct. Four live posts implied validity windows spare returning customers a new signature: `surf-school-waivers-and-check-in`, `integrated-waiver-systems-for-surf-camps`, `kitesurf-school-waivers-gear-check-in`, `waiver-system-dive-center-operations`. Each now says checkout collects a fresh signature per booking. A validity window only sets when a signature expires: status (valid / expiring soon / expired) is computed only for active templates marked `required_for_trip`, and only an unsigned or expired capture of such a template blocks a roster add (Manager override, audited). Corrected after Codex review of #141, which caught a first draft that attached roster status to every validity window. `updatedAt` 2026-11-15 on all four (sitemap lastmod).

**Surfaces:** blog copy only; FAQ, `llms.txt`, `/ai` and product-knowledge make no validity-window claim, so nothing else changes.

## 2026-12-19 — Public monthly plans (redesign Wave 6a, owner decision D2)

**Owner approval (2026-12-19):** publish Starter €49, Grow €89 and Scale €149 on the website. This is the "separate owner go" that the 2026-10-19 entry left open. `pricingMode` is now `public`; `phase` stays `pilot` and self-service signup stays off.

**Pulled:** RidgeHQAPP `DECISIONS.md` #97, #98, #165, #166, #249, #256, #258, `pricing.md` §3/§9/§11, the facts registry and the pinned export.

**Applied:** new `src/lib/config/plans.ts` drives `/pricing`, the Offer JSON-LD (one priced Offer per plan, EUR), `product-knowledge.ts` (so `/ai` and `/api/public/pricing`), and the general FAQ. Also updated: `llms.txt`, `/press`, `/book-demo`, `/design-partners`, the home and ski no-shows links, sitemap dates. `brain-facts.test.ts` compares the plan, pilot and service prices with the export. The three plan prices and the cancellation terms were already on `/terms`.

**Left out, not approved for the website:** AI allowances and overage prices, numeric plan limits, Starter and Grow support terms, annual Grow, Seasonal Refresh, Website Integration and Extra Training prices, "advanced reporting", SMS, and multi-location support (no locations model, #258).

**Flagged for the owner:**
- The registry scope of `pricing.monthly-plans` still says "held until the operator pricing calls are done". It needs updating in RidgeHQAPP.
- Customer card payments through Stripe are on hold (#249), and `feature.direct-card-payments` is restricted. The site still presents Stripe as live on `/integrations`, `/platform/payments`, the general FAQ, `llms.txt` and the sailing payments post. Not changed here; the new pricing copy names no provider.
- The blog post `flat-pricing-0-commission-direct-bookings-dive-centers` mentions multi-location management in the Scale tier.

## 2026-12-19 — Named competitor pages (redesign Wave 6b, owner decision D1)

**Owner approval (2026-12-19):** `/compare/dive-shop-360`, `/compare/sailia` and `/compare/viking-bookings`. This replaces the "never name a competitor" rule of 2026-09-12 for these three only; any other name needs a new decision.

**Sources:** each vendor's own public pages, read 2026-12-19 and listed on the page. Nothing comes from review sites or rivals.

**Vault notes found out of date (`competitors.md`):** Sailia is listed there "from £250/month"; its pricing page now says 5% of bookings under £100k a year and 3.5% to £300k, with no monthly fee or minimum. Dive Shop 360 shows Startup at $149 a month (its homepage shows $199 beside it) and advertises AI-powered replies to customers. Viking Bookings charges 3% of recorded revenue, 2.25% of estimated annual revenue paid upfront, or €4,900 per location a year, plus a €380 setup fee.

**Re-check:** the vendor pages change. Re-read the sources and move `checkedOn` at least every three months (next: 2027-03-19).

## 2026-12-19 — Referral page (redesign Wave 6c, owner decision D5)

**Owner approval (2026-12-19):** publish `/referral`. No terms were supplied and the vault has none (`goals.md` plans a referral engine after pilot proof), so the page says the program isn't open, promises no reward and collects interest through the existing lead form. Leads arrive with a prefilled message that mentions the referral program.

**Open for the owner:** reward type and amount, who is eligible, when it pays, and a launch date.

## 2026-12-20: Phone line on the website

**Owner request (2026-12-20):** show +1 (786) 463-0863 across the site. Source of the number: `src/lib/config/site.ts`.

**What the copy may say** (vault `voice-pilot/agents/inbound.md`, `OWNER-ACTIONS.md`): an AI assistant answers and says so, it answers product questions, and it agrees a time for a demo or a callback that a person confirms. Transfer to a person is off, so the site does not promise it. No opening hours are claimed.

**Open for the owner:** action 7 (ten inbound test calls) has no logged result, and the vault places the website link after it. The privacy policy does not mention phone calls.
