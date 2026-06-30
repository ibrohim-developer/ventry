"use client";

import { use, useEffect, useMemo, useState } from "react";
import { useTranslations } from "next-intl";
import {
  AvailabilityCalendar,
  type SlotId,
} from "@/components/dashboard/events/AvailabilityCalendar";
import { EditorPanel } from "@/components/dashboard/events/EditorPanel";
import { GuestsStepper } from "@/components/dashboard/events/GuestsStepper";
import { Card } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { useEvent, useEvents, useUpdateEvent } from "@/lib/hooks/use-events";

export default function EditEventDatePage({
  params,
}: {
  params: Promise<{ id: string; locale: string }>;
}) {
  const { id } = use(params);
  const t = useTranslations("dashboard.events.new.step1");
  const tEdit = useTranslations("dashboard.events.edit");

  const { data: eventData } = useEvent(id);
  const { data: eventsData } = useEvents();
  const updateMutation = useUpdateEvent();

  const event = eventData?.data;

  const [draftDate, setDraftDate] = useState("");
  const [draftSlot, setDraftSlot] = useState<SlotId>("pm");
  const [draftGuests, setDraftGuests] = useState(0);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (event) {
      setDraftDate(event.eventDate);
      setDraftSlot(event.timeSlot ?? "pm");
      setDraftGuests(event.guests);
    }
  }, [event]);

  const disabledDates = useMemo(() => {
    const set = new Set<string>();
    if (!event?.location?.id) return set;
    const others = eventsData?.data ?? [];
    for (const e of others) {
      if (
        e.location?.id === event.location.id &&
        e.documentId !== event.documentId &&
        e.eventDate
      ) {
        set.add(e.eventDate);
      }
    }
    return set;
  }, [event, eventsData]);

  if (!event) return null;

  const dirty =
    draftDate !== event.eventDate ||
    draftSlot !== (event.timeSlot ?? "pm") ||
    draftGuests !== event.guests;

  const handleCancel = () => {
    setDraftDate(event.eventDate);
    setDraftSlot(event.timeSlot ?? "pm");
    setDraftGuests(event.guests);
    setError(null);
  };

  const handleSave = async () => {
    setError(null);
    setSaved(false);
    try {
      await updateMutation.mutateAsync({
        documentId: event.documentId,
        input: { eventDate: draftDate, timeSlot: draftSlot, guests: draftGuests },
      });
      setSaved(true);
    } catch (e) {
      setError(e instanceof Error ? e.message : tEdit("saveFailed"));
    }
  };

  return (
    <EditorPanel
      title={tEdit("date.title")}
      description={tEdit("date.description")}
      saving={updateMutation.isPending}
      dirty={dirty}
      saved={saved}
      onCancel={handleCancel}
      onSave={handleSave}
      error={error}
    >
      <Card className="p-6">
        <Label className="mb-2 block">{t("date.title")}</Label>
        <AvailabilityCalendar
          value={draftDate}
          onChange={setDraftDate}
          slot={draftSlot}
          onSlotChange={setDraftSlot}
          disabledDates={disabledDates}
        />
      </Card>

      <Card className="p-6">
        <Label className="mb-2 block">{t("guests.title")}</Label>
        <GuestsStepper value={draftGuests} onChange={setDraftGuests} />
      </Card>
    </EditorPanel>
  );
}
