# SEO audit findings — Local SEO Skills pass (2026-12-15)

Findings from running the applicable [Local SEO Skills](https://github.com/garrettjsmith/localseoskills)
against www.ridgehq.app, logged to work on later. RidgeHQ is B2B software, so the skills
were adapted: the Google Business Profile, map pack, citation and local-ads skills were skipped
because they assume a business with a physical location.

Already fixed: PR #142 (blog titles, H1s, per-post images, schema, page metadata),
PR #143 (sitemap dates, remaining long titles and descriptions) and PR #145 (links between
industry pages and posts, `/resources` retired).

**Status key:** `open` not started · `blocked` needs access or a decision · `done`

**Data limits of this pass:** the LocalSEOData connector was not signed in and Search
Console was not connected, so there are no search volumes, rankings, backlink counts or
real query data here. Web checks used a general web search index, which is not Google's
index. Items that need those tools say so.

---

## 1. Search Console (`google-search-console-tool`) — blocked

No Search Console access in this session.

| # | Finding / task | Priority | Status |
|---|---|---|---|
| 1.1 | Pull queries, impressions, CTR and average position for the last 3 months; record a baseline before PR #142/#143 titles take effect. | High | blocked: needs Search Console access or a CSV export |
| 1.2 | Re-check CTR on the retitled pages 2–4 weeks after 2026-12-15. | High | blocked |
| 1.3 | Check the Pages report for "Crawled/Discovered – currently not indexed" on blog posts and `/tools/*`. | Medium | blocked |

## 2. AI search visibility (`ai-local-search`)

Checked: AI crawler access, `llms.txt`, Bing signals, and what a web search index returns for the
brand and for industry queries.

| # | Finding | Evidence | Recommendation | Priority | Status |
|---|---|---|---|---|---|
| 2.1 | AI crawlers can read the site. | GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot, Claude-SearchBot, PerplexityBot, Google-Extended, Bingbot, CCBot, Applebot-Extended all get 200 on `/solutions/dive-centers`; `robots.txt` allows all. | None. Keep it this way. | — | done |
| 2.2 | The brand has no footprint in the web search index used for this check. | A search for "RidgeHQ activity business software" returns RidgeLink, RidgeCRM and Software Ridge; `site:ridgehq.app` and `"ridgehq.app"` return no ridgehq.app pages or mentions. | Confirm in Search Console and Bing Webmaster Tools that pages are indexed. Build third-party mentions (2.4–2.6). | High | open |
| 2.3 | The "Ridge" name is crowded (Ridge wallets, Ridge Cloud, Ridge AI, RidgeLink, RidgeCRM, several "Ridge" apps). | Same searches as 2.2. | Use "RidgeHQ" consistently, never "Ridge" alone. Add a Wikidata item and a Crunchbase profile, and add those URLs to Organization `sameAs` once they exist. | High | open |
| 2.4 | RidgeHQ isn't in any of the industry "best software" lists AI tools draw on. | "best dive center booking software" results are listicles (gitnux, worldmetrics, zipdo, wifitalents), Capterra/G2 listings and vendor posts (Dive Admin, DiveOps.ai, AbyssOS, FareHarbor, Rezdy, Bookeo). Surf: Viking, WaveRez, Xola, Baluu, Anolla, Bookinglayer. Kayak: Booqable, Checkfront, Peek, Rezgo, Reservety, Bókun. | List RidgeHQ on Capterra/GetApp/Software Advice, G2 and SourceForge, then ask list publishers for inclusion. See section 8. | High | open |
| 2.5 | No Bing or IndexNow verification tag in the HTML. ChatGPT search relies on Bing's index. | No `msvalidate.01` meta tag on `/`; Bing verification may be done via DNS instead. | Confirm the site is verified in Bing Webmaster Tools, submit the sitemap there, and consider IndexNow so new posts reach Bing quickly. | Medium | open |
| 2.6 | Not tested: whether ChatGPT, Perplexity, Gemini or Google AI Overviews actually name RidgeHQ. | Needs LocalSEOData `ai_visibility` / `ai_mentions` / `ai_overview`, or manual prompts. | Run 10 prompts per industry ("best surf school booking software", etc.) once a month and record mentions and cited sources. | Medium | blocked: LocalSEOData sign-in |
| 2.7 | `llms.txt` is live; `llms-full.txt` returns 404. | `curl` checks. | Optional: publish `llms-full.txt` (the full text of the key pages) for assistants that look for it. | Low | not planned: a full-text copy would be an 8th surface to keep in sync; revisit if assistants start requesting it |

