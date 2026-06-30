"use client";

import { use, useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { Card } from "@/components/ui/card";
import { EditorPanel } from "@/components/dashboard/events/EditorPanel";
import { TechPicker } from "@/components/dashboard/events/TechPicker";
import type { TechSelection } from "@/lib/api/events";
import { useEvent, useUpdateEvent } from "@/lib/hooks/use-events";

function selectionsEqual(a: TechSelection[], b: TechSelection[]) {
  if (a.length !== b.length) return false;
  const sortedA = [...a].sort((x, y) => x.techItemId - y.techItemId);
  const sortedB = [...b].sort((x, y) => x.techItemId - y.techItemId);
  return sortedA.every(
    (s, i) =>
      s.techItemId === sortedB[i].techItemId &&
      s.quantity === sortedB[i].quantity,
  );
}

export default function EditEventTechPage({
  params,
}: {
  params: Promise<{ id: string; locale: string }>;
}) {
  const { id } = use(params);
  const tEdit = useTranslations("dashboard.events.edit");

  const { data: eventData } = useEvent(id);
  const updateMutation = useUpdateEvent();

  const event = eventData?.data;

  const [draft, setDraft] = useState<TechSelection[]>([]);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (event) {
      setDraft(event.techSelections ?? []);
    }
  }, [event]);

  if (!event) return null;

  if (!event.location?.id) {
    return (
      <Card className="p-6 text-sm text-muted-foreground">
        This event has no location assigned, so no tech can be selected.
      </Card>
    );
  }

  const dirty = !selectionsEqual(draft, event.techSelections ?? []);

  const handleCancel = () => {
    setDraft(event.techSelections ?? []);
    setError(null);
  };

  const handleSave = async () => {
    setError(null);
    setSaved(false);
    try {
      await updateMutation.mutateAsync({
        documentId: event.documentId,
        input: { techSelections: draft },
      });
      setSaved(true);
    } catch (e) {
      setError(e instanceof Error ? e.message : tEdit("saveFailed"));
    }
  };

  return (
    <EditorPanel
      title={tEdit("tech.title")}
      description={tEdit("tech.description")}
      saving={updateMutation.isPending}
      dirty={dirty}
      saved={saved}
      onCancel={handleCancel}
      onSave={handleSave}
      error={error}
    >
      <Card className="p-6">
        <TechPicker
          locationId={String(event.location.id)}
          value={draft}
          onChange={setDraft}
        />
      </Card>
    </EditorPanel>
  );
}
