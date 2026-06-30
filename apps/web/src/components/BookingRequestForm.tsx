"use client";

import { useForm } from "react-hook-form";
import { z } from "zod";
import { useState } from "react";
import { useTranslations } from "next-intl";
import { useAuthStore } from "@/lib/stores/auth-store";

const schema = z.object({
  eventDate: z.string().min(1),
  guestCount: z.coerce.number().int().min(1),
  eventType: z.string().optional(),
  contactName: z.string().min(2),
  contactPhone: z.string().min(7),
  contactEmail: z.string().email().optional().or(z.literal("")),
  message: z.string().optional(),
});

export function BookingRequestForm({
  venueDocumentId,
  venueTitle,
}: {
  venueDocumentId: string;
  venueTitle: string;
}) {
  const t = useTranslations();
  const jwt = useAuthStore((s) => s.jwt);
  const [submitState, setSubmitState] = useState<"idle" | "ok" | "error">("idle");
  const [validationError, setValidationError] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<Record<string, any>>();

  const onSubmit = handleSubmit(async (raw) => {
    setValidationError(null);
    const parsed = schema.safeParse(raw);
    if (!parsed.success) {
      setValidationError(parsed.error.issues.map((i) => i.message).join(", "));
      return;
    }
    try {
      const res = await fetch("/api/booking-requests", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          // When logged in, forward the JWT so the request is linked to the
          // customer (visible later under /account). Guests post anonymously.
          ...(jwt ? { Authorization: `Bearer ${jwt}` } : {}),
        },
        body: JSON.stringify({ ...parsed.data, venueDocumentId, venueTitle }),
      });
      if (!res.ok) throw new Error(await res.text());
      setSubmitState("ok");
      reset();
    } catch {
      setSubmitState("error");
    }
  });

  if (submitState === "ok") {
    return <p className="rounded-md bg-emerald-50 border border-emerald-200 p-3 text-sm text-emerald-800">{t("booking.success")}</p>;
  }

  return (
    <form onSubmit={onSubmit} className="space-y-3">
      <h3 className="font-semibold">{t("booking.title")}</h3>

      <div>
        <label className="block text-xs font-medium mb-1">{t("booking.eventDate")}</label>
        <input type="date" className="w-full rounded-md border border-neutral-300 px-3 py-2 text-sm" {...register("eventDate")} />
        {errors.eventDate && <p className="text-xs text-red-600 mt-1">{errors.eventDate.message as string}</p>}
      </div>

      <div>
        <label className="block text-xs font-medium mb-1">{t("booking.guestCount")}</label>
        <input type="number" min={1} className="w-full rounded-md border border-neutral-300 px-3 py-2 text-sm" {...register("guestCount")} />
        {errors.guestCount && <p className="text-xs text-red-600 mt-1">{errors.guestCount.message as string}</p>}
      </div>

      <div>
        <label className="block text-xs font-medium mb-1">{t("booking.contactName")}</label>
        <input className="w-full rounded-md border border-neutral-300 px-3 py-2 text-sm" {...register("contactName")} />
        {errors.contactName && <p className="text-xs text-red-600 mt-1">{errors.contactName.message as string}</p>}
      </div>

      <div>
        <label className="block text-xs font-medium mb-1">{t("booking.contactPhone")}</label>
        <input type="tel" placeholder="+998 ..." className="w-full rounded-md border border-neutral-300 px-3 py-2 text-sm" {...register("contactPhone")} />
        {errors.contactPhone && <p className="text-xs text-red-600 mt-1">{errors.contactPhone.message as string}</p>}
      </div>

      <div>
        <label className="block text-xs font-medium mb-1">{t("booking.contactEmail")}</label>
        <input type="email" className="w-full rounded-md border border-neutral-300 px-3 py-2 text-sm" {...register("contactEmail")} />
      </div>

      <div>
        <label className="block text-xs font-medium mb-1">{t("booking.message")}</label>
        <textarea rows={3} className="w-full rounded-md border border-neutral-300 px-3 py-2 text-sm" {...register("message")} />
      </div>

      {validationError && (
        <p className="text-sm text-red-600">{validationError}</p>
      )}
      {submitState === "error" && (
        <p className="text-sm text-red-600">{t("booking.error")}</p>
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full rounded-md bg-brand-600 px-4 py-2 text-white font-medium hover:bg-brand-700 disabled:opacity-60"
      >
        {isSubmitting ? t("common.loading") : t("booking.submit")}
      </button>
    </form>
  );
}
