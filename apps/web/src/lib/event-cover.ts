import type { EventOccasion } from "@/lib/api/events";

/**
 * Fixed cover image per occasion, so a manager recognizes the event type at a
 * glance (single-tenant / single-location — covers are no longer tied to a
 * specific venue). Files live in `public/event-covers/` and can be swapped for
 * real photos at the same paths.
 */
const OCCASION_COVER: Record<EventOccasion, string> = {
  wedding: "/event-covers/wedding.svg",
  conference: "/event-covers/conference.svg",
  birthday: "/event-covers/birthday.svg",
  summer: "/event-covers/summer.svg",
  evening: "/event-covers/evening.svg",
  other: "/event-covers/other.svg",
};

export function occasionCover(occasion?: EventOccasion | null): string {
  return OCCASION_COVER[occasion ?? "other"] ?? OCCASION_COVER.other;
}
