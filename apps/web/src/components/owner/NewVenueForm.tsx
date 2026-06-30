"use client";

import { useForm } from "react-hook-form";
import { z } from "zod";
import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { readSession } from "@/lib/session";

const STRAPI_URL = process.env.NEXT_PUBLIC_STRAPI_URL ?? "http://localhost:1337";

const schema = z.object({
  title: z.string().min(3),
  venueType: z.enum(["wedding_hall", "restaurant_cafe", "conference", "outdoor"]),
  city: z.string().min(1),
  addressLine: z.string().optional(),
  capacityMin: z.coerce.number().int().min(1).optional(),
  capacityMax: z.coerce.number().int().min(1).optional(),
  priceFrom: z.coerce.number().min(0).optional(),
  description: z.string().optional(),
  lat: z.coerce.number().optional(),
  lng: z.coerce.number().optional(),
});

export function NewVenueForm() {
  const t = useTranslations();
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<Record<string, any>>();

  const onSubmit = handleSubmit(async (raw) => {
    setError(null);
    const parsed = schema.safeParse(raw);
    if (!parsed.success) {
      setError(parsed.error.issues.map((i) => i.message).join(", "));
      return;
    }
    const values = parsed.data;
    const s = readSession();
    if (!s) {
      router.replace("/auth/login");
      return;
    }
    const slug = values.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
    try {
      const res = await fetch(`${STRAPI_URL}/api/venues`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${s.jwt}` },
        body: JSON.stringify({
          data: {
            title: values.title,
            slug: `${slug}-${Date.now().toString(36)}`,
            venueType: values.venueType,
            capacityMin: values.capacityMin,
            capacityMax: values.capacityMax,
            priceFrom: values.priceFrom,
            currency: "UZS",
            description: values.description,
            location: {
              city: values.city,
              addressLine: values.addressLine,
              lat: values.lat,
              lng: values.lng,
            },
            // status is forced to pending_review by Strapi lifecycle hook
          },
        }),
      });
      if (!res.ok) throw new Error(await res.text());
      router.replace("/owner");
    } catch (e) {
      setError(e instanceof Error ? e.message : "error");
    }
  });

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <h1 className="text-2xl font-semibold mb-4">{t("owner.addVenue")}</h1>

      <div>
        <label className="block text-sm font-medium mb-1">{t("venue.description")}</label>
        <input className="w-full rounded-md border border-neutral-300 px-3 py-2 text-sm" {...register("title")} placeholder="Nomi" />
        {errors.title && <p className="text-xs text-red-600 mt-1">{errors.title.message as string}</p>}
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">{t("search.type")}</label>
        <select className="w-full rounded-md border border-neutral-300 px-3 py-2 text-sm" {...register("venueType")}>
          <option value="wedding_hall">{t("venueTypes.wedding_hall")}</option>
          <option value="restaurant_cafe">{t("venueTypes.restaurant_cafe")}</option>
          <option value="conference">{t("venueTypes.conference")}</option>
          <option value="outdoor">{t("venueTypes.outdoor")}</option>
        </select>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="block text-sm font-medium mb-1">{t("search.city")}</label>
          <input className="w-full rounded-md border border-neutral-300 px-3 py-2 text-sm" {...register("city")} />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">{t("venue.address")}</label>
          <input className="w-full rounded-md border border-neutral-300 px-3 py-2 text-sm" {...register("addressLine")} />
        </div>
      </div>

      <div className="grid grid-cols-3 gap-3">
        <div>
          <label className="block text-sm font-medium mb-1">min</label>
          <input type="number" className="w-full rounded-md border border-neutral-300 px-3 py-2 text-sm" {...register("capacityMin")} />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">max</label>
          <input type="number" className="w-full rounded-md border border-neutral-300 px-3 py-2 text-sm" {...register("capacityMax")} />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">{t("search.price")}</label>
          <input type="number" className="w-full rounded-md border border-neutral-300 px-3 py-2 text-sm" {...register("priceFrom")} />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="block text-sm font-medium mb-1">lat</label>
          <input type="number" step="any" className="w-full rounded-md border border-neutral-300 px-3 py-2 text-sm" {...register("lat")} />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">lng</label>
          <input type="number" step="any" className="w-full rounded-md border border-neutral-300 px-3 py-2 text-sm" {...register("lng")} />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">{t("venue.description")}</label>
        <textarea rows={4} className="w-full rounded-md border border-neutral-300 px-3 py-2 text-sm" {...register("description")} />
      </div>

      {error && <p className="text-sm text-red-600">{error}</p>}
      <button
        type="submit"
        disabled={isSubmitting}
        className="rounded-md bg-brand-600 px-5 py-2 text-white font-medium hover:bg-brand-700 disabled:opacity-60"
      >
        {isSubmitting ? t("common.loading") : t("common.save")}
      </button>
    </form>
  );
}
