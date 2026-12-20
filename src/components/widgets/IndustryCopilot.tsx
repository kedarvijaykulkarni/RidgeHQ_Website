import Link from "next/link";
import { CopilotStory, McpTranscript } from "@/components/widgets/Stories";
import type { IndustryDemo } from "@/content/solutions/demos/types";

/** The Copilot demo of one industry, with the same day asked about from an outside assistant. */
export function IndustryCopilot({ demo }: { demo: IndustryDemo }) {
  return (
    <CopilotStory id="copilot" {...demo.story}>
      <McpTranscript
        lines={demo.mcp}
        note={
          <>
            A revocable token with a staff role, on the Grow and Scale plans.{" "}
            <Link href="/docs" className="font-semibold text-white underline underline-offset-4">
              MCP guide
            </Link>
          </>
        }
      />
    </CopilotStory>
  );
}
