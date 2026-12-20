import type { PageContent } from "@/content/types";
import { activityPlatform } from "./activity-platform";
import { channelManager } from "./channel-manager";
import { rentalApp } from "./rental-app";
import { waiverApp } from "./waiver-app";

export const productPages: PageContent[] = [activityPlatform, rentalApp, waiverApp, channelManager];
export const productSlug = (p: PageContent) => p.path.replace("/products/", "");
export const productPage = (slug: string) => productPages.find((p) => productSlug(p) === slug);
