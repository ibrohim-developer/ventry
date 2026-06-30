"use client";

import { use, useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { Card } from "@/components/ui/card";
import { EditorPanel } from "@/components/dashboard/events/EditorPanel";
import { MenuPicker } from "@/components/dashboard/events/MenuPicker";
import { useEvent, useUpdateEvent } from "@/lib/hooks/use-events";

export default function EditEventMenuPage({
  params,
}: {
  params: Promise<{ id: string; locale: string }>;
}) {
  const { id } = use(params);
  const tEdit = useTranslations("dashboard.events.edit");

  const { data: eventData } = useEvent(id);
  const updateMutation = useUpdateEvent();

  const event = eventData?.data;

  const [draftMenuId, setDraftMenuId] = useState<string | undefined>(
    undefined,
  );
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (event) {
      setDraftMenuId(event.menu ? String(event.menu.id) : undefined);
    }
  }, [event]);

  if (!event) return null;

  if (!event.location?.id) {
    return (
      <Card className="p-6 text-sm text-muted-foreground">
        This event has no location assigned, so no menus can be selected.
      </Card>
    );
  }

  const currentMenuId = event.menu ? String(event.menu.id) : undefined;
  const dirty = draftMenuId !== currentMenuId;

  const handleCancel = () => {
    setDraftMenuId(currentMenuId);
    setError(null);
  };

  const handleSave = async () => {
    setError(null);
    setSaved(false);
    try {
      await updateMutation.mutateAsync({
        documentId: event.documentId,
        input: { menuId: draftMenuId ?? null },
      });
      setSaved(true);
    } catch (e) {
      setError(e instanceof Error ? e.message : tEdit("saveFailed"));
    }
  };

  return (
    <EditorPanel
      title={tEdit("menu.title")}
      description={tEdit("menu.description")}
      saving={updateMutation.isPending}
      dirty={dirty}
      saved={saved}
      onCancel={handleCancel}
      onSave={handleSave}
      error={error}
    >
      <Card className="p-6">
        <MenuPicker
          locationId={String(event.location.id)}
          value={draftMenuId}
          onChange={setDraftMenuId}
        />
      </Card>
    </EditorPanel>
  );
}
