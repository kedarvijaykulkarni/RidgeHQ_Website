import { CustomLeadForm } from "@/components/forms/CustomLeadForm";
import { DesignPage } from "@/components/site/DesignPage";
import { contactPage } from "@/content/company";
import { pageMeta } from "@/lib/config/seo";

export const metadata = pageMeta({ path: contactPage.path, ...contactPage.meta });

export default function ContactPage() {
  return (
    <DesignPage
      content={contactPage}
      type="ContactPage"
      visuals={{ hero: <CustomLeadForm source="contact" title="Write to RidgeHQ" description="Tell us what you run and what you'd like to know." buttonText="Send message" /> }}
    />
  );
}
