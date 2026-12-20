import { CARD_SIZE, socialCard } from "@/lib/socialCard";

// The card of the homepage; other pages use /og/<group> and articles their own.
export const alt = "RidgeHQ, software for activity businesses";
export const size = CARD_SIZE;
export const contentType = "image/png";

export default function Image() {
  return socialCard({ label: "Software for activity businesses", title: "Bookings, people, gear and payments on one plan.", group: "company" });
}
