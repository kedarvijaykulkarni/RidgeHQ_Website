import { DesignPage } from "@/components/site/DesignPage";
import { productsHub } from "@/content/products/hub";
import { oneOrder, productVisuals } from "@/content/products/visuals";
import { pageMeta } from "@/lib/config/seo";
import { products } from "@/lib/config/products";

export const metadata = pageMeta({ path: productsHub.path, ...productsHub.meta });

export default function ProductsPage() {
  return (
    <DesignPage
      content={productsHub}
      list={products.map((p) => ({ name: p.title, href: p.href }))}
      visuals={{ hero: productVisuals["rental-app"].hero, "one-order": oneOrder }}
    />
  );
}
