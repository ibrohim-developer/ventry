"use client";

import { useMemo, useState, type ReactNode } from "react";
import { useLocale, useTranslations } from "next-intl";
import {
  Check,
  Moon,
  StickyNote,
  Sun,
  Users,
  Wrench,
  X,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import { Drawer } from "@/components/ui/drawer";
import { cn } from "@/lib/utils";
import { money } from "@/lib/currency";
import {
  bookingRequests,
  type BookingRequestRow,
  type BookingRequestStatus,
} from "@/lib/dashboard-data";

const ALL = "all";
type Filter = typeof ALL | BookingRequestStatus;

const TAB_ORDER: Filter[] = [ALL, "new", "confirmed", "declined"];

const STATUS_STYLES: Record<
  BookingRequestStatus,
  { dot: string; badge: string }
> = {
  new: {
    dot: "bg-emerald-500",
    badge:
      "border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300",
  },
  reviewing: {
    dot: "bg-amber-500",
    badge:
      "border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-300",
  },
  quoted: {
    dot: "bg-blue-500",
    badge:
      "border-blue-500/30 bg-blue-500/10 text-blue-700 dark:text-blue-300",
  },
  confirmed: {
    dot: "bg-emerald-500",
    badge:
      "border-emerald-500/40 bg-emerald-500/15 text-emerald-700 dark:text-emerald-200",
  },
  declined: {
    dot: "bg-rose-500",
    badge: "border-rose-500/30 bg-rose-500/10 text-rose-700 dark:text-rose-300",
  },
};

export default function RequestsPage() {
  const t = useTranslations("dashboard.requests");
  const locale = useLocale();
  const [filter, setFilter] = useState<Filter>(ALL);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const { longDate, shortDate, dateTime, relative } = useMemo(() => {
    const shortFmt = new Intl.DateTimeFormat(locale, {
      day: "numeric",
      month: "short",
    });
    const timeFmt = new Intl.DateTimeFormat(locale, {
      hour: "2-digit",
      minute: "2-digit",
    });
    const rel = new Intl.RelativeTimeFormat(locale, { numeric: "auto" });
    const ddmmyyyy = (d: Date) => {
      const dd = String(d.getDate()).padStart(2, "0");
      const mm = String(d.getMonth() + 1).padStart(2, "0");
      return `${dd}.${mm}.${d.getFullYear()}`;
    };
    return {
      longDate: (iso: string) => ddmmyyyy(new Date(iso)),
      shortDate: (iso: string) => shortFmt.format(new Date(iso)),
      dateTime: (iso: string) => {
        const d = new Date(iso);
        return `${ddmmyyyy(d)} ${timeFmt.format(d)}`;
      },
      relative: (ago: BookingRequestRow["ago"]) =>
        rel.format(-ago.value, ago.unit),
    };
  }, [locale]);

  const counts = useMemo(() => {
    const c: Record<Filter, number> = {
      all: bookingRequests.length,
      new: 0,
      reviewing: 0,
      quoted: 0,
      confirmed: 0,
      declined: 0,
    };
    for (const r of bookingRequests) c[r.status] += 1;
    return c;
  }, []);

  const visible = useMemo(
    () =>
      filter === ALL
        ? bookingRequests
        : bookingRequests.filter((r) => r.status === filter),
    [filter],
  );

  const selected =
    bookingRequests.find((r) => r.id === selectedId) ?? null;

  function onSelectFilter(next: Filter) {
    setFilter(next);
    const list =
      next === ALL
        ? bookingRequests
        : bookingRequests.filter((r) => r.status === next);
    if (!list.some((r) => r.id === selectedId)) {
      setSelectedId(null);
    }
  }

  return (
    <div>
      <div className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">
            {t("title")}
          </h1>
          <p className="text-sm text-muted-foreground">{t("description")}</p>
        </div>
      </div>

      {/* Filter tabs */}
      <div className="mb-4 flex items-center gap-1 overflow-x-auto overflow-y-hidden border-b [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {TAB_ORDER.map((key) => {
          const active = filter === key;
          return (
            <button
              key={key}
              type="button"
              onClick={() => onSelectFilter(key)}
              className={cn(
                "-mb-px flex shrink-0 items-center gap-2 border-b-2 px-3.5 py-2.5 text-sm font-semibold transition-colors",
                active
                  ? "border-foreground text-foreground"
                  : "border-transparent text-muted-foreground hover:text-foreground",
              )}
            >
              {t(`tabs.${key}`)}
              <span
                className={cn(
                  "rounded-md px-1.5 font-mono text-[11px] font-semibold tabular-nums",
                  active
                    ? "bg-foreground text-background"
                    : "bg-muted text-muted-foreground",
                )}
              >
                {counts[key]}
              </span>
            </button>
          );
        })}
      </div>

      {/* List */}
      <div className="flex flex-col gap-3">
        {visible.length === 0 ? (
          <Card className="p-12 text-center text-sm text-muted-foreground">
            {t("empty")}
          </Card>
        ) : (
          visible.map((r) => {
            const st = STATUS_STYLES[r.status];
            const isSelected = r.id === selectedId;
            const SlotIcon = r.slot === "morning" ? Sun : Moon;
            return (
              <button
                key={r.id}
                type="button"
                onClick={() => setSelectedId(r.id)}
                className={cn(
                  "w-full rounded-xl border p-4 text-left transition-colors",
                  isSelected
                    ? "border-foreground/30 bg-muted/50"
                    : "border-border bg-card hover:bg-muted/30",
                )}
              >
                <div className="flex items-center gap-3.5">
                  <div
                    className={cn(
                      "flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-sm font-bold",
                      r.status === "declined"
                        ? "bg-rose-500/10 text-rose-600 dark:text-rose-300"
                        : "bg-muted text-foreground",
                    )}
                  >
                    {r.initials}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <span className="truncate font-semibold">{r.name}</span>
                      <span
                        className={cn(
                          "inline-flex shrink-0 items-center gap-1.5 rounded-full border px-2 py-0.5 text-[11px] font-semibold",
                          st.badge,
                        )}
                      >
                        <span
                          className={cn("h-1.5 w-1.5 rounded-full", st.dot)}
                        />
                        {t(`status.${r.status}`)}
                      </span>
                    </div>
                    <div className="mt-0.5 truncate text-sm text-muted-foreground">
                      {r.occasion}
                    </div>
                  </div>
                  <div className="shrink-0 text-right">
                    <div className="font-mono text-sm">{shortDate(r.date)}</div>
                    <div className="mt-0.5 text-xs text-muted-foreground">
                      {relative(r.ago)}
                    </div>
                  </div>
                </div>
                <div className="mt-3 flex flex-wrap gap-2 border-t border-border pt-3">
                  <Chip>
                    <SlotIcon className="h-3.5 w-3.5" />
                    {t(`slot.${r.slot}`)}
                  </Chip>
                  <Chip>
                    <Users className="h-3.5 w-3.5" />
                    {t("guestsCount", { count: r.guests })}
                  </Chip>
                  <Chip>
                    <Wrench className="h-3.5 w-3.5" />
                    {r.tech}
                  </Chip>
                </div>
              </button>
            );
          })
        )}
      </div>

      {/* Detail drawer */}
      <Drawer
        open={!!selected}
        onOpenChange={(open) => {
          if (!open) setSelectedId(null);
        }}
        ariaLabel={selected?.name}
      >
        {selected && (
          <RequestDetail
            request={selected}
            t={t}
            locale={locale}
            longDate={longDate}
            dateTime={dateTime}
            onClose={() => setSelectedId(null)}
          />
        )}
      </Drawer>
    </div>
  );
}

