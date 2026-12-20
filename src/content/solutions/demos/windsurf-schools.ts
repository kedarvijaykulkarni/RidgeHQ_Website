import type { IndustryDemo } from "./types";

export const windsurfSchoolsDemo: IndustryDemo = {
  story: {
    question: "What needs attention for the afternoon?",
    tools: [
      "check_conditions",
      "list_today_sessions",
      "list_gear_availability"
    ],
    answer: "Two things. The Ora builds to 22 kn by 15:00, over the 18 kn limit on the 13:00 Beginner Group; Sunday 09:00 has a 13 kn Pelèr. And Sail 6.2 m #S-62A missed its 14 Dec check but is still on the rental floor.",
    actions: [
      {
        id: "move",
        tool: "reschedule_session",
        risk: "medium",
        rows: [
          ["Session", "Beginner Group · Afternoon"],
          ["From", "Sat 19 Dec 13:00"],
          ["To", "Sun 20 Dec 09:00"]
        ],
        done: "Beginner Group · Afternoon moved to Sun 20 Dec 09:00.",
        log: "reschedule_session · Beginner Group · Afternoon → Sun 20 Dec 09:00 · confirmed by Giulia (Manager)"
      },
      {
        id: "block",
        tool: "block_gear_for_maintenance",
        risk: "medium",
        rows: [
          ["Unit", "Sail 6.2 m #S-62A"],
          ["Reason", "Rig check overdue"],
          ["Until", "22 Dec 2026"]
        ],
        done: "Sail #S-62A is out of service until 22 Dec.",
        log: "block_gear_for_maintenance · Sail 6.2 m #S-62A · confirmed by Giulia (Manager)"
      }
    ],
    log: [
      {
        time: "08:12",
        who: "MCP",
        text: "“Ops-Claude” ran list_gear_availability"
      },
      {
        time: "08:40",
        who: "Staff",
        text: "Giulia (Manager) opened the register"
      }
    ],
    time: "10:41"
  },
  mcp: [
    {
      who: "You",
      text: "Which 160 L boards are free at 14:00?"
    },
    {
      who: "Tool",
      text: "list_gear_availability(type=\"Board\", date=\"2026-12-19\")"
    },
    {
      who: "Assistant",
      text: "#WB-07 and #WB-09 are free all afternoon; #WB-04 is on hire until 13:00."
    }
  ],
  planner: {
    business: "Demo Windsurf Co.",
    clock: "Sat 19 Dec, 10:40",
    zone: "Rome",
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
        name: "Windsurf Lessons",
        color: "#1565d8",
        sessions: [
          {
            id: "beg-am",
            title: "Beginner Windsurf Group",
            day: 1,
            from: 9,
            to: 11,
            booked: 8,
            max: 8,
            staff: "Marco B.",
            status: "Scheduled"
          },
          {
            id: "beg-pm",
            title: "Beginner Group · Afternoon",
            day: 1,
            from: 13,
            to: 15,
            booked: 6,
            max: 8,
            staff: "Chiara L.",
            status: "Scheduled",
            flag: "Ora 22 kn"
          },
          {
            id: "beg-sun",
            title: "Beginner Windsurf Group",
            day: 2,
            from: 11.5,
            to: 13.5,
            booked: 5,
            max: 8,
            staff: "Marco B.",
            status: "Scheduled"
          },
          {
            id: "beg-fri",
            title: "Beginner Windsurf Group",
            day: 0,
            from: 9,
            to: 11,
            booked: 7,
            max: 8,
            staff: "Marco B.",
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
            title: "Wingfoil Private",
            day: 1,
            from: 14,
            to: 15.5,
            booked: 1,
            max: 1,
            staff: "Marco B.",
            status: "Scheduled"
          }
        ]
      },
      {
        name: "SUP",
        color: "#16a34a",
        sessions: [
          {
            id: "sup",
            title: "SUP Tour · Lake shore",
            day: 1,
            from: 10,
            to: 12,
            booked: 5,
            max: 10,
            staff: "Luca P.",
            status: "Scheduled"
          }
        ]
      }
    ],
    conditions: "Pelèr 14 kn N · Ora 22 kn S",
    move: {
      action: "move",
      session: "beg-pm",
      day: 2,
      from: 9,
      to: 11
    }
  },
  conditions: {
    place: "Torbole",
    stats: [
      ["Morning", "Pelèr 14 kn N"],
      ["Afternoon", "Ora 22 kn S"],
      ["Water", "12 °C"]
    ],
    layers: [
      {
        label: "Wind",
        unit: "kn",
        max: 18,
        min: 8,
        points: [
          ["07", 13],
          ["09", 14],
          ["11", 12],
          ["13", 15],
          ["15", 22],
          ["17", 20],
          ["19", 12],
          ["21", 6]
        ]
      },
      {
        label: "Gusts",
        unit: "kn",
        max: 28,
        points: [
          ["07", 16],
          ["09", 18],
          ["11", 15],
          ["13", 18],
          ["15", 24],
          ["17", 23],
          ["19", 15],
          ["21", 9]
        ]
      }
    ],
    session: {
      title: "Beginner Group",
      hour: "15"
    }
  },
  gear: {
    units: [
      {
        name: "Board 160 L #WB-04",
        size: "160 L",
        nextCheck: "02 Feb 2027",
        state: "Available"
      },
      {
        name: "Sail 6.2 m #S-62A",
        size: "6.2 m",
        nextCheck: "14 Dec 2026",
        due: "overdue",
        state: "Available"
      },
      {
        name: "Board 200 L #WB-11",
        size: "200 L",
        nextCheck: "18 Mar 2027",
        state: "Reserved"
      },
      {
        name: "Sail 4.7 m #S-47B",
        size: "4.7 m",
        nextCheck: "09 Apr 2027",
        state: "Reserved"
      },
      {
        name: "Wing 5 m #WG-05",
        size: "5 m",
        nextCheck: "11 Jan 2027",
        state: "Available"
      },
      {
        name: "Wetsuit 5/4 #WS-21",
        size: "L",
        nextCheck: "28 Dec 2026",
        due: "soon",
        state: "Available"
      },
      {
        name: "Sail 7.0 m #S-70A",
        size: "7.0 m",
        nextCheck: "22 Dec 2026",
        state: "Maintenance"
      }
    ],
    repairs: [
      {
        name: "Sail 7.0 m #S-70A",
        reason: "Batten pocket repair · back 22 Dec",
        back: "22 Dec 2026"
      }
    ],
    block: {
      action: "block",
      unit: "Sail 6.2 m #S-62A",
      reason: "Rig check overdue",
      back: "22 Dec 2026"
    }
  }
};
