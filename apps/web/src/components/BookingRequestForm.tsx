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

const fieldClass =
  "w-full rounded-xl border border-espace-line-3 bg-white px-3.5 py-2.5 text-sm text-espace-ink outline-none transition placeholder:text-espace-hint focus:border-espace-ink";
const labelClass =
  "mb-1.5 block text-[11px] font-bold uppercase tracking-[0.05em] text-espace-hint";
const errorClass = "mt-1 text-xs text-red-600";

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
  } = useForm<Record<string, unknown>>();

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
    return (
      <p className="rounded-xl border border-emerald-200 bg-emerald-50 p-3.5 text-sm text-emerald-800">
        {t("booking.success")}
      </p>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-3.5">
      <div>
        <label className={labelClass}>{t("booking.eventDate")}</label>
        <input type="date" className={fieldClass} {...register("eventDate")} />
        {errors.eventDate && <p className={errorClass}>{errors.eventDate.message as string}</p>}
      </div>

      <div>
        <label className={labelClass}>{t("booking.guestCount")}</label>
        <input type="number" min={1} className={fieldClass} {...register("guestCount")} />
        {errors.guestCount && <p className={errorClass}>{errors.guestCount.message as string}</p>}
      </div>

      <div>
        <label className={labelClass}>{t("booking.contactName")}</label>
        <input className={fieldClass} {...register("contactName")} />
        {errors.contactName && <p className={errorClass}>{errors.contactName.message as string}</p>}
      </div>

      <div>
        <label className={labelClass}>{t("booking.contactPhone")}</label>
        <input type="tel" placeholder="+998 ..." className={fieldClass} {...register("contactPhone")} />
        {errors.contactPhone && <p className={errorClass}>{errors.contactPhone.message as string}</p>}
      </div>

      <div>
        <label className={labelClass}>{t("booking.contactEmail")}</label>
        <input type="email" className={fieldClass} {...register("contactEmail")} />
      </div>

      <div>
        <label className={labelClass}>{t("booking.message")}</label>
        <textarea rows={3} className={fieldClass} {...register("message")} />
      </div>

      {validationError && <p className="text-sm text-red-600">{validationError}</p>}
      {submitState === "error" && <p className="text-sm text-red-600">{t("booking.error")}</p>}

      <button
        type="submit"
        disabled={isSubmitting}
        className="h-[54px] w-full rounded-[13px] bg-espace-ink text-base font-semibold text-white transition hover:bg-black disabled:opacity-60"
      >
        {isSubmitting ? t("common.loading") : t("venue.bookNow")}
      </button>
    </form>
  );
}
