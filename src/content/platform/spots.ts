import type { PageContent } from "@/content/types";

export const spots: PageContent = {
  path: "/platform/spots",
  meta: {
    title: "Spot Planning with Wind, Swell & Tide",
    description: "Give every dive site, beach and launch its own record, with marine conditions, limits and the sessions that run there."
  },
  crumbs: [
    {
      label: "Platform",
      href: "/platform"
    },
    {
      label: "Spots",
      href: "/platform/spots"
    }
  ],
  hero: {
    eyebrow: "Spots",
    title: "Every site you dive, surf or ride, on one map.",
    lead: "A spot is a named place with coordinates. Sessions and trips point at it, and RidgeHQ pulls tide and marine data for it, so the team sees the conditions for where they are actually going.",
    accent: "on one map.",
    chips: [
      "Pick on the map or type coordinates",
      "Tides and marine data per spot",
      "Duplicate coordinates blocked"
    ],
    secondary: {
      label: "Become a design partner",
      href: "/design-partners"
    }
  },
  facts: [
    [
      "Per spot",
      "Coordinates · max depth · link"
    ],
    [
      "Conditions",
      "Tides + marine data"
    ],
    [
      "Looks ahead",
      "Sessions 7 days · trips 30"
    ],
    [
      "Copilot tools",
      "4 spot & conditions reads"
    ]
  ],
  sections: [
    {
      id: "detail",
      photo: { src: "PLATFORM-SPOTS-P1.webp", alt: "A dive boat approaches the mooring buoy over the pinnacle at sunrise." },
      step: "01 — One page per spot",
      title: "What's heading to the Pinnacle, and what the water is doing there.",
      body: "Open a spot to see its upcoming sessions for the next 7 days, trips that visit it in the next 30, today's tides and the latest marine reading: waves, wind, water temperature and visibility.",
      bullets: [
        "Booked count against capacity for each session",
        "Multi-stop trips show up at every spot they visit",
        "Your own conditions link (a surf report, webcam or tide station) one click away"
      ],
      links: [
        {
          label: "Scheduling with conditions",
          href: "/platform/scheduling"
        }
      ]
    },
    {
      id: "new-spot",
      step: "02 — Adding a spot",
      title: "Click the map, name it, done. The same rock can't be added twice.",
      body: "Managers drop a pin or type latitude and longitude. If another spot already sits at those coordinates, RidgeHQ says so before you save and blocks the duplicate, so conditions and history stay on one record.",
      bullets: [
        "Optional max depth, in metres",
        "Optional conditions link for staff, checked as a real https:// address",
        "Only Managers add, edit or delete spots; every staff role can read them"
      ],
      tone: "soft"
    },
    {
      id: "conditions",
      step: "03 — Conditions per spot",
      title: "The forecast for Twins, not for \"the island\".",
      body: "Tide and marine data are fetched for each spot's coordinates. Each activity can carry its own limits, and a session outside them is flagged next to the hours that break them.",
      bullets: [
        "Wind, waves, water temperature and tide",
        "Limits per activity, checked per session",
        "Moving the session stays your call"
      ],
      links: [
        {
          label: "Conditions data in Integrations",
          href: "/integrations"
        }
      ]
    },
    {
      id: "copilot",
      step: "Ask about the water",
      title: "\"Is the sunset dive at Twins still on?\" Answered from your spots and the live reading.",
      accent: "Answered from your spots and the live reading.",
      body: "The Copilot lists your spots, finds the nearest ones to a point, checks conditions against the activity's limits and suggests a weather reschedule. Reads run straight away. Medium- and high-risk actions wait for your confirm.",
      tone: "dark"
    },
    {
      id: "dive-sites-breaks-beaches",
      photo: { src: "PLATFORM-SPOTS-P2.webp", alt: "Dive shop staff choose the day's site from the map on the whiteboard." },
      title: "Dive sites, breaks, beaches, launch points",
      body: "Anything with coordinates your sessions go to. The same spot record serves every calendar that uses it.",
      links: [
        {
          label: "Dive centers",
          href: "/solutions/dive-centers"
        },
        {
          label: "Surf schools",
          href: "/solutions/surf-schools"
        },
        {
          label: "Kitesurf schools",
          href: "/solutions/kitesurf-schools"
        },
        {
          label: "Sailing schools",
          href: "/solutions/sailing-schools"
        }
      ],
      tone: "soft"
    }
  ],
  faqTitle: "Questions about spots",
  faqs: [
    {
      question: "What does a spot store?",
      answer: "A name, an optional description, latitude and longitude, an optional max depth in metres and an optional conditions link. When a Manager deletes a spot it is deactivated, not erased, so it drops off the list and the map."
    },
    {
      question: "Where do the conditions come from?",
      answer: "RidgeHQ fetches tide and marine data (waves, wind, water temperature) for each spot's coordinates. The conditions link is separate: a convenience link to whatever source your team already trusts."
    },
    {
      question: "Can two spots share the same coordinates?",
      answer: "No. The form warns you as soon as the coordinates match an existing spot and blocks the save, so you edit that spot instead of creating a copy."
    },
    {
      question: "Will the Copilot move a session because of the weather?",
      answer: "It can suggest a reschedule, which changes nothing. Moving the session is a separate medium-risk action that only runs after you confirm it, and it can be undone from the logs."
    }
  ],
  cta: {
    title: "Put your own sites on the map.",
    body: "A live demo with your spots, your activities and their limits.",
    outcome: {
      rows: [
        {
          text: "Twins · Sunset Fun Dive 16:00",
          tag: "Outside limits",
          tone: "warning"
        },
        {
          text: "Chumphon Pinnacle · 2-Tank Morning",
          tag: "Within limits",
          tone: "success"
        }
      ]
    }
  },
  updated: "2026-12-19"
};
