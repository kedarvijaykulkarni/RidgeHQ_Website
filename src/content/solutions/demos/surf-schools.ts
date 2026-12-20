import type { IndustryDemo } from "./types";

export const surfSchoolsDemo: IndustryDemo = {
  story: {
    question: "What needs attention today?",
    tools: [
      "list_today_sessions",
      "check_conditions",
      "list_gear_availability"
    ],
    answer: "Two things. The 15:30 Beginner Group is forecast at 2.3 m by 17:00, above your 1.8 m beginner limit; Sunday 12:00 looks smaller at 1.5 m. And Wetsuit 4/3 L #W-07 missed its seam check on 14 Dec but is still available for hire.",
    actions: [
      {
        id: "move",
        tool: "reschedule_session",
        risk: "medium",
        rows: [
          ["Session", "Beginner Group · Afternoon"],
          ["From", "Sat 19 Dec 15:30"],
          ["To", "Sun 20 Dec 12:00"]
        ],
        done: "Beginner Group · Afternoon moved to Sun 20 Dec 12:00.",
        log: "reschedule_session · Beginner Group · Afternoon → Sun 20 Dec 12:00 · confirmed by Inês (Manager)"
      },
      {
        id: "block",
        tool: "block_gear_for_maintenance",
        risk: "medium",
        rows: [
          ["Unit", "Wetsuit 4/3 L #W-07"],
          ["Reason", "Seam check overdue"],
          ["Until", "21 Dec 2026"]
        ],
        done: "Wetsuit #W-07 is out of service until 21 Dec.",
        log: "block_gear_for_maintenance · Wetsuit 4/3 L #W-07 · confirmed by Inês (Manager)"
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
        text: "Inês (Manager) opened the register"
      }
    ],
    time: "10:41"
  },
  mcp: [
    {
      who: "You",
      text: "How many places are left on today’s Improver Group?"
    },
    {
      who: "Tool",
      text: "list_today_sessions(date=\"2026-12-19\")"
    },
    {
      who: "Tool",
      text: "check_availability(session=\"Improver Group · São Lourenço\")"
    },
    {
      who: "Assistant",
      text: "4 students booked; 6 places left at 14:00."
    }
  ],
  planner: {
    business: "Demo Surf Co.",
    clock: "Sat 19 Dec, 10:40",
    zone: "Lisbon",
    days: [
      {
        short: "Fri 18",
        long: "Friday, 18 Dec 2026"
      },
      {
        short: "Sat 19",
        long: "Saturday, 19 Dec 2026"
      },
      {
        short: "Sun 20",
        long: "Sunday, 20 Dec 2026"
      }
    ],
    today: 1,
    now: 10.67,
    calendars: [
      {
        name: "Beginner Lessons",
        color: "#1565d8",
        sessions: [
          {
            id: "beg-am",
            title: "Beginner Group · Foz do Lizandro",
            day: 1,
            from: 9.5,
            to: 11.5,
            booked: 14,
            max: 16,
            staff: "João R.",
            status: "Scheduled"
          },
          {
            id: "beg-pm",
            title: "Beginner Group · Afternoon",
            day: 1,
            from: 15.5,
            to: 17.5,
            booked: 8,
            max: 16,
            staff: "Marta S.",
            status: "Scheduled",
            flag: "Swell 2.3 m"
          },
          {
            id: "beg-sun",
            title: "Beginner Group · Foz do Lizandro",
            day: 2,
            from: 9.5,
            to: 11.5,
            booked: 10,
            max: 16,
            staff: "João R.",
            status: "Scheduled"
          },
          {
            id: "beg-fri",
            title: "Beginner Group · Foz do Lizandro",
            day: 0,
            from: 10,
            to: 12,
            booked: 12,
            max: 16,
            staff: "Marta S.",
            status: "Scheduled"
          }
        ]
      },
      {
        name: "Improver & Coaching",
        color: "#7c3aed",
        sessions: [
          {
            id: "private",
            title: "Private Coaching · Ribeira d’Ilhas",
            day: 1,
            from: 12,
            to: 13.5,
            booked: 1,
            max: 1,
            staff: "João R.",
            status: "Scheduled"
          },
          {
            id: "improver",
            title: "Improver Group · São Lourenço",
            day: 1,
            from: 14,
            to: 16,
            booked: 4,
            max: 10,
            staff: "Tiago F.",
            status: "Scheduled"
          }
        ]
      },
      {
        name: "Board Hire",
        color: "#16a34a",
        sessions: [
          {
            id: "hire",
            title: "Board & wetsuit hire",
            day: 1,
            from: 9,
            to: 18,
            booked: 11,
            max: 24,
            staff: "Inês (front desk)",
            status: "Scheduled"
          }
        ]
      }
    ],
    conditions: "1.4 m @ 11 s · 6 kn E · ↓ 10:12",
    tidePeak: 16.4,
    move: {
      action: "move",
      session: "beg-pm",
      day: 2,
      from: 12,
      to: 14
    }
  },
  conditions: {
    place: "Ericeira",
    stats: [
      ["Swell", "1.4 m · 11 s WNW"],
      ["Water", "15 °C"],
      ["Tide", "L 10:12 · H 16:24"]
    ],
    layers: [
      {
        label: "Swell",
        unit: "m",
        max: 1.8,
        points: [
          ["07", 1.3],
          ["09", 1.4],
          ["11", 1.5],
          ["13", 1.6],
          ["15", 1.8],
          ["17", 2.3],
          ["19", 2.2],
          ["21", 2]
        ]
      },
      {
        label: "Tide",
        unit: "m",
        points: [
          ["07", 2.0],
          ["09", 1.1],
          ["11", 1.0],
          ["13", 1.8],
          ["15", 2.8],
          ["17", 3.0],
          ["19", 2.3],
          ["21", 1.2]
        ]
      },
      {
        label: "Wind",
        unit: "kn",
        max: 15,
        points: [
          ["07", 5],
          ["09", 6],
          ["11", 8],
          ["13", 10],
          ["15", 12],
          ["17", 14],
          ["19", 13],
          ["21", 10]
        ]
      }
    ],
    session: {
      title: "Beginner Group",
      hour: "17"
    }
  },
  gear: {
    units: [
      {
        name: "Wetsuit 4/3 #W-07",
        size: "L",
        nextCheck: "14 Dec 2026",
        due: "overdue",
        state: "Available"
      },
      {
        name: "Softboard 8′6″ #SB-15",
        size: "8′6″",
        nextCheck: "10 Mar 2027",
        state: "Reserved"
      },
      {
        name: "Softboard 8′0″ #SB-22",
        size: "8′0″",
        nextCheck: "02 Apr 2027",
        state: "Available"
      },
      {
        name: "Wetsuit 4/3 #W-41",
        size: "M",
        nextCheck: "15 Feb 2027",
        state: "Available"
      },
      {
        name: "Wetsuit 4/3 #W-33",
        size: "S",
        nextCheck: "28 Dec 2026",
        due: "soon",
        state: "Available"
      },
      {
        name: "Hardboard 7′2″ #HB-03",
        size: "7′2″",
        nextCheck: "20 Jan 2027",
        state: "Reserved"
      },
      {
        name: "Softboard 7′6″ #SB-09",
        size: "7′6″",
        nextCheck: "22 Dec 2026",
        state: "Maintenance"
      }
    ],
    repairs: [
      {
        name: "Softboard 7′6″ #SB-09",
        reason: "Fin box repair · back 22 Dec",
        back: "22 Dec 2026"
      }
    ],
    block: {
      action: "block",
      unit: "Wetsuit 4/3 #W-07",
      reason: "Seam check overdue",
      back: "21 Dec 2026"
    }
  }
};
