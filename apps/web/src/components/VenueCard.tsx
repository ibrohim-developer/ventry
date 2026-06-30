import Link from "next/link";
import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { strapiMediaUrl } from "@/lib/strapi";
import type { Venue } from "@/lib/types";

export async function VenueCard({ venue }: { venue: Venue }) {
  const t = await getTranslations();
  const cover = strapiMediaUrl(venue.coverPhoto?.url);

  return (
    <Link
      href={`/venues/${venue.slug}`}
      className="group block overflow-hidden rounded-lg border border-neutral-200 bg-white hover:shadow-md transition"
    >
      <div className="relative aspect-[4/3] bg-neutral-100">
        {cover ? (
          <Image
            src={cover}
            alt={venue.coverPhoto?.alternativeText ?? venue.title}
            fill
            sizes="(max-width: 768px) 100vw, 400px"
            className="object-cover group-hover:scale-[1.02] transition"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-neutral-400">
            {t(`venueTypes.${venue.venueType}`)}
          </div>
        )}
      </div>
      <div className="p-4">
        <div className="text-xs uppercase tracking-wide text-brand-600">
          {t(`venueTypes.${venue.venueType}`)}
        </div>
        <h3 className="mt-1 font-semibold text-neutral-900 line-clamp-1">{venue.title}</h3>
        <div className="mt-1 text-sm text-neutral-500 line-clamp-1">
          {venue.location?.city ?? venue.city?.name}
          {venue.location?.district ? `, ${venue.location.district}` : ""}
        </div>
        <div className="mt-3 flex items-center justify-between text-sm">
          {venue.capacityMax ? (
            <span className="text-neutral-600">
              {t("venue.capacity")}: {venue.capacityMax} {t("venue.people")}
            </span>
          ) : <span />}
          {venue.priceFrom ? (
            <span className="font-medium text-neutral-900">
              {t("venue.from")} {venue.priceFrom.toLocaleString("uz-UZ")} {venue.currency ?? "UZS"}
            </span>
          ) : null}
        </div>
      </div>
    </Link>
  );
}