## 3. Keyword research (`local-keyword-research`)

No volume or difficulty data (LocalSEOData not signed in). This is a gap analysis of what the
83 titles and descriptions target, against the terms the category is searched by.

| # | Finding | Evidence | Recommendation | Priority | Status |
|---|---|---|---|---|---|
| 3.1 | No page targets the category's head terms. | 0 titles or descriptions contain "activity booking software", "tour booking software" or "tour operator software". Home is "Activity Business OS & Scheduling Software". These are the terms FareHarbor, Rezdy, Peek, Checkfront and Bókun compete on. | Pull volumes first; then consider "Activity Booking Software" in the home or `/platform` title. Positioning decision ("Activity Business OS" vs category term): owner. | High | blocked: volumes + owner decision |
| 3.2 | UK/EU/AU spellings are missing. | "dive centre" appears in 0 titles/descriptions and 0 times on `/solutions/dive-centers`; competitor DiveOps.ai writes "dive centres". `/solutions/outdoor-whitewater` already says "Outdoor Centres". | Add natural "dive centre" / "surf centre" variants to the industry-page copy and FAQs (no separate pages). | Medium | done in PR #145 for the dive-center page; add to other industries when their copy is next edited |
| 3.3 | "Waiver software" and "digital waiver" aren't targeted. | `/products/waiver-app` title is "Waiver App With Per-Participant E-Signatures"; 0 pages use "waiver software". | Add "digital waiver software" to the waiver page's description/H2s once volumes confirm which variant is searched more. | Medium | open |
| 3.4 | Comparison searches ("FareHarbor alternative", "Rezdy vs …") are high-intent, but the site's policy is not to name competitors. | `/compare/*` pages compare by category only. | Owner decision: keep the policy, or add named "alternative to X" pages. Record the decision in the Brain. | Medium | blocked: owner decision |
| 3.5 | Adjacent activities with no coverage: liveaboards, SUP/paddleboard rental, jet ski rental, fishing charters, scuba "dive shop". | 0 titles/descriptions mention them ("SUP" appears only in 2 windsurf posts). | Only if the product genuinely fits them: check the Brain vault before any new vertical claim. | Low | blocked: product-fit check |
| 3.6 | Conversational (AI) queries aren't mapped. | No keyword map exists. | Write 5 natural-language prompts per industry ("what booking software do surf schools use that handles wetsuit sizes") and check that an FAQ answers each. | Medium | open |

## 4. Content strategy (`local-content-strategy`, `local-content-briefs`)

Adapted: concept clusters = the 12 industries plus capability topics. Hub = `/solutions/<industry>`, spokes = blog posts.

| # | Finding | Evidence | Recommendation | Priority | Status |
|---|---|---|---|---|---|
| 4.1 | Industry pages never link to blog posts. | All 12 `/solutions/*` pages: 0 `href="/blog/…"` links. | Add a "Guides for <industry>" block to each industry page listing its posts (data-driven from blog frontmatter, e.g. a new `industries:` field). | High | done in PR #145 |
| 4.2 | 9 published dive posts have no links in their body, so they never link to `/solutions/dive-centers`. | `ai-copilot-for-dive-center-scheduling-operations`, `ai-core-intelligence-operational-os`, `ai-risk-confirmation-dive-center-operations`, `database-level-multi-tenancy-for-dive-centers`, `flat-pricing-0-commission-direct-bookings-dive-centers`, `operational-core-dive-center-management`, `order-immutability-credit-note-on-change`, `role-based-permissions-dive-center-saas`, `waiver-system-dive-center-operations`. | Add 2–4 contextual links each: the industry page, the matching `/platform/*` page, one related post. | High | done in PR #145 |
| 4.3 | Dive topics are over-weighted and overlap (cannibalization risk). | 11 of 26 posts are dive center/resort. Overlapping pairs: `core-scheduling-for-activity-businesses` (H1 "Dive Center Software: One Schedule…") competes with `/solutions/dive-centers` ("Dive Center Software: …"); `role-based-permissions-dive-center-saas` vs `role-based-staff-permissions-dive-resort-software`; `ai-risk-confirmation-dive-center-operations` vs `ai-copilot-for-dive-center-scheduling-operations`; `waiver-system-dive-center-operations` vs the waiver product page. | Check in Search Console which page ranks per query; merge or re-angle the weaker one (308 redirect if merged). Retitle the `core-scheduling…` post so it doesn't lead with "Dive Center Software". | Medium | partly done in PR #145 (core-scheduling post retitled); merging overlapping posts is blocked: Search Console |
| 4.4 | Thin coverage for most industries. | Published posts: bike 0, kitesurf 1, ski 1, kayak 1, boat 1, rafting 1, surf camp 1, windsurf 2, surf school 2, sailing 2. | Next posts: bike rental first, then one per thin industry. Brief each with `local-content-briefs`. | Medium | open |
| 4.5 | No "how to choose" buyer guides, which are the formats AI answers and list sites cite. | All posts are feature- or problem-led; none is "How to choose dive center software: checklist". | One buyer's-guide/checklist post per top industry (dive, surf, rental), honest about fit, linking to `/compare/*`. | Medium | open |
| 4.6 | Pillar balance: Business Economics has 4 posts vs 11 each for Operations and Technology. | Frontmatter `pillar`. | Weight next posts toward Business Economics; pair them with the calculators in `/tools`. | Low | open |
| 4.7 | Several Technology posts (RLS, multi-tenancy, order immutability) target terms operators don't search. | Slugs/titles. | Keep them as trust content; don't spend new effort there until 4.4/4.5 are done. | Low | open |

