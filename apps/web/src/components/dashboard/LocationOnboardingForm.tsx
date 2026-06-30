"use client";

import { useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useQuery } from "@tanstack/react-query";
import { useTranslations } from "next-intl";
import { Building2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { strapiFetch, type StrapiEntity, type StrapiList } from "@/lib/strapi";
import { useCreateLocation } from "@/lib/hooks/use-locations";

type City = StrapiEntity<{ name: string }>;

function buildSchema(messages: {
  nameRequired: string;
  addressRequired: string;
  capacityInvalid: string;
}) {
  return z.object({
    name: z.string().refine((v) => v.trim().length >= 2, messages.nameRequired),
    address: z
      .string()
      .refine((v) => v.trim().length >= 2, messages.addressRequired),
    capacity: z.coerce.number().int().min(1, messages.capacityInvalid),
    cityId: z.string().optional(),
  });
}

type FormValues = z.infer<ReturnType<typeof buildSchema>>;

export function LocationOnboardingForm() {
  const t = useTranslations("dashboard.location.onboarding");
  const createLocation = useCreateLocation();
  const [submitError, setSubmitError] = useState<string | null>(null);

  const citiesQuery = useQuery({
    queryKey: ["cities"],
    queryFn: () =>
      strapiFetch<StrapiList<City>>("/cities", {
        query: { "sort[0]": "name:asc", "pagination[pageSize]": 100 },
      }),
    staleTime: 5 * 60_000,
  });

  const schema = useMemo(
    () =>
      buildSchema({
        nameRequired: t("nameRequired"),
        addressRequired: t("addressRequired"),
        capacityInvalid: t("capacityInvalid"),
      }),
    [t],
  );

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { name: "", address: "", capacity: 0, cityId: "" },
  });

  const onValid = async (values: FormValues) => {
    setSubmitError(null);
    try {
      await createLocation.mutateAsync({
        name: values.name.trim(),
        address: values.address.trim(),
        capacity: values.capacity,
        cityId: values.cityId ? Number(values.cityId) : null,
      });
      // useCreateLocation invalidates ["locations"]; the gate re-renders into
      // the dashboard once the refetched list is non-empty.
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : t("error"));
    }
  };

  return (
    <div className="mx-auto flex min-h-[60vh] max-w-lg flex-col justify-center">
      <div className="rounded-xl border bg-background p-6 shadow-sm md:p-8">
        <div className="mb-6 flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-50 text-brand-600">
            <Building2 className="h-5 w-5" />
          </span>
          <div>
            <h1 className="text-lg font-semibold">{t("title")}</h1>
            <p className="text-sm text-muted-foreground">{t("subtitle")}</p>
          </div>
        </div>

        <form onSubmit={handleSubmit(onValid)} className="space-y-4">
          <div className="space-y-1.5">
            <Label htmlFor="loc-name">{t("name")}</Label>
            <Input id="loc-name" autoFocus {...register("name")} />
            {errors.name && (
              <p className="text-sm text-destructive">{errors.name.message}</p>
            )}
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="loc-address">{t("address")}</Label>
            <Input id="loc-address" {...register("address")} />
            {errors.address && (
              <p className="text-sm text-destructive">
                {errors.address.message}
              </p>
            )}
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label htmlFor="loc-capacity">{t("capacity")}</Label>
              <Input
                id="loc-capacity"
                type="number"
                min={1}
                {...register("capacity")}
              />
              {errors.capacity && (
                <p className="text-sm text-destructive">
                  {errors.capacity.message}
                </p>
              )}
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="loc-city">{t("city")}</Label>
              <select
                id="loc-city"
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                {...register("cityId")}
              >
                <option value="">{t("cityNone")}</option>
                {citiesQuery.data?.data.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {submitError && (
            <p className="text-sm text-destructive">{submitError}</p>
          )}

          <Button type="submit" className="w-full" disabled={isSubmitting}>
            {isSubmitting ? t("submitting") : t("submit")}
          </Button>
        </form>
      </div>
    </div>
  );
}
