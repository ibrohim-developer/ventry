"use client";

import { strapiFetch, type StrapiEntity, type StrapiList } from "@/lib/strapi";
import type { DecorationSelection } from "@/lib/api/decorations";

export type EventStatus = "scheduled" | "ongoing" | "completed" | "cancelled";

export type EventOccasion =
  | "wedding"
  | "conference"
  | "birthday"
  | "summer"
  | "evening"
  | "other";

export type TechSelection = {
  techItemId: number;
  quantity: number;
};

/** Which half of the day the event runs in. */
export type EventTimeSlot = "am" | "pm";

export type EventAttrs = {
  name: string;
  eventDate: string;
  timeSlot?: EventTimeSlot | null;
  guests: number;
  status: EventStatus;
  occasion?: EventOccasion | null;
  message?: string | null;
  techSelections?: TechSelection[] | null;
  decorationSelections?: DecorationSelection[] | null;
  createdAt?: string;
  updatedAt?: string;
  location?: {
    id: number;
    documentId: string;
    name: string;
    city?: { name: string } | null;
    coverPhoto?: { url: string; formats?: Record<string, { url: string }> } | null;
  } | null;
  menu?: {
    id: number;
    documentId: string;
    name: string;
    items?: string | null;
    pricePerPerson?: number | null;
    image?: {
      url: string;
      formats?: Record<string, { url: string }>;
    } | null;
  } | null;
};

export type EventEntity = StrapiEntity<EventAttrs>;

export type EventInput = {
  name: string;
  eventDate: string;
  timeSlot?: EventTimeSlot | null;
  guests: number;
  status: EventStatus;
  occasion?: EventOccasion | null;
  message?: string | null;
  locationId?: number | string | null;
  menuId?: number | string | null;
  techSelections?: TechSelection[] | null;
  decorationSelections?: DecorationSelection[] | null;
};

export async function listEvents(token: string | null) {
  return strapiFetch<StrapiList<EventEntity>>("/events", {
    token: token ?? undefined,
    query: {
      "populate[location][populate][city]": "true",
      "populate[location][populate][coverPhoto]": "true",
      "populate[menu][populate][image]": "true",
      "sort[0]": "eventDate:desc",
      "pagination[pageSize]": 100,
    },
    cache: "no-store",
  });
}

export async function getEvent(token: string | null, documentId: string) {
  return strapiFetch<{ data: EventEntity }>(`/events/${documentId}`, {
    token: token ?? undefined,
    query: {
      "populate[location][populate][city]": "true",
      "populate[location][populate][coverPhoto]": "true",
      "populate[menu][populate][image]": "true",
    },
    cache: "no-store",
  });
}

export async function createEvent(token: string, input: EventInput) {
  return strapiFetch<{ data: EventEntity }>("/events", {
    token,
    method: "POST",
    body: {
      data: {
        name: input.name,
        eventDate: input.eventDate,
        guests: input.guests,
        status: input.status,
        ...(input.timeSlot !== undefined && { timeSlot: input.timeSlot }),
        ...(input.occasion !== undefined && { occasion: input.occasion }),
        ...(input.message !== undefined && { message: input.message }),
        ...(input.locationId ? { location: input.locationId } : {}),
        ...(input.menuId ? { menu: input.menuId } : {}),
        ...(input.techSelections !== undefined && {
          techSelections: input.techSelections,
        }),
        ...(input.decorationSelections !== undefined && {
          decorationSelections: input.decorationSelections,
        }),
      },
    },
  });
}

export async function updateEvent(
  token: string,
  documentId: string,
  input: Partial<EventInput>,
) {
  return strapiFetch<{ data: EventEntity }>(`/events/${documentId}`, {
    token,
    method: "PUT",
    body: {
      data: {
        ...(input.name !== undefined && { name: input.name }),
        ...(input.eventDate !== undefined && { eventDate: input.eventDate }),
        ...(input.timeSlot !== undefined && { timeSlot: input.timeSlot }),
        ...(input.guests !== undefined && { guests: input.guests }),
        ...(input.status !== undefined && { status: input.status }),
        ...(input.occasion !== undefined && { occasion: input.occasion }),
        ...(input.message !== undefined && { message: input.message }),
        ...(input.locationId !== undefined && { location: input.locationId }),
        ...(input.menuId !== undefined && { menu: input.menuId }),
        ...(input.techSelections !== undefined && {
          techSelections: input.techSelections,
        }),
        ...(input.decorationSelections !== undefined && {
          decorationSelections: input.decorationSelections,
        }),
      },
    },
  });
}

export async function deleteEvent(token: string, documentId: string) {
  return strapiFetch<{ data: EventEntity }>(`/events/${documentId}`, {
    token,
    method: "DELETE",
  });
}
