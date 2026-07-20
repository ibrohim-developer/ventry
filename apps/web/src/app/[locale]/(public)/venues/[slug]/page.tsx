import Image from "next/image";
import { notFound } from "next/navigation";
import { getLocale, getTranslations, setRequestLocale } from "next-intl/server";
import { strapiMediaUrl } from "@/lib/strapi";
import { getVenueBySlug, listVenues } from "@/lib/venues";
import { money } from "@/lib/currency";
import { tileColor, venueAmenities, venueLocationLine } from "@/lib/storefront";
import { VenueMap } from "@/components/VenueMap";
import { VenueTile } from "@/components/storefront/VenueTile";
import { BookingRequestForm } from "@/components/BookingRequestForm";
import type { Venue } from "@/lib/types";

export default async function VenueDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const t = await getTranslations();
  const localeStr = await getLocale();

  const venue = await getVenueBySlug(slug).catch(() => null);
  if (!venue) notFound();

  let others: Venue[] = [];
  try {
    const res = await listVenues({ pageSize: 4 });
    others = res.data.filter((v) => v.slug !== venue.slug).slice(0, 3);
  } catch {
    // ignore — related venues are non-critical
  }

  const kind = t(`venueTypes.${venue.venueType}`);
  const loc = venueLocationLine(venue);
  const amenities = venueAmenities(venue);

  // Gallery: cover first, then up to two more photos. Missing slots fall back
  // to deterministic colour tiles so the layout never collapses.
  const gallery = [
    strapiMediaUrl(venue.coverPhoto?.url),
    ...(venue.photos ?? []).map((p) => strapiMediaUrl(p.url)),
  ].filter(Boolean) as string[];

  const capacityLabel = venue.capacityMax
    ? venue.capacityMin
      ? t("sf.detail.capacityRange", { min: venue.capacityMin, max: venue.capacityMax })
      : t("sf.detail.capacityUpTo", { max: venue.capacityMax })
    : null;

  return (
    <div className="mx-auto max-w-[1180px] animate-rise px-6 pb-20 pt-9 md:px-12">
      {/* TITLE */}
      <div className="mb-6">
        <div className="mb-2 text-[11px] font-bold uppercase tracking-[0.06em] text-espace-faint">
          {kind}
        </div>
        <h1 className="m-0 text-4xl font-bold leading-[1.02] tracking-[-0.035em] md:text-[44px]">
          {venue.title}
        </h1>
        <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-[15px] text-espace-gray">
          {venue.priceFrom ? (
            <span className="font-semibold text-espace-ink">
              {t("venue.from")} {money(venue.priceFrom, localeStr)}
            </span>
          ) : null}
          {loc ? <span>{loc}</span> : null}
          {capacityLabel ? <span>{capacityLabel}</span> : null}
        </div>
      </div>

      {/* GALLERY */}
      <div className="mb-12 grid h-[300px] grid-cols-1 gap-3 md:h-[440px] md:grid-cols-[1.7fr_1fr] md:grid-rows-2">
        <GallerySlot src={gallery[0]} seed={venue.slug} priority className="md:row-span-2" />
        <GallerySlot src={gallery[1]} seed={`${venue.slug}-1`} className="hidden md:block" />
        <GallerySlot src={gallery[2]} seed={`${venue.slug}-2`} className="hidden md:block" />
      </div>

      {/* BODY */}
      <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-[1fr_380px] lg:gap-16">
        <div>
          {typeof venue.description === "string" && venue.description ? (
            <section className="mb-10">
              <h2 className="m-0 mb-3.5 text-2xl font-bold tracking-[-0.02em]">
                {t("sf.detail.about")}
              </h2>
              <p className="m-0 text-[17px] leading-[1.7] text-espace-slate [text-wrap:pretty]">
                {venue.description}
              </p>
            </section>
          ) : null}

          {amenities.length > 0 && (
            <section className="mb-10">
              <h2 className="m-0 mb-[18px] text-2xl font-bold tracking-[-0.02em]">
                {t("sf.detail.amenities")}
              </h2>
              <div className="grid grid-cols-1 gap-x-6 gap-y-4 sm:grid-cols-2">
                {amenities.map((a) => (
                  <div key={a.slug} className="flex items-center gap-3 text-base text-espace-ink">
                    <span className="flex h-[38px] w-[38px] flex-shrink-0 items-center justify-center rounded-[11px] bg-espace-cream-3">
                      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#1A1A1A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M20 6L9 17l-5-5" />
                      </svg>
                    </span>
                    {a.name}
                  </div>
                ))}
              </div>
            </section>
          )}

          {venue.location?.lat && venue.location?.lng ? (
            <section>
              <h2 className="m-0 mb-[18px] text-2xl font-bold tracking-[-0.02em]">
                {t("sf.detail.location")}
              </h2>
              {loc ? <div className="mb-4 text-[15px] text-espace-gray">{loc}</div> : null}
              <VenueMap
                points={[
                  { id: venue.id, slug: venue.slug, title: venue.title, lat: venue.location.lat, lng: venue.location.lng },
                ]}
                height={340}
                className="h-[340px] overflow-hidden rounded-[20px] border border-espace-line-2"
              />
            </section>
          ) : null}
        </div>

        {/* BOOKING CARD */}
        <aside>
          <div className="rounded-[22px] border border-espace-line-3 bg-white p-[26px] shadow-[0_20px_44px_-28px_rgba(26,26,26,0.4)] lg:sticky lg:top-[100px]">
            <div className="mb-5">
              <div className="text-[23px] font-bold tracking-[-0.025em]">
                {t("sf.booking.title")}
              </div>
              <div className="mt-1 text-[14.5px] text-espace-mute">
                {t("sf.booking.subtitle")}
              </div>
            </div>
            <BookingRequestForm venueDocumentId={venue.documentId} venueTitle={venue.title} />
            <div className="mt-3.5 text-center text-[13px] text-espace-faint">
              {t("sf.booking.noPayment")}
            </div>
          </div>
        </aside>
      </div>

      {/* OTHER VENUES */}
      {others.length > 0 && (
        <div className="mt-[72px] border-t border-espace-line pt-12">
          <h2 className="m-0 mb-7 text-[28px] font-bold tracking-[-0.025em]">
            {t("sf.detail.otherVenues")}
          </h2>
          <div className="grid grid-cols-1 gap-x-[30px] gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {others.map((v) => (
              <VenueTile key={v.id} venue={v} variant="compact" sizes="(max-width: 1024px) 50vw, 340px" />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function GallerySlot({
  src,
  seed,
  className,
  priority,
}: {
  src?: string;
  seed: string;
  className?: string;
  priority?: boolean;
}) {
  return (
    <div
      className={`relative overflow-hidden rounded-[20px] ${className ?? ""}`}
      style={src ? undefined : { background: tileColor(seed) }}
    >
      {src ? (
        <Image
          src={src}
          alt=""
          fill
          sizes="(max-width: 768px) 100vw, 700px"
          className="object-cover"
          priority={priority}
        />
      ) : null}
    </div>
  );
}
