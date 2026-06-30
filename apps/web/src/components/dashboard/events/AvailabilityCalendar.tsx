"use client";

import { useMemo, useState } from "react";
import { ChevronLeft, ChevronRight, Moon, Sun } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { cn } from "@/lib/utils";
import { formatLongDate, formatMonthYear } from "@/lib/date-format";

export type SlotId = "am" | "pm";

/** Per-slot booked flags. `true` = booked, missing/`false` = free. */
export type DaySlots = { am?: boolean; pm?: boolean };

type Props = {
  value: string;
  onChange: (iso: string) => void;
  disabledDates: Set<string>;
  /** Controlled selected slot. Falls back to internal state (default evening). */
  slot?: SlotId;
  onSlotChange?: (slot: SlotId) => void;
  /**
   * Optional per-slot availability. When a date is present here it overrides the
   * coarse `disabledDates` mapping, letting a day be free in the morning yet
   * booked at night. Until the backend stores slots, a date in `disabledDates`
   * is treated as booked for both segments.
   */
  bookedSlots?: Record<string, DaySlots>;
};

// Design palette (Direction A — split cell). Intentional accent colors that sit
// outside the theme tokens, so they're pinned here to match the mockup exactly.
const COLOR = {
  freeBg: "rgba(111,165,135,.12)",
  freeBorder: "rgba(111,165,135,.30)",
  freeText: "#9FC9B2",
  bookedBg: "rgba(199,126,126,.09)",
  bookedBorder: "rgba(199,126,126,.24)",
  bookedText: "#B98A8A",
  // Selected = a solid pill in the theme's contrast color. Driven by the theme
  // tokens so it stays visible on both the light card and the dark dashboard
  // (on dark these resolve back to ~the original #FAFAFA / #0A0A0B).
  selBg: "hsl(var(--foreground))",
  selText: "hsl(var(--background))",
};

function pad(n: number) {
  return String(n).padStart(2, "0");
}

function toISO(year: number, month0: number, day: number) {
  return `${year}-${pad(month0 + 1)}-${pad(day)}`;
}

function todayISO() {
  const d = new Date();
  return toISO(d.getFullYear(), d.getMonth(), d.getDate());
}

function daysInMonth(year: number, month0: number) {
  return new Date(year, month0 + 1, 0).getDate();
}

function monFirstWeekIndex(year: number, month0: number, day: number) {
  // JS getDay: 0=Sun,1=Mon,...,6=Sat. Convert to Mon-first: Mon=0,...,Sun=6.
  const d = new Date(year, month0, day).getDay();
  return (d + 6) % 7;
}

