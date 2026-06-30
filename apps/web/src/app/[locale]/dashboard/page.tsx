"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Calendar,
  CheckCheck,
  ChevronDown,
  ChevronRight,
  MapPin,
  Plus,
  TrendingUp,
  UserPlus,
  Users,
  UtensilsCrossed,
  type LucideIcon,
} from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { Card } from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useEvents } from "@/lib/hooks/use-events";
import { useLocations } from "@/lib/hooks/use-locations";
import { customers } from "@/lib/dashboard-data";
import type { EventEntity, EventStatus } from "@/lib/api/events";
import { cn } from "@/lib/utils";

/* ---- accent palettes (from the Ventry Overview design) ---- */
const GREEN = {
  text: "#9FC9B2",
  dot: "#6FA587",
  bg: "rgba(111,165,135,.12)",
  border: "rgba(111,165,135,.28)",
};
const AMBER = {
  text: "#E0BE86",
  dot: "#D6A45C",
  bg: "rgba(214,164,92,.12)",
  border: "rgba(214,164,92,.3)",
};
const RED = {
  text: "#D9A0A0",
  dot: "#C77E7E",
  bg: "rgba(199,126,126,.12)",
  border: "rgba(199,126,126,.3)",
};

const STATUS_PALETTE: Record<EventStatus, typeof GREEN> = {
  scheduled: GREEN,
  ongoing: GREEN,
  completed: AMBER,
  cancelled: RED,
};

/* ---- sample data for sections without an API source ---- */
const ACTIVITY: { icon: LucideIcon; action: string; detail: string; time: string }[] = [
  { icon: Plus, action: "New booking", detail: "— Registon Charity Gala evening slot", time: "2 hours ago" },
  { icon: UserPlus, action: "Customer added", detail: "— Aziza Karimova", time: "5 hours ago" },
  { icon: MapPin, action: "Location updated", detail: "— Studio Loft capacity → 140", time: "Yesterday" },
  { icon: CheckCheck, action: "Booking confirmed", detail: "— Tashkent Tech Summit", time: "Yesterday" },
  { icon: UtensilsCrossed, action: "Menu changed", detail: "— Gala Dinner → 6 courses", time: "2 days ago" },
];

const SAMPLE_EVENTS = [
  { day: "09", mon: "JUL", title: "Registon Charity Gala", venue: "Registon View Banquet", guests: 450, status: "scheduled" as EventStatus },
  { day: "22", mon: "JUN", title: "Tashkent Tech Summit", venue: "Grand Mirzo Hall", guests: 280, status: "ongoing" as EventStatus },
  { day: "28", mon: "JUN", title: "Karimova Wedding", venue: "Spreelounge Terrace", guests: 160, status: "completed" as EventStatus },
  { day: "04", mon: "JUL", title: "Q3 Partner Dinner", venue: "Studio Loft", guests: 90, status: "scheduled" as EventStatus },
];

const RANGE_KEYS = ["7d", "14d", "30d", "6m", "1y"] as const;
type RangeKey = (typeof RANGE_KEYS)[number];

type UpcomingEvent = {
  key: string;
  day: string;
  mon: string;
  title: string;
  venue: string;
  guests: number;
  status: EventStatus;
};

function toUpcoming(e: EventEntity): UpcomingEvent {
  const d = new Date(e.eventDate);
  return {
    key: e.documentId,
    day: String(d.getDate()).padStart(2, "0"),
    mon: d.toLocaleString("en-US", { month: "short" }).toUpperCase(),
    title: e.name,
    venue: e.location?.name ?? "—",
    guests: e.guests,
    status: e.status,
  };
}

