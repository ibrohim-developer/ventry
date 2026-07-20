import { getTranslations, setRequestLocale } from "next-intl/server";
import { VenueTile } from "@/components/storefront/VenueTile";
import { VenuesSplit } from "@/components/storefront/VenuesSplit";
import type { MapPoint } from "@/components/VenueMap";
import { listVenues } from "@/lib/venues";
import type { VenueType } from "@/lib/types";

type SearchParams = {
  city?: string;
  type?: string;
  capacity?: string;
  priceMax?: string;
  amenities?: string | string[];
  page?: string;
};

const VALID_TYPES: VenueType[] = ["wedding_hall", "restaurant_cafe", "conference", "outdoor"];

export default async function VenuesPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<SearchParams>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const sp = await searchParams;
  const t = await getTranslations();

  const type = sp.type && (VALID_TYPES as string[]).includes(sp.type) ? (sp.type as VenueType) : undefined;
  const amenities = Array.isArray(sp.amenities) ? sp.amenities : sp.amenities ? [sp.amenities] : [];

  let venues: Awaited<ReturnType<typeof listVenues>>["data"] = [];
  let error: string | null = null;

  try {
    const v = await listVenues({
      city: sp.city,
      type,
      capacity: sp.capacity ? Number(sp.capacity) : undefined,
      priceMax: sp.priceMax ? Number(sp.priceMax) : undefined,
      amenities,
      page: sp.page ? Number(sp.page) : 1,
    });
    venues = v.data;
  } catch (e) {
    error = e instanceof Error ? e.message : "Strapi unreachable";
  }

  const points: MapPoint[] = venues
    .filter((v) => v.location?.lat && v.location?.lng)
    .map((v) => ({
      id: v.id,
      slug: v.slug,
      title: v.title,
      lat: v.location!.lat!,
      lng: v.location!.lng!,
    }));

  if (error) {
    return (
      <div className="mx-auto max-w-[1240px] px-6 py-10 md:px-12">
        <div className="rounded-2xl border border-amber-200 bg-amber-50 p-5 text-sm text-amber-800">
          {error}
        </div>
      </div>
    );
  }

  if (venues.length === 0) {
    return (
      <div className="mx-auto max-w-[1240px] px-6 py-24 text-center md:px-12">
        <p className="text-lg text-espace-mute">{t("sf.results.empty")}</p>
      </div>
    );
  }

  return (
    <VenuesSplit count={venues.length} points={points}>
      {venues.map((v) => (
        <VenueTile
          key={v.id}
          venue={v}
          variant="list"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 340px"
        />
      ))}
    </VenuesSplit>
  );
}
