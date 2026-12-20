import type { IndustryDemo } from "./types";

export const bikeRentalToursDemo: IndustryDemo = {
  story: {
    question: "What needs attention before 09:00?",
    tools: ["list_gear_availability", "get_dashboard"],
    answer: "Two things. e-MTB M #E-M-07 passed its check date on 15 Dec but is still offered for hire today; #E-M-04 is checked and free. And the Counter 2 register at the station pickup point is still closed, with 3 online hires collecting there at 09:00.",
    actions: [
      {
        id: "block",
        tool: "block_gear_for_maintenance",
        risk: "medium",
        rows: [
          ["Unit", "e-MTB M #E-M-07"],
          ["Reason", "Brake and battery check overdue"],
          ["Until", "22 Dec 2026"]
        ],
        done: "E-M-07 is off hire until 22 Dec.",
        log: "block_gear_for_maintenance · e-MTB M #E-M-07 · confirmed by Anna"
      },
      {
        id: "open-register",
        tool: "open_register",
        risk: "medium",
        rows: [
          ["Register", "Counter 2 · Station pickup"],
          ["Opening float", "€150.00"]
        ],
        done: "Counter 2 is open with a €150.00 float.",
        log: "open_register · Counter 2 · float €150.00 · confirmed by Anna"
      }
    ],
    log: [
      {
        time: "08:12",
        who: "MCP",
        text: "“Ops-Claude” ran list_today_sessions"
      },
      {
        time: "08:30",
        who: "Staff",
        text: "Anna (Manager) opened Counter 1"
      }
    ],
    time: "08:45"
  },
  mcp: [
    {
      who: "You",
      text: "How many on tomorrow's Gravel Loop, and is there room for two more?"
    },
    {
      who: "Tool",
      text: "list_today_sessions(date=\"2026-12-20\")"
    },
    {
      who: "Tool",
      text: "check_availability(session=\"Guided Gravel Loop · 75 km\")"
    },
    {
      who: "Assistant",
      text: "7 of 10 riders booked for Sunday 08:30; 3 places left."
    }
  ]
};
