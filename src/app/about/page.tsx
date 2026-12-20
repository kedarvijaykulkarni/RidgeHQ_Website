import { DesignPage } from "@/components/site/DesignPage";
import { aboutPage } from "@/content/company";
import { pageMeta } from "@/lib/config/seo";

export const metadata = pageMeta({ path: aboutPage.path, ...aboutPage.meta });

export default function AboutPage() {
  return <DesignPage content={aboutPage} type="AboutPage" />;
}
