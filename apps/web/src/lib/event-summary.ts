import type { EventEntity, EventStatus, TechSelection } from "@/lib/api/events";
import type { TechItemEntity } from "@/lib/api/tech-items";
import { strapiMediaUrl } from "@/lib/strapi";

/** Accent dot color per status, matching the dark event-detail design. */
export const statusDot: Record<EventStatus, string> = {
  scheduled: "#6FA587",
  ongoing: "#E0B068",
  completed: "#6FA587",
  cancelled: "#D08A8A",
};

export type TechLine = {
  sel: TechSelection;
  item: TechItemEntity | undefined;
  subtotal: number;
};

export type EventCost = {
  menuItems: string[];
  menuImageUrl: string | null;
  menuTotal: number;
  techLines: TechLine[];
  techTotal: number;
  grandTotal: number;
  hasCost: boolean;
};

/**
 * Derives the cost breakdown shown on the event detail / PDF views from an
 * event and the tech items available at its location. Pure — safe to call
 * during render. Tech item names/prices resolve only once `techItems` is loaded.
 */
export function computeEventCost(
  event: EventEntity,
  techItems: TechItemEntity[],
): EventCost {
  const menu = event.menu;
  const menuItems =
    menu?.items
      ?.split("\n")
      .map((s) => s.trim())
      .filter(Boolean) ?? [];
  const menuImageUrl = menu?.image
    ? strapiMediaUrl(menu.image.formats?.small?.url ?? menu.image.url)
    : null;
  const menuTotal =
    menu?.pricePerPerson != null
      ? Number(menu.pricePerPerson) * event.guests
      : 0;

  const selections = event.techSelections ?? [];
  const techLines: TechLine[] = selections.map((sel) => {
    const item = techItems.find((i) => i.id === sel.techItemId);
    const price = item?.pricePerUnit != null ? Number(item.pricePerUnit) : 0;
    return { sel, item, subtotal: price * sel.quantity };
  });
  const techTotal = techLines.reduce((sum, line) => sum + line.subtotal, 0);

  const grandTotal = menuTotal + techTotal;

  return {
    menuItems,
    menuImageUrl,
    menuTotal,
    techLines,
    techTotal,
    grandTotal,
    hasCost: grandTotal > 0,
  };
}
