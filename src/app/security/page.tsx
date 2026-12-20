import { DesignPage } from "@/components/site/DesignPage";
import { securityPage } from "@/content/company";
import { platformVisuals } from "@/content/platform/visuals";
import { pageMeta } from "@/lib/config/seo";

export const metadata = pageMeta({ path: securityPage.path, ...securityPage.meta });

export default function SecurityPage() {
  return <DesignPage content={securityPage} visuals={{ revenue: platformVisuals.staff!.roles }} />;
}
