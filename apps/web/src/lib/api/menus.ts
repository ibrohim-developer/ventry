"use client";

import { strapiFetch, type StrapiEntity, type StrapiList } from "@/lib/strapi";

export type StrapiImage = {
  url: string;
  formats?: Record<string, { url: string }>;
};

export type MenuAttrs = {
  name: string;
  items?: string | null;
  pricePerPerson?: number | null;
  image?: StrapiImage | null;
};

export type MenuEntity = StrapiEntity<MenuAttrs>;

export type MenuInput = {
  name: string;
  items?: string | null;
  pricePerPerson?: number | null;
  locationId?: number | string | null;
  /** Uploaded media id, or null to clear the image. */
  image?: number | null;
};

export async function listMenusByLocation(
  token: string | null,
  locationId: string | number | null,
) {
  return strapiFetch<StrapiList<MenuEntity>>("/menus", {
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

export async function createMenu(token: string, input: MenuInput) {
  return strapiFetch<{ data: MenuEntity }>("/menus", {
    token,
    method: "POST",
    body: {
      data: {
        name: input.name,
        ...(input.items !== undefined && { items: input.items }),
        ...(input.pricePerPerson !== undefined && {
          pricePerPerson: input.pricePerPerson,
        }),
        ...(input.locationId ? { location: input.locationId } : {}),
        ...(input.image !== undefined && { image: input.image }),
      },
    },
  });
}

export async function updateMenu(
  token: string,
  documentId: string,
  input: Partial<MenuInput>,
) {
  return strapiFetch<{ data: MenuEntity }>(`/menus/${documentId}`, {
    token,
    method: "PUT",
    body: {
      data: {
        ...(input.name !== undefined && { name: input.name }),
        ...(input.items !== undefined && { items: input.items }),
        ...(input.pricePerPerson !== undefined && {
          pricePerPerson: input.pricePerPerson,
        }),
        ...(input.locationId !== undefined && { location: input.locationId }),
        ...(input.image !== undefined && { image: input.image }),
      },
    },
  });
}

export async function deleteMenu(token: string, documentId: string) {
  return strapiFetch<{ data: MenuEntity }>(`/menus/${documentId}`, {
    token,
    method: "DELETE",
  });
}
