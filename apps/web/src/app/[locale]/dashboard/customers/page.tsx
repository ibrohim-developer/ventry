"use client";

import { useMemo, useState } from "react";
import { useTranslations } from "next-intl";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Card } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { PageHeader } from "@/components/dashboard/PageHeader";
import { DataToolbar } from "@/components/dashboard/DataToolbar";
import { customers } from "@/lib/dashboard-data";

const ALL = "all";

export default function CustomersPage() {
  const t = useTranslations("dashboard.customers");
  const [query, setQuery] = useState("");
  const [activity, setActivity] = useState<string>(ALL);
  const [sort, setSort] = useState<string>("recent");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const arr = customers.filter((c) => {
      if (activity === "active" && c.bookings < 3) return false;
      if (activity === "casual" && (c.bookings < 1 || c.bookings >= 3))
        return false;
      if (activity === "new" && c.bookings >= 1) return false;
      if (
        q &&
        !c.name.toLowerCase().includes(q) &&
        !c.email.toLowerCase().includes(q) &&
        !c.phone.toLowerCase().includes(q)
      )
        return false;
      return true;
    });
    const sorted = [...arr];
    if (sort === "recent") sorted.sort((a, b) => b.joined.localeCompare(a.joined));
    else if (sort === "oldest") sorted.sort((a, b) => a.joined.localeCompare(b.joined));
    else if (sort === "bookings") sorted.sort((a, b) => b.bookings - a.bookings);
    else if (sort === "name") sorted.sort((a, b) => a.name.localeCompare(b.name));
    return sorted;
  }, [query, activity, sort]);

  const isFiltered = query !== "" || activity !== ALL || sort !== "recent";

  return (
    <div>
      <PageHeader
        title={t("title")}
        description={t("description")}
        actionLabel={t("newAction")}
        onAction={() => {}}
      />
      <DataToolbar
        searchValue={query}
        onSearchChange={setQuery}
        searchPlaceholder={t("searchPlaceholder")}
        showReset={isFiltered}
        onReset={() => {
          setQuery("");
          setActivity(ALL);
          setSort("recent");
        }}
        filters={
          <>
            <Select value={activity} onValueChange={setActivity}>
              <SelectTrigger className="w-[170px]">
                <SelectValue placeholder={t("activityPlaceholder")} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value={ALL}>{t("allCustomers")}</SelectItem>
                <SelectItem value="active">{t("activityActive")}</SelectItem>
                <SelectItem value="casual">{t("activityCasual")}</SelectItem>
                <SelectItem value="new">{t("activityNew")}</SelectItem>
              </SelectContent>
            </Select>
            <Select value={sort} onValueChange={setSort}>
              <SelectTrigger className="w-[170px]">
                <SelectValue placeholder={t("sortPlaceholder")} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="recent">{t("sortRecent")}</SelectItem>
                <SelectItem value="oldest">{t("sortOldest")}</SelectItem>
                <SelectItem value="bookings">{t("sortBookings")}</SelectItem>
                <SelectItem value="name">{t("sortName")}</SelectItem>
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
              <TableHead>{t("columns.phone")}</TableHead>
              <TableHead className="text-center">{t("columns.bookings")}</TableHead>
              <TableHead>{t("columns.joined")}</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filtered.length === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={5}
                  className="py-10 text-center text-muted-foreground"
                >
                  {t("empty")}
                </TableCell>
              </TableRow>
            ) : (
              filtered.map((c) => {
                return (
                  <TableRow key={c.id}>
                    <TableCell className="font-mono text-xs text-muted-foreground">
                      {c.id}
                    </TableCell>
                    <TableCell>
                      <span className="font-medium">{c.name}</span>
                    </TableCell>
                    <TableCell>{c.phone}</TableCell>
                    <TableCell className="text-center">{c.bookings}</TableCell>
                    <TableCell>{c.joined}</TableCell>
                  </TableRow>
                );
              })
            )}
          </TableBody>
        </Table>
      </Card>
    </div>
  );
}
