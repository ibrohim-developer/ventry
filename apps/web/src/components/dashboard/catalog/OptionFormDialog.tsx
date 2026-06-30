"use client";

import * as React from "react";
import { createPortal } from "react-dom";
import { ImagePlus, Pencil, Plus, X } from "lucide-react";
import { Controller, useFieldArray, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAuthStore } from "@/lib/stores/auth-store";
import { uploadFile } from "@/lib/api/upload";
import { groupThousands } from "@/lib/currency";
import { cn } from "@/lib/utils";

export type OptionFormValues = {
  name: string;
  description: string | null;
  /** Only present when `showItems` is enabled (menus). */
  items?: string | null;
  price: number | null;
  /** Uploaded media id when a new image was picked; omitted otherwise. */
  image?: number;
};

export type OptionFormInitial = {
  name?: string;
  description?: string | null;
  items?: string | null;
  price?: number | null;
  imageUrl?: string | null;
};

export type OptionFormLabels = {
  name: string;
  description: string;
  items?: string;
  addItem?: string;
  removeItem?: string;
  price: string;
  image: string;
  imageHint?: string;
  save: string;
  cancel: string;
  nameRequired: string;
  priceInvalid: string;
  itemsRequired?: string;
  imageRequired: string;
};

type Props = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  labels: OptionFormLabels;
  /** Show the per-item inputs (menus only). */
  showItems?: boolean;
  /** Show the `description` field. Defaults to true. */
  showDescription?: boolean;
  initial?: OptionFormInitial;
  onSubmit: (values: OptionFormValues) => Promise<void>;
};

/** Form-internal shape (price stays a string; items are field-array objects). */
type FormShape = {
  name: string;
  description: string;
  price: string;
  items: { value: string }[];
};

function buildSchema(
  messages: {
    nameRequired: string;
    priceInvalid: string;
    itemsRequired: string;
  },
  showItems: boolean,
) {
  return z.object({
    name: z.string().refine((v) => v.trim().length >= 2, messages.nameRequired),
    description: z.string(),
    price: z
      .string()
      .refine(
        (v) => v.trim() !== "" && Number.isFinite(Number(v)) && Number(v) > 0,
        messages.priceInvalid,
      ),
    items: showItems
      ? z
          .array(z.object({ value: z.string() }))
          .refine(
            (arr) => arr.some((i) => i.value.trim().length > 0),
            messages.itemsRequired,
          )
      : z.array(z.object({ value: z.string() })),
  });
}

const EMPTY_ITEMS = [{ value: "" }];

