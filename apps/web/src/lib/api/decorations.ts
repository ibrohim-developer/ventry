"use client";

import { strapiFetch, type StrapiEntity, type StrapiList } from "@/lib/strapi";
import type { StrapiImage } from "@/lib/api/menus";

export type DecorationAttrs = {
  name: string;
  pricePerUnit?: number | null;
  image?: StrapiImage | null;
};

export type DecorationEntity = StrapiEntity<DecorationAttrs>;

/** A decoration chosen for an event, with how many of it. */
export type DecorationSelection = {
  decorationId: number;
  quantity: number;
};

export type DecorationInput = {
  name: string;
  pricePerUnit?: number | null;
  locationId?: number | string | null;
  /** Uploaded media id, or null to clear the image. */
  image?: number | null;
};

export async function listDecorationsByLocation(
  token: string | null,
  locationId: string | number | null,
) {
  return strapiFetch<StrapiList<DecorationEntity>>("/decorations", {
    token: token ?? undefined,
    query: {
      ...(locationId
        ? { "filters[location][id][$eq]": String(locationId) }
        : {}),
      "populate[image]": "true",
      "sort[0]": "createdAt:desc",
      "pagination[pageSize]": 100,
    },
    cache: "no-store",
  });
}

export async function createDecoration(token: string, input: DecorationInput) {
  return strapiFetch<{ data: DecorationEntity }>("/decorations", {
    token,
    method: "POST",
    body: {
      data: {
        name: input.name,
        ...(input.pricePerUnit !== undefined && {
          pricePerUnit: input.pricePerUnit,
        }),
        ...(input.locationId ? { location: input.locationId } : {}),
        ...(input.image !== undefined && { image: input.image }),
      },
    },
  });
}

export async function updateDecoration(
  token: string,
  documentId: string,
  input: Partial<DecorationInput>,
) {
  return strapiFetch<{ data: DecorationEntity }>(`/decorations/${documentId}`, {
    token,
    method: "PUT",
    body: {
      data: {
        ...(input.name !== undefined && { name: input.name }),
        ...(input.pricePerUnit !== undefined && {
          pricePerUnit: input.pricePerUnit,
        }),
        ...(input.locationId !== undefined && { location: input.locationId }),
        ...(input.image !== undefined && { image: input.image }),
      },
    },
  });
}

export async function deleteDecoration(token: string, documentId: string) {
  return strapiFetch<{ data: DecorationEntity }>(`/decorations/${documentId}`, {
    token,
    method: "DELETE",
  });
}
