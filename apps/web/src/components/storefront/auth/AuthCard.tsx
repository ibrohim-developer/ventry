"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { useTranslations } from "next-intl";
import { Eye, EyeOff } from "lucide-react";
import { Link, useRouter } from "@/i18n/navigation";
import { writeSession } from "@/lib/session";
import { useAuthStore } from "@/lib/stores/auth-store";
import { cn } from "@/lib/utils";

const STRAPI_URL = process.env.NEXT_PUBLIC_STRAPI_URL ?? "http://localhost:1337";

const loginSchema = z.object({
  email: z.string().min(1),
  password: z.string().min(1),
});
const registerSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  phone: z.string().min(7),
  password: z.string().min(8),
  isOwner: z.boolean().optional(),
});

const fieldClass =
  "h-[52px] w-full rounded-[13px] border border-espace-line-3 bg-white px-4 text-[15.5px] text-espace-ink outline-none transition placeholder:text-espace-hint focus:border-espace-ink";

export function AuthCard({ mode }: { mode: "login" | "register" }) {
  const isLogin = mode === "login";
  const t = useTranslations("sf.auth");
  const router = useRouter();
  const setAuth = useAuthStore((s) => s.setAuth);

  const [showPw, setShowPw] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [socialNote, setSocialNote] = useState(false);
  const [forgotNote, setForgotNote] = useState(false);

  const { register, handleSubmit, setValue, formState: { isSubmitting } } =
    useForm<Record<string, unknown>>();

  // Prefill from the Hosts final-CTA (?name=&phone=). Read client-side so the
  // page needs no Suspense boundary for useSearchParams.
  useEffect(() => {
    if (isLogin) return;
    const q = new URLSearchParams(window.location.search);
    const name = q.get("name");
    const phone = q.get("phone");
    if (name) setValue("name", name);
    if (phone) setValue("phone", phone);
    if (q.get("owner") === "1") setValue("isOwner", true);
  }, [isLogin, setValue]);

  const onSubmit = handleSubmit(async (raw) => {
    setError(null);
    try {
      if (isLogin) {
        const v = loginSchema.parse(raw);
        const res = await fetch(`${STRAPI_URL}/api/auth/local`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ identifier: v.email, password: v.password }),
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data?.error?.message ?? "login failed");
        writeSession({ jwt: data.jwt, user: data.user });
        setAuth({ jwt: data.jwt, user: data.user });
        router.replace("/dashboard");
      } else {
        const v = registerSchema.parse(raw);
        const res = await fetch(`${STRAPI_URL}/api/auth/local/register`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            username: v.email,
            email: v.email,
            password: v.password,
            fullName: v.name,
            phone: v.phone,
            ownerIntent: v.isOwner ?? false,
          }),
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data?.error?.message ?? "register failed");
        writeSession({ jwt: data.jwt, user: data.user });
        setAuth({ jwt: data.jwt, user: data.user });
        router.replace(v.isOwner ? "/owner" : "/account");
      }
    } catch (e) {
      if (e instanceof z.ZodError) setError(e.issues.map((i) => i.message).join(", "));
      else setError(e instanceof Error ? e.message : "error");
    }
  });

  return (
    <div className="mx-auto flex w-full max-w-[412px] flex-1 flex-col justify-center py-10">
      <h1 className="m-0 mb-2 text-[34px] font-bold tracking-[-0.03em]">
        {isLogin ? t("loginHeading") : t("registerHeading")}
      </h1>
      <p className="m-0 mb-[30px] text-base text-espace-gray [text-wrap:pretty]">
        {isLogin ? t("loginSubheading") : t("registerSubheading")}
      </p>

      {/* social */}
      <div className="mb-6 flex flex-col gap-[11px]">
        <button type="button" onClick={() => setSocialNote(true)} className="flex h-[52px] w-full items-center justify-center gap-3 rounded-[13px] border border-espace-line-3 bg-white text-[15.5px] font-semibold text-espace-ink transition hover:bg-[#F8F7F4]">
          <svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.27-4.74 3.27-8.1z" /><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84A11 11 0 0 0 12 23z" /><path fill="#FBBC05" d="M5.84 14.1a6.6 6.6 0 0 1 0-4.2V7.06H2.18a11 11 0 0 0 0 9.88l3.66-2.84z" /><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1A11 11 0 0 0 2.18 7.06l3.66 2.84C6.71 7.3 9.14 5.38 12 5.38z" /></svg>
          {t("google")}
        </button>
        <button type="button" onClick={() => setSocialNote(true)} className="flex h-[52px] w-full items-center justify-center gap-3 rounded-[13px] border border-espace-line-3 bg-white text-[15.5px] font-semibold text-espace-ink transition hover:bg-[#F8F7F4]">
          <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="#1A1A1A"><path d="M17.05 12.54c-.03-2.6 2.12-3.85 2.22-3.91-1.21-1.77-3.1-2.01-3.77-2.04-1.6-.16-3.13.94-3.94.94-.81 0-2.07-.92-3.4-.89-1.75.03-3.36 1.02-4.26 2.58-1.82 3.16-.47 7.84 1.3 10.41.86 1.26 1.89 2.67 3.24 2.62 1.3-.05 1.79-.84 3.36-.84 1.57 0 2.01.84 3.39.81 1.4-.02 2.29-1.28 3.15-2.55.99-1.46 1.4-2.87 1.42-2.94-.03-.01-2.72-1.04-2.75-4.13M14.54 4.6c.72-.87 1.2-2.08 1.07-3.28-1.03.04-2.28.69-3.02 1.55-.66.77-1.24 2-1.08 3.18 1.15.09 2.32-.58 3.03-1.45" /></svg>
          {t("apple")}
        </button>
        {socialNote && <p className="text-center text-[13px] text-espace-faint">{t("socialSoon")}</p>}
      </div>

      <div className="mb-6 flex items-center gap-3.5">
        <div className="h-px flex-1 bg-espace-line-2" />
        <span className="text-[13px] font-medium text-espace-faint">{t("orEmail")}</span>
        <div className="h-px flex-1 bg-espace-line-2" />
      </div>

      <form onSubmit={onSubmit} className="flex flex-col gap-4">
        {!isLogin && (
          <label className="block">
            <span className="mb-[7px] block text-[13px] font-semibold text-espace-slate">{t("name")}</span>
            <input {...register("name")} placeholder={t("namePlaceholder")} className={fieldClass} />
          </label>
        )}
        <label className="block">
          <span className="mb-[7px] block text-[13px] font-semibold text-espace-slate">{t("email")}</span>
          <input {...register("email")} type="email" autoComplete="email" placeholder={t("emailPlaceholder")} className={fieldClass} />
        </label>
        {!isLogin && (
          <label className="block">
            <span className="mb-[7px] block text-[13px] font-semibold text-espace-slate">{t("phone")}</span>
            <input {...register("phone")} type="tel" placeholder={t("phonePlaceholder")} className={fieldClass} />
          </label>
        )}
        <label className="block">
          <div className="mb-[7px] flex items-center justify-between">
            <span className="text-[13px] font-semibold text-espace-slate">{t("password")}</span>
            {isLogin && (
              <button
                type="button"
                onClick={() => setForgotNote(true)}
                className="text-[13px] font-semibold text-espace-sand hover:underline"
              >
                {t("forgot")}
              </button>
            )}
          </div>
          <div className="relative">
            <input
              {...register("password")}
              type={showPw ? "text" : "password"}
              autoComplete={isLogin ? "current-password" : "new-password"}
              placeholder={isLogin ? t("pwLoginPlaceholder") : t("pwRegisterPlaceholder")}
              className={cn(fieldClass, "pr-12")}
            />
            <button
              type="button"
              onClick={() => setShowPw((v) => !v)}
              aria-label={showPw ? t("hidePassword") : t("showPassword")}
              className="absolute right-2 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center text-espace-faint transition hover:text-espace-ink"
            >
              {showPw ? <EyeOff className="h-[19px] w-[19px]" strokeWidth={1.9} /> : <Eye className="h-[19px] w-[19px]" strokeWidth={1.9} />}
            </button>
          </div>
          {isLogin && forgotNote && <p className="mt-1.5 text-[13px] text-espace-faint">{t("forgotSoon")}</p>}
        </label>

        {!isLogin && (
          <label className="flex items-center gap-2.5 text-sm text-espace-slate">
            <input type="checkbox" {...register("isOwner")} className="h-4 w-4 accent-espace-ink" />
            {t("iAmOwner")}
          </label>
        )}

        {error && <p className="text-sm text-red-600">{error}</p>}

        <button type="submit" disabled={isSubmitting} className="mt-2 h-[54px] w-full rounded-[13px] bg-espace-ink text-base font-semibold text-white transition hover:bg-black disabled:opacity-60">
          {isLogin ? t("loginSubmit") : t("registerSubmit")}
        </button>
      </form>

      <div className="mt-6 text-center text-[15px] text-espace-gray">
        {isLogin ? t("toRegisterPrompt") : t("toLoginPrompt")}{" "}
        <Link
          href={isLogin ? "/auth/register" : "/auth/login"}
          className="cursor-pointer border-b border-espace-ink pb-px font-semibold text-espace-ink"
        >
          {isLogin ? t("toRegister") : t("toLogin")}
        </Link>
      </div>

      {!isLogin && (
        <p className="mx-auto mt-[22px] max-w-[340px] text-center text-[13px] leading-relaxed text-espace-faint [text-wrap:pretty]">
          {t("terms")}
        </p>
      )}
    </div>
  );
}
