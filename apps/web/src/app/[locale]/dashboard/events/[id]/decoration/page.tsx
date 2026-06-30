"use client";

import { use, useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { Card } from "@/components/ui/card";
import { EditorPanel } from "@/components/dashboard/events/EditorPanel";
import { DecorationPicker } from "@/components/dashboard/events/DecorationPicker";
import type { DecorationSelection } from "@/lib/api/decorations";
import { useEvent, useUpdateEvent } from "@/lib/hooks/use-events";

function selectionsEqual(a: DecorationSelection[], b: DecorationSelection[]) {
  if (a.length !== b.length) return false;
  const sortedA = [...a].sort((x, y) => x.decorationId - y.decorationId);
  const sortedB = [...b].sort((x, y) => x.decorationId - y.decorationId);
  return sortedA.every(
    (s, i) =>
      s.decorationId === sortedB[i].decorationId &&
      s.quantity === sortedB[i].quantity,
  );
}

export default function EditEventDecorationPage({
  params,
}: {
  params: Promise<{ id: string; locale: string }>;
}) {
  const { id } = use(params);
  const tEdit = useTranslations("dashboard.events.edit");

  const { data: eventData } = useEvent(id);
  const updateMutation = useUpdateEvent();

  const event = eventData?.data;

  const [draft, setDraft] = useState<DecorationSelection[]>([]);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (event) {
      setDraft(event.decorationSelections ?? []);
    }
  }, [event]);

  if (!event) return null;

  if (!event.location?.id) {
    return (
      <Card className="p-6 text-sm text-muted-foreground">
        This event has no location assigned, so no decorations can be selected.
      </Card>
    );
  }

  const dirty = !selectionsEqual(draft, event.decorationSelections ?? []);

  const handleCancel = () => {
    setDraft(event.decorationSelections ?? []);
    setError(null);
  };

  const handleSave = async () => {
    setError(null);
    setSaved(false);
    try {
      await updateMutation.mutateAsync({
        documentId: event.documentId,
        input: { decorationSelections: draft },
      });
      setSaved(true);
    } catch (e) {
      setError(e instanceof Error ? e.message : tEdit("saveFailed"));
    }
  };

  return (
    <EditorPanel
      title={tEdit("decoration.title")}
      description={tEdit("decoration.description")}
      saving={updateMutation.isPending}
      dirty={dirty}
      saved={saved}
      onCancel={handleCancel}
      onSave={handleSave}
      error={error}
    >
      <Card className="p-6">
        <DecorationPicker
          locationId={String(event.location.id)}
          value={draft}
          onChange={setDraft}
        />
      </Card>
    </EditorPanel>
  );
}
