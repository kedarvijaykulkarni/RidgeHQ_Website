import { DesignPage } from "@/components/site/DesignPage";
import { toolPages, toolsHub } from "@/content/tools";
import { pageMeta } from "@/lib/config/seo";

export const metadata = pageMeta({ path: toolsHub.path, ...toolsHub.meta });

export default function ToolsPage() {
  return <DesignPage content={toolsHub} list={toolPages.map((p) => ({ name: p.meta.title, href: p.path }))} />;
}