export function AvailabilityCalendar({
  value,
  onChange,
  disabledDates,
  slot,
  onSlotChange,
  bookedSlots,
}: Props) {
  const t = useTranslations("dashboard.events.new.calendar");
  const locale = useLocale();

  const [internalSlot, setInternalSlot] = useState<SlotId>("pm");
  const selectedSlot = slot ?? internalSlot;
  const setSelectedSlot = (s: SlotId) => {
    setInternalSlot(s);
    onSlotChange?.(s);
  };

  const initial = useMemo(() => {
    if (value) {
      const [y, m] = value.split("-").map(Number);
      return { year: y, month0: m - 1 };
    }
    const d = new Date();
    return { year: d.getFullYear(), month0: d.getMonth() };
  }, [value]);

  const [{ year, month0 }, setDisplayed] = useState(initial);

  const today = todayISO();

  const cells = useMemo(() => {
    const first = monFirstWeekIndex(year, month0, 1);
    const totalDays = daysInMonth(year, month0);

    const result: { iso: string; day: number; inMonth: boolean }[] = [];

    // leading days from previous month
    if (first > 0) {
      const prevMonth0 = month0 === 0 ? 11 : month0 - 1;
      const prevYear = month0 === 0 ? year - 1 : year;
      const prevTotal = daysInMonth(prevYear, prevMonth0);
      for (let i = first - 1; i >= 0; i--) {
        const day = prevTotal - i;
        result.push({
          iso: toISO(prevYear, prevMonth0, day),
          day,
          inMonth: false,
        });
      }
    }

    // current month
    for (let day = 1; day <= totalDays; day++) {
      result.push({ iso: toISO(year, month0, day), day, inMonth: true });
    }

    // trailing days to fill a 6-row grid
    while (result.length < 42) {
      const last = result[result.length - 1];
      const [y, m, d] = last.iso.split("-").map(Number);
      const nextDate = new Date(y, m - 1, d + 1);
      result.push({
        iso: toISO(nextDate.getFullYear(), nextDate.getMonth(), nextDate.getDate()),
        day: nextDate.getDate(),
        inMonth: false,
      });
    }

    return result;
  }, [year, month0]);

  const monthLabel = useMemo(() => {
    return formatMonthYear(new Date(year, month0, 1), locale);
  }, [year, month0, locale]);

  const goPrev = () => {
    if (month0 === 0) setDisplayed({ year: year - 1, month0: 11 });
    else setDisplayed({ year, month0: month0 - 1 });
  };
  const goNext = () => {
    if (month0 === 11) setDisplayed({ year: year + 1, month0: 0 });
    else setDisplayed({ year, month0: month0 + 1 });
  };

  const weekdays = [
    t("weekdays.mon"),
    t("weekdays.tue"),
    t("weekdays.wed"),
    t("weekdays.thu"),
    t("weekdays.fri"),
    t("weekdays.sat"),
    t("weekdays.sun"),
  ];

  // Booked-ness for a given date + slot. Per-slot data wins; otherwise a date in
  // `disabledDates` is booked for both segments.
  const isSlotBooked = (iso: string, s: SlotId) => {
    const explicit = bookedSlots?.[iso];
    if (explicit && explicit[s] !== undefined) return Boolean(explicit[s]);
    return disabledDates.has(iso);
  };

  const slotLabel = (s: SlotId) =>
    s === "am" ? t("slots.morning") : t("slots.evening");

  const selectedSummary = useMemo(() => {
    if (!value) return t("noSlot");
    const [y, m, d] = value.split("-").map(Number);
    const date = formatLongDate(new Date(y, m - 1, d), locale);
    return t("summarySlot", { slot: slotLabel(selectedSlot), date });
  }, [value, selectedSlot, locale, t]);

  const renderSegment = (iso: string, s: SlotId, disabledDay: boolean) => {
    const booked = isSlotBooked(iso, s);
    const selected = value === iso && selectedSlot === s;
    const Icon = s === "am" ? Sun : Moon;

    let style: React.CSSProperties;
    let label: string;
    let iconColor: string;
    if (selected) {
      style = {
        background: COLOR.selBg,
        color: COLOR.selText,
        border: `1px solid ${COLOR.selBg}`,
      };
      label = t("slots.selected");
      iconColor = COLOR.selText;
    } else if (!booked) {
      style = {
        background: COLOR.freeBg,
        color: COLOR.freeText,
        border: `1px solid ${COLOR.freeBorder}`,
      };
      label = t("slots.free");
      iconColor = COLOR.freeText;
    } else {
      style = {
        background: COLOR.bookedBg,
        color: COLOR.bookedText,
        border: `1px solid ${COLOR.bookedBorder}`,
      };
      label = t("slots.booked");
      iconColor = COLOR.bookedText;
    }

    const selectable = !booked && !disabledDay;
    const hours = s === "am" ? t("slots.morningHours") : t("slots.eveningHours");

    return (
      <button
        key={s}
        type="button"
        disabled={!selectable}
        title={`${slotLabel(s)} · ${hours} — ${booked ? t("slots.booked") : t("slots.free")}`}
        onClick={() => {
          if (!selectable) return;
          if (selected) {
            // Clicking the already-selected slot clears the selection.
            onChange("");
            return;
          }
          onChange(iso);
          setSelectedSlot(s);
        }}
        style={style}
        className={cn(
          "flex h-[27px] w-full min-w-0 items-center gap-1.5 whitespace-nowrap rounded-[7px] px-2 text-[11px] transition-colors",
          selectable ? "cursor-pointer" : "cursor-not-allowed",
        )}
        aria-pressed={selected}
      >
        <Icon className="h-3 w-3 shrink-0" style={{ color: iconColor }} />
        <span className="min-w-0 truncate">{label}</span>
      </button>
    );
  };

  return (
    <div>
      {/* Selected-slot summary pill */}
      <div className="mb-[18px] flex items-center justify-end">
        <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3.5 py-[7px]">
          <span className="h-2 w-2 rounded-full bg-foreground" />
          <span className="text-[13px] font-medium text-foreground/90">
            {selectedSummary}
          </span>
        </div>
      </div>

      {/* Month nav */}
      <div className="mb-[18px] flex items-center justify-between">
        <button
          type="button"
          onClick={goPrev}
          className="flex h-9 w-9 items-center justify-center rounded-full bg-white/5 text-muted-foreground transition-colors hover:bg-white/10 hover:text-foreground"
          aria-label="Previous month"
        >
          <ChevronLeft className="h-[17px] w-[17px]" />
        </button>
        <div className="text-base font-semibold capitalize tracking-[0.2px] text-foreground/90">
          {monthLabel}
        </div>
        <button
          type="button"
          onClick={goNext}
          className="flex h-9 w-9 items-center justify-center rounded-full bg-white/5 text-muted-foreground transition-colors hover:bg-white/10 hover:text-foreground"
          aria-label="Next month"
        >
          <ChevronRight className="h-[17px] w-[17px]" />
        </button>
      </div>

      {/* Weekday header */}
      <div className="mb-2.5 grid grid-cols-7 gap-2">
        {weekdays.map((w) => (
          <div
            key={w}
            className="pl-0.5 text-left font-mono text-[10.5px] font-semibold uppercase tracking-[1.5px] text-muted-foreground"
          >
            {w}
          </div>
        ))}
      </div>

      {/* Split-cell grid */}
      <div className="grid grid-cols-7 gap-2">
        {cells.map((c) => {
          const isPast = c.iso < today;
          const dimmed = isPast || !c.inMonth;

          if (dimmed) {
            return (
              <div
                key={c.iso + (c.inMonth ? "" : "-out")}
                className="min-h-[100px] rounded-xl border border-dashed border-white/5 p-2.5"
              >
                <span className="font-mono text-[13px] text-muted-foreground/40 line-through">
                  {c.day}
                </span>
              </div>
            );
          }

          const isToday = c.iso === today;
          return (
            <div
              key={c.iso}
              className="flex min-h-[100px] flex-col gap-[7px] rounded-xl border border-white/[0.06] bg-white/[0.02] p-2.5"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-sm font-semibold text-foreground/90">
                  {c.day}
                </span>
                {isToday && (
                  <span
                    className="rounded-[5px] border px-[5px] py-px font-mono text-[9px] font-semibold uppercase tracking-[0.5px]"
                    style={{
                      color: COLOR.freeText,
                      borderColor: COLOR.freeBorder,
                    }}
                  >
                    {t("today")}
                  </span>
                )}
              </div>
              <div className="flex flex-col gap-[5px]">
                {renderSegment(c.iso, "am", false)}
                {renderSegment(c.iso, "pm", false)}
              </div>
            </div>
          );
        })}
      </div>

      {/* Legend */}
      <div className="mt-[18px] flex flex-wrap items-center gap-[18px] border-t border-white/[0.06] pt-4">
        <Swatch bg={COLOR.freeBg} border={COLOR.freeBorder} label={t("legend.free")} />
        <Swatch
          bg={COLOR.bookedBg}
          border={COLOR.bookedBorder}
          label={t("legend.booked")}
        />
        <Swatch bg={COLOR.selBg} border={COLOR.selBg} label={t("legend.selected")} />
        <span className="ml-auto font-mono text-[11px] text-muted-foreground">
          {t("legend.hours")}
        </span>
      </div>
    </div>
  );
}

function Swatch({
  bg,
  border,
  label,
  dashed,
}: {
  bg: string;
  border: string;
  label: string;
  dashed?: boolean;
}) {
  return (
    <span className="inline-flex items-center gap-[7px] text-xs text-muted-foreground">
      <span
        className="h-3.5 w-3.5 rounded"
        style={{ background: bg, border: `${dashed ? "1px dashed" : "1px solid"} ${border}` }}
      />
      {label}
    </span>
  );
}
