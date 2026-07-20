import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { HeaderMenu } from "@/components/storefront/HeaderMenu";

export async function SiteHeader() {
  const t = await getTranslations("sf.header");
  return (
    <header className="sticky top-0 z-50 border-b border-espace-line bg-white/[0.86] backdrop-blur-lg">
      <div className="mx-auto flex h-20 max-w-[1240px] items-center justify-between gap-10 px-6 md:px-12">
        <Link href="/" className="flex items-center gap-3">
          <span className="flex h-6 w-6 items-center justify-center rounded-[7px] bg-espace-ink">
            <span className="h-[9px] w-[9px] rounded-[2px] bg-white" />
          </span>
          <span className="text-lg font-bold tracking-[-0.01em] text-espace-ink">Ventry</span>
        </Link>

        <div className="flex items-center gap-3 md:gap-[18px]">
          <Link
            href="/auth/login"
            className="hidden text-[15px] font-semibold text-espace-ink hover:text-espace-slate sm:block"
          >
            {t("signIn")}
          </Link>
          <Link
            href="/host"
            className="hidden h-11 items-center rounded-full border border-espace-line-3 bg-gradient-to-b from-white to-espace-cream-3 px-[22px] text-sm font-semibold text-espace-ink shadow-[0_1px_2px_rgba(26,26,26,0.06)] transition hover:to-[#EDEBE6] lg:flex"
          >
            {t("createProfile")}
          </Link>
          <HeaderMenu />
        </div>
      </div>
    </header>
  );
}