export default function DashboardOverviewPage() {
  const t = useTranslations("dashboard.overview");
  const tStats = useTranslations("dashboard.overview.stats");
  const tStatus = useTranslations("dashboard.overview.events.status");
  const locale = useLocale();

  const [range, setRange] = useState<RangeKey>("30d");

  const { data: eventsData } = useEvents();
  const { data: locationsData } = useLocations();

  const events = eventsData?.data ?? [];
  const locations = locationsData?.data ?? [];

  const now = Date.now();
  const upcomingFromApi = events
    .filter((e) => new Date(e.eventDate).getTime() >= now && e.status !== "cancelled")
    .sort((a, b) => new Date(a.eventDate).getTime() - new Date(b.eventDate).getTime())
    .slice(0, 4)
    .map(toUpcoming);

  const upcoming: UpcomingEvent[] =
    upcomingFromApi.length > 0
      ? upcomingFromApi
      : SAMPLE_EVENTS.map((s, i) => ({ ...s, key: `sample-${i}` }));

  const totalBookings = locations.reduce((sum, l) => sum + (l.bookings ?? 0), 0);

  const stats = [
    {
      key: "upcomingEvents",
      label: tStats("upcomingEvents"),
      value: events.filter((e) => e.status === "scheduled").length || 4,
      icon: Calendar,
      delta: "+2",
      deltaNote: t("trends.vsLastMonth"),
    },
    {
      key: "customers",
      label: tStats("customers"),
      value: customers.length || 5,
      icon: Users,
      delta: "+3",
      deltaNote: t("trends.thisMonth"),
    },
    {
      key: "totalBookings",
      label: tStats("totalBookings"),
      value: totalBookings || 75,
      icon: TrendingUp,
      delta: "+12%",
      deltaNote: t("trends.vsLastMonth"),
    },
  ];

  return (
    <div className="mx-auto w-full max-w-[1640px] space-y-4">
      {/* PAGE HEADER */}
      <div className="mb-2 flex flex-wrap items-start justify-between gap-5">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">{t("title")}</h1>
          <p className="mt-1.5 text-[15px] text-muted-foreground">{t("subtitle")}</p>
        </div>
        <div className="flex items-center gap-2.5">
          <DropdownMenu>
            <DropdownMenuTrigger className="flex items-center gap-2 rounded-xl border bg-card px-4 py-2.5 text-[13.5px] text-muted-foreground shadow-sm outline-none transition-colors hover:text-foreground data-[state=open]:text-foreground">
              <Calendar className="h-[15px] w-[15px]" />
              {t(`header.ranges.${range}`)}
              <ChevronDown className="h-3.5 w-3.5" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="min-w-[160px]">
              {RANGE_KEYS.map((key) => (
                <DropdownMenuItem
                  key={key}
                  onSelect={() => setRange(key)}
                  className={cn(range === key && "font-semibold text-foreground")}
                >
                  {t(`header.ranges.${key}`)}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
          <Link
            href={`/${locale}/dashboard/events/new`}
            className="flex items-center gap-2 rounded-xl bg-primary px-[18px] py-[11px] text-sm font-bold text-primary-foreground transition-opacity hover:opacity-90"
          >
            <Plus className="h-4 w-4" strokeWidth={2.4} />
            {t("header.newEvent")}
          </Link>
        </div>
      </div>

      {/* STAT ROW */}
      <div className="grid grid-cols-[repeat(auto-fit,minmax(212px,1fr))] gap-4">
        {stats.map((s) => {
          const Icon = s.icon;
          return (
            <Card key={s.key} className="rounded-2xl p-5 shadow-none">
              <div className="flex items-start justify-between">
                <div className="text-[13.5px] text-muted-foreground">{s.label}</div>
                <Icon className="h-[18px] w-[18px] text-muted-foreground/60" />
              </div>
              <div className="mt-3 font-mono text-[34px] font-semibold leading-none">
                {s.value}
              </div>
              <div
                className="mt-3 flex items-center gap-1.5 text-[12.5px] font-semibold"
                style={{ color: GREEN.text }}
              >
                <ArrowUpRight className="h-3 w-3" strokeWidth={2.4} />
                {s.delta}
                <span className="font-normal text-muted-foreground">{s.deltaNote}</span>
              </div>
            </Card>
          );
        })}
      </div>

      {/* ROW: EVENTS + ACTIVITY */}
      <div className="flex flex-wrap gap-4">
        {/* UPCOMING EVENTS */}
        <Card className="min-w-0 flex-[2_1_460px] rounded-2xl px-6 pb-3 pt-0 shadow-none">
          <div className="flex items-center justify-between py-4">
            <div className="text-[15px] font-semibold">{t("events.title")}</div>
            <Link
              href={`/${locale}/dashboard/events`}
              className="flex items-center gap-1 text-[13px] text-muted-foreground transition-colors hover:text-foreground"
            >
              {t("events.viewAll")}
              <ChevronRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          {upcoming.length === 0 ? (
            <div className="border-t py-8 text-center text-sm text-muted-foreground">
              {t("events.empty")}
            </div>
          ) : (
            upcoming.map((e) => {
              const pal = STATUS_PALETTE[e.status];
              return (
                <div
                  key={e.key}
                  className="flex items-center gap-4 border-t py-3.5"
                >
                  <div className="flex h-[52px] w-[52px] shrink-0 flex-col items-center justify-center rounded-xl border bg-secondary/40">
                    <span className="font-mono text-[18px] font-semibold leading-none">
                      {e.day}
                    </span>
                    <span className="mt-1 font-mono text-[10px] tracking-widest text-muted-foreground">
                      {e.mon}
                    </span>
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="text-[15.5px] font-semibold">{e.title}</div>
                    <div className="mt-1 flex items-center gap-1.5 text-[13px] text-muted-foreground">
                      <MapPin className="h-[13px] w-[13px]" />
                      {e.venue}
                    </div>
                  </div>
                  <div className="flex shrink-0 items-center gap-1.5 text-[13px] text-muted-foreground">
                    <Users className="h-3.5 w-3.5" />
                    {e.guests}
                  </div>
                  <div
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-1.5 text-[12.5px] font-semibold"
                    style={{ color: pal.text, background: pal.bg, borderColor: pal.border }}
                  >
                    <span
                      className="h-[7px] w-[7px] rounded-full"
                      style={{ background: pal.dot }}
                    />
                    {tStatus(e.status)}
                  </div>
                </div>
              );
            })
          )}
        </Card>

        {/* RECENT ACTIVITY */}
        <Card className="min-w-0 flex-[1_1_300px] rounded-2xl p-6 shadow-none">
          <div className="mb-[18px] text-[15px] font-semibold">{t("activity.title")}</div>
          <div className="flex flex-col">
            {ACTIVITY.map((a, i) => {
              const Icon = a.icon;
              const last = i === ACTIVITY.length - 1;
              return (
                <div key={i} className="flex gap-3.5">
                  <div className="flex shrink-0 flex-col items-center">
                    <span className="flex h-[30px] w-[30px] items-center justify-center rounded-lg border bg-secondary/40 text-muted-foreground">
                      <Icon className="h-[14px] w-[14px]" strokeWidth={1.9} />
                    </span>
                    {!last && <span className="my-1 min-h-[14px] w-[1.5px] flex-1 bg-border" />}
                  </div>
                  <div className="pb-4">
                    <div className="text-[13.5px] leading-snug text-foreground/85">
                      <strong className="font-semibold text-foreground">{a.action}</strong>{" "}
                      {a.detail}
                    </div>
                    <div className="mt-1 font-mono text-[11.5px] text-muted-foreground">
                      {a.time}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </Card>
      </div>
    </div>
  );
}
