"use client";

import { use } from "react";
import dynamic from "next/dynamic";
import { useLocale, useTranslations } from "next-intl";
import { useEvent } from "@/lib/hooks/use-events";
import { useTechItemsByLocation } from "@/lib/hooks/use-tech-items";
import { computeEventCost } from "@/lib/event-summary";
import { money } from "@/lib/currency";
import type { EventPdfData } from "@/components/dashboard/events/EventPdfDocument";

// @react-pdf/renderer is browser-only — load the viewer client-side.
const EventPdfViewer = dynamic(
  () =>
    import("@/components/dashboard/events/EventPdfViewer").then(
      (m) => m.EventPdfViewer,
    ),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full items-center justify-center text-sm text-muted-foreground">
        …
      </div>
    ),
  },
);

export default function EventPdfPage({
  params,
}: {
  params: Promise<{ id: string; locale: string }>;
}) {
  const { id } = use(params);
  const locale = useLocale();
  const t = useTranslations("dashboard.events");
  const tDetail = useTranslations("dashboard.events.detail");
  const tOccasion = useTranslations("dashboard.events.occasions");
  const tPdf = useTranslations("dashboard.events.pdf");

  const { data } = useEvent(id);
  const event = data?.data;

  const selections = event?.techSelections ?? [];
  const techEnabledLocationId =
    selections.length > 0 && event?.location?.id ? event.location.id : null;
  const { data: techData } = useTechItemsByLocation(techEnabledLocationId);
  const techItems = techData?.data ?? [];

  if (!event) return null;

  const cost = computeEventCost(event, techItems);
  const menu = event.menu;

  const fmt = (n: number) => money(n, locale);

  const locationLabel = event.location
    ? `${event.location.city?.name ? event.location.city.name + " — " : ""}${event.location.name}`
    : "—";

  const rows: EventPdfData["rows"] = [
    { label: t("columns.name"), value: event.name },
    { label: t("columns.date"), value: event.eventDate },
    { label: t("columns.guests"), value: String(event.guests) },
    { label: t("columns.location"), value: locationLabel },
    ...(event.occasion
      ? [{ label: tDetail("occasion"), value: tOccasion(event.occasion) }]
      : []),
    { label: t("columns.status"), value: t(`status.${event.status}`) },
  ];

  const pdfData: EventPdfData = {
    rows,
    menuHeading: tDetail("menu"),
    menu: menu
      ? {
          name: menu.name,
          items: cost.menuItems,
          priceLine:
            menu.pricePerPerson != null
              ? `${money(Number(menu.pricePerPerson), locale)} ${tDetail("perPerson")} × ${event.guests}`
              : undefined,
          total: menu.pricePerPerson != null ? fmt(cost.menuTotal) : undefined,
        }
      : null,
    noMenu: tDetail("noMenu"),
    techHeading: tDetail("tech"),
    tech:
      cost.techLines.length > 0
        ? {
            rows: cost.techLines.map(({ sel, item, subtotal }) => ({
              name: item?.name ?? `#${sel.techItemId}`,
              qty: `× ${sel.quantity}`,
              amount: subtotal > 0 ? fmt(subtotal) : "—",
            })),
            totalLabel: tDetail("techTotal"),
            total: cost.techTotal > 0 ? fmt(cost.techTotal) : "",
          }
        : null,
    noTech: tDetail("noTech"),
    grandTotal: cost.hasCost
      ? { label: tDetail("totalFrom"), value: fmt(cost.grandTotal) }
      : null,
    footer: tPdf("generated", {
      date: new Date().toLocaleDateString(locale),
    }),
  };

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-lg font-semibold">{tPdf("title")}</h1>
        <p className="text-sm text-muted-foreground">{tPdf("subtitle")}</p>
      </div>
      <div className="h-[calc(100vh-360px)] min-h-[600px] w-full overflow-hidden rounded-lg border bg-muted">
        <EventPdfViewer data={pdfData} />
      </div>
    </div>
  );
}
