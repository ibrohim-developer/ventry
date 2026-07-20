import Link from "next/link";
import Image from "next/image";
import { getLocale, getTranslations } from "next-intl/server";
import { strapiMediaUrl } from "@/lib/strapi";
import { money } from "@/lib/currency";
import { tileColor, venueLocationLine } from "@/lib/storefront";
import { cn } from "@/lib/utils";
import type { Venue } from "@/lib/types";
import { FavoriteButton } from "./FavoriteButton";

type Variant = "featured" | "list" | "compact";

const SIZES: Record<Variant, { radius: string; name: string; gap: string }> = {
  featured: { radius: "rounded-[18px]", name: "text-xl", gap: "mb-[18px]" },
  list: { radius: "rounded-2xl", name: "text-[17px]", gap: "mb-3.5" },
  compact: { radius: "rounded-2xl", name: "text-lg", gap: "mb-3.5" },
};

/**
 * Venue card in the Espace style: an image (or a deterministic colour tile when
 * there is no cover photo) with the category label and a favourite heart, then
 * name + starting price, the type · location line, and capacity.
 */
export async function VenueTile({
  venue,
  variant = "list",
  sizes = "(max-width: 768px) 100vw, 400px",
}: {
  venue: Venue;
  variant?: Variant;
  sizes?: string;
}) {
  const t = await getTranslations();
  const locale = await getLocale();
  const cover = strapiMediaUrl(venue.coverPhoto?.url);
  const s = SIZES[variant];
  const kind = t(`venueTypes.${venue.venueType}`);
  const loc = venueLocationLine(venue);

  return (
    <Link href={`/venues/${venue.slug}`} className="group block cursor-pointer">
      <div
        className={cn(
          "relative aspect-[4/3] overflow-hidden",
          s.radius,
          s.gap,
        )}
        style={cover ? undefined : { background: tileColor(venue.slug || venue.id) }}
      >
        {cover ? (
          <Image
            src={cover}
            alt={venue.coverPhoto?.alternativeText ?? venue.title}
            fill
            sizes={sizes}
            className="object-cover transition duration-500 group-hover:scale-[1.03]"
          />
        ) : null}
        {/* legibility gradient for the top-left category label */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/25 via-transparent to-black/10" />
        <div className="absolute left-4 top-3.5 text-[11px] font-bold uppercase tracking-[0.05em] text-white/90">
          {kind}
        </div>
        {variant !== "compact" && (
          <FavoriteButton
            slug={venue.slug}
            size={variant === "featured" ? 38 : 34}
            className={variant === "featured" ? "right-[13px] top-[13px]" : "right-[11px] top-[11px]"}
          />
        )}
      </div>

      <div className="flex items-baseline justify-between gap-3">
        <h3 className={cn("m-0 font-bold tracking-[-0.02em] text-espace-ink", s.name)}>
          {venue.title}
        </h3>
        {venue.priceFrom ? (
          <span className="flex-shrink-0 text-sm font-semibold text-espace-ink">
            {money(venue.priceFrom, locale)}
          </span>
        ) : null}
      </div>
      <div className="mt-1.5 text-[15px] text-espace-gray">
        {kind}
        {loc ? ` · ${loc}` : ""}
      </div>
      {venue.capacityMax ? (
        <div className="mt-0.5 text-sm text-espace-faint">
          {t("sf.detail.capacityUpTo", { max: venue.capacityMax })}
        </div>
      ) : null}
    </Link>
  );
}
