import type { IndustryDemo } from "./types";

export const sailingSchoolsDemo: IndustryDemo = {
  story: {
    question: "What needs attention before the boats go out?",
    tools: [
      "list_today_sessions",
      "check_conditions",
      "list_gear_availability"
    ],
    answer: "Two things. Gusts reach 24 kn from 10:00, over the 20 kn limit on today’s Adult Dinghy Course; Sunday 09:30 shows gusts of 15 kn. And RS Quest #Q-05 missed its 14 Dec inspection but is still bookable. The fleet register also shows Needles Light’s inspection is overdue.",
    actions: [
      {
        id: "move",
        tool: "reschedule_session",
        risk: "medium",
        rows: [
          ["Session", "Adult Dinghy Course · Day 1"],
          ["From", "Sat 19 Dec 09:30"],
          ["To", "Sun 20 Dec 09:30"]
        ],
        done: "Adult Dinghy Course · Day 1 moved to Sun 20 Dec 09:30.",
        log: "reschedule_session · Adult Dinghy Course · Day 1 → Sun 20 Dec 09:30 · confirmed by Claire (Manager)"
      },
      {
        id: "block",
        tool: "block_gear_for_maintenance",
        risk: "medium",
        rows: [
          ["Unit", "RS Quest #Q-05"],
          ["Reason", "Annual inspection overdue"],
          ["Until", "08 Jan 2027"]
        ],
        done: "RS Quest #Q-05 is out of service until 08 Jan.",
        log: "block_gear_for_maintenance · RS Quest #Q-05 · confirmed by Claire (Manager)"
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
        text: "Claire (Manager) opened the register"
      }
    ],
    time: "10:41"
  },
  mcp: [
    {
      who: "You",
      text: "Who is skippering Solent Star tomorrow, and is it full?"
    },
    {
      who: "Tool",
      text: "list_today_sessions(date=\"2026-12-20\")"
    },
    {
      who: "Tool",
      text: "check_availability(session=\"Start Yachting · Day 2 of 2\")"
    },
    {
      who: "Assistant",
      text: "Sam T. is the skipper; 5 of 5 places are booked."
    }
  ],
  planner: {
    business: "Demo Sailing School",
    clock: "Sat 19 Dec, 10:40",
    zone: "London",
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
        name: "Yacht Courses",
        color: "#1565d8",
        sessions: [
          {
            id: "sy1",
            title: "Start Yachting · Day 1 of 2",
            day: 1,
            from: 9,
            to: 17,
            booked: 5,
            max: 5,
            staff: "Sam T.",
            status: "Active"
          },
          {
            id: "sy2",
            title: "Start Yachting · Day 2 of 2",
            day: 2,
            from: 9,
            to: 17,
            booked: 5,
            max: 5,
            staff: "Sam T.",
            status: "Active"
          },
          {
            id: "char",
            title: "Skippered Day Charter",
            day: 0,
            from: 10,
            to: 16,
            booked: 6,
            max: 6,
            staff: "Sam T.",
            status: "Scheduled"
          }
        ]
      },
      {
        name: "Dinghy Courses",
        color: "#f97316",
        sessions: [
          {
            id: "dinghy",
            title: "Adult Dinghy Course · Day 1",
            day: 1,
            from: 9.5,
            to: 15.5,
            booked: 6,
            max: 8,
            staff: "Hannah W.",
            status: "Active",
            flag: "Gusts 24 kn"
          }
        ]
      },
      {
        name: "Powerboat",
        color: "#f5a524",
        sessions: [
          {
            id: "power",
            title: "Powerboat Handling · Day 1",
            day: 1,
            from: 9,
            to: 14,
            booked: 4,
            max: 4,
            staff: "Ollie P.",
            status: "Active"
          }
        ]
      },
      {
        name: "Coaching",
        color: "#7c3aed",
        sessions: [
          {
            id: "coach",
            title: "Private Coaching (RS Quest)",
            day: 1,
            from: 15,
            to: 17,
            booked: 1,
            max: 2,
            staff: "Unassigned",
            status: "Scheduled"
          }
        ]
      }
    ],
    conditions: "16 kn SW · G24 · HW 11:47",
    tidePeak: 11.78,
    move: {
      action: "move",
      session: "dinghy",
      day: 2,
      from: 9.5,
      to: 15.5
    }
  },
  conditions: {
    place: "Lymington",
    stats: [
      ["Wind", "16 kn SW"],
      ["Gusts", "up to 24 kn"],
      ["High water", "11:47"]
    ],
    layers: [
      {
        label: "Gusts",
        unit: "kn",
        max: 20,
        points: [
          ["07", 18],
          ["09", 21],
          ["11", 24],
          ["13", 23],
          ["15", 21],
          ["17", 19],
          ["19", 16],
          ["21", 14]
        ]
      },
      {
        label: "Wind",
        unit: "kn",
        max: 25,
        points: [
          ["07", 12],
          ["09", 14],
          ["11", 16],
          ["13", 16],
          ["15", 15],
          ["17", 13],
          ["19", 11],
          ["21", 9]
        ]
      },
      {
        label: "Tide",
        unit: "m",
        points: [
          ["07", 0.9],
          ["09", 1.9],
          ["11", 2.8],
          ["13", 2.7],
          ["15", 1.7],
          ["17", 0.8],
          ["19", 0.7],
          ["21", 1.7]
        ]
      }
    ],
    session: {
      title: "Adult Dinghy Course · Day 1",
      hour: "11"
    }
  },
  gear: {
    units: [
      {
        name: "RS Quest #Q-05",
        size: "2–3 crew",
        nextCheck: "14 Dec 2026",
        due: "overdue",
        state: "Available"
      },
      {
        name: "RS Quest #Q-01",
        size: "2–3 crew",
        nextCheck: "20 Apr 2027",
        state: "Reserved"
      },
      {
        name: "RS Quest #Q-03",
        size: "2–3 crew",
        nextCheck: "11 May 2027",
        state: "Reserved"
      },
      {
        name: "Lifejacket #LJ-24",
        size: "Adult M",
        nextCheck: "15 Jun 2027",
        state: "Available"
      },
      {
        name: "Lifejacket #LJ-02",
        size: "Adult L",
        nextCheck: "30 Dec 2026",
        due: "soon",
        state: "Available"
      },
      {
        name: "Lifejacket #LJ-11",
        size: "Junior",
        nextCheck: "02 Aug 2027",
        state: "Available"
      },
      {
        name: "Mainsail #S-09",
        size: "RS Quest",
        nextCheck: "08 Jan 2027",
        state: "Maintenance"
      }
    ],
    repairs: [
      {
        name: "Mainsail #S-09",
        reason: "At the sailmaker · back 08 Jan",
        back: "08 Jan 2027"
      }
    ],
    block: {
      action: "block",
      unit: "RS Quest #Q-05",
      reason: "Annual inspection overdue",
      back: "08 Jan 2027"
    }
  }
};
