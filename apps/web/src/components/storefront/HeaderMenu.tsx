"use client";

import { useState, useTransition } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Menu } from "lucide-react";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { localeNames, locales, type Locale } from "@/i18n/config";
import { usePathname, useRouter, Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

/**
 * The "Menyu" dropdown in the storefront header. Mirrors the Espace design's
 * customer menu: sign-in, help, a language switch, and a link to the owner side.
 */
export function HeaderMenu() {
  const t = useTranslations("sf.header");
  const locale = useLocale() as Locale;
  const pathname = usePathname();
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [open, setOpen] = useState(false);

  const switchLocale = (target: Locale) => {
    if (target !== locale) {
      startTransition(() => router.replace(pathname, { locale: target }));
    }
    setOpen(false);
  };

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger
        className={cn(
          "flex h-11 items-center gap-2.5 rounded-full border border-espace-line-3 bg-gradient-to-b from-white to-espace-cream-3 px-[18px] text-sm font-semibold text-espace-ink shadow-[0_1px_2px_rgba(26,26,26,0.06)] transition hover:to-[#EDEBE6]",
          isPending && "opacity-60",
        )}
      >
        {t("menu")}
        <Menu className="h-4 w-4" />
      </PopoverTrigger>
      <PopoverContent
        align="end"
        sideOffset={10}
        className="w-[260px] rounded-[20px] border-espace-line-2 bg-white p-[22px] shadow-[0_24px_50px_-18px_rgba(26,26,26,0.32)]"
      >
        <div className="mb-[18px] text-[17px] font-bold tracking-[-0.01em] text-espace-ink">
          {t("menuForCustomers")}
        </div>
        <div className="flex flex-col gap-[18px] border-b border-espace-line-2 pb-[18px]">
          <Link
            href="/auth/login"
            onClick={() => setOpen(false)}
            className="text-[15px] font-semibold text-espace-sand hover:opacity-80"
          >
            {t("signInOrRegister")}
          </Link>
          <a href="#" className="text-[15px] font-medium text-espace-ink hover:text-espace-slate">
            {t("helpCenter")}
          </a>
          <div className="flex flex-col gap-2.5">
            {locales.map((l) => (
              <button
                key={l}
                type="button"
                onClick={() => switchLocale(l)}
                className={cn(
                  "text-left text-[15px] font-medium text-espace-ink hover:text-espace-slate",
                  l === locale && "text-espace-sand",
                )}
              >
                {localeNames[l]}
              </button>
            ))}
          </div>
        </div>
        <Link
          href="/host"
          onClick={() => setOpen(false)}
          className="flex items-center justify-between pt-[18px] text-[15px] font-bold text-espace-ink"
        >
          {t("forBusiness")}
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </Link>
      </PopoverContent>
    </Popover>
  );
}
