"use client";

import { use, useState } from "react";
import Link from "next/link";
import { Printer, UtensilsCrossed, Wrench } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import { cn } from "@/lib/utils";
import { currencyFor } from "@/lib/currency";
import { useEvent, useUpdateEvent } from "@/lib/hooks/use-events";
import { useTechItemsByLocation } from "@/lib/hooks/use-tech-items";
import { computeEventCost } from "@/lib/event-summary";

export default function EventDetailPage({
  params,
}: {
  params: Promise<{ id: string; locale: string }>;
}) {
  const { id } = use(params);
  const locale = useLocale();
  const t = useTranslations("dashboard.events");
  const tDetail = useTranslations("dashboard.events.detail");
  const tPdf = useTranslations("dashboard.events.pdf");

  const { data } = useEvent(id);
  const event = data?.data;

  const [cancelOpen, setCancelOpen] = useState(false);
  const updateMutation = useUpdateEvent();

  const selections = event?.techSelections ?? [];
  const techEnabledLocationId =
    selections.length > 0 && event?.location?.id ? event.location.id : null;
  const { data: techData } = useTechItemsByLocation(techEnabledLocationId);
  const techItems = techData?.data ?? [];

  if (!event) return null;

  const menu = event.menu;
  const { menuItems, menuTotal, techLines, techTotal, grandTotal, hasCost } =
    computeEventCost(event, techItems);
  const pricePerPerson =
    menu?.pricePerPerson != null ? Number(menu.pricePerPerson) : null;

  // Thousands-separated with a thin space + localized currency, e.g. "39 200 so'm".
  const fmt = (n: number) => {
    const grouped = Math.round(n)
      .toString()
      .replace(/\B(?=(\d{3})+(?!\d))/g, " ");
    return `${grouped} ${currencyFor(locale)}`;
  };

  return (
    <>
      {/* STAT STRIP */}
      <div className="mb-[18px] grid gap-[14px] sm:grid-cols-3">
        <StatCard label={tDetail("statGuests")} value={String(event.guests)} />
        <StatCard
          label={tDetail("statCostPerPerson")}
          value={pricePerPerson != null ? fmt(pricePerPerson) : "—"}
        />
        <StatCard
          label={tDetail("statEstimatedTotal")}
          value={hasCost ? fmt(grandTotal) : "—"}
        />
      </div>

      <div className="flex flex-col gap-[18px] lg:flex-row lg:items-start">
        {/* LEFT COLUMN */}
        <div className="flex min-w-0 flex-1 flex-col gap-[18px]">
          {/* MENU */}
          <Card className="p-6">
            <div className="flex items-center justify-between gap-3">
              <SectionLabel icon={<UtensilsCrossed className="h-4 w-4" />}>
                {tDetail("menu")}
              </SectionLabel>
              {pricePerPerson != null && (
                <span className="rounded-lg border border-border bg-muted px-[11px] py-[5px] font-mono text-[13px] font-semibold tabular-nums text-foreground/90">
                  {fmt(pricePerPerson)}{" "}
                  <span className="font-sans font-normal text-muted-foreground">
                    {tDetail("perPerson")}
                  </span>
                </span>
              )}
            </div>

            {menu ? (
              <>
                <div className="mt-4 text-[22px] font-semibold tracking-[-0.3px]">
                  {menu.name}
                </div>
                {menuItems.length > 0 && (
                  <>
                    <Divider />
                    <div className="grid gap-x-9 gap-y-[14px] sm:grid-cols-2">
                      {menuItems.map((it, i) => (
                        <div key={i} className="flex items-center gap-[13px]">
                          <span className="font-mono text-xs text-muted-foreground/70">
                            {String(i + 1).padStart(2, "0")}
                          </span>
                          <span className="text-[14.5px] text-foreground/85">
                            {it}
                          </span>
                        </div>
                      ))}
                    </div>
                  </>
                )}
              </>
            ) : (
              <p className="mt-4 text-sm text-muted-foreground">
                {tDetail("noMenu")}
              </p>
            )}
          </Card>

          {/* TECH */}
          <Card className="p-6">
            <SectionLabel icon={<Wrench className="h-4 w-4" />}>
              {tDetail("tech")}
            </SectionLabel>
            {selections.length === 0 ? (
              <p className="mt-3 text-sm text-muted-foreground">
                {tDetail("noTech")}
              </p>
            ) : (
              <div className="mt-2">
                {techLines.map(({ sel, item, subtotal }) => (
                  <div
                    key={sel.techItemId}
                    className="flex items-center justify-between border-b border-border py-[14px] text-[15px]"
                  >
                    <span className="text-foreground/85">
                      {item?.name ?? `#${sel.techItemId}`}
                      {sel.quantity > 1 && (
                        <span className="text-muted-foreground">
                          {" × "}
                          {sel.quantity}
                        </span>
                      )}
                    </span>
                    {subtotal > 0 && (
                      <span className="font-mono text-[15px] tabular-nums text-foreground/90">
                        {fmt(subtotal)}
                      </span>
                    )}
                  </div>
                ))}
                <div className="flex items-center justify-between pt-[14px] text-[15px] font-semibold">
                  <span>{tDetail("techTotal")}</span>
                  <span className="font-mono tabular-nums">
                    {fmt(techTotal)}
                  </span>
                </div>
              </div>
            )}
          </Card>
        </div>

        {/* RIGHT RAIL */}
        <div className="flex w-full flex-col gap-4 lg:sticky lg:top-5 lg:w-[336px] lg:flex-none">
          {/* COST */}
          {hasCost && (
            <Card className="bg-secondary/50 p-[22px]">
              <SectionLabel>{tDetail("cost")}</SectionLabel>
              <div className="mt-[10px] flex items-baseline gap-2">
                <span className="text-[13px] text-muted-foreground">
                  {tDetail("totalFrom")}
                </span>
                <span className="font-mono text-[34px] font-semibold tracking-[-0.5px] tabular-nums">
                  {fmt(grandTotal)}
                </span>
              </div>
              <Divider />
              {menuTotal > 0 && (
                <CostRow
                  label={tDetail("costMenuLine", {
                    guests: event.guests,
                    price: pricePerPerson ?? 0,
                  })}
                  value={fmt(menuTotal)}
                />
              )}
              {techTotal > 0 && (
                <CostRow label={tDetail("tech")} value={fmt(techTotal)} />
              )}
              <Divider tight />
              <div className="flex items-center justify-between">
                <span className="text-[15px] font-semibold">
                  {tDetail("techTotal")}
                </span>
                <span className="font-mono text-base font-semibold tabular-nums">
                  {fmt(grandTotal)}
                </span>
              </div>
              {pricePerPerson != null && (
                <p className="mt-3 text-[12.5px] text-muted-foreground">
                  {tDetail("costNote", { price: pricePerPerson })}
                </p>
              )}
            </Card>
          )}

          {/* ACTIONS */}
          <Button asChild variant="outline" className="w-full">
            <Link href={`/${locale}/dashboard/events/${event.documentId}/pdf`}>
              <Printer className="h-4 w-4" />
              {tPdf("openAction")}
            </Link>
          </Button>
          <Button
            variant="outline"
            className="w-full border-destructive/30 text-destructive hover:bg-destructive/10 hover:text-destructive"
            disabled={event.status === "cancelled"}
            onClick={() => setCancelOpen(true)}
          >
            {t("rowActions.cancel")}
          </Button>
        </div>
      </div>

      <ConfirmDialog
        open={cancelOpen}
        onOpenChange={setCancelOpen}
        title={tDetail("cancelDialog.title")}
        description={tDetail("cancelDialog.description", { name: event.name })}
        confirmLabel={tDetail("cancelDialog.confirm")}
        cancelLabel={tDetail("cancelDialog.dismiss")}
        loading={updateMutation.isPending}
        onConfirm={() => {
          updateMutation.mutate(
            { documentId: event.documentId, input: { status: "cancelled" } },
            { onSuccess: () => setCancelOpen(false) },
          );
        }}
      />
    </>
  );
}

function SectionLabel({
  icon,
  children,
}: {
  icon?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div className="flex items-center gap-[9px] font-mono text-[11px] font-semibold uppercase tracking-[1.5px] text-muted-foreground">
      {icon}
      {children}
    </div>
  );
}

function StatCard({ label, value }: { label: string; value: string }) {
  return (
    <Card className="p-5">
      <SectionLabel>{label}</SectionLabel>
      <div className="mt-2 font-mono text-[28px] font-semibold tabular-nums">
        {value}
      </div>
    </Card>
  );
}

function CostRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between py-1.5">
      <span className="text-[13.5px] text-muted-foreground">{label}</span>
      <span className="font-mono text-[13.5px] tabular-nums text-foreground/85">
        {value}
      </span>
    </div>
  );
}

function Divider({ tight }: { tight?: boolean }) {
  return (
    <div
      className={cn("h-px bg-border", tight ? "my-3" : "my-[18px]")}
    />
  );
}
