import { CustomLeadForm } from "@/components/forms/CustomLeadForm";
import { DesignPage } from "@/components/site/DesignPage";
import { FounderCard } from "@/components/site/FounderCard";
import { FlowDemo } from "@/components/widgets/Boards";
import { IndustryCopilot } from "@/components/widgets/IndustryCopilot";
import { bookDemoPage } from "@/content/sales";
import { diveCentersDemo } from "@/content/solutions/demos/dive-centers";
import { pageMeta } from "@/lib/config/seo";

export const metadata = pageMeta({ path: bookDemoPage.path, ...bookDemoPage.meta });

export default function BookDemoPage() {
  return (
    <DesignPage
      content={bookDemoPage}
      visuals={{
        hero: <CustomLeadForm source="demo" title="Request your demo" description="Tell us how your operation runs and we'll reply to arrange a time." buttonText="Request Demo" />,
        day: (
          <FlowDemo
            id="day-demo"
            title="Demo Dive Co. · Koh Tao"
            meta="Fri 18 and Sat 19 Dec 2026"
            steps={[
              {
                label: "22:14",
                title: "A couple books Saturday's boat from the website",
                badge: { tone: "success", text: "Confirmed" },
                rows: [["Order", "#1051 · Lena Fischer · 2 divers"], ["Session", "2-Tank Morning, Sat 08:00"], ["Paid online", "฿6,400"], ["Platform commission", "฿0"]],
                note: "The order confirms after payment, and the two places leave every channel at once.",
              },
              {
                label: "07:30",
                title: "The board check before the boat",
                badge: { tone: "info", text: "10 / 12 booked" },
                rows: [["Session", "2-Tank Morning · Chumphon Pinnacle"], ["Instructor", "Mai Suzuki"], ["Waivers", "9 of 10 signed"]],
                note: "One look shows who is on the boat and whose form is missing.",
              },
              {
                label: "08:10",
                title: "The Copilot finds a regulator past its service date",
                badge: { tone: "warning", text: "Waiting for a confirm" },
                rows: [["Unit", "Reg Apeks #R-188"], ["Proposed", "Out of service until 22 Dec"], ["Decision", "Nok, the manager"]],
                note: "Nothing changes until Nok confirms. The action is logged with a name.",
              },
              {
                label: "12:00",
                title: "Two walk-ins at the desk",
                badge: { tone: "success", text: "Paid by card" },
                rows: [["2 × Sunset Fun Dive, Sat 16:00", "฿3,600"], ["Torch rental", "฿200"], ["Total", "฿3,800"]],
                note: "The register sells from the same places as the website, so the count stays right everywhere.",
              },
              {
                label: "18:30",
                title: "The day closes from the same orders",
                badge: { tone: "success", text: "Closed" },
                rows: [["Online", "฿6,400"], ["Front desk", "฿3,800"], ["Taken in these two orders", "฿10,200"], ["Commission on direct sales", "฿0"]],
                note: "Revenue by origin, what is still owed, and no second spreadsheet.",
              },
            ]}
          />
        ),
        ai: <IndustryCopilot demo={diveCentersDemo} />,
        founder: <FounderCard />,
      }}
    />
  );
}
