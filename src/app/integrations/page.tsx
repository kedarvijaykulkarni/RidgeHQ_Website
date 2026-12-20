import { CustomLeadForm } from "@/components/forms/CustomLeadForm";
import { DesignPage } from "@/components/site/DesignPage";
import { IntegrationList } from "@/components/site/IntegrationList";
import { ListBoard, StatBoard } from "@/components/widgets/Boards";
import { ConditionsBoard, McpTranscript } from "@/components/widgets/Stories";
import { integrationsPage } from "@/content/integrations";
import { diveCentersDemo } from "@/content/solutions/demos/dive-centers";
import { integrations } from "@/lib/config/integrations";
import { pageMeta } from "@/lib/config/seo";

export const metadata = pageMeta({ path: integrationsPage.path, ...integrationsPage.meta });

const LABEL = { implemented: { text: "Live", tone: "success" }, partial: { text: "Partial", tone: "warning" }, planned: { text: "Planned", tone: "neutral" } } as const;

export default function IntegrationsPage() {
  const conditions = diveCentersDemo.conditions!;
  return (
    <DesignPage
      content={integrationsPage}
      visuals={{
        hero: (
          <ListBoard
            id="connected"
            title="Integrations · Demo Dive Co."
            columns={["Integration", "For", "Status"]}
            rows={integrations.map((i) => ({ id: i.id, cells: [i.name, i.category, LABEL[i.state]], tags: [LABEL[i.state].text] }))}
            filters={["Live", "Partial", "Planned"]}
            filterLabel="Status"
          />
        ),
        ai: (
          <div className="grid items-start gap-6 lg:grid-cols-2 [&>*]:min-w-0">
            <div className="grid gap-6 [&>*]:min-w-0">
              <McpTranscript lines={diveCentersDemo.mcp} note="A revocable token with a staff role, on the Grow and Scale plans." />
              <StatBoard
                id="model"
                title="Model behind the Copilot"
                views={[
                  { label: "Anthropic", list: [{ text: "Claude models, with your own API key if you prefer", badge: { tone: "info", text: "Cloud" } }] },
                  { label: "OpenAI", list: [{ text: "GPT models, with your own API key if you prefer", badge: { tone: "info", text: "Cloud" } }] },
                  { label: "Ollama", list: [{ text: "A model you host yourself", badge: { tone: "success", text: "Self-hosted" } }] },
                ]}
              />
            </div>
            <ConditionsBoard id="conditions" {...conditions} layer={conditions.layers[0]} />
          </div>
        ),
        all: <IntegrationList items={integrations} />,
        request: (
          <CustomLeadForm
            title="Request an integration"
            description="It goes to the team that decides what is built next."
            buttonText="Send request"
            defaultMessage="Integration request. Tool, and what we'd use it for: "
          />
        ),
      }}
    />
  );
}
