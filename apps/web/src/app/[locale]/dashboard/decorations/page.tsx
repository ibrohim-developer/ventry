"use client";

import { useMemo, useState } from "react";
import { MoreHorizontal, Sparkles } from "lucide-react";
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
  useCreateDecoration,
  useDeleteDecoration,
  useDecorationsByLocation,
  useUpdateDecoration,
} from "@/lib/hooks/use-decorations";
import type { DecorationEntity } from "@/lib/api/decorations";
import { strapiMediaUrl } from "@/lib/strapi";
import { money } from "@/lib/currency";

export default function DecorationsPage() {
  const t = useTranslations("dashboard.decorations");
  const locale = useLocale();

  const { data: locationsData } = useLocations();
  const location = locationsData?.data?.[0];
  const locationId = location?.id ?? null;

  const { data, isLoading, isError, error } =
    useDecorationsByLocation(locationId);
  const createMutation = useCreateDecoration();
  const updateMutation = useUpdateDecoration();
  const deleteMutation = useDeleteDecoration();

  const [dialogOpen, setDialogOpen] = useState(false);
  const [editing, setEditing] = useState<DecorationEntity | null>(null);

  const rows = data?.data ?? [];

  const initial = useMemo(() => {
    if (!editing) return undefined;
    return {
      name: editing.name,
      price: editing.pricePerUnit ?? null,
      imageUrl: editing.image
        ? strapiMediaUrl(editing.image.formats?.small?.url ?? editing.image.url)
        : null,
    };
  }, [editing]);

  const openCreate = () => {
    setEditing(null);
    setDialogOpen(true);
  };
  const openEdit = (decoration: DecorationEntity) => {
    setEditing(decoration);
    setDialogOpen(true);
  };

  const handleSubmit = async (values: OptionFormValues) => {
    const input = {
      name: values.name,
      pricePerUnit: values.price,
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
          <TableCell colSpan={4} className="py-10 text-center text-muted-foreground">
            {t("loading")}
          </TableCell>
        </TableRow>
      );
    }
    if (isError) {
      return (
        <TableRow>
          <TableCell colSpan={4} className="py-10 text-center text-destructive">
            {error instanceof Error ? error.message : t("loadError")}
          </TableCell>
        </TableRow>
      );
    }
    if (rows.length === 0) {
      return (
        <TableRow>
          <TableCell colSpan={4} className="py-10 text-center text-muted-foreground">
            {t("empty")}
          </TableCell>
        </TableRow>
      );
    }
    return rows.map((d) => {
      const thumbUrl = d.image
        ? strapiMediaUrl(d.image.formats?.small?.url ?? d.image.url)
        : null;
      const fullUrl = d.image ? strapiMediaUrl(d.image.url) : null;
      return (
        <TableRow key={d.documentId}>
          <TableCell>
            <CatalogImageCell
              thumbUrl={thumbUrl}
              fullUrl={fullUrl}
              fallbackIcon={Sparkles}
              alt={d.name}
            />
          </TableCell>
          <TableCell className="font-medium">{d.name}</TableCell>
          <TableCell className="text-right">
            {d.pricePerUnit != null
              ? money(Number(d.pricePerUnit), locale)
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
                <DropdownMenuItem onClick={() => openEdit(d)}>
                  {t("rowActions.edit")}
                </DropdownMenuItem>
                <DropdownMenuItem
                  className="text-destructive"
                  onClick={() => deleteMutation.mutate(d.documentId)}
                >
                  {t("rowActions.delete")}
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </TableCell>
        </TableRow>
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
        showDescription={false}
        initial={initial}
        labels={{
          name: t("form.name"),
          description: t("form.description"),
          price: t("form.price"),
          image: t("form.image"),
          imageHint: t("form.imageHint"),
          save: t("form.save"),
          cancel: t("form.cancel"),
          nameRequired: t("form.nameRequired"),
          priceInvalid: t("form.priceInvalid"),
          imageRequired: t("form.imageRequired"),
        }}
        onSubmit={handleSubmit}
      />
    </div>
  );
}
