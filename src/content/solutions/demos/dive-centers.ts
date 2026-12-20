import type { IndustryDemo } from "./types";

export const diveCentersDemo: IndustryDemo = {
  story: {
    question: "What needs attention before the boats go out?",
    tools: [
      "list_today_sessions",
      "list_gear_availability",
      "check_conditions"
    ],
    answer: "Two things. Reg Apeks #R-188 passed its service date on 14 Dec but still shows as available. And the 16:00 Sunset Fun Dive is forecast at 16 kn, over your 15 kn boat limit. Sunday 16:00 looks calmer at 11 kn.",
    actions: [
      {
        id: "block",
        tool: "block_gear_for_maintenance",
        risk: "medium",
        rows: [
          ["Unit", "Reg Apeks #R-188"],
          ["Reason", "Annual service overdue"],
          ["Until", "22 Dec 2026"]
        ],
        done: "Reg #R-188 is out of service until 22 Dec.",
        log: "block_gear_for_maintenance · Reg Apeks #R-188 · confirmed by Nok (Manager)"
      },
      {
        id: "move",
        tool: "reschedule_session",
        risk: "medium",
        rows: [
          ["Session", "Sunset Fun Dive · Twins"],
          ["From", "Sat 19 Dec 16:00"],
          ["To", "Sun 20 Dec 16:00"]
        ],
        done: "Sunset Fun Dive moved to Sun 20 Dec 16:00.",
        log: "reschedule_session · Sunset Fun Dive → Sun 20 Dec 16:00 · confirmed by Nok (Manager)"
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
        text: "Nok (Manager) opened the register"
      }
    ],
    time: "10:41"
  },
  mcp: [
    {
      who: "You",
      text: "How many divers on tomorrow’s 2-Tank Morning, and is there space?"
    },
    {
      who: "Tool",
      text: "list_today_sessions(date=\"2026-12-20\")"
    },
    {
      who: "Tool",
      text: "check_availability(session=\"2-Tank Morning · Chumphon Pinnacle\")"
    },
    {
      who: "Assistant",
      text: "7 divers booked on Sunday’s 2-Tank Morning; 5 places left."
    }
  ],
  planner: {
    business: "Demo Dive Co.",
    clock: "Sat 19 Dec, 10:40",
    zone: "Bangkok",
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
        name: "Boat Dives",
        color: "#f97316",
        sessions: [
          {
            id: "twotank",
            title: "2-Tank Morning · Chumphon Pinnacle",
            day: 1,
            from: 8,
            to: 12,
            booked: 10,
            max: 12,
            staff: "Mai Suzuki",
            status: "Scheduled"
          },
          {
            id: "sunset",
            title: "Sunset Fun Dive · Twins",
            day: 1,
            from: 16,
            to: 18,
            booked: 6,
            max: 12,
            staff: "Carlos Ruiz",
            status: "Scheduled",
            flag: "Wind 16 kn"
          },
          {
            id: "night",
            title: "Night Dive · Twins",
            day: 1,
            from: 19,
            to: 21,
            booked: 9,
            max: 10,
            staff: "Carlos Ruiz",
            status: "Scheduled"
          },
          {
            id: "twotank-sun",
            title: "2-Tank Morning · Chumphon Pinnacle",
            day: 2,
            from: 8,
            to: 12,
            booked: 7,
            max: 12,
            staff: "Mai Suzuki",
            status: "Scheduled"
          },
          {
            id: "night-fri",
            title: "Night Dive · Twins",
            day: 0,
            from: 19,
            to: 21,
            booked: 8,
            max: 10,
            staff: "Carlos Ruiz",
            status: "Scheduled"
          }
        ]
      },
      {
        name: "Dive Courses",
        color: "#b5179e",
        sessions: [
          {
            id: "ow",
            title: "Open Water · Day 2 theory",
            day: 1,
            from: 13,
            to: 15,
            booked: 4,
            max: 6,
            staff: "Arun P.",
            status: "Active"
          },
          {
            id: "ow-fri",
            title: "Open Water · Day 1",
            day: 0,
            from: 9,
            to: 15,
            booked: 4,
            max: 6,
            staff: "Arun P.",
            status: "Active"
          }
        ]
      },
      {
        name: "Try Diving",
        color: "#f5a524",
        sessions: [
          {
            id: "dsd",
            title: "Discover Scuba (pool)",
            day: 1,
            from: 9,
            to: 11,
            booked: 6,
            max: 6,
            staff: "Arun P.",
            status: "Scheduled"
          }
        ]
      },
      {
        name: "Snorkelling",
        color: "#16a34a",
        sessions: [
          {
            id: "snk",
            title: "Snorkel Tour · Afternoon",
            day: 1,
            from: 14,
            to: 16,
            booked: 9,
            max: 14,
            staff: "Ploy K.",
            status: "Scheduled"
          }
        ]
      }
    ],
    conditions: "0.9 m · 11 kn NE · ↑ 14:22",
    tidePeak: 14.37,
    move: {
      action: "move",
      session: "sunset",
      day: 2,
      from: 16,
      to: 18
    }
  },
  conditions: {
    place: "Koh Tao",
    stats: [
      ["Swell", "0.6–1.0 m · 7 s"],
      ["Water", "28.5 °C"],
      ["Tide", "L 07:48 · H 14:22"]
    ],
    layers: [
      {
        label: "Wind",
        unit: "kn",
        max: 15,
        points: [
          ["06", 8],
          ["08", 9],
          ["10", 10],
          ["12", 12],
          ["14", 14],
          ["16", 16],
          ["18", 15],
          ["20", 12],
          ["22", 10]
        ]
      },
      {
        label: "Tide",
        unit: "m",
        points: [
          ["06", 0.6],
          ["08", 0.4],
          ["10", 0.7],
          ["12", 1.2],
          ["14", 1.6],
          ["16", 1.4],
          ["18", 0.9],
          ["20", 0.5],
          ["22", 0.5]
        ]
      },
      {
        label: "Swell",
        unit: "m",
        max: 1.5,
        points: [
          ["06", 0.6],
          ["08", 0.7],
          ["10", 0.8],
          ["12", 0.9],
          ["14", 0.9],
          ["16", 1],
          ["18", 0.9],
          ["20", 0.8],
          ["22", 0.7]
        ]
      }
    ],
    session: {
      title: "Sunset Fun Dive",
      hour: "16"
    }
  },
  gear: {
    units: [
      {
        name: "Reg Apeks #R-188",
        size: "—",
        nextCheck: "14 Dec 2026",
        due: "overdue",
        state: "Available"
      },
      {
        name: "BCD Aqualung #B-114",
        size: "M",
        nextCheck: "02 Nov 2027",
        state: "Reserved"
      },
      {
        name: "BCD Aqualung #B-131",
        size: "XL",
        nextCheck: "28 Oct 2027",
        state: "Available"
      },
      {
        name: "Wetsuit 3 mm #W-044",
        size: "L",
        nextCheck: "26 Dec 2026",
        due: "soon",
        state: "Available"
      },
      {
        name: "Reg Apeks #R-209",
        size: "—",
        nextCheck: "09 Mar 2027",
        state: "Available"
      },
      {
        name: "Tank 12 L #T-031",
        size: "12 L",
        nextCheck: "03 Mar 2027",
        state: "Reserved"
      },
      {
        name: "Reg Apeks #R-176",
        size: "—",
        nextCheck: "22 Dec 2026",
        state: "Maintenance"
      }
    ],
    repairs: [
      {
        name: "Reg Apeks #R-176",
        reason: "At service centre · back 22 Dec",
        back: "22 Dec 2026"
      }
    ],
    block: {
      action: "block",
      unit: "Reg Apeks #R-188",
      reason: "Annual service overdue",
      back: "22 Dec 2026"
    }
  }
};
