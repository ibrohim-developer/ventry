"use client";

import { strapiFetch, type StrapiEntity, type StrapiList } from "@/lib/strapi";

export type LocationAttrs = {
  name: string;
  address: string;
  capacity: number;
  bookings: number;
  city?: { id: number; documentId: string; name: string } | null;
};

export type LocationEntity = StrapiEntity<LocationAttrs>;

export type LocationInput = {
  name: string;
  address: string;
  capacity: number;
  bookings?: number;
  cityId?: number | string | null;
};

export async function listLocations(token: string | null) {
  return strapiFetch<StrapiList<LocationEntity>>("/locations", {
    token: token ?? undefined,
    query: {
      populate: "city",
      "sort[0]": "name:asc",
      "pagination[pageSize]": 100,
    },
    cache: "no-store",
  });
}

export async function createLocation(token: string, input: LocationInput) {
  return strapiFetch<{ data: LocationEntity }>("/locations", {
    token,
    method: "POST",
    body: {
      data: {
        name: input.name,
        address: input.address,
        capacity: input.capacity,
        bookings: input.bookings ?? 0,
        ...(input.cityId ? { city: input.cityId } : {}),
      },
    },
  });
}

export async function updateLocation(
  token: string,
  documentId: string,
  input: Partial<LocationInput>,
) {
  return strapiFetch<{ data: LocationEntity }>(`/locations/${documentId}`, {
    token,
    method: "PUT",
    body: {
      data: {
        ...(input.name !== undefined && { name: input.name }),
        ...(input.address !== undefined && { address: input.address }),
        ...(input.capacity !== undefined && { capacity: input.capacity }),
        ...(input.bookings !== undefined && { bookings: input.bookings }),
        ...(input.cityId !== undefined && { city: input.cityId }),
      },
    },
  });
}

export async function deleteLocation(token: string, documentId: string) {
  return strapiFetch<{ data: LocationEntity }>(`/locations/${documentId}`, {
    token,
    method: "DELETE",
  });
}
