"use client";

import { useEffect, useState } from "react";
import { Check } from "lucide-react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type Props = {
  title: string;
  description?: string;
  saving: boolean;
  dirty: boolean;
  saved: boolean;
  onCancel: () => void;
  onSave: () => void;
  error?: string | null;
  children: React.ReactNode;
};

export function EditorPanel({
  title,
  description,
  saving,
  dirty,
  saved,
  onCancel,
  onSave,
  error,
  children,
}: Props) {
  const tCommon = useTranslations("common");
  const tEdit = useTranslations("dashboard.events.edit");

  // Local visible flag so the "Saved" indicator can fade after a delay.
  const [showSaved, setShowSaved] = useState(false);
  useEffect(() => {
    if (!saved) return;
    setShowSaved(true);
    const t = setTimeout(() => setShowSaved(false), 2000);
    return () => clearTimeout(t);
  }, [saved]);

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-xl font-semibold tracking-tight">{title}</h2>
        {description && (
          <p className="mt-1 text-sm text-muted-foreground">{description}</p>
        )}
      </div>

      {children}

      {error && <p className="text-sm text-destructive">{error}</p>}

      <div className="flex items-center justify-end gap-3 border-t pt-4">
        <span
          className={cn(
            "mr-auto flex items-center gap-1 text-sm text-success transition-opacity",
            showSaved
              ? "text-emerald-600 opacity-100 dark:text-emerald-400"
              : "opacity-0",
          )}
          aria-live="polite"
        >
          <Check className="h-4 w-4" />
          {tEdit("saved")}
        </span>
        <Button
          type="button"
          variant="outline"
          onClick={onCancel}
          disabled={saving || !dirty}
        >
          {tCommon("cancel")}
        </Button>
        <Button
          type="button"
          onClick={onSave}
          disabled={saving || !dirty}
        >
          {saving ? tCommon("loading") : tCommon("save")}
        </Button>
      </div>
    </div>
  );
}
