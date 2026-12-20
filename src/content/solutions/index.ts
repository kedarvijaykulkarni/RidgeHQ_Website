import type { PageContent } from "../types";
import { bikeRentalTours } from "./bike-rental-tours";
import { boatRentalCourses } from "./boat-rental-courses";
import { diveCenters } from "./dive-centers";
import { diveResorts } from "./dive-resorts";
import { kayakRentalTours } from "./kayak-rental-tours";
import { kitesurfSchools } from "./kitesurf-schools";
import { outdoorWhitewater } from "./outdoor-whitewater";
import { sailingSchools } from "./sailing-schools";
import { skiSchools } from "./ski-schools";
import { surfCamps } from "./surf-camps";
import { surfSchools } from "./surf-schools";
import { windsurfSchools } from "./windsurf-schools";

/** The 12 industries, grouped as on the solutions hub. */
export const solutionGroups: { title: string; pages: PageContent[] }[] = [
  { title: "Dive", pages: [diveCenters, diveResorts] },
  { title: "Surf, wind and sail", pages: [surfSchools, surfCamps, kitesurfSchools, windsurfSchools, sailingSchools] },
  { title: "Snow and outdoor", pages: [skiSchools, outdoorWhitewater] },
  { title: "Rental and tours", pages: [kayakRentalTours, bikeRentalTours, boatRentalCourses] },
];
export const solutionPages = solutionGroups.flatMap((g) => g.pages);
export const solutionSlug = (p: PageContent) => p.path.split("/").pop()!;
export const solutionPage = (slug: string) => solutionPages.find((p) => solutionSlug(p) === slug);
