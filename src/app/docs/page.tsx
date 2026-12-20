import { DesignPage } from "@/components/site/DesignPage";
import { McpTranscript } from "@/components/widgets/Stories";
import { docsPage } from "@/content/company";
import { diveCentersDemo } from "@/content/solutions/demos/dive-centers";
import { pageMeta } from "@/lib/config/seo";

export const metadata = pageMeta({ path: docsPage.path, ...docsPage.meta });

export default function DocsPage() {
  return (
    <DesignPage
      content={docsPage}
      visuals={{
        hero: (
          <div data-theme="dark" className="rounded-2xl bg-obsidian p-4 text-white md:p-6">
            <McpTranscript lines={diveCentersDemo.mcp} note="The assistant works with a staff role. You can take its access away at any time." />
          </div>
        ),
      }}
    />
  );
}
