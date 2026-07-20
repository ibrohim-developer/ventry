"use client";

import { useMemo, useState } from "react";
import { useTranslations } from "next-intl";
import { MapPin, Search } from "lucide-react";
import { useRouter } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

export type CityOption = { slug: string; name: string; region?: string };
export type TypeOption = { value: string; label: string };

/**
 * Hero search bar. Location autocompletes against real cities and event type
 * against the venue types; submitting navigates to /venues with the matching
 * Strapi filter params (city slug, venueType, capacity).
 */
export function HeroSearch({
  cities,
  types,
}: {
  cities: CityOption[];
  types: TypeOption[];
}) {
  const t = useTranslations("sf.search");
  const router = useRouter();

  const [query, setQuery] = useState("");
  const [citySlug, setCitySlug] = useState<string | null>(null);
  const [locOpen, setLocOpen] = useState(false);

  const [typeText, setTypeText] = useState("");
  const [typeValue, setTypeValue] = useState<string | null>(null);
  const [typeOpen, setTypeOpen] = useState(false);

  const [guests, setGuests] = useState("");

  const locMatches = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = q
      ? cities.filter(
          (c) =>
            c.name.toLowerCase().includes(q) ||
            (c.region ?? "").toLowerCase().includes(q),
        )
      : cities;
    return list.slice(0, 6);
  }, [cities, query]);

  const typeMatches = useMemo(() => {
    const q = typeText.trim().toLowerCase();
    const list = q ? types.filter((o) => o.label.toLowerCase().includes(q)) : types;
    return list.slice(0, 6);
  }, [types, typeText]);

  const submit = () => {
    const params = new URLSearchParams();
    if (citySlug) params.set("city", citySlug);
    if (typeValue) params.set("type", typeValue);
    const g = Number(guests);
    if (Number.isFinite(g) && g > 0) params.set("capacity", String(g));
    const qs = params.toString();
    router.push(qs ? `/venues?${qs}` : "/venues");
  };

  const stepGuests = (delta: number) => {
    const next = Math.max(0, (Number(guests) || 0) + delta);
    setGuests(next ? String(next) : "");
  };

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        submit();
      }}
      className="mx-auto flex max-w-[960px] items-center gap-0 rounded-[18px] border border-espace-line-3 bg-white p-[7px] pl-2 shadow-[0_18px_40px_-28px_rgba(26,26,26,0.4)]"
    >
      {/* Location */}
      <div className="relative flex-[1.5] px-[18px] py-2.5 text-left">
        <div className="mb-1 text-[11px] font-bold uppercase tracking-[0.05em] text-espace-hint">
          {t("where")}
        </div>
        <input
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setCitySlug(null);
          }}
          onFocus={() => setLocOpen(true)}
          onBlur={() => setTimeout(() => setLocOpen(false), 120)}
          placeholder={t("wherePlaceholder")}
          className="w-full border-none bg-transparent text-[15px] font-medium text-espace-ink outline-none placeholder:text-espace-hint"
        />
        {locOpen && (
          <div className="absolute inset-x-1.5 top-[62px] z-[60] max-h-72 overflow-y-auto rounded-[14px] border border-espace-line-3 bg-white p-1.5 shadow-[0_22px_48px_-22px_rgba(26,26,26,0.45)]">
            {locMatches.length ? (
              locMatches.map((c) => (
                <button
                  key={c.slug}
                  type="button"
                  onMouseDown={(e) => {
                    e.preventDefault();
                    setQuery(c.name);
                    setCitySlug(c.slug);
                    setLocOpen(false);
                  }}
                  className="flex w-full items-center gap-[11px] rounded-[10px] px-3 py-2.5 text-left text-[14.5px] font-medium text-espace-ink hover:bg-espace-cream"
                >
                  <span className="flex h-[30px] w-[30px] flex-shrink-0 items-center justify-center rounded-[9px] border border-espace-line-2 bg-espace-cream-2">
                    <MapPin className="h-[15px] w-[15px] text-espace-mute" />
                  </span>
                  <span className="flex flex-col leading-tight">
                    <span>{c.name}</span>
                    {c.region ? (
                      <span className="text-[12.5px] font-normal text-espace-faint">{c.region}</span>
                    ) : null}
                  </span>
                </button>
              ))
            ) : (
              <div className="px-3 py-2.5 text-sm text-espace-faint">{t("noLocation")}</div>
            )}
          </div>
        )}
      </div>

      <div className="h-[34px] w-px bg-espace-line-2" />

      {/* Event type */}
      <div className="relative flex-1 px-[18px] py-2.5 text-left">
        <div className="mb-1 text-[11px] font-bold uppercase tracking-[0.05em] text-espace-hint">
          {t("eventType")}
        </div>
        <input
          value={typeText}
          onChange={(e) => {
            setTypeText(e.target.value);
            setTypeValue(null);
          }}
          onFocus={() => setTypeOpen(true)}
          onBlur={() => setTimeout(() => setTypeOpen(false), 120)}
          placeholder={t("eventTypePlaceholder")}
          className="w-full border-none bg-transparent text-[15px] font-medium text-espace-ink outline-none placeholder:text-espace-hint"
        />
        {typeOpen && (
          <div className="absolute inset-x-1.5 top-[62px] z-[60] max-h-72 overflow-y-auto rounded-[14px] border border-espace-line-3 bg-white p-1.5 shadow-[0_22px_48px_-22px_rgba(26,26,26,0.45)]">
            {typeMatches.length ? (
              typeMatches.map((o) => (
                <button
                  key={o.value}
                  type="button"
                  onMouseDown={(e) => {
                    e.preventDefault();
                    setTypeText(o.label);
                    setTypeValue(o.value || null);
                    setTypeOpen(false);
                  }}
                  className="flex w-full items-center gap-[11px] rounded-[10px] px-3 py-2.5 text-left text-[14.5px] font-medium text-espace-ink hover:bg-espace-cream"
                >
                  <span className="flex h-[30px] w-[30px] flex-shrink-0 items-center justify-center rounded-[9px] border border-espace-line-2 bg-espace-cream-2 text-[13px]">
                    <span className="h-2 w-2 rounded-full bg-espace-sand" />
                  </span>
                  {o.label}
                </button>
              ))
            ) : (
              <div className="px-3 py-2.5 text-sm text-espace-faint">{t("noType")}</div>
            )}
          </div>
        )}
      </div>

      <div className="h-[34px] w-px bg-espace-line-2" />

      {/* Guests */}
      <div className="flex-1 px-4 py-2.5 text-left">
        <div className="mb-[5px] text-[11px] font-bold uppercase tracking-[0.05em] text-espace-hint">
          {t("guests")}
        </div>
        <div className="flex items-center gap-2.5">
          <StepButton label="−" onClick={() => stepGuests(-1)} />
          <input
            value={guests}
            onChange={(e) => setGuests(e.target.value.replace(/[^0-9]/g, ""))}
            inputMode="numeric"
            placeholder="0"
            className="w-10 border-none bg-transparent text-center text-[15px] font-semibold text-espace-ink outline-none"
          />
          <StepButton label="+" onClick={() => stepGuests(1)} />
        </div>
      </div>

      <button
        type="submit"
        className="flex h-[54px] flex-shrink-0 items-center gap-[9px] rounded-[13px] bg-espace-ink px-6 text-[15px] font-semibold text-white transition hover:bg-black"
      >
        <Search className="h-[18px] w-[18px]" strokeWidth={2.2} />
        {t("submit")}
      </button>
    </form>
  );
}

function StepButton({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "flex h-[26px] w-[26px] flex-shrink-0 items-center justify-center rounded-full border border-espace-edge bg-white text-base leading-none text-espace-ink transition hover:border-espace-ink",
      )}
    >
      {label}
    </button>
  );
}
