import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";

export async function SiteFooter() {
  const t = await getTranslations("sf.footer");
  const year = 2026;

  const columns: { title: string; links: { label: string; href: string }[] }[] = [
    {
      title: t("customers"),
      links: [
        { label: t("browse"), href: "/venues" },
        { label: t("help"), href: "#" },
        { label: t("login"), href: "/auth/login" },
      ],
    },
    {
      title: t("owners"),
      links: [
        { label: t("listVenue"), href: "/host" },
        { label: t("login"), href: "/auth/login" },
      ],
    },
    {
      title: t("company"),
      links: [{ label: t("about"), href: "#" }],
    },
  ];

  return (
    <footer className="mt-[130px] border-t border-espace-line bg-white">
      <div className="mx-auto grid max-w-[1240px] gap-12 px-6 py-16 md:grid-cols-[1.4fr_1fr_1fr_1fr] md:px-12">
        <div>
          <div className="flex items-center gap-3">
            <span className="flex h-6 w-6 items-center justify-center rounded-[7px] bg-espace-ink">
              <span className="h-[9px] w-[9px] rounded-[2px] bg-white" />
            </span>
            <span className="text-lg font-bold tracking-[-0.01em] text-espace-ink">Ventry</span>
          </div>
          <p className="mt-4 max-w-[280px] text-[15px] leading-relaxed text-espace-gray">
            {t("tagline")}
          </p>
        </div>
        {columns.map((col) => (
          <div key={col.title}>
            <div className="mb-4 text-[13px] font-bold uppercase tracking-[0.05em] text-espace-faint">
              {col.title}
            </div>
            <ul className="flex flex-col gap-3">
              {col.links.map((l) => (
                <li key={l.label}>
                  <Link href={l.href} className="text-[15px] text-espace-gray hover:text-espace-ink">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="mx-auto max-w-[1240px] border-t border-espace-line px-6 py-6 text-sm text-espace-faint md:px-12">
        © {year} Ventry — {t("rights")}
      </div>
    </footer>
  );
}
