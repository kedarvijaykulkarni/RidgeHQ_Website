import type { IndustryDemo } from "./types";

export const kayakRentalToursDemo: IndustryDemo = {
  story: {
    question: "Anything I should fix before the 10:00 hire rush?",
    tools: [
      "list_gear_availability",
      "list_today_sessions",
      "check_conditions"
    ],
    answer: "Two things. Single kayak #SK-03 passed its check date on 14 Dec but still shows as available for hire. And the 15:00 Sunset SUP Tour is forecast at 14 kn, over your 12 kn SUP limit. Sunday 15:00 looks calmer at 6 kn.",
    actions: [
      {
        id: "block",
        tool: "block_gear_for_maintenance",
        risk: "medium",
        rows: [
          ["Unit", "Single kayak #SK-03"],
          ["Reason", "Annual check overdue"],
          ["Until", "22 Dec 2026"]
        ],
        done: "SK-03 is out of service until 22 Dec.",
        log: "block_gear_for_maintenance · Single kayak #SK-03 · confirmed by Luka"
      },
      {
        id: "move",
        tool: "reschedule_session",
        risk: "medium",
        rows: [
          ["Session", "Sunset SUP Tour"],
          ["From", "Sat 19 Dec 15:00"],
          ["To", "Sun 20 Dec 15:00"]
        ],
        done: "Sunset SUP Tour moved to Sun 20 Dec 15:00.",
        log: "reschedule_session · Sunset SUP Tour → Sun 20 Dec 15:00 · confirmed by Luka"
      }
    ],
    log: [
      {
        time: "08:12",
        who: "MCP",
        text: "“Ops-Claude” ran list_gear_availability"
      },
      {
        time: "07:58",
        who: "Staff",
        text: "Luka (Manager) opened the register"
      }
    ],
    time: "08:45"
  },
  mcp: [
    {
      who: "You",
      text: "Any double kayaks free tomorrow from 10 to 1?"
    },
    {
      who: "Tool",
      text: "list_gear_availability(type=\"Double kayak\", date=\"2026-12-20\")"
    },
    {
      who: "Assistant",
      text: "7 of 12 doubles are free 10:00–13:00 on Sunday."
    }
  ]
};
