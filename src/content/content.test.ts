import fs from "fs";
import path from "path";
import type { PageContent } from "./types";
import { blogPage } from "./blog";
import { aboutPage, aiCopilotPage, contactPage, docsPage, pressPage, securityPage } from "./company";
import { compareHub, comparePages } from "./compare";
import { toolPages, toolsHub } from "./tools";
import { useCasePages, useCasesHub } from "./use-cases";
import { integrationsPage } from "./integrations";
import { pricingPage } from "./pricing";
import { productPages, productSlug } from "./products";
import { productsHub } from "./products/hub";
import { productVisuals } from "./products/visuals";
import { bookDemoPage, caseStudiesPage, designPartnersPage, referralPage } from "./sales";
import { platformPages, platformSlug } from "./platform";
import { platformHub } from "./platform/hub";
import { platformVisuals } from "./platform/visuals";
import { solutionPages, solutionSlug } from "./solutions";
import { solutionsHub } from "./solutions/hub";
import { CHAPTERS, skiChapters } from "./solutions/ski-chapters";
import { skiVisuals } from "./solutions/ski-visuals";
import { solutionVisuals } from "./solutions/visuals";
import { faqPageJsonLd } from "@/lib/faqPageJsonLd";
import sitemap from "../app/sitemap";

const pages: PageContent[] = [
  platformHub,
  ...platformPages,
  solutionsHub,
  ...solutionPages,
  ...skiChapters,
  productsHub,
  ...productPages,
  compareHub,
  ...comparePages.map((c) => c.content),
  integrationsPage,
  pricingPage,
  bookDemoPage,
  designPartnersPage,
  referralPage,
  caseStudiesPage,
  toolsHub,
  ...toolPages,
  useCasesHub,
  ...useCasePages,
  blogPage,
  aboutPage,
  contactPage,
  aiCopilotPage,
  docsPage,
  securityPage,
  pressPage,
];
const known = new Set([...sitemap().map((e) => new URL(e.url).pathname), "/case-studies"]);

describe("page content", () => {
  it("has unique titles, descriptions and headlines", () => {
    for (const pick of [(p: PageContent) => p.meta.title, (p: PageContent) => p.meta.description, (p: PageContent) => p.hero.title]) {
      const all = pages.map(pick);
      expect(new Set(all).size).toBe(all.length);
    }
  });

  it.each(pages.map((p) => [p.path, p] as const))("%s keeps the search limits, real links and real photos", (_, p) => {
    const text = JSON.stringify(p);
    expect(`${p.meta.title} | RidgeHQ`.length).toBeLessThanOrEqual(60);
    expect(p.meta.description.length).toBeLessThanOrEqual(155);
    // The blog index is a list of articles and has no FAQ.
    if (p !== blogPage) expect(p.faqs.length).toBeGreaterThanOrEqual(3);
    expect(new Set(p.sections.map((s) => s.id)).size).toBe(p.sections.length);
    expect(p.sections.flatMap((s) => s.cards ?? []).filter((c) => !c.title || !c.body)).toEqual([]);
    const links = [...text.matchAll(/"href":"([^"]+)"|\]\((\/[^)]+)\)/g)].map((m) => (m[1] ?? m[2]).split("#")[0]);
    for (const href of links) expect({ href, known: known.has(href || "/") }).toEqual({ href, known: true });
    for (const [, src] of text.matchAll(/"src":"([^"]+)"/g)) expect(fs.existsSync(path.join(process.cwd(), "public/images/photos", src))).toBe(true);
  });

  it.each(pages.map((p) => [p.path, p] as const))("%s makes no claim that isn't approved", (_, p) => {
    expect(JSON.stringify(p)).not.toMatch(/stripe|paypal|redsys|\[VERIFY|allowance|\/ 600|\b(20|30|60)[- ]minutes?\b|pilot pricing|TODO/i);
  });
});

describe("demos", () => {
  const sets = [
    ...platformPages.map((p) => [p, platformVisuals[platformSlug(p)] ?? {}] as const),
    ...solutionPages.map((p) => [p, solutionVisuals[solutionSlug(p)]] as const),
    ...productPages.map((p) => [p, productVisuals[productSlug(p)]] as const),
    ...CHAPTERS.map((c, i) => [skiChapters[i], skiVisuals[c.slug]] as const),
  ];
  it("attach only to sections that exist", () => {
    for (const [p, visuals] of sets) {
      const ids = ["hero", ...p.sections.map((s) => s.id)];
      for (const slot of Object.keys(visuals)) expect(ids).toContain(slot);
    }
  });

  it("gives every industry a hero, three stories, a Copilot and a calculator", () => {
    for (const p of solutionPages) expect(Object.keys(solutionVisuals[solutionSlug(p)]).sort()).toEqual(["ai", "hero", "numbers", "s1", "s2", "s3"]);
  });
});

describe("FAQ structured data", () => {
  it.each(pages.map((p) => [p.path, p] as const))("%s has plain text, not link markup", (_, p) => {
    expect(JSON.stringify(faqPageJsonLd(p.faqs))).not.toMatch(/\]\(|\*\*/);
  });
});
