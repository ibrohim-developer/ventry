"use client";

import { Check, Sparkles } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { money } from "@/lib/currency";
import type {
  DecorationEntity,
  DecorationSelection,
} from "@/lib/api/decorations";
import { useDecorationsByLocation } from "@/lib/hooks/use-decorations";
import { CardMedia } from "./CardMedia";
import { QuantityStepper } from "./QuantityStepper";

type Props = {
  locationId: string;
  value: DecorationSelection[];
  onChange: (next: DecorationSelection[]) => void;
};

export function DecorationPicker({ locationId, value, onChange }: Props) {
  const t = useTranslations("dashboard.events.new.decoration");
  const locale = useLocale();
  const { data, isLoading } = useDecorationsByLocation(locationId);

  if (isLoading) {
    return <p className="text-sm text-muted-foreground">{t("loading")}</p>;
  }

  const items = data?.data ?? [];

  if (items.length === 0) {
    return (
      <Card className="border-dashed p-6 text-center text-sm text-muted-foreground">
        {t("empty")}
      </Card>
    );
  }

  const findSelection = (item: DecorationEntity) =>
    value.find((s) => s.decorationId === item.id);

  const toggle = (item: DecorationEntity) => {
    if (findSelection(item)) {
      onChange(value.filter((s) => s.decorationId !== item.id));
    } else {
      onChange([...value, { decorationId: item.id, quantity: 1 }]);
    }
  };

  const setQty = (item: DecorationEntity, qty: number) => {
    onChange(
      value.map((s) =>
        s.decorationId === item.id ? { ...s, quantity: qty } : s,
      ),
    );
  };

  return (
    <div className="grid gap-4 [grid-template-columns:repeat(auto-fill,minmax(280px,1fr))]">
      {items.map((item) => {
        const selection = findSelection(item);
        const selected = !!selection;
        const price = item.pricePerUnit ?? 0;
        const total = Number(price) * (selection?.quantity ?? 0);

        return (
          <button
            key={item.documentId}
            type="button"
            onClick={() => toggle(item)}
            className={cn(
              "relative flex h-full flex-col overflow-hidden rounded-md border bg-background text-left transition-colors hover:bg-accent/40",
              selected ? "border-primary ring-1 ring-primary" : "border-input",
            )}
            aria-pressed={selected}
          >
            <CardMedia
              image={item.image}
              fallbackIcon={Sparkles}
              alt={item.name}
            />
            <span
              className={cn(
                "absolute right-3 top-3 flex h-6 w-6 items-center justify-center rounded-md border shadow",
                selected
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-input bg-background",
              )}
            >
              {selected && <Check className="h-3.5 w-3.5" />}
            </span>

            <div className="flex flex-1 flex-col p-4">
              <div className="pr-8 text-base font-semibold">{item.name}</div>
              {item.pricePerUnit != null && (
                <div className="mt-3 text-sm font-medium text-foreground">
                  {money(Number(item.pricePerUnit), locale)} {t("perUnit")}
                </div>
              )}

              {selected && (
                <div
                  className="mt-3 flex items-center justify-between border-t pt-3"
                  onClick={(e) => e.stopPropagation()}
                >
                  <QuantityStepper
                    value={selection!.quantity}
                    onChange={(q) => setQty(item, q)}
                  />
                  <span className="text-sm font-semibold">
                    = {money(total, locale)}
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
