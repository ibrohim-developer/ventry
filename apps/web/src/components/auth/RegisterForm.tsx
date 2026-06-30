"use client";

import { useForm } from "react-hook-form";
import { z } from "zod";
import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { writeSession } from "@/lib/session";
import { useAuthStore } from "@/lib/stores/auth-store";

const schema = z.object({
  fullName: z.string().min(2),
  email: z.string().email(),
  phone: z.string().min(7),
  password: z.string().min(6),
  isOwner: z.boolean().optional(),
});

const STRAPI_URL = process.env.NEXT_PUBLIC_STRAPI_URL ?? "http://localhost:1337";

export function RegisterForm() {
  const t = useTranslations();
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const setAuth = useAuthStore((s) => s.setAuth);
  const { register, handleSubmit, formState: { isSubmitting, errors } } = useForm<Record<string, any>>();

  const onSubmit = handleSubmit(async (raw) => {
    setError(null);
    const parsed = schema.safeParse(raw);
    if (!parsed.success) {
      setError(parsed.error.issues.map((i) => i.message).join(", "));
      return;
    }
    const values = parsed.data;
    try {
      const res = await fetch(`${STRAPI_URL}/api/auth/local/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          username: values.email,
          email: values.email,
          password: values.password,
          fullName: values.fullName,
          phone: values.phone,
          ownerIntent: values.isOwner ?? false,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error?.message ?? "register failed");
      writeSession({ jwt: data.jwt, user: data.user });
      setAuth({ jwt: data.jwt, user: data.user });
      router.replace(values.isOwner ? "/owner" : "/account");
    } catch (e) {
      setError(e instanceof Error ? e.message : "error");
    }
  });

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div>
        <label className="block text-sm font-medium mb-1">{t("auth.fullName")}</label>
        <input className="w-full rounded-md border border-neutral-300 px-3 py-2 text-sm" {...register("fullName")} />
        {errors.fullName && <p className="text-xs text-red-600 mt-1">{errors.fullName.message as string}</p>}
      </div>
      <div>
        <label className="block text-sm font-medium mb-1">{t("auth.email")}</label>
        <input type="email" className="w-full rounded-md border border-neutral-300 px-3 py-2 text-sm" {...register("email")} />
        {errors.email && <p className="text-xs text-red-600 mt-1">{errors.email.message as string}</p>}
      </div>
      <div>
        <label className="block text-sm font-medium mb-1">{t("auth.phone")}</label>
        <input type="tel" placeholder="+998 ..." className="w-full rounded-md border border-neutral-300 px-3 py-2 text-sm" {...register("phone")} />
        {errors.phone && <p className="text-xs text-red-600 mt-1">{errors.phone.message as string}</p>}
      </div>
      <div>
        <label className="block text-sm font-medium mb-1">{t("auth.password")}</label>
        <input type="password" className="w-full rounded-md border border-neutral-300 px-3 py-2 text-sm" {...register("password")} />
        {errors.password && <p className="text-xs text-red-600 mt-1">{errors.password.message as string}</p>}
      </div>
      <label className="flex items-center gap-2 text-sm">
        <input type="checkbox" {...register("isOwner")} />
        {t("auth.iAmOwner")}
      </label>
      {error && <p className="text-sm text-red-600">{error}</p>}
      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full rounded-md bg-brand-600 px-4 py-2 text-white font-medium hover:bg-brand-700 disabled:opacity-60"
      >
        {isSubmitting ? t("common.loading") : t("auth.submit")}
      </button>
    </form>
  );
}
