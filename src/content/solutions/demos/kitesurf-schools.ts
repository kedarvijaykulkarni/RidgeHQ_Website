import type { IndustryDemo } from "./types";

export const kitesurfSchoolsDemo: IndustryDemo = {
  story: {
    question: "Can we run this morning’s beginner course?",
    tools: [
      "check_conditions",
      "list_today_sessions",
      "suggest_reschedule_for_weather",
      "list_gear_availability"
    ],
    answer: "Not as planned. Gusts reach 31 kn between 10:00 and 13:00, over the 28 kn max on Beginner Course · Day 2. Sunday 10:00 forecasts 19 kn with gusts of 22 kn. Separately, Kite 12 m #K-12A missed its 14 Dec check and is still bookable.",
    actions: [
      {
        id: "move",
        tool: "reschedule_session",
        risk: "medium",
        rows: [
          ["Session", "Beginner Course · Day 2"],
          ["From", "Sat 19 Dec 10:00"],
          ["To", "Sun 20 Dec 10:00"]
        ],
        done: "Beginner Course · Day 2 moved to Sun 20 Dec 10:00.",
        log: "reschedule_session · Beginner Course · Day 2 → Sun 20 Dec 10:00 · confirmed by Pablo (Manager)"
      },
      {
        id: "block",
        tool: "block_gear_for_maintenance",
        risk: "medium",
        rows: [
          ["Unit", "Kite 12 m #K-12A"],
          ["Reason", "Bladder and line check overdue"],
          ["Until", "23 Dec 2026"]
        ],
        done: "Kite #K-12A is out of service until 23 Dec.",
        log: "block_gear_for_maintenance · Kite 12 m #K-12A · confirmed by Pablo (Manager)"
      }
    ],
    log: [
      {
        time: "08:12",
        who: "MCP",
        text: "“Ops-Claude” ran list_gear_availability"
      },
      {
        time: "08:20",
        who: "Staff",
        text: "Pablo (Manager) opened the register"
      }
    ],
    time: "10:41"
  },
  mcp: [
    {
      who: "You",
      text: "Which kites under 10 m are free this afternoon?"
    },
    {
      who: "Tool",
      text: "list_gear_availability(type=\"Kite\", date=\"2026-12-19\")"
    },
    {
      who: "Assistant",
      text: "Kite 9 m #K-09B is free all day; Kite 7 m #K-07C is back from the morning course at 13:00."
    }
  ],
  planner: {
    business: "Demo Kite Co.",
    clock: "Sat 19 Dec, 10:40",
    zone: "Madrid",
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
        name: "Kite Courses",
        color: "#1565d8",
        sessions: [
          {
            id: "beg2",
            title: "Beginner Course · Day 2",
            day: 1,
            from: 10,
            to: 13,
            booked: 4,
            max: 4,
            staff: "Lucía M.",
            status: "Active",
            flag: "Gusts 31 kn"
          },
          {
            id: "beg3",
            title: "Beginner Course · Day 3",
            day: 2,
            from: 15,
            to: 18,
            booked: 4,
            max: 4,
            staff: "Lucía M.",
            status: "Active"
          },
          {
            id: "beg1",
            title: "Beginner Course · Day 1",
            day: 0,
            from: 10,
            to: 13,
            booked: 4,
            max: 4,
            staff: "Lucía M.",
            status: "Active"
          }
        ]
      },
      {
        name: "Private Lessons",
        color: "#7c3aed",
        sessions: [
          {
            id: "private",
            title: "Private Lesson",
            day: 1,
            from: 14,
            to: 16,
            booked: 1,
            max: 1,
            staff: "Unassigned",
            status: "Scheduled"
          }
        ]
      },
      {
        name: "Wingfoil",
        color: "#0891b2",
        sessions: [
          {
            id: "wing",
            title: "Wingfoil Intro",
            day: 1,
            from: 13.5,
            to: 15.5,
            booked: 3,
            max: 4,
            staff: "Sergio T.",
            status: "Scheduled"
          }
        ]
      },
      {
        name: "Hire",
        color: "#16a34a",
        sessions: [
          {
            id: "hire",
            title: "Kite & board hire",
            day: 1,
            from: 11,
            to: 18,
            booked: 6,
            max: 12,
            staff: "Tom B.",
            status: "Scheduled"
          }
        ]
      }
    ],
    conditions: "24 kn E · gusts 31 · 0.6 m",
    move: {
      action: "move",
      session: "beg2",
      day: 2,
      from: 10,
      to: 13
    }
  },
  conditions: {
    place: "Tarifa",
    stats: [
      ["Wind", "18→24 kn E"],
      ["Gusts", "up to 31 kn"],
      ["Waves", "0.6 m"]
    ],
    layers: [
      {
        label: "Gusts",
        unit: "kn",
        max: 28,
        points: [
          ["07", 23],
          ["09", 27],
          ["11", 31],
          ["13", 30],
          ["15", 28],
          ["17", 26],
          ["19", 24],
          ["21", 23]
        ]
      },
      {
        label: "Wind",
        unit: "kn",
        max: 25,
        min: 12,
        points: [
          ["07", 17],
          ["09", 19],
          ["11", 23],
          ["13", 24],
          ["15", 22],
          ["17", 20],
          ["19", 18],
          ["21", 17]
        ]
      },
      {
        label: "Waves",
        unit: "m",
        points: [
          ["07", 0.4],
          ["09", 0.5],
          ["11", 0.6],
          ["13", 0.7],
          ["15", 0.6],
          ["17", 0.6],
          ["19", 0.5],
          ["21", 0.4]
        ]
      }
    ],
    session: {
      title: "Beginner Course · Day 2",
      hour: "11"
    }
  },
  gear: {
    units: [
      {
        name: "Kite 12 m #K-12A",
        size: "12 m",
        nextCheck: "14 Dec 2026",
        due: "overdue",
        state: "Available"
      },
      {
        name: "Kite 7 m #K-07C",
        size: "7 m",
        nextCheck: "05 Feb 2027",
        state: "Reserved"
      },
      {
        name: "Kite 9 m #K-09B",
        size: "9 m",
        nextCheck: "19 Mar 2027",
        state: "Available"
      },
      {
        name: "Harness #H-17",
        size: "M",
        nextCheck: "01 Apr 2027",
        state: "Available"
      },
      {
        name: "Twin-tip 138 cm #TT-138",
        size: "138 cm",
        nextCheck: "12 Jan 2027",
        state: "Reserved"
      },
      {
        name: "Harness #H-22",
        size: "L",
        nextCheck: "29 Dec 2026",
        due: "soon",
        state: "Available"
      },
      {
        name: "Radio helmet #HL-04",
        size: "M",
        nextCheck: "30 Jun 2027",
        state: "Available"
      },
      {
        name: "Kite 10 m #K-10A",
        size: "10 m",
        nextCheck: "23 Dec 2026",
        state: "Maintenance"
      }
    ],
    repairs: [
      {
        name: "Kite 10 m #K-10A",
        reason: "Leading-edge repair · back 23 Dec",
        back: "23 Dec 2026"
      }
    ],
    block: {
      action: "block",
      unit: "Kite 12 m #K-12A",
      reason: "Bladder and line check overdue",
      back: "23 Dec 2026"
    }
  }
};