## 5. Link building (`local-link-building`, `ahrefs-tool`)

No backlink data (LocalSEOData/Ahrefs not connected). For a software company the "local" link
sources become integration partners, industry bodies, software directories and linkable assets.

| # | Finding / opportunity | Evidence | Recommendation | Priority | Status |
|---|---|---|---|---|---|
| 5.1 | Backlink profile unknown. | No data tool connected. | Pull referring domains, anchors and top linked pages; record a baseline. | High | blocked: LocalSEOData or Ahrefs |
| 5.2 | No third-party mentions found for "RidgeHQ" on Product Hunt, Reddit or LinkedIn in the search index. | Search for RidgeHQ + those sites returned only competitors (DivePlanner Pro, DiversDesk, Bloowatch, Rezgo, WaveRez). | Launch on Product Hunt; answer operator questions on r/scuba, r/surfing business threads and similar honestly, with disclosure. | High | open |
| 5.3 | The MCP server is a link and discovery asset that isn't listed anywhere. | `/docs` documents MCP for Grow/Scale accounts. Directories: official MCP Registry (feeds Smithery, Glama, PulseMCP), mcp.so, awesome-mcp-servers (remote-server list), Claude Connectors Directory. | List the remote server in the official registry and mcp.so. The Claude Connectors Directory submission is a public commitment: owner decision. | Medium | blocked: owner decision |
| 5.4 | Integration-partner pages. | Implemented integrations: Stripe, Stormglass, Anthropic/OpenAI/Ollama, iCal. | Ask Stormglass for a customer/showcase mention; check the Stripe Partner directory criteria. | Low | open |
| 5.5 | Industry bodies. | PADI/SSI integration is `planned`. | When it ships, seek a PADI/SSI partner-tools listing. Also check dive, surf (ISA/national federations) and outdoor-association supplier directories. | Medium | open |
| 5.6 | Existing linkable assets aren't promoted. | 10 calculators under `/tools` with formulas shown. | Pitch the calculators to industry newsletters/blogs (e.g. dive-business and surf-school operator blogs) as free resources. | Medium | open |
| 5.7 | Linkable asset idea: free "local SEO for operators" guides/checklists (see section 9). | — | Owner decision; earns links from operator communities. | Low | blocked: owner decision |

## 6. Competitor analysis (`local-competitor-analysis`)

Adapted: no map pack or Google Business Profile, so this compares website signals with the
competitors that appeared in the industry searches. Internal use only; the site's no-naming
policy is unchanged.

