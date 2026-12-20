import type { IndustryDemo } from "./types";

export const surfCampsDemo: IndustryDemo = {
  story: {
    question: "What needs attention before Sunday’s intake?",
    tools: [
      "list_room_availability",
      "search_customers",
      "list_today_sessions",
      "check_conditions"
    ],
    answer: "Two things. Jonas Schmidt, arriving Sunday, answered yes to the allergy question on his waiver (peanuts), but his guest profile has no note for the kitchen. And today’s 15:00 Afternoon Lesson falls on a 1.9 m tide, over your 1.6 m first-timer limit; Sunday 10:30 is at 0.9 m.",
    actions: [
      {
        id: "update-customer",
        tool: "update_customer",
        risk: "medium",
        rows: [
          ["Guest", "Jonas Schmidt"],
          ["Field", "Notes"],
          ["Add", "Peanut allergy (from waiver, 18 Dec)"]
        ],
        done: "Allergy note added to Jonas Schmidt’s profile.",
        log: "update_customer · Jonas Schmidt · note “Peanut allergy (from waiver)” · confirmed by Mia (Manager)"
      },
      {
        id: "move",
        tool: "reschedule_session",
        risk: "medium",
        rows: [
          ["Session", "Afternoon Lesson · Old Man’s"],
          ["From", "Sat 19 Dec 15:00"],
          ["To", "Sun 20 Dec 10:30"]
        ],
        done: "Afternoon Lesson moved to Sun 20 Dec 10:30.",
        log: "reschedule_session · Afternoon Lesson · Old Man’s → Sun 20 Dec 10:30 · confirmed by Mia (Manager)"
      }
    ],
    log: [
      {
        time: "08:12",
        who: "MCP",
        text: "“Ops-Claude” ran list_room_availability"
      },
      {
        time: "07:30",
        who: "Staff",
        text: "Mia (Manager) opened the register"
      }
    ],
    time: "10:41"
  },
  mcp: [
    {
      who: "You",
      text: "Which beds are free for the 27 Dec intake?"
    },
    {
      who: "Tool",
      text: "list_room_availability(from=\"2026-12-27\", nights=7)"
    },
    {
      who: "Assistant",
      text: "Frangipani has 2 dorm beds free and Hibiscus is free from 27 Dec."
    }
  ],
  planner: {
    business: "Demo Surf Camp",
    clock: "Sat 19 Dec, 10:40",
    zone: "Bali",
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
        name: "Camp Lessons",
        color: "#1565d8",
        sessions: [
          {
            id: "am",
            title: "Camp Group Lesson · Batu Bolong",
            day: 1,
            from: 8,
            to: 10,
            booked: 16,
            max: 18,
            staff: "Wayan P.",
            status: "Scheduled"
          },
          {
            id: "pm",
            title: "Afternoon Lesson · Old Man’s",
            day: 1,
            from: 15,
            to: 17,
            booked: 12,
            max: 18,
            staff: "Kadek S.",
            status: "Scheduled",
            flag: "Tide 1.9 m"
          },
          {
            id: "am-sun",
            title: "Camp Group Lesson · Batu Bolong",
            day: 2,
            from: 8,
            to: 10,
            booked: 14,
            max: 18,
            staff: "Wayan P.",
            status: "Scheduled"
          },
          {
            id: "am-fri",
            title: "Camp Group Lesson · Batu Bolong",
            day: 0,
            from: 8,
            to: 10,
            booked: 17,
            max: 18,
            staff: "Wayan P.",
            status: "Scheduled"
          }
        ]
      },
      {
        name: "Coaching",
        color: "#7c3aed",
        sessions: [
          {
            id: "video",
            title: "Video Analysis Session",
            day: 1,
            from: 17.5,
            to: 18.5,
            booked: 10,
            max: 12,
            staff: "Wayan P.",
            status: "Scheduled"
          }
        ]
      },
      {
        name: "Add-ons",
        color: "#16a34a",
        sessions: [
          {
            id: "yoga",
            title: "Yoga (add-on)",
            day: 1,
            from: 18.5,
            to: 19.5,
            booked: 7,
            max: 12,
            staff: "Putu A.",
            status: "Scheduled"
          }
        ]
      }
    ],
    conditions: "1.6 m @ 13 s · 4 kn NE · ↑ 13:53",
    tidePeak: 13.88,
    move: {
      action: "move",
      session: "pm",
      day: 2,
      from: 10.5,
      to: 12.5
    }
  },
  conditions: {
    place: "Canggu",
    stats: [
      ["Swell", "1.6 m · 13 s SW"],
      ["Water", "28 °C"],
      ["Tide", "L 07:40 · H 13:53"]
    ],
    layers: [
      {
        label: "Tide",
        unit: "m",
        max: 1.6,
        points: [
          ["07", 0.2],
          ["09", 0.4],
          ["11", 1.2],
          ["13", 1.9],
          ["15", 1.9],
          ["17", 1.1],
          ["19", 0.3],
          ["21", 0.3]
        ]
      },
      {
        label: "Swell",
        unit: "m",
        max: 2,
        points: [
          ["07", 1.5],
          ["09", 1.6],
          ["11", 1.6],
          ["13", 1.7],
          ["15", 1.8],
          ["17", 1.8],
          ["19", 1.7],
          ["21", 1.6]
        ]
      },
      {
        label: "Wind",
        unit: "kn",
        points: [
          ["07", 3],
          ["09", 4],
          ["11", 6],
          ["13", 9],
          ["15", 10],
          ["17", 8],
          ["19", 6],
          ["21", 4]
        ]
      }
    ],
    session: {
      title: "Afternoon Lesson",
      hour: "15"
    }
  },
  rooms: {
    meta: "Week of Sat 19 – Fri 25 Dec 2026 · changeover Sunday",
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
      "Frangipani · Bed 1",
      "Frangipani · Bed 2",
      "Hibiscus",
      "Lotus",
      "Kamboja"
    ],
    stays: [
      {
        room: "Frangipani · Bed 1",
        from: 0,
        nights: 1,
        label: "Okoye",
        kind: "booked"
      },
      {
        room: "Frangipani · Bed 1",
        from: 1,
        nights: 6,
        label: "Schmidt",
        kind: "booked"
      },
      {
        room: "Frangipani · Bed 2",
        from: 0,
        nights: 1,
        label: "Nguyen",
        kind: "booked"
      },
      {
        room: "Frangipani · Bed 2",
        from: 1,
        nights: 6,
        label: "Ferreira",
        kind: "booked"
      },
      {
        room: "Hibiscus",
        from: 0,
        nights: 4,
        label: "Dubois",
        kind: "booked"
      },
      {
        room: "Lotus",
        from: 0,
        nights: 2,
        label: "AC repair",
        kind: "maintenance"
      },
      {
        room: "Lotus",
        from: 2,
        nights: 5,
        label: "Patel",
        kind: "booked"
      },
      {
        room: "Kamboja",
        from: 0,
        nights: 7,
        label: "Unavailable",
        kind: "unavailable"
      }
    ],
    footer: "Rooms keep their own calendar; lessons live in the planner."
  }
};
