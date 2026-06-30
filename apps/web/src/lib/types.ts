export type VenueType = "wedding_hall" | "restaurant_cafe" | "conference" | "outdoor";

export type VenueStatus = "draft" | "pending_review" | "published" | "rejected";

export type StrapiMedia = {
  id: number;
  url: string;
  alternativeText?: string | null;
  width?: number;
  height?: number;
  formats?: Record<string, { url: string; width: number; height: number }>;
};

export type VenueLocation = {
  city?: string;
  district?: string;
  addressLine?: string;
  lat?: number;
  lng?: number;
};

export type City = {
  id: number;
  documentId: string;
  name: string;
  slug: string;
  region?: string;
};

export type Amenity = {
  id: number;
  documentId: string;
  name: string;
  slug: string;
  icon?: string;
};

export type Venue = {
  id: number;
  documentId: string;
  title: string;
  slug: string;
  description?: unknown; // rich text blocks
  venueType: VenueType;
  capacityMin?: number;
  capacityMax?: number;
  priceFrom?: number;
  currency?: string;
  location?: VenueLocation;
  amenities?: { data: { id: number; attributes: Amenity }[] } | Amenity[];
  photos?: StrapiMedia[];
  coverPhoto?: StrapiMedia | null;
  status: VenueStatus;
  city?: City | null;
  createdAt: string;
  updatedAt: string;
};

export type BookingRequestStatus = "new" | "contacted" | "confirmed" | "declined" | "cancelled";

export type BookingRequest = {
  id: number;
  documentId: string;
  eventDate: string;
  guestCount: number;
  eventType?: string;
  contactName: string;
  contactPhone: string;
  contactEmail?: string;
  message?: string;
  status: BookingRequestStatus;
  venue?: Venue;
  createdAt: string;
};