function Chip({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-lg border border-border bg-muted/40 px-2.5 py-1 text-xs text-muted-foreground",
        className,
      )}
    >
      {children}
    </span>
  );
}

function RequestDetail({
  request: r,
  t,
  locale,
  longDate,
  dateTime,
  onClose,
}: {
  request: BookingRequestRow;
  t: ReturnType<typeof useTranslations>;
  locale: string;
  longDate: (iso: string) => string;
  dateTime: (iso: string) => string;
  onClose: () => void;
}) {
  const st = STATUS_STYLES[r.status];
  const [declineOpen, setDeclineOpen] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);

  return (
    <>
      {/* Close bar */}
      <div className="flex shrink-0 items-center justify-end border-b border-border px-3 py-2">
        <button
          type="button"
          onClick={onClose}
          aria-label={t("close")}
          className="flex h-8 w-8 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      {/* Scrollable body */}
      <div className="flex-1 overflow-y-auto px-5 pb-5 pt-1">
        {/* Header */}
        <div className="flex items-start gap-3.5 py-4">
          <div
            className={cn(
              "flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-base font-bold",
              r.status === "declined"
                ? "bg-rose-500/10 text-rose-600 dark:text-rose-300"
                : "bg-muted text-foreground",
            )}
          >
            {r.initials}
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-lg font-bold tracking-tight">{r.name}</span>
              <span
                className={cn(
                  "inline-flex shrink-0 items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-semibold",
                  st.badge,
                )}
              >
                <span className={cn("h-1.5 w-1.5 rounded-full", st.dot)} />
                {t(`status.${r.status}`)}
              </span>
            </div>
            <div className="mt-0.5 text-sm text-muted-foreground">
              {r.occasion}
            </div>
          </div>
        </div>

        {/* Sections */}
        <div className="space-y-3">
          <Section title={t("sections.contact")}>
            <Row label={t("fields.phone")} value={r.phone} />
            <Row label={t("fields.date")} value={longDate(r.date)} />
            <Row
              label={t("fields.slot")}
              value={`${t(`slot.${r.slot}`)} · ${r.slotTime}`}
            />
            <Row
              label={t("fields.submitted")}
              value={dateTime(r.submittedAt)}
              valueClassName="font-normal text-muted-foreground"
            />
          </Section>

          <Section title={t("sections.event")}>
            <Row label={t("fields.guests")} value={String(r.guests)} />
            <Row label={t("fields.menu")} value={r.menu} />
            <Row label={t("fields.tech")} value={r.tech} />
          </Section>

          <Section title={t("sections.payment")}>
            <Row
              label={t("fields.total")}
              value={money(r.total, locale)}
              valueClassName="text-amber-600 dark:text-amber-300"
            />
          </Section>

          {/* Guest message */}
          <div className="rounded-xl border border-border bg-muted/30 p-4">
            <div className="mb-2 flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
              <StickyNote className="h-3.5 w-3.5" />
              {t("guestMessage")}
            </div>
            <p className="text-sm leading-relaxed text-foreground/90">
              {r.note}
            </p>
          </div>
        </div>
      </div>

      {/* Footer actions */}
      <div className="shrink-0 border-t border-border p-5">
        {r.status === "confirmed" ? (
          <div className="flex items-center gap-3 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-700 dark:text-emerald-200">
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-500/25">
              <Check className="h-3.5 w-3.5" />
            </span>
            {t("banners.confirmed")}
          </div>
        ) : r.status === "declined" ? (
          <div className="flex items-center gap-3 rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-sm text-rose-700 dark:text-rose-300">
            <X className="h-4 w-4 shrink-0" />
            {t("banners.declined")}
          </div>
        ) : (
          <div className="flex gap-2.5">
            <Button
              variant="outline"
              className="border-rose-500/30 text-rose-600 hover:bg-rose-500/10 hover:text-rose-600 dark:text-rose-300"
              onClick={() => setDeclineOpen(true)}
            >
              <X />
              {t("actions.decline")}
            </Button>
            <Button className="flex-1" onClick={() => setConfirmOpen(true)}>
              <Check />
              {t("actions.confirm")}
            </Button>
          </div>
        )}
      </div>

      <ConfirmDialog
        open={declineOpen}
        onOpenChange={setDeclineOpen}
        title={t("declineDialog.title", { name: r.name })}
        description={t("declineDialog.description")}
        confirmLabel={t("declineDialog.confirm")}
        cancelLabel={t("declineDialog.cancel")}
        confirmVariant="destructive"
        onConfirm={() => setDeclineOpen(false)}
      />

      <ConfirmDialog
        open={confirmOpen}
        onOpenChange={setConfirmOpen}
        title={t("confirmDialog.title", { name: r.name })}
        description={t("confirmDialog.description", { name: r.name })}
        confirmLabel={t("confirmDialog.confirm")}
        cancelLabel={t("confirmDialog.cancel")}
        confirmVariant="default"
        onConfirm={() => setConfirmOpen(false)}
      />
    </>
  );
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="overflow-hidden rounded-xl border border-border bg-card">
      <div className="border-b border-border px-4 py-2.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
        {title}
      </div>
      <div className="px-4">{children}</div>
    </div>
  );
}

function Row({
  label,
  value,
  valueClassName,
}: {
  label: string;
  value: string;
  valueClassName?: string;
}) {
  return (
    <div className="flex items-center justify-between gap-4 border-b border-border py-3 last:border-0">
      <span className="shrink-0 text-sm text-muted-foreground">{label}</span>
      <span
        className={cn("text-right text-sm font-semibold", valueClassName)}
      >
        {value}
      </span>
    </div>
  );
}
