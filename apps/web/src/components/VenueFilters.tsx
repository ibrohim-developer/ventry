"use client";

import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { useTranslations } from "next-intl";
import { useTransition } from "react";
import type { Amenity, City, VenueType } from "@/lib/types";

const TYPES: VenueType[] = ["wedding_hall", "restaurant_cafe", "conference", "outdoor"];

export function VenueFilters({ cities, amenities }: { cities: City[]; amenities: Amenity[] }) {
  const t = useTranslations();
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();
  const [pending, startTransition] = useTransition();

  const setParam = (key: string, value: string | string[] | null) => {
    const sp = new URLSearchParams(params.toString());
    sp.delete(key);
    if (Array.isArray(value)) value.forEach((v) => sp.append(key, v));
    else if (value) sp.set(key, value);
    sp.delete("page");
    startTransition(() => router.replace(`${pathname}?${sp.toString()}`));
  };

  const selectedAmenities = params.getAll("amenities");

  return (
    <form className={`space-y-5 ${pending ? "opacity-70" : ""}`}>
      <div>
        <label className="block text-sm font-medium mb-1">{t("search.city")}</label>
        <select
          className="w-full rounded-md border border-neutral-300 bg-white px-3 py-2 text-sm"
          defaultValue={params.get("city") ?? ""}
          onChange={(e) => setParam("city", e.target.value || null)}
        >
          <option value="">{t("search.anyCity")}</option>
          {cities.map((c) => (
            <option key={c.id} value={c.slug}>{c.name}</option>
          ))}
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">{t("search.type")}</label>
        <select
          className="w-full rounded-md border border-neutral-300 bg-white px-3 py-2 text-sm"
          defaultValue={params.get("type") ?? ""}
          onChange={(e) => setParam("type", e.target.value || null)}
        >
          <option value="">{t("search.anyType")}</option>
          {TYPES.map((tp) => (
            <option key={tp} value={tp}>{t(`venueTypes.${tp}`)}</option>
          ))}
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">{t("search.capacity")}</label>
        <input
          type="number"
          min={1}
          className="w-full rounded-md border border-neutral-300 bg-white px-3 py-2 text-sm"
          defaultValue={params.get("capacity") ?? ""}
          onBlur={(e) => setParam("capacity", e.target.value || null)}
        />
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">{t("search.price")}</label>
        <input
          type="number"
          min={0}
          step={100000}
          className="w-full rounded-md border border-neutral-300 bg-white px-3 py-2 text-sm"
          defaultValue={params.get("priceMax") ?? ""}
          onBlur={(e) => setParam("priceMax", e.target.value || null)}
        />
      </div>

      {amenities.length > 0 && (
        <div>
          <label className="block text-sm font-medium mb-1">{t("search.amenities")}</label>
          <div className="space-y-1 max-h-48 overflow-auto pr-1">
            {amenities.map((a) => {
              const checked = selectedAmenities.includes(a.slug);
              return (
                <label key={a.id} className="flex items-center gap-2 text-sm">
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={(e) => {
                      const next = e.target.checked
                        ? [...selectedAmenities, a.slug]
                        : selectedAmenities.filter((s) => s !== a.slug);
                      setParam("amenities", next.length ? next : null);
                    }}
                  />
                  {a.name}
                </label>
              );
            })}
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => startTransition(() => router.replace(pathname))}
        className="text-sm text-brand-600 hover:underline"
      >
        {t("search.reset")}
      </button>
    </form>
  );
}
