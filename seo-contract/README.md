# Production SEO/URL contract

`production-manifest.json` records what **www.ridgehq.app** serves, so a change can't silently break a URL, a redirect or search markup.

- **Baseline:** commit `08d5d3f` (GitHub deployment `8573602723`), captured 18 Dec 2026.
- **Inventory (see `counts` in the manifest):** live sitemap (83), GSC page baseline (`inputs/gsc-pages-2026-12-15.txt`, 79 pages), every redirect source from the built `routes-manifest.json` (incl. `BLOG_REDIRECTS`; patterned or conditional rules need samples), `/robots.txt`, `/sitemap.xml`, `/llms.txt`, `/openapi.json`, every file in `public/` (verification files, images, video), every App Router route and route handler (incl. `/api/public/*`, icons, favicon) from `app-path-routes-manifest.json` (OG/Twitter image routes are covered through each page's image URL; the capture stops if any Pages Router route appears), every prerendered dynamic path, and one `__seo-contract-probe` path per dynamic pattern (unknown slugs: 404).
- **Per path, redirects disabled:** status, first-hop `Location`, chain and hop count, final status/URL, canonical, meta robots, `X-Robots-Tag`, title, description, h1s, every JSON-LD block (key-sorted) and its `@type`s, OG/Twitter image URL (without the per-build `?hash`), internal links; text endpoints as a body hash (origin and line endings normalised).
- **Also:** sitemap `lastmod` and video entries; apex, `http` and trailing-slash variants for all 86 pages; status of all 54 OG/Twitter images; routable pages outside the sitemap (`/case-studies` and `/thank-you`, both noindex, and the Google verification file).

Tests: `pnpm seo:test`. Secrets (`VERCEL_AUTOMATION_BYPASS_SECRET`) are sent only to the candidate origin, never to off-site images or redirect targets; `--manifest` is refused when `CI` is set.

## Use

```bash
pnpm seo:check --base http://localhost:3010 --env local      # a local `next start`
pnpm seo:check --base <preview-url> --env preview            # expects X-Robots-Tag: noindex
pnpm seo:check --base https://www.ridgehq.app --env production   # also checks host/slash variants
```

The checker reads the manifest from `origin/$GITHUB_BASE_REF` (default `origin/develop`), never from the branch under test. `--manifest <file>` overrides it for local experiments.

**Fails** on the URL freeze: status, Location, hops, final URL, canonical, robots, h1 count, a removed or unparseable JSON-LD type, OG image change or non-200, sitemap membership or video entries, `robots.txt`, host/slash variants (production), broken or trailing-slash internal links, and new sitemap URLs that aren't 200, self-canonical and indexable.
**Reports** approved content changes without failing: title, description, h1 text, JSON-LD values, links, other endpoint bodies, `lastmod`.

## Re-baseline (owner)

After each production release: `BASELINE_COMMIT=<sha> BASELINE_DEPLOYMENT=<id> pnpm seo:capture` against production, review the diff, commit. This directory is under `CODEOWNERS`.
