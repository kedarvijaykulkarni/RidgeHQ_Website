"use client";

import Link from "next/link";
import { useTabs } from "@/components/kit/useTabs";
import { ArrowLink, Bullets, Photo } from "@/components/site/blocks";

const GROUPS = {
  water: {
    tab: "Water Sports",
    photo: ["HOME-P5.webp", "Divers descend a buoy line with their instructor below."],
    featured: "Dive centers",
    title: "From booking to boat manifest, without retyping.",
    points: [
      "Prerequisite and licence checks on courses",
      "Trips with pilot, site and instructor overlaps refused",
      "Manifests and gear prep from confirmed divers",
    ],
    main: ["/solutions/dive-centers", "Dive center software"],
    more: [
      ["/solutions/surf-schools", "Surf schools"],
      ["/solutions/kitesurf-schools", "Kitesurf schools"],
      ["/solutions/sailing-schools", "Sailing schools"],
      ["/solutions/windsurf-schools", "Windsurf schools"],
      ["/solutions/dive-resorts", "Dive resorts"],
      ["/solutions/surf-camps", "Surf camps"],
    ],
  },
  snow: {
    tab: "Snow & Mountains",
    photo: ["HOME-P6.webp", "A ski instructor lines up a beginner group at the morning meeting point."],
    featured: "Ski schools",
    title: "Sell the morning rush and the booked-ahead families from one roster.",
    points: [
      "Levels per child where the class requires it",
      "Walk-ins and online places on the same sessions",
      "Instructor fees calculated from sessions taught",
    ],
    main: ["/solutions/ski-schools", "Ski school software"],
    more: [["/solutions/outdoor-whitewater", "Outdoor & whitewater"]],
  },
  rentals: {
    tab: "Rentals & Tours",
    photo: ["HOME-P7.webp", "Staff scan a numbered kayak at the rental counter before check-out."],
    featured: "Kayak rental & tours",
    title: "Every unit booked by size and time window, on every channel.",
    points: [
      "Specific units reserved per booking",
      "Damaged gear leaves availability until it's back",
      "Hire, tours and retail close on one register",
    ],
    main: ["/solutions/kayak-rental-tours", "Kayak rental software"],
    more: [
      ["/solutions/bike-rental-tours", "Bike rental & tours"],
      ["/solutions/boat-rental-courses", "Boat rental & courses"],
    ],
  },
} as const;
const IDS = ["water", "snow", "rentals"] as const;

export function IndustryTabs() {
  const t = useTabs(IDS, "water", "industry");
  return (
    <>
      <div
        className="relative mt-8 inline-flex max-w-full overflow-x-auto rounded-lg border border-line bg-bg p-1"
        role="tablist"
        aria-label="Industries"
      >
        {IDS.map((id) => (
          <button
            key={id}
            {...t.tabProps(id)}
            className="min-h-11 rounded-md px-4 text-sm font-semibold whitespace-nowrap text-ink-2 data-[active]:bg-ink data-[active]:text-bg"
          >
            {GROUPS[id].tab}
          </button>
        ))}
      </div>
      {IDS.map((id) => {
        const g = GROUPS[id];
        return (
          <div key={id} {...t.panelProps(id)} className="card mt-6 overflow-hidden">
            <div className="grid md:grid-cols-2">
              <Photo src={g.photo[0]} alt={g.photo[1]} className="aspect-video rounded-none border-0 md:aspect-auto md:min-h-[320px]" />
              <div className="p-6 md:p-8">
                <p className="text-xs font-semibold tracking-wider text-accent uppercase">Featured · {g.featured}</p>
                <h3 className="mt-2 text-2xl font-bold">{g.title}</h3>
                <Bullets check items={[...g.points]} className="mt-5" />
                <ArrowLink href={g.main[0]}>{g.main[1]}</ArrowLink>
                <ul className="mt-4 flex flex-wrap gap-2 text-[13px]">
                  {g.more.map(([href, label]) => (
                    <li key={href}>
                      <Link href={href} className="inline-flex min-h-11 items-center rounded-full border border-line px-4 hover:bg-soft">
                        {label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        );
      })}
    </>
  );
}
