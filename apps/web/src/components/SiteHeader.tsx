import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { LocaleSwitcher } from "@/components/LocaleSwitcher";

export async function SiteHeader() {
  const t = await getTranslations();
  return (
    <header className="border-b border-neutral-200 bg-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link href="/" className="text-xl font-bold text-brand-600">
          {t("site.name")}
        </Link>
        <nav className="flex items-center gap-3 text-sm md:gap-5">
          <Link href="/venues" className="hover:text-brand-600">{t("nav.venues")}</Link>
          <Link href="/owner" className="hover:text-brand-600">{t("nav.owner")}</Link>
          <LocaleSwitcher variant="header" />
          <Link href="/auth/login" className="rounded-md bg-brand-600 px-3 py-1.5 text-white hover:bg-brand-700">
            {t("nav.login")}
          </Link>
        </nav>
      </div>
    </header>
  );
}
