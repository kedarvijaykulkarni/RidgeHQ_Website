import type { IndustryDemo } from "./types";

export const outdoorWhitewaterDemo: IndustryDemo = {
  story: {
    question: "What needs attention this morning?",
    tools: [
      "list_today_sessions",
      "list_gear_availability",
      "check_conditions"
    ],
    answer: "Two things. Helmet L #HL-27 passed its check date on 12 Dec but is still available for the 09:00 rafting trip; Helmet L #HL-33 is serviced and free. And the 10:00 Kayak Intro is forecast at 17 kn, over your 12 kn limit. 14:00 looks calmer at 8 kn.",
    actions: [
      {
        id: "block",
        tool: "block_gear_for_maintenance",
        risk: "medium",
        rows: [
          ["Unit", "Helmet L #HL-27"],
          ["Reason", "Check overdue since 12 Dec"],
          ["Until", "22 Dec 2026"]
        ],
        done: "Helmet L #HL-27 is out of service until 22 Dec.",
        log: "block_gear_for_maintenance · Helmet L #HL-27 · confirmed by Priya"
      },
      {
        id: "move",
        tool: "reschedule_session",
        risk: "medium",
        rows: [
          ["Session", "Kayak Intro (flat water)"],
          ["From", "Sat 19 Dec 10:00"],
          ["To", "Sat 19 Dec 14:00"]
        ],
        done: "Kayak Intro moved to 14:00.",
        log: "reschedule_session · Kayak Intro → Sat 19 Dec 14:00 · confirmed by Priya"
      }
    ],
    log: [
      {
        time: "08:12",
        who: "MCP",
        text: "“Ops-Claude” ran list_today_sessions"
      },
      {
        time: "07:55",
        who: "Staff",
        text: "Priya (Manager) opened the register"
      }
    ],
    time: "08:45"
  },
  mcp: [
    {
      who: "You",
      text: "How many on tomorrow's rafting trip, and are there seats left?"
    },
    {
      who: "Tool",
      text: "list_today_sessions(date=\"2026-12-20\")"
    },
    {
      who: "Tool",
      text: "check_availability(session=\"Rafting Shivpuri → Rishikesh\")"
    },
    {
      who: "Assistant",
      text: "28 of 40 booked on Sunday's 09:00 trip; 12 seats left."
    }
  ]
};
