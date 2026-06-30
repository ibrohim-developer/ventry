"use client";

import {
  Heart,
  Presentation,
  Cake,
  Sun,
  Sparkles,
  Gift,
  type LucideIcon,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { cn } from "@/lib/utils";
import type { EventOccasion } from "@/lib/api/events";

const OCCASIONS: { value: EventOccasion; icon: LucideIcon }[] = [
  { value: "evening", icon: Sparkles },
  { value: "conference", icon: Presentation },
  { value: "wedding", icon: Heart },
  { value: "birthday", icon: Cake },
  { value: "summer", icon: Sun },
  { value: "other", icon: Gift },
];

type Props = {
  value?: EventOccasion;
  onChange: (v: EventOccasion) => void;
};

export function OccasionPicker({ value, onChange }: Props) {
  const t = useTranslations("dashboard.events.occasions");
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-6">
      {OCCASIONS.map(({ value: v, icon: Icon }) => {
        const selected = value === v;
        return (
          <button
            key={v}
            type="button"
            onClick={() => onChange(v)}
            className={cn(
              "flex flex-col items-center justify-center gap-2 rounded-md border bg-background p-4 text-sm transition-colors hover:bg-accent",
              selected
                ? "border-primary bg-accent text-foreground"
                : "border-input text-muted-foreground",
            )}
            aria-pressed={selected}
          >
            <Icon className="h-5 w-5" />
            <span className="text-xs font-medium">{t(v)}</span>
          </button>
        );
      })}
    </div>
  );
}
