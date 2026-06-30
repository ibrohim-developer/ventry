"use client";

import { Check, UtensilsCrossed } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { money } from "@/lib/currency";
import { useMenusByLocation } from "@/lib/hooks/use-menus";
import { CardMedia } from "./CardMedia";

type Props = {
  locationId: string;
  value?: string;
  onChange: (menuId: string | undefined) => void;
};

export function MenuPicker({ locationId, value, onChange }: Props) {
  const t = useTranslations("dashboard.events.new.menu");
  const locale = useLocale();
  const { data, isLoading } = useMenusByLocation(locationId);
  const menus = data?.data ?? [];

  if (isLoading) {
    return <p className="text-sm text-muted-foreground">{t("loading")}</p>;
  }

  if (menus.length === 0) {
    return (
      <Card className="border-dashed p-6 text-center text-sm text-muted-foreground">
        {t("empty")}
      </Card>
    );
  }

  return (
    <div className="grid gap-4 [grid-template-columns:repeat(auto-fill,minmax(280px,1fr))]">
      {menus.map((m) => {
        const id = String(m.id);
        const selected = value === id;
        const items =
          m.items
            ?.split("\n")
            .map((s) => s.trim())
            .filter(Boolean) ?? [];

        return (
          <button
            key={m.documentId}
            type="button"
            onClick={() => {
              if (!selected) onChange(id);
            }}
            className={cn(
              "relative flex h-full flex-col overflow-hidden rounded-md border bg-background text-left transition-colors hover:bg-accent/40",
              selected ? "border-primary ring-1 ring-primary" : "border-input",
            )}
            aria-pressed={selected}
          >
            <CardMedia
              image={m.image}
              fallbackIcon={UtensilsCrossed}
              alt={m.name}
            />
            {selected && (
              <span className="absolute right-3 top-3 flex h-6 w-6 items-center justify-center rounded-full bg-primary text-primary-foreground shadow">
                <Check className="h-3.5 w-3.5" />
              </span>
            )}
            <div className="flex flex-1 flex-col p-4">
              <div className="text-base font-semibold">{m.name}</div>
              {items.length > 0 && (
                <ul className="mt-3 list-inside list-disc space-y-0.5 text-sm text-muted-foreground">
                  {items.map((it, i) => (
                    <li key={i}>{it}</li>
                  ))}
                </ul>
              )}
              {m.pricePerPerson != null && (
                <div className="mt-auto pt-4 text-right text-lg font-semibold text-foreground">
                  {money(Number(m.pricePerPerson), locale)}{" "}
                  <span className="text-sm font-normal text-muted-foreground">
                    {t("perPerson")}
                  </span>
                </div>
              )}
            </div>
          </button>
        );
      })}
    </div>
  );
}
