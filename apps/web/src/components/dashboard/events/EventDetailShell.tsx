"use client";

import { ArrowLeft, Calendar, Clock, Tag } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useRouter } from "next/navigation";
import { Card } from "@/components/ui/card";
import { useEvent } from "@/lib/hooks/use-events";
import { statusDot } from "@/lib/event-summary";
import { occasionCover } from "@/lib/event-cover";

type Props = {
  id: string;
  children: React.ReactNode;
};

export function EventDetailShell({ id, children }: Props) {
  const locale = useLocale();
  const router = useRouter();
  const tCommon = useTranslations("common");
  const t = useTranslations("dashboard.events");
  const { data, isLoading, isError, error } = useEvent(id);
  const event = data?.data;

  if (isLoading) {
    return <Card className="p-6 text-muted-foreground">Loading…</Card>;
  }

  if (isError) {
    return (
      <Card className="p-6 text-destructive">
        {error instanceof Error ? error.message : "Failed to load event"}
      </Card>
    );
  }

  if (!event) return null;

  const coverUrl = occasionCover(event.occasion);
  const dot = statusDot[event.status];

  return (
    <div>
      <button
        type="button"
        onClick={() => router.push(`/${locale}/dashboard/events`)}
        className="mb-4 flex w-fit items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft className="h-4 w-4" />
        {tCommon("back")}
      </button>

      <div
        className="relative mb-[18px] h-[296px] overflow-hidden rounded-[18px]"
        style={{
          backgroundImage: `url(${coverUrl})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-black/25 to-black/[0.88]" />

        <div className="absolute right-[18px] top-[18px] flex items-center gap-2 rounded-full border border-white/[0.12] bg-black/50 px-[14px] py-[7px] backdrop-blur-md">
          <span
            className="h-2 w-2 rounded-full"
            style={{ background: dot, boxShadow: `0 0 8px ${dot}` }}
          />
          <span className="text-[13px] font-semibold text-zinc-200">
            {t(`status.${event.status}`)}
          </span>
        </div>

        <div className="absolute bottom-[26px] left-[30px] right-[30px]">
          <div className="mb-[10px] font-mono text-xs uppercase tracking-[1.5px] text-white/60">
            {t("detail.eventNo", { id: event.id })}
          </div>
          <h1 className="text-[44px] font-bold leading-none tracking-[-1.2px] text-white">
            {event.name}
          </h1>
          <div className="mt-[14px] flex flex-wrap gap-x-[22px] gap-y-2 text-sm text-white/[0.78]">
            <span className="inline-flex items-center gap-[7px]">
              <Calendar className="h-[15px] w-[15px]" />
              {event.eventDate}
            </span>
            {event.timeSlot && (
              <span className="inline-flex items-center gap-[7px]">
                <Clock className="h-[15px] w-[15px]" />
                {t(`timeSlot.${event.timeSlot}`)}
              </span>
            )}
            {event.occasion && (
              <span className="inline-flex items-center gap-[7px]">
                <Tag className="h-[15px] w-[15px]" />
                {t(`occasions.${event.occasion}`)}
              </span>
            )}
          </div>
        </div>
      </div>

      {children}
    </div>
  );
}
