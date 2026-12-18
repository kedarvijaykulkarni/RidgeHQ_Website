# Production SEO/URL contract

`production-manifest.json` records what **www.ridgehq.app** serves, so a change can't silently break a URL, a redirect or search markup.

- **Baseline:** commit `08d5d3f` (GitHub deployment `8573602723`), captured 18 Dec 2026.
- **Inventory (110 paths):** live sitemap (83), GSC page baseline (`inputs/gsc-pages-2026-12-15.txt`, 79 pages), every `redirects()` source incl. `BLOG_REDIRECTS`, `/robots.txt`, `/sitemap.xml`, `/llms.txt`, `/openapi.json`, `/api/public/{product,industries,features,pricing}`, verification files, and every route in the build's prerender manifest.
- **Per path, redirects disabled:** status, first-hop `Location`, chain and hop count, final status/URL, canonical, meta robots, `X-Robots-Tag`, title, description, h1s, every JSON-LD block (key-sorted) and its `@type`s, OG/Twitter image URL (without the per-build `?hash`), internal links; text endpoints as a body hash (origin and line endings normalised).
- **Also:** sitemap `lastmod` and video entries; apex, `http` and trailing-slash variants for all 86 pages; status of all 54 OG/Twitter images; routable pages outside the sitemap (`/case-studies` and `/thank-you`, both noindex, and the Google verification file).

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