| Signal | RidgeHQ | Bloowatch | DivePlanner Pro | Viking Bookings | Booqable |
|---|---|---|---|---|---|
| Positioning (home title) | Activity Business OS & Scheduling Software | Booking & Management Software for Watersports & Dive Centers | Dive Center Management Software | Watersports Booking & Management Software | Rental Software for Inventory and Bookings |
| Structured data | Organization, SoftwareApplication, FAQPage, BreadcrumbList, VideoObject | Organization, SoftwareApplication | Organization, SoftwareApplication, AggregateOffer, ContactPoint | none | Organization, AggregateRating, Offer, ContactPoint |
| Review rating in schema | no | no | no | no | yes |
| Public `/pricing` with prices | private pilot | 404 | yes | 404 | yes |
| `llms.txt` | yes | yes | yes | no | yes |
| Comparison pages | by category (`/compare/*`) | `/en/compare` | named "vs" posts (e.g. "DivePlanner Pro vs Bloowatch"), "best dive center software" guide | — | — |

| # | Finding | Recommendation | Priority | Status |
|---|---|---|---|---|
| 6.1 | Bloowatch is the closest competitor (dive, surf, sailing, kayak, multi-activity) and leads its title with the category terms "Booking & Management Software". | Weigh against 3.1: RidgeHQ's home title leads with the brand concept, not the searched category. | High | blocked: owner decision |
| 6.2 | DivePlanner Pro's named comparisons and "best dive center software" guide show up in the dive searches checked in 2.4. | See 3.4 (named comparisons) and 4.5 (buyer guides). | Medium | blocked: owner decision |
| 6.3 | Competitors with public prices (DivePlanner Pro, Booqable) can be quoted by AI answers on cost questions; RidgeHQ's pricing is a private pilot. | No change unless pricing is published (owner decision). Make sure `/pricing` clearly answers "how is it priced" (0% commission on direct bookings, pilot terms) so AI answers don't call it unknown. | Medium | blocked: owner decision |
| 6.4 | RidgeHQ's structured data and `llms.txt` are already ahead of every competitor checked. | Keep it; add `aggregateRating` only once real reviews exist (section 8). | — | done |
| 6.5 | Not measured: competitors' rankings, backlinks, review counts. | Run LocalSEOData `competitor_gap` / `backlink_gap` for Bloowatch, DivePlanner Pro, Viking, Booqable. | Medium | blocked: LocalSEOData |

## 7. Technical crawl (`screaming-frog-tool`, approximated with a script)

Crawled production from `/` following internal links (86 pages) and compared with the 83-URL sitemap.

