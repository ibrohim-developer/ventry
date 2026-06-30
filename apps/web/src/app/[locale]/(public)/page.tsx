import Link from "next/link";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { VenueCard } from "@/components/VenueCard";
import { listVenues } from "@/lib/venues";
import type { VenueType } from "@/lib/types";

const CATEGORIES: VenueType[] = ["wedding_hall", "restaurant_cafe", "conference", "outdoor"];

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations();

  let featured: Awaited<ReturnType<typeof listVenues>>["data"] = [];
  try {
    const res = await listVenues({ pageSize: 6 });
    featured = res.data;
  } catch {
    // Strapi not running yet — render empty hero.
  }

  return (
    <>
      <section className="bg-gradient-to-br from-brand-50 to-white">
        <div className="mx-auto max-w-6xl px-4 py-16 text-center">
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-neutral-900">
            {t("home.heroTitle")}
          </h1>
          <p className="mt-4 text-lg text-neutral-600">{t("home.heroSubtitle")}</p>
          <div className="mt-8 flex justify-center">
            <Link
              href="/venues"
              className="rounded-md bg-brand-600 px-6 py-3 text-white font-medium hover:bg-brand-700"
            >
              {t("search.search")}
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12">
        <h2 className="text-2xl font-semibold mb-6">{t("home.categoriesTitle")}</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {CATEGORIES.map((c) => (
            <Link
              key={c}
              href={`/venues?type=${c}`}
              className="rounded-lg border border-neutral-200 bg-white p-5 text-center hover:border-brand-500 hover:shadow-sm transition"
            >
              <span className="text-lg font-medium">{t(`venueTypes.${c}`)}</span>
            </Link>
          ))}
        </div>
      </section>

      {featured.length > 0 && (
        <section className="mx-auto max-w-6xl px-4 py-12">
          <h2 className="text-2xl font-semibold mb-6">{t("home.featuredTitle")}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featured.map((v) => (
              <VenueCard key={v.id} venue={v} />
            ))}
          </div>
        </section>
      )}
    </>
  );
}
