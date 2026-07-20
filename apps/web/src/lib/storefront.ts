import type { Venue } from "./types";

/**
 * Placeholder tile colours for venues without a cover photo. Sampled from the
 * Espace design's venue-tile palette (warm, muted, on-brand). A venue always
 * maps to the same colour so the grid is stable between renders.
 */
const TILE_COLORS = [
  "#C4915E",
  "#3F5E47",
  "#2E5A8F",
  "#B0573E",
  "#A9B2A0",
  "#C7A691",
  "#A4ACB3",
  "#9DAE9A",
  "#A6A2B0",
  "#B2BDBA",
];

function seedFrom(seed: string | number): number {
  if (typeof seed === "number") return seed;
  let n = 0;
  for (let i = 0; i < seed.length; i++) n = (n + seed.charCodeAt(i)) | 0;
  return n;
}

/** Deterministic placeholder colour for a venue tile. */
export function tileColor(seed: string | number): string {
  const colors = TILE_COLORS;
  return colors[Math.abs(seedFrom(seed)) % colors.length];
}

/** The venue's human city/district line, e.g. "Toshkent, Yunusobod". */
export function venueLocationLine(venue: Venue): string {
  const city = venue.location?.city ?? venue.city?.name ?? "";
  const district = venue.location?.district;
  return district ? `${city}, ${district}` : city;
}

/** Amenity list, normalising Strapi's two possible shapes to a flat array. */
export function venueAmenities(venue: Venue): { name: string; slug: string }[] {
  const a = venue.amenities;
  if (Array.isArray(a)) return a as { name: string; slug: string }[];
  return [];
}
