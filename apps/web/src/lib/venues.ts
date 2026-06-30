import { strapiFetch, type StrapiList } from "./strapi";
import type { Venue, VenueType, City, Amenity } from "./types";

export type VenueQuery = {
  city?: string;
  type?: VenueType;
  capacity?: number;
  priceMax?: number;
  amenities?: string[];
  page?: number;
  pageSize?: number;
};

export async function listVenues(q: VenueQuery = {}): Promise<StrapiList<Venue>> {
  const query: Record<string, string> = {
    "populate[coverPhoto]": "true",
    "populate[city]": "true",
    "populate[amenities]": "true",
    "filters[status][$eq]": "published",
    sort: "createdAt:desc",
    "pagination[page]": String(q.page ?? 1),
    "pagination[pageSize]": String(q.pageSize ?? 24),
  };
  if (q.city) query["filters[city][slug][$eq]"] = q.city;
  if (q.type) query["filters[venueType][$eq]"] = q.type;
  if (q.capacity) query["filters[capacityMax][$gte]"] = String(q.capacity);
  if (q.priceMax) query["filters[priceFrom][$lte]"] = String(q.priceMax);
  if (q.amenities?.length) {
    q.amenities.forEach((slug, i) => {
      query[`filters[amenities][slug][$in][${i}]`] = slug;
    });
  }

  return strapiFetch<StrapiList<Venue>>("/venues", {
    query,
    next: { revalidate: 60, tags: ["venues"] },
  });
}

export async function getVenueBySlug(slug: string): Promise<Venue | null> {
  const res = await strapiFetch<StrapiList<Venue>>("/venues", {
    query: {
      "filters[slug][$eq]": slug,
      "filters[status][$eq]": "published",
      "populate[photos]": "true",
      "populate[coverPhoto]": "true",
      "populate[city]": "true",
      "populate[amenities]": "true",
      "pagination[pageSize]": 1,
    },
    next: { revalidate: 60, tags: ["venues", `venue:${slug}`] },
  });
  return res.data[0] ?? null;
}

export async function listCities(): Promise<City[]> {
  const res = await strapiFetch<StrapiList<City>>("/cities", {
    query: { "pagination[pageSize]": 100, sort: "name:asc" },
    next: { revalidate: 3600, tags: ["cities"] },
  });
  return res.data;
}

export async function listAmenities(): Promise<Amenity[]> {
  const res = await strapiFetch<StrapiList<Amenity>>("/amenities", {
    query: { "pagination[pageSize]": 100, sort: "name:asc" },
    next: { revalidate: 3600, tags: ["amenities"] },
  });
  return res.data;
}