export function OptionFormDialog({
  open,
  onOpenChange,
  title,
  labels,
  showItems = false,
  showDescription = true,
  initial,
  onSubmit,
}: Props) {
  const token = useAuthStore((s) => s.jwt);
  const [mounted, setMounted] = React.useState(false);
  const [file, setFile] = React.useState<File | null>(null);
  const [imageError, setImageError] = React.useState<string | null>(null);
  const [submitError, setSubmitError] = React.useState<string | null>(null);

  const schema = React.useMemo(
    () =>
      buildSchema(
        {
          nameRequired: labels.nameRequired,
          priceInvalid: labels.priceInvalid,
          itemsRequired: labels.itemsRequired ?? "",
        },
        showItems,
      ),
    [labels.nameRequired, labels.priceInvalid, labels.itemsRequired, showItems],
  );

  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormShape>({
    resolver: zodResolver(schema),
    defaultValues: { name: "", description: "", price: "", items: EMPTY_ITEMS },
  });

  const { fields, append, remove } = useFieldArray({ control, name: "items" });

  React.useEffect(() => {
    setMounted(true);
  }, []);

  // Reset the form to the entity being edited each time the dialog opens.
  React.useEffect(() => {
    if (!open) return;
    const parsedItems = (initial?.items ?? "")
      .split("\n")
      .map((it) => it.trim())
      .filter(Boolean);
    reset({
      name: initial?.name ?? "",
      description: initial?.description ?? "",
      price: initial?.price != null ? String(initial.price) : "",
      items: parsedItems.length
        ? parsedItems.map((value) => ({ value }))
        : EMPTY_ITEMS,
    });
    setFile(null);
    setImageError(null);
    setSubmitError(null);
  }, [open, initial, reset]);

  React.useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !isSubmitting) onOpenChange(false);
    };
    document.addEventListener("keydown", onKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [open, isSubmitting, onOpenChange]);

  const previewUrl = React.useMemo(
    () => (file ? URL.createObjectURL(file) : (initial?.imageUrl ?? null)),
    [file, initial?.imageUrl],
  );
  React.useEffect(() => {
    return () => {
      if (file && previewUrl) URL.revokeObjectURL(previewUrl);
    };
  }, [file, previewUrl]);

  // Display the raw digit string grouped by thousands (matches `money()`),
  // while the form value stays a plain digit string for the schema.
  const formatPrice = (raw: string) => {
    if (!raw) return "";
    const n = Number(raw);
    return Number.isFinite(n) ? groupThousands(n) : raw;
  };

  // Removing the last item keeps a single empty input so the list never empties.
  const handleRemoveItem = (index: number) => {
    if (fields.length <= 1) {
      remove(index);
      append({ value: "" });
    } else {
      remove(index);
    }
  };

  const onValid = async (data: FormShape) => {
    setSubmitError(null);
    if (!file && !initial?.imageUrl) {
      setImageError(labels.imageRequired);
      return;
    }
    try {
      let imageId: number | undefined;
      if (file) {
        imageId = (await uploadFile(token, file)).id;
      }
      await onSubmit({
        name: data.name.trim(),
        description:
          showDescription && data.description.trim()
            ? data.description.trim()
            : null,
        ...(showItems
          ? {
              items: (() => {
                const cleaned = data.items
                  .map((i) => i.value.trim())
                  .filter(Boolean);
                return cleaned.length ? cleaned.join("\n") : null;
              })(),
            }
          : {}),
        price: data.price.trim() ? Number(data.price) : null,
        ...(imageId !== undefined ? { image: imageId } : {}),
      });
      onOpenChange(false);
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : "Save failed");
    }
  };

  if (!mounted || !open) return null;

  return createPortal(
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label={title}
    >
      <div
        className="absolute inset-0 bg-black/60"
        onClick={() => !isSubmitting && onOpenChange(false)}
      />
      <form
        onSubmit={handleSubmit(onValid)}
        className="relative z-10 max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-lg border bg-background p-6 shadow-lg"
      >
        <h2 className="text-lg font-semibold">{title}</h2>

        <div className="mt-5 space-y-4">
          <div className="space-y-1.5">
            <Label htmlFor="opt-name">{labels.name}</Label>
            <Input id="opt-name" autoFocus {...register("name")} />
            {errors.name && (
              <p className="text-sm text-destructive">{errors.name.message}</p>
            )}
          </div>

          {showDescription && (
            <div className="space-y-1.5">
              <Label htmlFor="opt-description">{labels.description}</Label>
              <textarea
                id="opt-description"
                rows={2}
                className="flex w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                {...register("description")}
              />
            </div>
          )}

          {showItems && labels.items && (
            <div className="space-y-1.5">
              <Label>{labels.items}</Label>
              <div className="space-y-2">
                {fields.map((field, i) => (
                  <div key={field.id} className="flex items-center gap-2">
                    <Input {...register(`items.${i}.value` as const)} />
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      className="h-9 w-9 shrink-0 text-muted-foreground"
                      onClick={() => handleRemoveItem(i)}
                      aria-label={labels.removeItem}
                      disabled={isSubmitting}
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  </div>
                ))}
              </div>
              <Button
                type="button"
                variant="outline"
                size="sm"
                className="mt-1"
                onClick={() => append({ value: "" })}
                disabled={isSubmitting}
              >
                <Plus className="h-4 w-4" />
                {labels.addItem}
              </Button>
              {errors.items?.root && (
                <p className="text-sm text-destructive">
                  {errors.items.root.message}
                </p>
              )}
            </div>
          )}

          <div className="space-y-1.5">
            <Label htmlFor="opt-price">{labels.price}</Label>
            <Controller
              control={control}
              name="price"
              render={({ field }) => (
                <Input
                  id="opt-price"
                  type="text"
                  inputMode="numeric"
                  value={formatPrice(field.value)}
                  onBlur={field.onBlur}
                  onChange={(e) =>
                    field.onChange(e.target.value.replace(/\D/g, ""))
                  }
                />
              )}
            />
            {errors.price && (
              <p className="text-sm text-destructive">{errors.price.message}</p>
            )}
          </div>

          <div className="space-y-1.5">
            <Label>{labels.image}</Label>
            <div className="flex items-center gap-3">
              <label
                className={cn(
                  "group relative flex h-20 w-32 cursor-pointer items-center justify-center overflow-hidden rounded-md border border-dashed border-input bg-muted/40",
                  isSubmitting && "pointer-events-none opacity-50",
                )}
              >
                {previewUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={previewUrl}
                    alt=""
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <ImagePlus className="h-6 w-6 text-muted-foreground/50" />
                )}
                {previewUrl && (
                  <div className="absolute inset-0 flex flex-col items-center justify-center gap-1 bg-black/60 text-center text-[11px] font-medium text-white opacity-0 transition-opacity group-hover:opacity-100">
                    <Pencil className="h-4 w-4" />
                    {labels.imageHint && <span>{labels.imageHint}</span>}
                  </div>
                )}
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => {
                    setFile(e.target.files?.[0] ?? null);
                    setImageError(null);
                  }}
                />
              </label>
            </div>
            {imageError && (
              <p className="text-sm text-destructive">{imageError}</p>
            )}
          </div>

          {submitError && (
            <p className="text-sm text-destructive">{submitError}</p>
          )}
        </div>

        <div className="mt-6 flex justify-end gap-2">
          <Button
            type="button"
            variant="outline"
            onClick={() => onOpenChange(false)}
            disabled={isSubmitting}
          >
            {labels.cancel}
          </Button>
          <Button type="submit" disabled={isSubmitting}>
            {labels.save}
          </Button>
        </div>
      </form>
    </div>,
    document.body,
  );
}
