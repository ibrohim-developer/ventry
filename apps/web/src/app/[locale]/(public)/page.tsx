import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { VenueTile } from "@/components/storefront/VenueTile";
import { HeroSearch, type CityOption, type TypeOption } from "@/components/storefront/HeroSearch";
import { listCities, listVenues } from "@/lib/venues";
import type { VenueType } from "@/lib/types";

const EVENT_TYPES: VenueType[] = ["wedding_hall", "restaurant_cafe", "conference", "outdoor"];
const STEPS = ["1", "2", "3"] as const;

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations();

  let featured: Awaited<ReturnType<typeof listVenues>>["data"] = [];
  let cities: CityOption[] = [];
  try {
    const [v, c] = await Promise.all([listVenues({ pageSize: 6 }), listCities()]);
    featured = v.data;
    cities = c.map((city) => ({ slug: city.slug, name: city.name, region: city.region }));
  } catch {
    // Strapi not running yet — render the page shell without live data.
  }

  const typeOptions: TypeOption[] = [
    { value: "", label: t("sf.search.anyEventType") },
    ...EVENT_TYPES.map((v) => ({ value: v, label: t(`venueTypes.${v}`) })),
  ];

  return (
    <>
      {/* HERO */}
      <section className="mx-auto max-w-[1000px] animate-rise px-6 pt-16 text-center md:px-12 md:pt-[88px]">
        <h1 className="m-0 text-[44px] font-bold leading-[0.98] tracking-[-0.04em] sm:text-6xl md:text-[78px]">
          {t("sf.hero.title")}
        </h1>
        <p className="mx-auto mt-7 mb-9 max-w-[680px] text-[19px] leading-relaxed text-espace-gray [text-wrap:pretty]">
          {t("sf.hero.subtitle")}
        </p>
        <HeroSearch cities={cities} types={typeOptions} />
      </section>

      {/* FEATURED */}
      {featured.length > 0 && (
        <section className="mx-auto max-w-[1240px] px-6 pt-[120px] md:px-12">
          <div className="mb-11 flex items-end justify-between gap-4">
            <div>
              <h2 className="m-0 mb-2 text-[34px] font-bold tracking-[-0.03em]">
                {t("sf.featured.title")}
              </h2>
              <p className="m-0 text-base text-espace-mute">{t("sf.featured.subtitle")}</p>
            </div>
            <Link
              href="/venues"
              className="flex-shrink-0 border-b border-espace-ink pb-0.5 text-[15px] font-semibold text-espace-ink"
            >
              {t("sf.featured.viewAll")}
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-x-[30px] gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((v) => (
              <VenueTile
                key={v.id}
                venue={v}
                variant="featured"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 380px"
              />
            ))}
          </div>
        </section>
      )}

      {/* HOW IT WORKS */}
      <section className="mx-auto max-w-[1240px] px-6 pt-[130px] md:px-12">
        <div className="grid gap-12 border-t border-espace-line pt-16 md:grid-cols-[0.9fr_1fr_1fr_1fr]">
          <h2 className="m-0 text-[34px] font-bold leading-[1.05] tracking-[-0.03em]">
            {t("sf.how.title")}
          </h2>
          {STEPS.map((n) => (
            <div key={n}>
              <div className="mb-[18px] text-sm font-bold text-espace-sand">
                {t(`sf.how.steps.${n}.num`)}
              </div>
              <h3 className="m-0 mb-2.5 text-xl font-bold tracking-[-0.02em]">
                {t(`sf.how.steps.${n}.title`)}
              </h3>
              <p className="m-0 text-[15px] leading-relaxed text-espace-gray [text-wrap:pretty]">
                {t(`sf.how.steps.${n}.body`)}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* FOR OWNERS */}
      <section className="mx-auto max-w-[1240px] px-6 pt-[130px] md:px-12">
        <div className="grid items-center gap-12 rounded-[28px] bg-espace-cream p-10 md:grid-cols-[1fr_0.92fr] md:gap-[72px] md:p-[72px] md:px-16">
          <div>
            <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-espace-line-3 bg-white px-[15px] py-[7px]">
              <span className="h-1.5 w-1.5 rounded-full bg-espace-sand" />
              <span className="text-[13px] font-semibold text-espace-slate">
                {t("sf.owners.badge")}
              </span>
            </div>
            <h2 className="m-0 mb-[18px] text-[32px] font-bold leading-[1.04] tracking-[-0.035em] md:text-[42px]">
              {t("sf.owners.title")}
            </h2>
            <p className="m-0 mb-8 max-w-[420px] text-[17px] leading-[1.6] text-espace-gray [text-wrap:pretty]">
              {t("sf.owners.body")}
            </p>
            <div className="flex flex-wrap items-center gap-[18px]">
              <Link
                href="/host"
                className="flex h-[52px] items-center rounded-full bg-espace-ink px-[30px] text-[15px] font-semibold text-white transition hover:bg-black"
              >
                {t("sf.owners.cta")}
              </Link>
              <span className="text-sm text-espace-mute">{t("sf.owners.note")}</span>
            </div>
          </div>
          <div className="flex flex-col gap-2">
            {STEPS.map((n) => (
              <div
                key={n}
                className="flex items-start gap-[18px] rounded-[18px] border border-espace-line-2 bg-white px-6 py-[22px]"
              >
                <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-espace-panel text-[15px] font-bold text-espace-sand">
                  {t(`sf.owners.steps.${n}.num`)}
                </div>
                <div>
                  <div className="mb-1 text-[17px] font-bold tracking-[-0.01em]">
                    {t(`sf.owners.steps.${n}.title`)}
                  </div>
                  <div className="text-[14.5px] leading-[1.55] text-espace-gray [text-wrap:pretty]">
                    {t(`sf.owners.steps.${n}.body`)}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
