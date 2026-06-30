"use client";

import { useMemo, useState } from "react";
import { MoreHorizontal } from "lucide-react";
import { useTranslations, useLocale } from "next-intl";
import { useRouter } from "next/navigation";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { PageHeader } from "@/components/dashboard/PageHeader";
import { DataToolbar } from "@/components/dashboard/DataToolbar";
import { useDeleteEvent, useEvents } from "@/lib/hooks/use-events";

const ALL = "all";

const statusVariant: Record<
  "scheduled" | "ongoing" | "completed" | "cancelled",
  "secondary" | "default" | "success" | "destructive"
> = {
  scheduled: "secondary",
  ongoing: "default",
  completed: "success",
  cancelled: "destructive",
};

export default function EventsPage() {
  const t = useTranslations("dashboard.events");
  const locale = useLocale();
  const router = useRouter();
  const { data, isLoading, isError, error } = useEvents();
  const deleteMutation = useDeleteEvent();

  const goToEvent = (documentId: string) =>
    router.push(`/${locale}/dashboard/events/${documentId}`);

  const [query, setQuery] = useState("");
  const [status, setStatus] = useState<string>(ALL);

  const rows = data?.data ?? [];

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return rows.filter((e) => {
      if (status !== ALL && e.status !== status) return false;
      if (q) {
        const haystack = [e.name, String(e.id)].join(" ").toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });
  }, [rows, query, status]);

  const isFiltered = query !== "" || status !== ALL;

  const renderBody = () => {
    if (isLoading) {
      return (
        <TableRow>
          <TableCell colSpan={7} className="py-10 text-center text-muted-foreground">
            Loading…
          </TableCell>
        </TableRow>
      );
    }
    if (isError) {
      return (
        <TableRow>
          <TableCell colSpan={7} className="py-10 text-center text-destructive">
            {error instanceof Error ? error.message : "Failed to load events"}
          </TableCell>
        </TableRow>
      );
    }
    if (filtered.length === 0) {
      return (
        <TableRow>
          <TableCell colSpan={7} className="py-10 text-center text-muted-foreground">
            {t("empty")}
          </TableCell>
        </TableRow>
      );
    }
    return filtered.map((e) => (
      <TableRow
        key={e.documentId}
        className="cursor-pointer"
        onClick={() => goToEvent(e.documentId)}
      >
        <TableCell className="font-mono text-xs text-muted-foreground">
          #{e.id}
        </TableCell>
        <TableCell className="font-medium">{e.name}</TableCell>
        <TableCell>
          {e.occasion ? (
            <Badge variant="secondary">{t(`occasions.${e.occasion}`)}</Badge>
          ) : (
            <span className="text-muted-foreground">—</span>
          )}
        </TableCell>
        <TableCell>
          {e.eventDate}
          {e.timeSlot && (
            <span className="ml-2 text-xs text-muted-foreground">
              {t(`timeSlot.${e.timeSlot}`)}
            </span>
          )}
        </TableCell>
        <TableCell>
          <Badge variant={statusVariant[e.status]}>
            {t(`status.${e.status}`)}
          </Badge>
        </TableCell>
        <TableCell className="text-right">{e.guests}</TableCell>
        <TableCell onClick={(ev) => ev.stopPropagation()}>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="h-8 w-8">
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={() => goToEvent(e.documentId)}>
                {t("rowActions.view")}
              </DropdownMenuItem>
              <DropdownMenuItem>{t("rowActions.edit")}</DropdownMenuItem>
              <DropdownMenuItem
                className="text-destructive"
                onClick={() => deleteMutation.mutate(e.documentId)}
              >
                {t("rowActions.cancel")}
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </TableCell>
      </TableRow>
    ));
  };

  return (
    <div>
      <PageHeader
        title={t("title")}
        description={t("description")}
        actionLabel={t("newAction")}
        onAction={() => router.push(`/${locale}/dashboard/events/new`)}
      />
      <DataToolbar
        searchValue={query}
        onSearchChange={setQuery}
        searchPlaceholder={t("searchPlaceholder")}
        showReset={isFiltered}
        onReset={() => {
          setQuery("");
          setStatus(ALL);
        }}
        filters={
          <>
            <Select value={status} onValueChange={setStatus}>
              <SelectTrigger className="w-[160px]">
                <SelectValue placeholder={t("statusPlaceholder")} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value={ALL}>{t("allStatuses")}</SelectItem>
                <SelectItem value="scheduled">{t("status.scheduled")}</SelectItem>
                <SelectItem value="ongoing">{t("status.ongoing")}</SelectItem>
                <SelectItem value="completed">{t("status.completed")}</SelectItem>
                <SelectItem value="cancelled">{t("status.cancelled")}</SelectItem>
              </SelectContent>
            </Select>
          </>
        }
      />
      <Card className="overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow className="bg-muted/40">
              <TableHead>{t("columns.id")}</TableHead>
              <TableHead>{t("columns.name")}</TableHead>
              <TableHead>{t("columns.type")}</TableHead>
              <TableHead>{t("columns.date")}</TableHead>
              <TableHead>{t("columns.status")}</TableHead>
              <TableHead className="text-right">{t("columns.guests")}</TableHead>
              <TableHead className="w-12" />
            </TableRow>
          </TableHeader>
          <TableBody>{renderBody()}</TableBody>
        </Table>
      </Card>
    </div>
  );
}
