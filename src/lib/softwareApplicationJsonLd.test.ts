import {
  softwareApplicationJsonLd,
  softwareOfferJsonLd,
  productSoftwareJsonLd,
  productsItemListJsonLd,
  SOFTWARE_ID,
} from "./softwareApplicationJsonLd";
import type { Product } from "./config/products";
import { siteUrl } from "./config/site";

const sampleProduct: Product = {
  id: "sample-product",
  title: "Sample Product",
  slug: "sample-product",
  href: "/products/sample-product",
  status: "available",
  lastUpdated: "2026-01-01",
  description: "A sample product for testing.",
  heroHeadline: "Sample headline",
  heroTagline: "Sample tagline",
};

const earlyAccessProduct: Product = { ...sampleProduct, slug: "early-product", href: "/products/early-product", status: "early-access" };

describe("softwareApplicationJsonLd", () => {
  it("builds a SoftwareApplication/WebApplication entity with the shared @id", () => {
    const result = softwareApplicationJsonLd();

    expect(result["@context"]).toBe("https://schema.org");
    expect(result["@type"]).toEqual(["SoftwareApplication", "WebApplication"]);
    expect(result["@id"]).toBe(SOFTWARE_ID);
    expect(result.url).toBe(siteUrl);
    expect(result.offers).toEqual(softwareOfferJsonLd().offers);
  });
});

describe("softwareOfferJsonLd", () => {
  it("builds a lightweight SoftwareApplication reference with one priced Offer per plan", () => {
    const result = softwareOfferJsonLd();

    expect(result["@type"]).toBe("SoftwareApplication");
    expect(result["@id"]).toBe(SOFTWARE_ID);
    expect(result.offers.map((o) => [o["@type"], o.name, o.price, o.priceCurrency])).toEqual([
      ["Offer", "RidgeHQ Starter", 49, "EUR"],
      ["Offer", "RidgeHQ Grow", 89, "EUR"],
      ["Offer", "RidgeHQ Scale", 149, "EUR"],
    ]);
  });
});

describe("productSoftwareJsonLd", () => {
  it("builds a per-product SoftwareApplication scoped to the product's own @id and url", () => {
    const result = productSoftwareJsonLd(sampleProduct, "/images/product/sample.webp");

    expect(result["@type"]).toBe("SoftwareApplication");
    expect(result["@id"]).toBe(`${siteUrl}${sampleProduct.href}#software`);
    expect(result.url).toBe(`${siteUrl}${sampleProduct.href}`);
    expect(result.name).toBe(`RidgeHQ ${sampleProduct.title}`);
    expect(result.isPartOf).toEqual({ "@id": SOFTWARE_ID });
    expect(result.screenshot).toBe(`${siteUrl}/images/product/sample.webp`);
  });

  it("marks an early-access product's offer as PreOrder availability", () => {
    const result = productSoftwareJsonLd(earlyAccessProduct, "/images/product/early.webp");
    expect(result.offers.availability).toBe("https://schema.org/PreOrder");
  });

  it("puts no price on a single module, which isn't sold on its own", () => {
    const available = productSoftwareJsonLd(sampleProduct, "/images/product/sample.webp");
    expect(available.offers.availability).toBe("https://schema.org/InStock");
    expect(available.offers).not.toHaveProperty("price");
  });
});

describe("productsItemListJsonLd", () => {
  it("builds an ordered ItemList of SoftwareApplication entries", () => {
    const result = productsItemListJsonLd([sampleProduct, earlyAccessProduct]);

    expect(result["@type"]).toBe("ItemList");
    expect(result.itemListElement).toHaveLength(2);
    expect(result.itemListElement[0].position).toBe(1);
    expect(result.itemListElement[0].item["@id"]).toBe(`${siteUrl}${sampleProduct.href}#software`);
    expect(result.itemListElement[1].position).toBe(2);
  });

  it("returns an empty list for no products", () => {
    const result = productsItemListJsonLd([]);
    expect(result.itemListElement).toEqual([]);
  });
});
