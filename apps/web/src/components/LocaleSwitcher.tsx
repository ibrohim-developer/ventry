"use client";

import { useTransition } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Globe } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { localeNames, locales, type Locale } from "@/i18n/config";
import { usePathname, useRouter } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

type Variant = "ghost" | "header";

export function LocaleSwitcher({ variant = "ghost" }: { variant?: Variant }) {
  const locale = useLocale() as Locale;
  const pathname = usePathname();
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const t = useTranslations("dashboard.navbar");

  const onSelect = (target: Locale) => {
    if (target === locale) return;
    startTransition(() => {
      router.replace(pathname, { locale: target });
    });
  };

  const triggerClass =
    variant === "header"
      ? "inline-flex items-center gap-1 rounded-md px-2 py-1.5 text-sm text-neutral-700 hover:text-brand-600"
      : "inline-flex h-10 w-10 items-center justify-center rounded-md text-muted-foreground hover:bg-accent hover:text-foreground";

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        className={cn(triggerClass, isPending && "opacity-60")}
        aria-label={t("languageSwitcher")}
      >
        <Globe className={cn(variant === "ghost" ? "h-[22px] w-[22px]" : "h-4 w-4")} />
        {variant === "header" && (
          <span className="uppercase">{locale}</span>
        )}
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="min-w-[10rem]">
        {locales.map((l) => (
          <DropdownMenuItem
            key={l}
            onClick={() => onSelect(l)}
            className={cn(l === locale && "font-semibold")}
          >
            <span className="mr-2 w-6 text-xs uppercase text-muted-foreground">
              {l}
            </span>
            {localeNames[l]}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
