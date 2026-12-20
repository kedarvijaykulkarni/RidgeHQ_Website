import type { EventPlannerProps } from "@/components/widgets/EventPlanner";
import type { Stay } from "@/components/widgets/Boards";
import type { GearRepair, GearUnit } from "@/components/widgets/GearInventory";
import type { SessionMove } from "@/components/widgets/live";
import type { ConditionLayer, StoryAction } from "@/components/widgets/Stories";

/** Fictional demo business behind one industry page. */
export interface IndustryDemo {
  story: {
    question: string;
    tools: string[];
    answer: string;
    actions: StoryAction[];
    log: { time: string; who: "MCP" | "Staff"; text: string }[];
    time: string;
  };
  mcp: { who: "You" | "Tool" | "Assistant"; text: string }[];
  planner?: Omit<EventPlannerProps, "id"> & { move?: SessionMove };
  conditions?: {
    place: string;
    stats: [string, string][];
    layers: ConditionLayer[];
    session: { title: string; hour: string };
  };
  gear?: { units: GearUnit[]; repairs: GearRepair[]; block?: { action: string; unit: string; reason: string; back: string } };
  rooms?: { meta: string; nights: string[]; rooms: string[]; stays: Stay[]; footer: string };
}
