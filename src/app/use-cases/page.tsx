import { DesignPage } from "@/components/site/DesignPage";
import { useCasePages, useCasesHub } from "@/content/use-cases";
import { pageMeta } from "@/lib/config/seo";

export const metadata = pageMeta({ path: useCasesHub.path, ...useCasesHub.meta });

export default function UseCasesPage() {
  return <DesignPage content={useCasesHub} list={useCasePages.map((p) => ({ name: p.meta.title, href: p.path }))} />;
}
