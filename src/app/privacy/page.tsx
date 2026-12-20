import { LegalPage } from "@/components/site/LegalPage";
import { privacyPolicy } from "@/content/legal";
import { pageMeta } from "@/lib/config/seo";

export const metadata = pageMeta({ path: privacyPolicy.path, ...privacyPolicy.meta });

export default function PrivacyPage() {
  return <LegalPage doc={privacyPolicy} />;
}
