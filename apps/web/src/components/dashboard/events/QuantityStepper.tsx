"use client";

import { useTranslations } from "next-intl";
import { Minus, Plus } from "lucide-react";
import { cn } from "@/lib/utils";

type Props = {
  value: number;
  onChange: (v: number) => void;
  min?: number;
  max?: number;
  className?: string;
};

export function QuantityStepper({
  value,
  onChange,
  min = 1,
  max = 99,
  className,
}: Props) {
  const t = useTranslations("common");
  const clamp = (n: number) => Math.min(max, Math.max(min, n));
  return (
    <div className={cn("inline-flex items-center gap-1", className)}>
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onChange(clamp(value - 1));
        }}
        disabled={value <= min}
        className="flex h-7 w-7 items-center justify-center rounded-md border border-input bg-background text-muted-foreground hover:bg-accent disabled:opacity-40"
        aria-label={t("decrease")}
      >
        <Minus className="h-3 w-3" />
      </button>
      <span className="min-w-[1.5rem] text-center text-sm font-medium tabular-nums">
        {value}
      </span>
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onChange(clamp(value + 1));
        }}
        disabled={value >= max}
        className="flex h-7 w-7 items-center justify-center rounded-md border border-input bg-background text-muted-foreground hover:bg-accent disabled:opacity-40"
        aria-label={t("increase")}
      >
        <Plus className="h-3 w-3" />
      </button>
    </div>
  );
}
