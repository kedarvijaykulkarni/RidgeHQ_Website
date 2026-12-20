import { CustomLeadForm } from "@/components/forms/CustomLeadForm";
import { DesignPage } from "@/components/site/DesignPage";
import { designPartnersPage } from "@/content/sales";
import { pageMeta } from "@/lib/config/seo";

export const metadata = pageMeta({ path: designPartnersPage.path, ...designPartnersPage.meta });

export default function DesignPartnersPage() {
  return (
    <DesignPage
      content={designPartnersPage}
      visuals={{
        hero: (
          <CustomLeadForm
            source="pilot"
            title="Apply for the pilot"
            description="The founder replies personally. If RidgeHQ isn't a fit yet, we'll say so."
            buttonText="Apply to the pilot"
          />
        ),
      }}
    />
  );
}
