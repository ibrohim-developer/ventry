"use client";

import { Check, Projector } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { money } from "@/lib/currency";
import type { TechSelection } from "@/lib/api/events";
import type { TechItemEntity } from "@/lib/api/tech-items";
import { useTechItemsByLocation } from "@/lib/hooks/use-tech-items";
import { CardMedia } from "./CardMedia";
import { QuantityStepper } from "./QuantityStepper";

type Props = {
  locationId: string;
  value: TechSelection[];
  onChange: (next: TechSelection[]) => void;
};

export function TechPicker({ locationId, value, onChange }: Props) {
  const t = useTranslations("dashboard.events.new.tech");
  const locale = useLocale();
  const { data, isLoading } = useTechItemsByLocation(locationId);

  const items = data?.data ?? [];

  if (isLoading) {
    return <p className="text-sm text-muted-foreground">{t("loading")}</p>;
  }

  const findSelection = (item: TechItemEntity) =>
    value.find((s) => s.techItemId === item.id);

  const toggle = (item: TechItemEntity) => {
    const existing = findSelection(item);
    if (existing) {
      onChange(value.filter((s) => s.techItemId !== item.id));
    } else {
      onChange([...value, { techItemId: item.id, quantity: 1 }]);
    }
  };

  const setQty = (item: TechItemEntity, qty: number) => {
    onChange(
      value.map((s) =>
        s.techItemId === item.id ? { ...s, quantity: qty } : s,
      ),
    );
  };

  return (
    <div className="space-y-4">
      {items.length === 0 ? (
        <Card className="border-dashed p-6 text-center text-sm text-muted-foreground">
          {t("empty")}
        </Card>
      ) : (
        <div className="grid gap-4 [grid-template-columns:repeat(auto-fill,minmax(280px,1fr))]">
          {items.map((item) => {
            const selection = findSelection(item);
            const selected = !!selection;
            const price = item.pricePerUnit ?? 0;
            const total = price * (selection?.quantity ?? 0);

            return (
              <button
                key={item.documentId}
                type="button"
                onClick={() => toggle(item)}
                className={cn(
                  "relative flex h-full flex-col overflow-hidden rounded-md border bg-background text-left transition-colors hover:bg-accent/40",
                  selected
                    ? "border-primary ring-1 ring-primary"
                    : "border-input",
                )}
                aria-pressed={selected}
              >
                <CardMedia
                  image={item.image}
                  fallbackIcon={Projector}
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
                  <div className="pr-8 text-base font-semibold">
                    {item.name}
                  </div>
                  {item.description && (
                    <p className="mt-1 text-sm text-muted-foreground">
                      {item.description}
                    </p>
                  )}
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
      )}
    </div>
  );
}
