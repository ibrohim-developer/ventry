"use client";

import { strapiFetch, type StrapiEntity, type StrapiList } from "@/lib/strapi";
import type { StrapiImage } from "@/lib/api/menus";

export type TechItemAttrs = {
  name: string;
  description?: string | null;
  pricePerUnit?: number | null;
  image?: StrapiImage | null;
};

export type TechItemEntity = StrapiEntity<TechItemAttrs>;

export type TechItemInput = {
  name: string;
  description?: string | null;
  pricePerUnit?: number | null;
  locationId?: number | string | null;
  /** Uploaded media id, or null to clear the image. */
  image?: number | null;
};

export async function listTechItemsByLocation(
  token: string | null,
  locationId: string | number | null,
) {
  return strapiFetch<StrapiList<TechItemEntity>>("/tech-items", {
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

export async function createTechItem(token: string, input: TechItemInput) {
  return strapiFetch<{ data: TechItemEntity }>("/tech-items", {
    token,
    method: "POST",
    body: {
      data: {
        name: input.name,
        ...(input.description !== undefined && {
          description: input.description,
        }),
        ...(input.pricePerUnit !== undefined && {
          pricePerUnit: input.pricePerUnit,
        }),
        ...(input.locationId ? { location: input.locationId } : {}),
        ...(input.image !== undefined && { image: input.image }),
      },
    },
  });
}

export async function updateTechItem(
  token: string,
  documentId: string,
  input: Partial<TechItemInput>,
) {
  return strapiFetch<{ data: TechItemEntity }>(`/tech-items/${documentId}`, {
    token,
    method: "PUT",
    body: {
      data: {
        ...(input.name !== undefined && { name: input.name }),
        ...(input.description !== undefined && {
          description: input.description,
        }),
        ...(input.pricePerUnit !== undefined && {
          pricePerUnit: input.pricePerUnit,
        }),
        ...(input.locationId !== undefined && { location: input.locationId }),
        ...(input.image !== undefined && { image: input.image }),
      },
    },
  });
}

export async function deleteTechItem(token: string, documentId: string) {
  return strapiFetch<{ data: TechItemEntity }>(`/tech-items/${documentId}`, {
    token,
    method: "DELETE",
  });
}
