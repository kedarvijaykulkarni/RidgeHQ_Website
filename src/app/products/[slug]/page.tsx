import { notFound } from "next/navigation";
import { DesignPage } from "@/components/site/DesignPage";
import { StoryScope } from "@/components/widgets/live";
import { productPage, productPages, productSlug } from "@/content/products";
import { productVisuals } from "@/content/products/visuals";
import { products } from "@/lib/config/products";
import { pageMeta } from "@/lib/config/seo";
import { productSoftwareJsonLd } from "@/lib/softwareApplicationJsonLd";

export const dynamicParams = false;
export const generateStaticParams = () => productPages.map((p) => ({ slug: productSlug(p) }));

type Props = { params: Promise<{ slug: string }> };

const SCREENSHOT: Record<string, string> = {
  "rental-app": "/images/product/gear.webp",
  "waiver-app": "/images/product/client-profile.jpg",
};

export async function generateMetadata({ params }: Props) {
  const p = productPage((await params).slug);
  return p ? pageMeta({ path: p.path, ...p.meta }) : {};
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const content = productPage(slug);
  const product = products.find((p) => p.slug === slug);
  if (!content || !product) notFound();
  return (
    <StoryScope>
      <DesignPage
        content={content}
        visuals={productVisuals[slug]}
        jsonLd={productSoftwareJsonLd(product, SCREENSHOT[slug] ?? "/images/product/dash-responsive-desktop.webp")}
      />
    </StoryScope>
  );
}
