"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { useRouter } from "@/i18n/navigation";

/**
 * Final-CTA lead form on the Hosts landing. There's no lead backend yet, so it
 * forwards name/phone into the owner registration flow (AuthCard prefills from
 * these query params).
 */
export function HostsSignupForm() {
  const t = useTranslations("sf.hosts");
  const router = useRouter();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");

  const go = () => {
    const params = new URLSearchParams({ owner: "1" });
    if (name.trim()) params.set("name", name.trim());
    if (phone.trim()) params.set("phone", phone.trim());
    router.push(`/auth/register?${params.toString()}`);
  };

  const inputClass =
    "h-[58px] min-w-[160px] flex-1 rounded-[14px] border border-white/[0.18] bg-white/[0.06] px-5 text-base text-white outline-none transition placeholder:text-white/60 focus:border-white/50";

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        go();
      }}
      className="mx-auto flex max-w-[520px] flex-wrap gap-3"
    >
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        aria-label={t("finalNamePlaceholder")}
        autoComplete="name"
        placeholder={t("finalNamePlaceholder")}
        className={inputClass}
      />
      <input
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
        type="tel"
        inputMode="tel"
        autoComplete="tel"
        aria-label={t("finalPhonePlaceholder")}
        placeholder={t("finalPhonePlaceholder")}
        className={inputClass}
      />
      <button
        type="submit"
        className="h-[58px] whitespace-nowrap rounded-[14px] bg-white px-[30px] text-base font-bold text-espace-ink transition hover:bg-[#F0EEE9]"
      >
        {t("finalSubmit")}
      </button>
    </form>
  );
}
