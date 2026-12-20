import { CustomLeadForm } from "@/components/forms/CustomLeadForm";
import { CommissionStrip } from "@/components/marketing/pricing/CommissionStrip";
import { DesignPage } from "@/components/site/DesignPage";
import { LiveGear, StoryScope } from "@/components/widgets/live";
import { CopilotStory } from "@/components/widgets/Stories";
import { referralPage } from "@/content/sales";
import { diveCentersDemo } from "@/content/solutions/demos/dive-centers";
import { pageMeta } from "@/lib/config/seo";

export const metadata = pageMeta({ path: referralPage.path, ...referralPage.meta });

export default function ReferralPage() {
  return (
    <StoryScope>
      <DesignPage
        content={referralPage}
        visuals={{
          hero: (
            <CustomLeadForm
              source="referral"
              title="Hear when it opens"
              description="Leave your details and we'll write when the terms are set."
              buttonText="Keep me posted"
              defaultMessage="Please tell me when the referral program opens."
            />
          ),
          reasons: (
            <div className="grid gap-6 [&>*]:min-w-0">
              <CopilotStory id="copilot" {...diveCentersDemo.story} />
              <LiveGear id="gear" {...diveCentersDemo.gear!} />
              <CommissionStrip />
            </div>
          ),
        }}
      />
    </StoryScope>
  );
}