| # | Finding | Evidence | Recommendation | Priority | Status |
|---|---|---|---|---|---|
| 7.1 | No broken internal links, no internal redirects, no orphan sitemap pages, no images without alt text. | 86/86 crawled pages return 200; every sitemap URL is reachable by links; max click depth 2. | None. | — | done |
| 7.2 | `/resources` says guides are "Coming Soon" while `/blog` already has 26. It is `noindex` but linked from the footer. | `navigation.ts:241`; 55-word page. | Make `/resources` a 308 redirect to `/blog` (or turn it into a real hub linking blog, tools, docs, press) and update the footer link. | Medium | done in PR #145 (308 to `/blog`, footer link renamed) |
| 7.3 | `/case-studies` is an honest placeholder (`noindex`, 85 words) linked from the footer. | `navigation.ts:237`. | Fine as is; remove the footer link until the first case study exists, or keep it. Publish case studies when pilot partners consent (also helps sections 2 and 8). | Low | no change: keep the honest placeholder until the first consented case study |
| 7.4 | The bare domain takes two redirect hops. | `http://ridgehq.app/` → 308 `https://ridgehq.app/` → 308 `https://www.ridgehq.app/`. | Optional: redirect `http://ridgehq.app` straight to `https://www.ridgehq.app` in the Vercel domain settings. | Low | open |
| 7.5 | Some pages get very few in-body links (they're reached mainly through nav, footer and "Related reading"). | 0 in-content inlinks: `/about`, `/ai`, `/terms`. 1: `/blog/ai-risk-confirmation-dive-center-operations`, `/blog/instructor-and-guide-scheduling-at-scale`, `/blog/integrated-waiver-systems-for-surf-camps`, `/blog/kitesurf-school-waivers-gear-check-in`, `/blog/operational-core-dive-center-management`, `/blog/rls-multi-tenancy-data-security-sailing-schools`, `/blog/role-based-staff-permissions-dive-resort-software`. | Covered by 4.1/4.2 (industry pages ↔ posts). | Medium | done in PR #145 (these posts now get 2 in-body links) |
| 7.6 | Host and URL handling are correct. | Trailing slash → 308 to canonical; unknown and upper-case URLs return a real 404; HSTS preload set. | None. | — | done |
| 7.7 | External profile links all resolve. | Facebook, Instagram, LinkedIn (company + founder), YouTube, X: 200. Reddit returns 403 to scripts (normal bot blocking). | None. | — | done |
| 7.8 | Page speed / Core Web Vitals not measured. | The keyless PageSpeed API hit its daily quota, and running Lighthouse locally was blocked in this session. | Run PageSpeed Insights (mobile) for `/`, `/solutions/dive-centers` and one blog post; check the Core Web Vitals report in Search Console. | Medium | open |

## 8. Reviews (`review-management`, adapted to software review sites)

For software the review platforms are Capterra / GetApp / Software Advice (one Gartner
listing feeds all three), G2, SourceForge, Trustpilot and Product Hunt. Never buy, gate or
incentivize reviews; each platform's own rules apply.

| # | Finding | Evidence | Recommendation | Priority | Status |
|---|---|---|---|---|---|
| 8.1 | RidgeHQ has no listing on any software review site. | A search for "RidgeHQ reviews" on Capterra, G2, GetApp, Software Advice, SourceForge, Trustpilot and Product Hunt returns only Trustpilot pages for Ridge (ridgewallet.com). | Claim free vendor listings on Capterra (Gartner Digital Markets) and G2, then SourceForge. Use the exact name "RidgeHQ" and link to `www.ridgehq.app`. | High | open |
| 8.2 | Competitors already have listings that appear in industry searches. | Capterra: Dive Admin, DiveOps.ai, ScubaCloud; G2: AbyssOS; Anolla promotes a 4.7/5 Capterra value rating. | After 8.1, ask each Founding Operator Pilot partner for an honest review once they're live (no incentives), aiming for a steady few per month, not a burst. | High | blocked: needs 8.1 and live pilot customers |
| 8.3 | No review rating in structured data. | `SoftwareApplication` has no `aggregateRating`. | Add `aggregateRating` only when it can cite real reviews on a third-party platform. Never self-assign a rating. | Low | blocked: needs real reviews |
| 8.4 | Reviews of the competitors not analysed. | No review-data tool. | Once LocalSEOData is connected, run `multi_platform_reviews` for Bloowatch, DivePlanner Pro, Viking and Booqable; note what reviewers praise and complain about to shape positioning. | Low | blocked: LocalSEOData |

## 9. Skills not applied, and one idea

Not applicable to a software site with no physical location: `gbp-optimization`, `gbp-posts`,
`gbp-suspension-recovery`, `gbp-api-automation`, `geogrid-analysis`, `local-falcon-tool`,
`local-citations`, `brightlocal-tool`, `whitespark-tool`, `lsa-ads`, `lsa-spy-tool`,
`local-search-ads`, `local-ppc-ads`, `service-area-seo`, `multi-location-seo`,
`apple-business-connect`, `bing-places` (Bing Webmaster Tools is covered in 2.5).
`local-schema` was applied in PR #142.

| # | Idea | Recommendation | Status |
|---|---|---|---|
| 9.1 | RidgeHQ's customers are local businesses, and those skipped skills describe what they need: Google Business Profile, reviews, local pages. Free operator guides ("Local SEO for dive centres") or a Google Business Profile checklist tool next to the calculators would attract operators and earn links (5.7). | Positioning/product decision: log in the Brain vault `wiki/log.md` and decide there before building. | blocked: owner decision |

---

## Suggested order of work

1. **Unblock data (you):** sign in to LocalSEOData (`/mcp` → `localseodata`), and share Search Console and Bing Webmaster Tools access or exports. That unblocks 1.x, 2.6, 3.1, 4.3, 5.1, 6.5, 8.4.
2. **Quick site fixes:** done in PR #145 (4.1, 4.2, 4.3 retitle, 7.2, 7.5, 3.2 for dive). Still to do: 7.8 (page speed check).
3. **Entity and off-site presence:** 2.3 (Wikidata/Crunchbase), 8.1 (Capterra/G2 listings), 5.2 (Product Hunt), 2.5 (Bing).
4. **Owner decisions:** 3.1/6.1 category term in titles, 3.4/6.2 named comparisons, 5.3 MCP directory listings, 6.3 pricing, 9.1 operator guides.
5. **Content:** 4.4 (bike, kitesurf, ski, kayak, boat posts), 4.5 (buyer guides), 4.6 (Business Economics).
