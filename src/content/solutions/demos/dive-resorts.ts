import type { IndustryDemo } from "./types";

export const diveResortsDemo: IndustryDemo = {
  story: {
    question: "What needs attention today?",
    tools: [
      "list_today_sessions",
      "list_room_availability",
      "list_gear_availability",
      "check_conditions"
    ],
    answer: "Two things. The 14:30 Friwen Wall dive is forecast at 17 kn, over your 15 kn limit for Manta 1; Sunday 14:30 looks calmer at 9 kn. And Reg #R-311 passed its service date on 14 Dec but is still available to guests. Rooms are fine: Bungalow 2 has its deck repair blocked on Tuesday night.",
    actions: [
      {
        id: "move",
        tool: "reschedule_session",
        risk: "medium",
        rows: [
          ["Session", "Afternoon Dive · Friwen Wall"],
          ["From", "Sat 19 Dec 14:30"],
          ["To", "Sun 20 Dec 14:30"]
        ],
        done: "Afternoon Dive · Friwen Wall moved to Sun 20 Dec 14:30.",
        log: "reschedule_session · Afternoon Dive · Friwen Wall → Sun 20 Dec 14:30 · confirmed by Rina (Manager)"
      },
      {
        id: "block",
        tool: "block_gear_for_maintenance",
        risk: "medium",
        rows: [
          ["Unit", "Reg Apeks #R-311"],
          ["Reason", "Annual service overdue"],
          ["Until", "23 Dec 2026"]
        ],
        done: "Reg #R-311 is out of service until 23 Dec.",
        log: "block_gear_for_maintenance · Reg Apeks #R-311 · confirmed by Rina (Manager)"
      }
    ],
    log: [
      {
        time: "08:12",
        who: "MCP",
        text: "“Ops-Claude” ran list_room_availability"
      },
      {
        time: "07:40",
        who: "Staff",
        text: "Rina (Manager) opened the register"
      }
    ],
    time: "10:41"
  },
  mcp: [
    {
      who: "You",
      text: "Is a bungalow free from 23 Dec for two divers, with space on the boat?"
    },
    {
      who: "Tool",
      text: "list_room_availability(from=\"2026-12-23\", nights=7)"
    },
    {
      who: "Tool",
      text: "check_availability(session=\"Morning 2-tank · Cape Kri & Sardine Reef\", date=\"2026-12-24\")"
    },
    {
      who: "Assistant",
      text: "Overwater Bungalow 1 is free from 23 Dec; Thursday’s morning 2-tank has 5 places left."
    }
  ],
  planner: {
    business: "Demo Reef Resort",
    clock: "Sat 19 Dec, 10:40",
    zone: "WIT",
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
            id: "am",
            title: "Morning 2-tank · Cape Kri & Sardine Reef",
            day: 1,
            from: 8,
            to: 12,
            booked: 14,
            max: 16,
            staff: "Yosef K.",
            status: "Scheduled"
          },
          {
            id: "pm",
            title: "Afternoon Dive · Friwen Wall",
            day: 1,
            from: 14.5,
            to: 16.5,
            booked: 8,
            max: 12,
            staff: "Maria S.",
            status: "Scheduled",
            flag: "Wind 17 kn"
          },
          {
            id: "am-sun",
            title: "Morning 2-tank · Blue Magic",
            day: 2,
            from: 8,
            to: 12,
            booked: 12,
            max: 16,
            staff: "Yosef K.",
            status: "Scheduled"
          },
          {
            id: "am-fri",
            title: "Morning 2-tank · Manta Sandy",
            day: 0,
            from: 8,
            to: 12,
            booked: 15,
            max: 16,
            staff: "Yosef K.",
            status: "Scheduled"
          }
        ]
      },
      {
        name: "House Reef",
        color: "#16a34a",
        sessions: [
          {
            id: "night",
            title: "Night Dive · House Reef",
            day: 1,
            from: 18.5,
            to: 20,
            booked: 6,
            max: 10,
            staff: "Maria S.",
            status: "Scheduled"
          }
        ]
      },
      {
        name: "Courses",
        color: "#b5179e",
        sessions: [
          {
            id: "nitrox",
            title: "Nitrox Course · Theory",
            day: 1,
            from: 14,
            to: 16,
            booked: 3,
            max: 4,
            staff: "Daniel W.",
            status: "Active"
          }
        ]
      }
    ],
    conditions: "0.5 m · 7 kn SE · ↓ 13:10",
    tidePeak: 6.92,
    move: {
      action: "move",
      session: "pm",
      day: 2,
      from: 14.5,
      to: 16.5
    }
  },
  conditions: {
    place: "Raja Ampat",
    stats: [
      ["Swell", "0.4–0.9 m · 9 s"],
      ["Water", "29 °C"],
      ["Tide", "H 06:55 · L 13:10"]
    ],
    layers: [
      {
        label: "Wind",
        unit: "kn",
        max: 15,
        points: [
          ["07", 6],
          ["09", 7],
          ["11", 9],
          ["13", 13],
          ["15", 17],
          ["17", 15],
          ["19", 10],
          ["21", 7]
        ]
      },
      {
        label: "Tide",
        unit: "m",
        points: [
          ["07", 1.6],
          ["09", 1.3],
          ["11", 0.7],
          ["13", 0.3],
          ["15", 0.6],
          ["17", 1.2],
          ["19", 1.6],
          ["21", 1.4]
        ]
      },
      {
        label: "Swell",
        unit: "m",
        max: 1.2,
        points: [
          ["07", 0.4],
          ["09", 0.5],
          ["11", 0.6],
          ["13", 0.7],
          ["15", 0.9],
          ["17", 0.8],
          ["19", 0.6],
          ["21", 0.5]
        ]
      }
    ],
    session: {
      title: "Afternoon Dive",
      hour: "15"
    }
  },
  gear: {
    units: [
      {
        name: "Reg Apeks #R-311",
        size: "—",
        nextCheck: "14 Dec 2026",
        due: "overdue",
        state: "Available"
      },
      {
        name: "Computer #C-08",
        size: "—",
        nextCheck: "05 Mar 2027",
        state: "Reserved"
      },
      {
        name: "BCD #B-207",
        size: "L",
        nextCheck: "14 Apr 2027",
        state: "Available"
      },
      {
        name: "Computer #C-15",
        size: "—",
        nextCheck: "21 Feb 2027",
        state: "Available"
      },
      {
        name: "BCD #B-198",
        size: "S",
        nextCheck: "09 Jan 2027",
        state: "Reserved"
      },
      {
        name: "Wetsuit 3 mm #W-120",
        size: "M",
        nextCheck: "27 Dec 2026",
        due: "soon",
        state: "Available"
      },
      {
        name: "Reg Apeks #R-290",
        size: "—",
        nextCheck: "23 Dec 2026",
        state: "Maintenance"
      }
    ],
    repairs: [
      {
        name: "Reg Apeks #R-290",
        reason: "Hose replacement · back 23 Dec",
        back: "23 Dec 2026"
      }
    ],
    block: {
      action: "block",
      unit: "Reg Apeks #R-311",
      reason: "Annual service overdue",
      back: "23 Dec 2026"
    }
  },
  rooms: {
    meta: "Week of Sat 19 – Fri 25 Dec 2026",
    nights: [
      "Sat 19",
      "Sun 20",
      "Mon 21",
      "Tue 22",
      "Wed 23",
      "Thu 24",
      "Fri 25"
    ],
    rooms: [
      "Overwater Bungalow 1",
      "Overwater Bungalow 2",
      "Garden Room 3",
      "Garden Room 4",
      "Family Villa 5"
    ],
    stays: [
      {
        room: "Overwater Bungalow 1",
        from: 0,
        nights: 4,
        label: "Müller",
        kind: "booked"
      },
      {
        room: "Overwater Bungalow 2",
        from: 0,
        nights: 3,
        label: "Okafor",
        kind: "booked"
      },
      {
        room: "Overwater Bungalow 2",
        from: 3,
        nights: 1,
        label: "Deck repair",
        kind: "maintenance"
      },
      {
        room: "Overwater Bungalow 2",
        from: 4,
        nights: 3,
        label: "Tanaka",
        kind: "booked"
      },
      {
        room: "Garden Room 3",
        from: 1,
        nights: 6,
        label: "Santos",
        kind: "booked"
      },
      {
        room: "Garden Room 4",
        from: 0,
        nights: 2,
        label: "Unavailable",
        kind: "unavailable"
      },
      {
        room: "Family Villa 5",
        from: 0,
        nights: 5,
        label: "Lindqvist family",
        kind: "booked"
      }
    ],
    footer: "Rooms keep their own calendar, linked from the dive planner."
  }
};
