import { VideoFrame } from "@/components/marketing/VideoFrame";
import { DesignPage } from "@/components/site/DesignPage";
import { StackTable } from "@/components/site/StackTable";
import { IndustryCopilot } from "@/components/widgets/IndustryCopilot";
import { ModelBoard } from "@/components/widgets/ModelBoard";
import { aiCopilotPage } from "@/content/company";
import { diveCentersDemo } from "@/content/solutions/demos/dive-centers";
import { pageMeta } from "@/lib/config/seo";

export const metadata = pageMeta({ path: aiCopilotPage.path, ...aiCopilotPage.meta });

// Risk levels, undo and MCP access as declared by the tools in the app.
const RISKS = [
  { name: "Read: look something up", cells: ["No", "Nothing to undo", "Yes"] },
  { name: "Low: suggest a new time, check someone in", cells: ["No, it runs and is logged", "No", "Yes"] },
  { name: "Medium: move a session, assign people, hold gear", cells: ["Yes, always", "For one hour: session moves and cancellations, assigning people, rental and room moves. Not gear holds", "Yes, with the same confirm"] },
  { name: "High: create, cancel or refund a booking", cells: ["Yes, and senior roles only", "No", "Never"] },
];

export default function AiCopilotPage() {
  return (
    <DesignPage
      content={aiCopilotPage}
      visuals={{
        demo: <IndustryCopilot demo={diveCentersDemo} />,
        risk: <StackTable label="What happens at each risk level" head={["Kind of action", "Asks for a confirm?", "Can you undo it?", "From Claude or ChatGPT?"]} groups={[{ rows: RISKS }]} />,
        model: <ModelBoard />,
        app: (
          <VideoFrame
            src="/images/product/ai-copilot-create-and-verify"
            poster="/images/product/ai-copilot-create-and-verify-poster.webp"
            label="Recording of the RidgeHQ app: the Copilot drafts a new session and waits for a confirm before saving it"
          />
        ),
      }}
    />
  );
}
