import { siteUrl } from "@/lib/config/site";

export type WebPageType = "WebPage" | "CollectionPage" | "AboutPage" | "ContactPage";

/** The page itself, tied to the site-wide WebSite and Organization nodes in the root layout. */
export function webPageJsonLd({
  path,
  name,
  description,
  type = "WebPage",
  items,
}: {
  path: string;
  name: string;
  description: string;
  type?: WebPageType;
  /** Listed pages of a hub, in display order. */
  items?: { name: string; href: string }[];
}) {
  const url = path === "/" ? siteUrl : `${siteUrl}${path}`;
  return {
    "@context": "https://schema.org",
    "@type": type,
    "@id": `${url}#webpage`,
    url,
    name,
    description,
    inLanguage: "en",
    isPartOf: { "@id": `${siteUrl}/#website` },
    about: { "@id": `${siteUrl}/#organization` },
    ...(items
      ? {
          mainEntity: {
            "@type": "ItemList",
            itemListElement: items.map((i, n) => ({ "@type": "ListItem", position: n + 1, name: i.name, url: `${siteUrl}${i.href}` })),
          },
        }
      : {}),
  };
}
