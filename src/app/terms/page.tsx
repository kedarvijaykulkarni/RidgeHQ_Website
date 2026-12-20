import { LegalPage } from "@/components/site/LegalPage";
import { termsOfService } from "@/content/legal";
import { pageMeta } from "@/lib/config/seo";

export const metadata = pageMeta({ path: termsOfService.path, ...termsOfService.meta });

export default function TermsPage() {
  return <LegalPage doc={termsOfService} />;
}
