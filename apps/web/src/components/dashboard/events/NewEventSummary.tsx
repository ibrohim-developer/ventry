"use client";

import {
  Calendar,
  MessageSquare,
  Pencil,
  Sparkles,
  UtensilsCrossed,
  Users,
  Wrench,
} from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { Card } from "@/components/ui/card";
import { money } from "@/lib/currency";
import { formatLongDate } from "@/lib/date-format";
import { useMenusByLocation } from "@/lib/hooks/use-menus";
import { useTechItemsByLocation } from "@/lib/hooks/use-tech-items";
import { useDecorationsByLocation } from "@/lib/hooks/use-decorations";
import type { EventOccasion, TechSelection } from "@/lib/api/events";
import type { DecorationSelection } from "@/lib/api/decorations";

type Props = {
  state: {
    name: string;
    locationId: string;
    occasion?: EventOccasion;
    eventDate: string;
    guests: number;
    message?: string;
    menuId?: string;
    techSelections: TechSelection[];
    decorationSelections: DecorationSelection[];
  };
  onJumpToStep: (step: 1 | 2) => void;
};

export function NewEventSummary({ state, onJumpToStep }: Props) {
  const t = useTranslations("dashboard.events.new.summary");
  const tOccasion = useTranslations("dashboard.events.occasions");
  const locale = useLocale();

  const { data: menusData } = useMenusByLocation(state.locationId || null);
  const { data: techData } = useTechItemsByLocation(state.locationId || null);
  const { data: decorationData } = useDecorationsByLocation(
    state.locationId || null,
  );

  const menu = menusData?.data.find((m) => String(m.id) === state.menuId);
  const techItems = techData?.data ?? [];
  const decorations = decorationData?.data ?? [];

  const formattedDate = state.eventDate
    ? formatLongDate(new Date(state.eventDate), locale)
    : null;

  const menuTotal =
    menu?.pricePerPerson != null
      ? Number(menu.pricePerPerson) * (state.guests || 0)
      : 0;

  const techTotal = state.techSelections.reduce((sum, sel) => {
    const item = techItems.find((i) => i.id === sel.techItemId);
    const price = item?.pricePerUnit ?? 0;
    return sum + Number(price) * sel.quantity;
  }, 0);

  const decorationTotal = state.decorationSelections.reduce((sum, sel) => {
    const item = decorations.find((d) => d.id === sel.decorationId);
    const price = item?.pricePerUnit ?? 0;
    return sum + Number(price) * sel.quantity;
  }, 0);

  const grandTotal = menuTotal + techTotal + decorationTotal;
  const hasCost = grandTotal > 0;

  const hasContent =
    Boolean(state.name) ||
    Boolean(formattedDate) ||
    state.guests > 0 ||
    Boolean(state.occasion) ||
    Boolean(menu) ||
    Boolean(state.message?.trim()) ||
    state.techSelections.length > 0 ||
    state.decorationSelections.length > 0;

  if (!hasContent) return null;

  return (
    <Card className="space-y-4 p-5">
      <div className="flex items-center justify-between">
        <h2 className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
          {t("title")}
        </h2>
      </div>

      <div className="space-y-2.5 text-sm">
        {state.name && (
          <Row icon={null} label={state.name} bold />
        )}
        {formattedDate && (
          <Row icon={<Calendar className="h-4 w-4" />} label={formattedDate} />
        )}
        {state.guests > 0 && (
          <Row
            icon={<Users className="h-4 w-4" />}
            label={t("guestsCount", { count: state.guests })}
          />
        )}
        {state.occasion && (
          <Row
            icon={<Sparkles className="h-4 w-4" />}
            label={tOccasion(state.occasion)}
          />
        )}
        {menu && (
          <Row
            icon={<UtensilsCrossed className="h-4 w-4" />}
            label={menu.name}
            onEdit={() => onJumpToStep(2)}
          />
        )}
        {state.message?.trim() && (
          <div className="flex items-start gap-2 text-foreground">
            <MessageSquare className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" />
            <p className="whitespace-pre-line text-sm text-muted-foreground">
              {state.message.trim()}
            </p>
          </div>
        )}
        {state.techSelections.length > 0 && (
          <div className="flex items-start gap-2 text-foreground">
            <Wrench className="mt-0.5 h-4 w-4 text-muted-foreground" />
            <div className="flex-1">
              <ul className="space-y-1">
                {state.techSelections.map((sel) => {
                  const item = techItems.find((i) => i.id === sel.techItemId);
                  if (!item) return null;
                  return (
                    <li key={sel.techItemId} className="text-sm">
                      {item.name}
                      {sel.quantity > 1 && (
                        <span className="text-muted-foreground">
                          {" × "}
                          {sel.quantity}
                        </span>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
            <button
              type="button"
              onClick={() => onJumpToStep(2)}
              className="text-muted-foreground hover:text-foreground"
              aria-label={t("edit")}
            >
              <Pencil className="h-3 w-3" />
            </button>
          </div>
        )}
        {state.decorationSelections.length > 0 && (
          <div className="flex items-start gap-2 text-foreground">
            <Sparkles className="mt-0.5 h-4 w-4 text-muted-foreground" />
            <div className="flex-1">
              <ul className="space-y-1">
                {state.decorationSelections.map((sel) => {
                  const item = decorations.find(
                    (d) => d.id === sel.decorationId,
                  );
                  if (!item) return null;
                  return (
                    <li key={sel.decorationId} className="text-sm">
                      {item.name}
                      {sel.quantity > 1 && (
                        <span className="text-muted-foreground">
                          {" × "}
                          {sel.quantity}
                        </span>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
            <button
              type="button"
              onClick={() => onJumpToStep(2)}
              className="text-muted-foreground hover:text-foreground"
              aria-label={t("edit")}
            >
              <Pencil className="h-3 w-3" />
            </button>
          </div>
        )}
      </div>

      {hasCost && (
        <div className="rounded-md bg-accent/40 p-3 text-sm">
          <div className="text-xs uppercase tracking-wide text-muted-foreground">
            {t("costTitle")}
          </div>
          {menu?.pricePerPerson != null && (
            <div className="mt-1 text-lg font-semibold">
              {money(Number(menu.pricePerPerson), locale)}{" "}
              <span className="text-sm font-normal text-muted-foreground">
                {t("perPerson")}
              </span>
            </div>
          )}
          <div className="mt-1 text-sm text-muted-foreground">
            {t("totalFrom")} {money(grandTotal, locale)}
          </div>
        </div>
      )}
    </Card>
  );
}

function Row({
  icon,
  label,
  bold,
  onEdit,
}: {
  icon: React.ReactNode;
  label: string;
  bold?: boolean;
  onEdit?: () => void;
}) {
  return (
    <div className="flex items-start gap-2">
      {icon && <span className="mt-0.5 text-muted-foreground">{icon}</span>}
      <span className={bold ? "font-semibold" : ""}>{label}</span>
      {onEdit && (
        <button
          type="button"
          onClick={onEdit}
          className="ml-auto text-muted-foreground hover:text-foreground"
        >
          <Pencil className="h-3 w-3" />
        </button>
      )}
    </div>
  );
}
