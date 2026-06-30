"use client";

import { useMemo, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import {
  ArrowRight,
  ChevronDown,
  ChevronRight,
  Download,
  Pencil,
  Plus,
  Trash2,
  type LucideIcon,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { changelog, type ChangelogAction } from "@/lib/dashboard-data";

const ALL = "all";
type Filter = typeof ALL | ChangelogAction;

const TAB_ORDER: Filter[] = [ALL, "created", "edited", "deleted"];

const ACTION_STYLES: Record<
  ChangelogAction,
  { icon: LucideIcon; badge: string }
> = {
  created: {
    icon: Plus,
    badge:
      "border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300",
  },
  edited: {
    icon: Pencil,
    badge: "border-blue-500/30 bg-blue-500/10 text-blue-700 dark:text-blue-300",
  },
  deleted: {
    icon: Trash2,
    badge: "border-rose-500/30 bg-rose-500/10 text-rose-700 dark:text-rose-300",
  },
};

export default function ChangelogPage() {
  const t = useTranslations("dashboard.changelog");
  const locale = useLocale();
  const [filter, setFilter] = useState<Filter>(ALL);
  const [expandedId, setExpandedId] = useState<string | null>(
    changelog[0]?.id ?? null,
  );

  const formatWhen = useMemo(() => {
    const fmt = new Intl.DateTimeFormat(locale, {
      day: "numeric",
      month: "short",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    });
    return (iso: string) =>
      fmt.format(new Date(iso)).replace(",", " ·");
  }, [locale]);

  const counts = useMemo(() => {
    const c: Record<Filter, number> = {
      all: changelog.length,
      created: 0,
      edited: 0,
      deleted: 0,
    };
    for (const l of changelog) c[l.action] += 1;
    return c;
  }, []);

  const visible = useMemo(
    () =>
      filter === ALL
        ? changelog
        : changelog.filter((l) => l.action === filter),
    [filter],
  );

  return (
    <div>
      <div className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">
            {t("title")}
          </h1>
          <p className="text-sm text-muted-foreground">{t("description")}</p>
        </div>
        <Button variant="outline" size="sm">
          <Download />
          {t("export")}
        </Button>
      </div>

      {/* Filter tabs */}
      <div className="mb-4 flex items-center gap-1 overflow-x-auto overflow-y-hidden border-b [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {TAB_ORDER.map((key) => {
          const active = filter === key;
          return (
            <button
              key={key}
              type="button"
              onClick={() => setFilter(key)}
              className={cn(
                "-mb-px flex shrink-0 items-center gap-2 border-b-2 px-3.5 py-2.5 text-sm font-semibold transition-colors",
                active
                  ? "border-foreground text-foreground"
                  : "border-transparent text-muted-foreground hover:text-foreground",
              )}
            >
              {t(`tabs.${key}`)}
              <span
                className={cn(
                  "rounded-md px-1.5 font-mono text-[11px] font-semibold tabular-nums",
                  active
                    ? "bg-foreground text-background"
                    : "bg-muted text-muted-foreground",
                )}
              >
                {counts[key]}
              </span>
            </button>
          );
        })}
      </div>

      <Card className="overflow-x-auto p-0">
        <div className="min-w-[760px]">
          {/* Header row */}
          <div className="grid grid-cols-[26px_112px_minmax(160px,1fr)_158px_168px_74px] items-center gap-3.5 border-b border-border bg-muted/40 px-5 py-3 font-mono text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
            <div />
            <div>{t("columns.action")}</div>
            <div>{t("columns.event")}</div>
            <div>{t("columns.manager")}</div>
            <div>{t("columns.when")}</div>
            <div className="text-right">{t("columns.fields")}</div>
          </div>

          {visible.length === 0 ? (
            <div className="px-5 py-12 text-center text-sm text-muted-foreground">
              {t("empty")}
            </div>
          ) : (
            visible.map((l, i) => {
              const expanded = expandedId === l.id;
              const action = ACTION_STYLES[l.action];
              const ActionIcon = action.icon;
              return (
                <div
                  key={l.id}
                  className={cn(
                    i < visible.length - 1 && "border-b border-border",
                    expanded && "bg-muted/20",
                  )}
                >
                  <button
                    type="button"
                    onClick={() =>
                      setExpandedId(expanded ? null : l.id)
                    }
                    className="grid w-full grid-cols-[26px_112px_minmax(160px,1fr)_158px_168px_74px] items-center gap-3.5 px-5 py-3.5 text-left transition-colors hover:bg-muted/30"
                  >
                    <span className="text-muted-foreground">
                      {expanded ? (
                        <ChevronDown className="h-4 w-4" />
                      ) : (
                        <ChevronRight className="h-4 w-4" />
                      )}
                    </span>
                    <span>
                      <span
                        className={cn(
                          "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-semibold",
                          action.badge,
                        )}
                      >
                        <ActionIcon className="h-3 w-3" />
                        {t(`actions.${l.action}`)}
                      </span>
                    </span>
                    <span className="min-w-0">
                      <span className="block truncate font-semibold text-foreground">
                        {l.event}
                      </span>
                      <span className="block truncate text-sm text-muted-foreground">
                        {l.venue}
                      </span>
                    </span>
                    <span className="flex min-w-0 items-center gap-2.5">
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-border bg-muted text-[11px] font-semibold text-foreground">
                        {l.initials}
                      </span>
                      <span className="truncate text-sm">{l.manager}</span>
                    </span>
                    <span className="font-mono text-xs text-muted-foreground">
                      {formatWhen(l.at)}
                    </span>
                    <span className="text-right font-mono text-sm">
                      {l.changes.length}
                    </span>
                  </button>

                  {expanded && (
                    <div className="bg-muted/30 px-5 pb-5 pl-[52px] pt-1">
                      <div className="overflow-hidden rounded-xl border border-border">
                        <div className="grid grid-cols-[minmax(120px,180px)_1fr_24px_1fr] gap-3.5 border-b border-border bg-muted/50 px-4 py-2.5 font-mono text-[10.5px] font-semibold uppercase tracking-wider text-muted-foreground">
                          <div>{t("columns.field")}</div>
                          <div>
                            {l.action === "created" ? "—" : t("before")}
                          </div>
                          <div />
                          <div>{l.action === "deleted" ? "—" : t("after")}</div>
                        </div>
                        {l.changes.map((c) => (
                          <div
                            key={c.field}
                            className="grid grid-cols-[minmax(120px,180px)_1fr_24px_1fr] items-center gap-3.5 border-t border-border px-4 py-2.5 first:border-t-0"
                          >
                            <div className="text-sm font-medium text-foreground">
                              {c.field}
                            </div>
                            <div
                              className={cn(
                                "font-mono text-sm",
                                c.from == null
                                  ? "text-muted-foreground/50"
                                  : "text-muted-foreground",
                                l.action === "deleted" &&
                                  c.from != null &&
                                  "line-through",
                              )}
                            >
                              {c.from ?? "—"}
                            </div>
                            <div className="flex items-center justify-center text-muted-foreground/60">
                              <ArrowRight className="h-3.5 w-3.5" />
                            </div>
                            <div
                              className={cn(
                                "font-mono text-sm",
                                c.to == null
                                  ? "text-muted-foreground/50"
                                  : "font-medium text-emerald-700 dark:text-emerald-300",
                              )}
                            >
                              {c.to ?? "—"}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>
      </Card>
    </div>
  );
}
