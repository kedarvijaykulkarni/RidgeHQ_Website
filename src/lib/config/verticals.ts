/** The industries named in /ai and the public API. Page text: src/content/solutions. */
export interface Vertical {
  name: string;
  slug: string;
  painPoint: string;
  keyCapability: string;
}

export const verticals: Vertical[] = [
  {
    name: "Dive Centers",
    slug: "dive-centers",
    painPoint: "A typical dive center (a dive centre, outside the US) sells on a booking widget, plans the boat on a whiteboard, keeps kit sizing in a folder, and logs course progress in a spreadsheet. Every course that fills online is re-typed onto the manifest by hand, every gear swap is checked from memory, and no screen shows the whole day at once.",
    keyCapability: "Every booking lands on the session with the diver's certification level and stored kit sizes attached — so the roster, the boat manifest, and the gear prep list are generated from it instead of copied across three tools.",
  },
  {
    name: "Surf Schools",
    slug: "surf-schools",
    painPoint: "Surf timetables move with the tide and the forecast, and most schools re-plan by hand — messaging instructors, chasing wetsuit sizes, rebooking groups one reply at a time. The booking site, the board rack, and the progression sheet never quite agree.",
    keyCapability: "Each session carries the tide and swell context for your break next to its roster and board list — so when the forecast turns, you move the group in the planner and email everyone booked on it from the same screen.",
  },
  {
    name: "Kitesurf Schools",
    slug: "kitesurf-schools",
    painPoint: "Kite lessons only run inside a wind window, so schools lose the morning to \"wind is on\" messages and then a hunt for a kite in the right size. The booking tool, the gear board, and the progression cards sit in three places, and none of them read the forecast.",
    keyCapability: "Sessions show the wind forecast for your spot against minimum, maximum, and direction limits you set — and kites, boards, and harnesses are tracked by size against each student's stored weight — so the wind call and the kit call are made from one screen.",
  },
  {
    name: "Sailing Schools",
    slug: "sailing-schools",
    painPoint: "A sailing school is a scheduling puzzle: a five-day course needs the right boat for five days, a qualified skipper for the same five days, and no clash with a maintenance haul-out or a weekend charter. Run that across a fleet on a spreadsheet and something gets double-booked.",
    keyCapability: "Courses, coaching, and charters share one planner and one fleet register — each vessel's capacity, crew, inspection, licence, and insurance dates sit beside the schedule, and a skipper can't be assigned to two overlapping sessions or trips.",
  },
  {
    name: "Windsurf Schools",
    slug: "windsurf-schools",
    painPoint: "A busy windsurf centre turns over gear all day and rents storage racks all season, while also teaching wind-dependent lessons. On paper you never quite know what is on the water, what is due back, or whether the board a lesson needs is already out with a walk-in.",
    keyCapability: "Boards, rigs, and wetsuits are tracked as individual units with sizes and service status, and lessons and walk-in hire draw from the same inventory — so the counter can see what's free before handing it over.",
  },
  {
    name: "Outdoor & Whitewater",
    slug: "outdoor-whitewater",
    painPoint: "A single rafting or canyoning trip is a logistics chain: enough boats for the headcount, enough guides for the ratio, enough shuttle seats to reach the put-in, and a signed waiver for every person. Miss one link and the trip runs short-handed or leaves someone at the depot.",
    keyCapability: "Group bookings, trips, guides, and assets live in one planner — trips carry their pilot or driver and destination, guides can't be double-booked, and every participant signs a waiver tied to the booking before they reach the put-in.",
  },
  {
    name: "Ski Schools",
    slug: "ski-schools",
    painPoint: "Ski school demand arrives in a wall at 8:45 a.m.: families wanting privates and group classes at different levels, in different languages, all for the same slot. Matching every booking to the right instructor by hand, at that speed, is where the mistakes happen.",
    keyCapability: "Lessons, multi-day courses, and desk sales share one planner — products can require a minimum level, the roster shows each student's level, and an instructor can't be assigned to two sessions at once.",
  },
  {
    name: "Dive Resorts",
    slug: "dive-resorts",
    painPoint: "A dive resort runs a hotel and a dive centre at once. When the beds live in one system and the boats in another, package dives get miscounted, a guest gets billed twice, and reception and the dive desk spend the week reconciling by hand.",
    keyCapability: "Rooms, dives, and rental gear are sold and planned in one system — a package product bundles the accommodation and rental components, and the room calendar and the dive planner read the same bookings.",
  },
  {
    name: "Surf Camps",
    slug: "surf-camps",
    painPoint: "A surf camp week has a lot of moving parts per guest: a bed, an airport pickup, a lesson group at their level, and a note for the kitchen. Run that on a booking tool plus three spreadsheets and every changeover day is a fire drill.",
    keyCapability: "A camp package bundles the bed and the rental gear and carries add-ons like an airport transfer, while the week's lessons sit in the planner with tide and swell context — so a changeover day is a roster, not a fire drill.",
  },
  {
    name: "Kayak Rental & Tours",
    slug: "kayak-rental-tours",
    painPoint: "A kayak operation sells guided tours and hires boats by the hour from the same rack. Without one shared inventory, a tour turns up needing ten doubles that walked out the door an hour earlier, and the desk finds out at the water.",
    keyCapability: "Kayaks, canoes, and boards are tracked as individual units shared between guided tours and hourly hire — so a tour and a walk-in can't both be promised the same boat, and guides can't be put on two tours at once.",
  },
  {
    name: "Bike Rental & Tours",
    slug: "bike-rental-tours",
    painPoint: "A bike fleet is not interchangeable stock — it is individual assets, each with a frame size, a service history, and a battery that needs turnaround time. Booking \"an e-bike\" and sorting out which one on the morning of pickup is how you hand over a bike with a flagged brake.",
    keyCapability: "Every bike is tracked as an individual unit with its frame size and service state, and a rental books a specific bike for a time window — so the bike handed over is the one that was booked, and one flagged for service never goes out.",
  },
  {
    name: "Boat Rental & Courses",
    slug: "boat-rental-courses",
    painPoint: "Handing over a boat worth six figures depends on two things going right: the right licence on file for a bareboat charter, and a security deposit that is actually held. Chase both by email and one of them slips — the client arrives without the paperwork, or the deposit was never taken.",
    keyCapability: "Charters and courses share one fleet register and one planner — a charter product can require a qualification so the booking form asks for the skipper's level and licence number, and each vessel's inspection, licence, and insurance dates are flagged before they lapse.",
  },
];
