"use client";

import { Fragment, useMemo, useState } from "react";
import {
  ChevronDown,
  ChevronRight,
  MoreHorizontal,
  UtensilsCrossed,
} from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { PageHeader } from "@/components/dashboard/PageHeader";
import {
  OptionFormDialog,
  type OptionFormValues,
} from "@/components/dashboard/catalog/OptionFormDialog";
import { CatalogImageCell } from "@/components/dashboard/catalog/CatalogImageCell";
import { useLocations } from "@/lib/hooks/use-locations";
import {
  useCreateMenu,
  useDeleteMenu,
  useMenusByLocation,
  useUpdateMenu,
} from "@/lib/hooks/use-menus";
import type { MenuEntity } from "@/lib/api/menus";
import { strapiMediaUrl } from "@/lib/strapi";
import { money } from "@/lib/currency";

export default function MenusPage() {
  const t = useTranslations("dashboard.menus");
  const locale = useLocale();

  const { data: locationsData } = useLocations();
  const location = locationsData?.data?.[0];
  const locationId = location?.id ?? null;

  const { data, isLoading, isError, error } = useMenusByLocation(locationId);
  const createMutation = useCreateMenu();
  const updateMutation = useUpdateMenu();
  const deleteMutation = useDeleteMenu();

  const [dialogOpen, setDialogOpen] = useState(false);
  const [editing, setEditing] = useState<MenuEntity | null>(null);
  const [expanded, setExpanded] = useState<string | null>(null);

  const toggleExpanded = (documentId: string) =>
    setExpanded((cur) => (cur === documentId ? null : documentId));

  const rows = data?.data ?? [];

  const initial = useMemo(() => {
    if (!editing) return undefined;
    return {
      name: editing.name,
      items: editing.items,
      price: editing.pricePerPerson ?? null,
      imageUrl: editing.image
        ? strapiMediaUrl(editing.image.formats?.small?.url ?? editing.image.url)
        : null,
    };
  }, [editing]);

  const openCreate = () => {
    setEditing(null);
    setDialogOpen(true);
  };
  const openEdit = (menu: MenuEntity) => {
    setEditing(menu);
    setDialogOpen(true);
  };

  const handleSubmit = async (values: OptionFormValues) => {
    const input = {
      name: values.name,
      items: values.items,
      pricePerPerson: values.price,
      ...(values.image !== undefined ? { image: values.image } : {}),
    };
    if (editing) {
      await updateMutation.mutateAsync({
        documentId: editing.documentId,
        input,
      });
    } else {
      await createMutation.mutateAsync({ ...input, locationId });
    }
  };

  const renderBody = () => {
    if (isLoading) {
      return (
        <TableRow>
          <TableCell colSpan={5} className="py-10 text-center text-muted-foreground">
            {t("loading")}
          </TableCell>
        </TableRow>
      );
    }
    if (isError) {
      return (
        <TableRow>
          <TableCell colSpan={5} className="py-10 text-center text-destructive">
            {error instanceof Error ? error.message : t("loadError")}
          </TableCell>
        </TableRow>
      );
    }
    if (rows.length === 0) {
      return (
        <TableRow>
          <TableCell colSpan={5} className="py-10 text-center text-muted-foreground">
            {t("empty")}
          </TableCell>
        </TableRow>
      );
    }
    return rows.map((m) => {
      const thumbUrl = m.image
        ? strapiMediaUrl(m.image.formats?.small?.url ?? m.image.url)
        : null;
      const fullUrl = m.image ? strapiMediaUrl(m.image.url) : null;
      const isOpen = expanded === m.documentId;
      const items = (m.items ?? "")
        .split("\n")
        .map((it) => it.trim())
        .filter(Boolean);
      return (
        <Fragment key={m.documentId}>
          <TableRow
            className="cursor-pointer"
            onClick={() => toggleExpanded(m.documentId)}
          >
            <TableCell className="w-10 text-muted-foreground">
              {isOpen ? (
                <ChevronDown className="h-4 w-4" />
              ) : (
                <ChevronRight className="h-4 w-4" />
              )}
            </TableCell>
            <TableCell>
              <CatalogImageCell
                thumbUrl={thumbUrl}
                fullUrl={fullUrl}
                fallbackIcon={UtensilsCrossed}
                alt={m.name}
              />
            </TableCell>
            <TableCell className="font-medium">{m.name}</TableCell>
            <TableCell className="text-right">
              {m.pricePerPerson != null
                ? money(Number(m.pricePerPerson), locale)
                : "—"}
            </TableCell>
            <TableCell onClick={(ev) => ev.stopPropagation()}>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon" className="h-8 w-8">
                    <MoreHorizontal className="h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem onClick={() => openEdit(m)}>
                    {t("rowActions.edit")}
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    className="text-destructive"
                    onClick={() => deleteMutation.mutate(m.documentId)}
                  >
                    {t("rowActions.delete")}
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </TableCell>
          </TableRow>
          {isOpen && (
            <TableRow className="hover:bg-transparent">
              <TableCell colSpan={5} className="bg-muted/30 p-0">
                <div className="px-6 py-4">
                  <div className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                    {t("itemsTitle")}
                  </div>
                  {items.length > 0 ? (
                    <Table>
                      <TableBody>
                        {items.map((it, i) => (
                          <TableRow key={i}>
                            <TableCell className="text-muted-foreground">
                              {i + 1}
                            </TableCell>
                            <TableCell>{it}</TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  ) : (
                    <p className="text-sm text-muted-foreground">
                      {t("noItems")}
                    </p>
                  )}
                </div>
              </TableCell>
            </TableRow>
          )}
        </Fragment>
      );
    });
  };

  return (
    <div>
      <PageHeader
        title={t("title")}
        description={t("description")}
        actionLabel={t("newAction")}
        onAction={openCreate}
      />
      <Card className="overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow className="bg-muted/40">
              <TableHead className="w-10" />
              <TableHead className="w-20">{t("columns.image")}</TableHead>
              <TableHead>{t("columns.name")}</TableHead>
              <TableHead className="text-right">{t("columns.price")}</TableHead>
              <TableHead className="w-12" />
            </TableRow>
          </TableHeader>
          <TableBody>{renderBody()}</TableBody>
        </Table>
      </Card>

      <OptionFormDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        title={editing ? t("form.editTitle") : t("form.newTitle")}
        showItems
        showDescription={false}
        initial={initial}
        labels={{
          name: t("form.name"),
          description: t("form.description"),
          items: t("form.items"),
          addItem: t("form.addItem"),
          removeItem: t("form.removeItem"),
          price: t("form.price"),
          image: t("form.image"),
          imageHint: t("form.imageHint"),
          save: t("form.save"),
          cancel: t("form.cancel"),
          nameRequired: t("form.nameRequired"),
          priceInvalid: t("form.priceInvalid"),
          itemsRequired: t("form.itemsRequired"),
          imageRequired: t("form.imageRequired"),
        }}
        onSubmit={handleSubmit}
      />
    </div>
  );
}
