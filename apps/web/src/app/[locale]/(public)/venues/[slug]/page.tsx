import Image from "next/image";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { strapiMediaUrl } from "@/lib/strapi";
import { getVenueBySlug } from "@/lib/venues";
import { VenueMap } from "@/components/VenueMap";
import { BookingRequestForm } from "@/components/BookingRequestForm";

export default async function VenueDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const t = await getTranslations();

  const venue = await getVenueBySlug(slug).catch(() => null);
  if (!venue) notFound();

  const cover = strapiMediaUrl(venue.coverPhoto?.url);
  const photos = venue.photos ?? [];
  const amenities = (Array.isArray(venue.amenities) ? venue.amenities : []) as Array<{ name: string; slug: string }>;

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <div className="text-xs uppercase tracking-wide text-brand-600">
        {t(`venueTypes.${venue.venueType}`)}
      </div>
      <h1 className="mt-1 text-3xl font-bold">{venue.title}</h1>
      <p className="mt-1 text-neutral-500">
        {venue.location?.city ?? venue.city?.name}
        {venue.location?.district ? `, ${venue.location.district}` : ""}
        {venue.location?.addressLine ? ` · ${venue.location.addressLine}` : ""}
      </p>

      <div className="mt-6 grid grid-cols-1 lg:grid-cols-[2fr_1fr] gap-8">
        <div>
          {cover && (
            <div className="relative aspect-[16/9] overflow-hidden rounded-lg bg-neutral-100">
              <Image
                src={cover}
                alt={venue.coverPhoto?.alternativeText ?? venue.title}
                fill
                sizes="(max-width: 1024px) 100vw, 800px"
                className="object-cover"
                priority
              />
            </div>
          )}

          {photos.length > 0 && (
            <div className="mt-4 grid grid-cols-3 gap-2">
              {photos.slice(0, 6).map((p) => {
                const u = strapiMediaUrl(p.url);
                if (!u) return null;
                return (
                  <div key={p.id} className="relative aspect-[4/3] overflow-hidden rounded-md bg-neutral-100">
                    <Image src={u} alt={p.alternativeText ?? ""} fill sizes="200px" className="object-cover" />
                  </div>
                );
              })}
            </div>
          )}

          <section className="mt-8">
            <h2 className="text-lg font-semibold mb-2">{t("venue.description")}</h2>
            <div className="prose prose-neutral max-w-none text-neutral-700">
              {typeof venue.description === "string" ? <p>{venue.description}</p> : null}
            </div>
          </section>

          {amenities.length > 0 && (
            <section className="mt-8">
              <h2 className="text-lg font-semibold mb-2">{t("venue.amenities")}</h2>
              <div className="flex flex-wrap gap-2">
                {amenities.map((a) => (
                  <span key={a.slug} className="rounded-full border border-neutral-200 bg-white px-3 py-1 text-sm">
                    {a.name}
                  </span>
                ))}
              </div>
            </section>
          )}

          {venue.location?.lat && venue.location?.lng && (
            <section className="mt-8">
              <h2 className="text-lg font-semibold mb-2">{t("venue.location")}</h2>
              <VenueMap
                points={[{ id: venue.id, slug: venue.slug, title: venue.title, lat: venue.location.lat, lng: venue.location.lng }]}
                height={320}
              />
            </section>
          )}
        </div>

        <aside className="lg:sticky lg:top-6 h-fit rounded-lg border border-neutral-200 bg-white p-5">
          {venue.priceFrom && (
            <div className="mb-3">
              <span className="text-sm text-neutral-500">{t("venue.from")}</span>{" "}
              <span className="text-xl font-semibold">
                {venue.priceFrom.toLocaleString("uz-UZ")} {venue.currency ?? "UZS"}
              </span>
            </div>
          )}
          {venue.capacityMax && (
            <div className="mb-4 text-sm text-neutral-700">
              {t("venue.capacity")}: {venue.capacityMin ? `${venue.capacityMin}–` : ""}{venue.capacityMax} {t("venue.people")}
            </div>
          )}
          <BookingRequestForm venueDocumentId={venue.documentId} venueTitle={venue.title} />
        </aside>
      </div>
    </div>
  );
}
