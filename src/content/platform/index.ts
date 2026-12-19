import type { PageContent } from "@/content/types";
import { agentsChannels } from "./agents-channels";
import { analytics } from "./analytics";
import { automate } from "./automate";
import { automation } from "./automation";
import { bookingsPos } from "./bookings-pos";
import { courses } from "./courses";
import { customersParticipants } from "./customers-participants";
import { fleet } from "./fleet";
import { gearRentals } from "./gear-rentals";
import { manage } from "./manage";
import { partners } from "./partners";
import { payments } from "./payments";
import { resources } from "./resources";
import { rooms } from "./rooms";
import { scheduling } from "./scheduling";
import { sell } from "./sell";
import { specializedProducts } from "./specialized-products";
import { spots } from "./spots";
import { staff } from "./staff";

/** Every page under /platform, by the part of the platform it belongs to. */
export const platformGroups: { title: string; body: string; overview: PageContent; pages: PageContent[] }[] = [
  {
    title: "Manage",
    body: "The physical side of the day: who is working, what is going out and where.",
    overview: manage,
    pages: [scheduling, resources, staff, gearRentals, fleet, spots, rooms, courses],
  },
  {
    title: "Sell",
    body: "Every way a booking comes in, written to one order.",
    overview: sell,
    pages: [bookingsPos, payments, agentsChannels, partners, specializedProducts, customersParticipants],
  },
  {
    title: "Automate",
    body: "What runs on its own, what adds up on its own, and what waits for your yes.",
    overview: automate,
    pages: [automation, analytics],
  },
];

export const platformPages: PageContent[] = platformGroups.flatMap((g) => [g.overview, ...g.pages]);
export const platformSlug = (p: PageContent) => p.path.replace("/platform/", "");
export const platformPage = (slug: string) => platformPages.find((p) => platformSlug(p) === slug);
