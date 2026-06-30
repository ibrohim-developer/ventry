"use client";

import { useMemo } from "react";
import { useTranslations } from "next-intl";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { EventOccasion } from "@/lib/api/events";
import { useEvents } from "@/lib/hooks/use-events";
import { AvailabilityCalendar } from "../AvailabilityCalendar";
import { GuestsStepper } from "../GuestsStepper";
import { OccasionPicker } from "../OccasionPicker";
import type { WizardState, WizardUpdate } from "../wizard-state";

type Props = {
  state: WizardState;
  update: WizardUpdate;
  errors: Partial<Record<keyof WizardState, string>>;
};

export function Step1Basics({ state, update, errors }: Props) {
  const t = useTranslations("dashboard.events.new");
  const eventsQuery = useEvents();

  const bookedDates = useMemo(() => {
    const events = eventsQuery.data?.data ?? [];
    const set = new Set<string>();
    if (!state.locationId) return set;
    for (const e of events) {
      if (e.location?.id != null && String(e.location.id) === state.locationId) {
        if (e.eventDate) set.add(e.eventDate);
      }
    }
    return set;
  }, [eventsQuery.data, state.locationId]);

  return (
    <div className="space-y-6">
      <SectionCard
        index={1}
        title={t("step1.name.title")}
        description={t("step1.name.description")}
      >
        <Label htmlFor="event-name" className="sr-only">
          {t("step1.name.label")}
        </Label>
        <Input
          id="event-name"
          value={state.name}
          onChange={(e) => update({ name: e.target.value })}
          placeholder={t("step1.name.placeholder")}
        />
        {errors.name && (
          <p className="mt-2 text-xs text-destructive">{errors.name}</p>
        )}
      </SectionCard>

      <SectionCard
        index={2}
        title={t("step1.occasion.title")}
        description={t("step1.occasion.description")}
      >
        <OccasionPicker
          value={state.occasion}
          onChange={(v: EventOccasion) => update({ occasion: v })}
        />
      </SectionCard>

      <SectionCard
        index={3}
        title={t("step1.date.title")}
        description={t("step1.date.description")}
      >
        <AvailabilityCalendar
          value={state.eventDate}
          onChange={(iso) => update({ eventDate: iso })}
          slot={state.timeSlot}
          onSlotChange={(s) => update({ timeSlot: s })}
          disabledDates={bookedDates}
        />
        {errors.eventDate && (
          <p className="mt-2 text-xs text-destructive">{errors.eventDate}</p>
        )}
      </SectionCard>

      <SectionCard
        index={4}
        title={t("step1.guests.title")}
        description={t("step1.guests.description")}
      >
        <GuestsStepper
          value={state.guests}
          onChange={(v) => update({ guests: v })}
          min={0}
        />
      </SectionCard>
    </div>
  );
}

function SectionCard({
  index,
  title,
  description,
  children,
}: {
  index: number;
  title: string;
  description?: string;
  children: React.ReactNode;
}) {
  return (
    <Card className="p-6">
      <div className="mb-4 flex items-center gap-3">
        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-muted text-xs font-semibold text-muted-foreground">
          {index}
        </span>
        <div>
          <h3 className="text-base font-semibold">{title}</h3>
          {description && (
            <p className="text-sm text-muted-foreground">{description}</p>
          )}
        </div>
      </div>
      {children}
    </Card>
  );
}
