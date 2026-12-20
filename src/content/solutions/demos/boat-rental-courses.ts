import type { IndustryDemo } from "./types";

export const boatRentalCoursesDemo: IndustryDemo = {
  story: {
    question: "What needs attention this morning?",
    tools: [
      "list_today_sessions",
      "check_conditions",
      "list_gear_availability"
    ],
    answer: "Two things. The 13:30 RIB charter is forecast at 26 kn from the north-east, over your 18 kn RIB limit; Sunday 09:00 looks calmer at 8 kn. And life jacket 150N #LJ-12 passed its check date on 10 Dec but is still in the yacht's kit.",
    actions: [
      {
        id: "move",
        tool: "reschedule_session",
        risk: "medium",
        rows: [
          ["Session", "RIB Charter · afternoon"],
          ["From", "Sat 19 Dec 13:30"],
          ["To", "Sun 20 Dec 09:00"]
        ],
        done: "RIB charter moved to Sun 20 Dec 09:00.",
        log: "reschedule_session · RIB Charter · afternoon → Sun 20 Dec 09:00 · confirmed by Ivana"
      },
      {
        id: "block",
        tool: "block_gear_for_maintenance",
        risk: "medium",
        rows: [
          ["Unit", "Life jacket 150N #LJ-12"],
          ["Reason", "Annual check overdue"],
          ["Until", "23 Dec 2026"]
        ],
        done: "LJ-12 is out of service until 23 Dec.",
        log: "block_gear_for_maintenance · Life jacket 150N #LJ-12 · confirmed by Ivana"
      }
    ],
    log: [
      {
        time: "08:12",
        who: "MCP",
        text: "“Ops-Claude” ran list_today_sessions"
      },
      {
        time: "08:05",
        who: "Staff",
        text: "Ivana (Manager) opened the marina desk register"
      }
    ],
    time: "08:45"
  },
  mcp: [
    {
      who: "You",
      text: "Who is on tomorrow's skipper course, and is there a place left?"
    },
    {
      who: "Tool",
      text: "list_today_sessions(date=\"2026-12-20\")"
    },
    {
      who: "Tool",
      text: "check_availability(session=\"Skipper Licence Course · Day 2\")"
    },
    {
      who: "Assistant",
      text: "Day 2 has the same 6 students and no places left."
    }
  ]
};
