import type { IndustryDemo } from "./types";

export const skiSchoolsDemo: IndustryDemo = {
  story: {
    question: "What needs attention before the 09:30 groups?",
    tools: [
      "list_today_sessions",
      "get_staff_member",
      "list_gear_availability"
    ],
    answer: "Kids Group · Level 2 at 09:30 has no instructor yet. Léa D. is on the 09:00 private; Sofía M. is free and lists French on her profile. Assign her in the planner. Also, Helmet Kids S #KH-04 passed its check date on 16 Dec but is still in the rental pool.",
    actions: [
      {
        id: "block",
        tool: "block_gear_for_maintenance",
        risk: "medium",
        rows: [
          ["Unit", "Helmet Kids S #KH-04"],
          ["Reason", "Check overdue since 16 Dec"],
          ["Until", "22 Dec 2026"]
        ],
        done: "Done.",
        log: "block_gear_for_maintenance · confirmed"
      }
    ],
    log: [
      {
        time: "08:12",
        who: "MCP",
        text: "“Ops-Claude” ran list_today_sessions"
      },
      {
        time: "08:00",
        who: "Staff",
        text: "Marc (Desk Manager) opened Desk 1"
      }
    ],
    time: "08:45"
  },
  mcp: [
    {
      who: "You",
      text: "Any places left on tomorrow's kids groups?"
    },
    {
      who: "Tool",
      text: "list_today_sessions(date=\"2026-12-20\")"
    },
    {
      who: "Tool",
      text: "check_availability(session=\"Kids Group · Level 2\")"
    },
    {
      who: "Assistant",
      text: "Level 2 has 1 place left; Level 1 has 3."
    }
  ]
};
