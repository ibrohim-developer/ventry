import { getTranslations, setRequestLocale } from "next-intl/server";
import { VenueCard } from "@/components/VenueCard";
import { VenueFilters } from "@/components/VenueFilters";
import { VenueMapToggle } from "@/components/VenueMapToggle";
import { listAmenities, listCities, listVenues } from "@/lib/venues";
import type { VenueType } from "@/lib/types";

type SearchParams = {
  city?: string;
  type?: string;
  capacity?: string;
  priceMax?: string;
  amenities?: string | string[];
  map?: string;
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
  let cities: Awaited<ReturnType<typeof listCities>> = [];
  let amenityOpts: Awaited<ReturnType<typeof listAmenities>> = [];
  let error: string | null = null;

  try {
    const [v, c, a] = await Promise.all([
      listVenues({
        city: sp.city,
        type,
        capacity: sp.capacity ? Number(sp.capacity) : undefined,
        priceMax: sp.priceMax ? Number(sp.priceMax) : undefined,
        amenities,
        page: sp.page ? Number(sp.page) : 1,
      }),
      listCities(),
      listAmenities(),
    ]);
    venues = v.data;
    cities = c;
    amenityOpts = a;
  } catch (e) {
    error = e instanceof Error ? e.message : "Strapi unreachable";
  }

  const showMap = sp.map === "1";

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-8">
        <aside>
          <VenueFilters cities={cities} amenities={amenityOpts} />
        </aside>

        <section>
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-2xl font-semibold">{t("nav.venues")}</h1>
            <VenueMapToggle showMap={showMap} />
          </div>

          {error && (
            <div className="rounded-md bg-amber-50 border border-amber-200 p-4 text-sm text-amber-800 mb-4">
              {error}
            </div>
          )}

          {showMap && venues.length > 0 && (
            <div className="mb-6">
              {/* Map is a client component, lazy-loaded below */}
              <VenueMapClientWrapper venues={venues} />
            </div>
          )}

          {venues.length === 0 ? (
            <p className="text-neutral-500">{t("search.noResults")}</p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
              {venues.map((v) => <VenueCard key={v.id} venue={v} />)}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

// Server -> client boundary: this wrapper just passes venues to the client map.
import { VenueMap } from "@/components/VenueMap";
function VenueMapClientWrapper({ venues }: { venues: Awaited<ReturnType<typeof listVenues>>["data"] }) {
  const points = venues
    .filter((v) => v.location?.lat && v.location?.lng)
    .map((v) => ({
      id: v.id,
      slug: v.slug,
      title: v.title,
      lat: v.location!.lat!,
      lng: v.location!.lng!,
    }));
  return <VenueMap points={points} height={400} />;
}
