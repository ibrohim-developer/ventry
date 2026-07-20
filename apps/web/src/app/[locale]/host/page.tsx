import { getLocale, getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { money } from "@/lib/currency";
import { HostsShowcase } from "@/components/storefront/hosts/HostsShowcase";
import { HostsSignupForm } from "@/components/storefront/hosts/HostsSignupForm";
import { Bell, BarChart3, CalendarDays, Check, Inbox, Play, ShieldCheck, Users } from "lucide-react";

const SIGNUP_HREF = "/auth/register?owner=1";
const KEYS3 = ["1", "2", "3"] as const;
const KEYS4 = ["1", "2", "3", "4"] as const;
const FEATURE_KEYS = ["1", "2", "3", "4", "5", "6"] as const;
const FEATURE_ICONS = [Inbox, CalendarDays, BarChart3, Users, ShieldCheck, Bell];

const HERO_REQUESTS = [
  { initials: "AM", name: "Aziza M.", detail: "Toʻy · 90 mehmon", when: "12 Iyul", tone: "#A9B2A0" },
  { initials: "TG", name: "Timur G.", detail: "Korporativ · 60 mehmon", when: "18 Iyul", tone: "#C7A691" },
];

export default async function HostsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const localeStr = await getLocale();
  const t = await getTranslations("sf.hosts");

  const badgeNew = "rounded-md bg-[#F6EEE2] px-[7px] py-0.5 text-[11px] font-bold uppercase tracking-[0.03em] text-espace-sand";

  return (
    <div className="min-h-screen bg-white font-display text-espace-ink antialiased [overflow-x:clip]">
      {/* HEADER */}
      <header className="sticky top-0 z-50 border-b border-espace-line bg-white/[0.86] backdrop-blur-lg">
        <div className="mx-auto flex h-20 max-w-[1240px] items-center justify-between gap-6 px-6 md:gap-10 md:px-12">
          <div className="flex items-center gap-3.5">
            <Link href="/" className="flex items-center gap-3">
              <span className="flex h-6 w-6 items-center justify-center rounded-[7px] bg-espace-ink">
                <span className="h-[9px] w-[9px] rounded-[2px] bg-white" />
              </span>
              <span className="text-lg font-bold tracking-[-0.01em]">Ventry</span>
            </Link>
            <span className="hidden border-l border-espace-line-3 pl-3.5 text-[12px] font-semibold uppercase tracking-[0.04em] text-espace-mute sm:inline">
              {t("tag")}
            </span>
          </div>
          <nav className="hidden items-center gap-8 md:flex">
            <a href="#features" className="text-[15px] font-medium text-espace-slate transition hover:text-espace-ink">{t("navFeatures")}</a>
            <a href="#how" className="text-[15px] font-medium text-espace-slate transition hover:text-espace-ink">{t("navHow")}</a>
          </nav>
          <div className="flex items-center gap-4">
            <Link href="/" className="hidden text-[15px] font-semibold text-espace-ink transition hover:text-espace-slate sm:block">{t("lookingForEvent")}</Link>
            <Link href={SIGNUP_HREF} className="flex h-11 items-center rounded-full bg-espace-ink px-[22px] text-sm font-semibold text-white transition hover:bg-black">{t("startFree")}</Link>
          </div>
        </div>
      </header>

      {/* HERO */}
      <section className="mx-auto grid max-w-[1240px] items-center gap-14 px-6 pb-10 pt-[76px] md:grid-cols-[1.05fr_1fr] md:gap-16 md:px-12">
        <div>
          <div className="mb-[26px] inline-flex items-center gap-2 rounded-full border border-[#E8E5DF] bg-espace-cream-2 px-3.5 py-[7px] text-[13px] font-semibold text-espace-slate">
            <span className="h-[7px] w-[7px] rounded-full bg-espace-sand" />
            {t("heroBadge")}
          </div>
          <h1 className="m-0 text-[40px] font-bold leading-[1.02] tracking-[-0.04em] md:text-[62px]">{t("heroTitle")}</h1>
          <p className="m-0 mb-9 mt-[26px] max-w-[520px] text-[19px] leading-[1.6] text-espace-gray [text-wrap:pretty]">{t("heroSubtitle")}</p>
          <div className="flex flex-wrap items-center gap-3.5">
            <Link href={SIGNUP_HREF} className="flex h-14 items-center rounded-[13px] bg-espace-ink px-[30px] text-base font-semibold text-white transition hover:bg-black">{t("heroCtaPrimary")}</Link>
            <a href="#showcase" className="flex h-14 items-center gap-2.5 rounded-[13px] border border-espace-line-3 bg-white px-[26px] text-base font-semibold text-espace-ink transition hover:bg-espace-cream">
              <Play className="h-[18px] w-[18px]" />
              {t("heroCtaSecondary")}
            </a>
          </div>
          <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-2">
            <div className="flex items-center gap-2 text-sm font-medium text-espace-gray"><Check className="h-[17px] w-[17px] text-espace-sand" strokeWidth={2.2} />{t("heroCheck1")}</div>
            <div className="flex items-center gap-2 text-sm font-medium text-espace-gray"><Check className="h-[17px] w-[17px] text-espace-sand" strokeWidth={2.2} />{t("heroCheck2")}</div>
          </div>
        </div>

        {/* hero CRM mini-card */}
        <div className="relative">
          <div className="overflow-hidden rounded-[22px] border border-espace-line-3 bg-white shadow-[0_30px_70px_-36px_rgba(26,26,26,0.42)]">
            <div className="flex items-center gap-2 border-b border-espace-line px-[18px] py-3.5">
              <span className="h-[11px] w-[11px] rounded-full bg-espace-line-3" />
              <span className="h-[11px] w-[11px] rounded-full bg-espace-line-3" />
              <span className="h-[11px] w-[11px] rounded-full bg-espace-line-3" />
              <span className="ml-2.5 text-[13px] font-semibold text-espace-mute">Ventry · Soʻrovlar</span>
            </div>
            <div className="flex flex-col gap-3 p-[18px]">
              {HERO_REQUESTS.map((r) => (
                <div key={r.initials} className="flex items-center gap-3 rounded-[14px] border border-espace-line-2 p-[13px_15px]">
                  <span className="flex h-[42px] w-[42px] flex-shrink-0 items-center justify-center rounded-xl text-[15px] font-bold text-white" style={{ background: `radial-gradient(120% 100% at 30% 20%, rgba(255,255,255,0.28), rgba(255,255,255,0) 60%), ${r.tone}` }}>{r.initials}</span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2"><span className="text-[15px] font-semibold">{r.name}</span><span className={badgeNew}>Yangi</span></div>
                    <div className="mt-0.5 text-[13px] text-espace-mute">{r.detail}</div>
                  </div>
                  <div className="whitespace-nowrap text-[13px] font-semibold">{r.when}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="absolute -bottom-6 -right-4 rounded-2xl bg-espace-ink p-[16px_20px] text-white shadow-[0_18px_40px_-18px_rgba(26,26,26,0.55)]">
            <div className="text-[12px] font-semibold uppercase tracking-[0.04em] text-white/60">{t("monthRevenue")}</div>
            <div className="mt-1 text-[26px] font-bold tracking-[-0.02em]">{money(24600000, localeStr)}</div>
          </div>
        </div>
      </section>

      {/* STATS STRIP */}
      <section className="mx-auto mt-12 max-w-[1240px] px-6 md:px-12">
        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-[20px] border border-espace-line bg-espace-line md:grid-cols-4">
          {KEYS4.map((k) => (
            <div key={k} className="bg-white p-[30px_28px]">
              <div className="text-[38px] font-bold tracking-[-0.03em]">{t(`stats.${k}.value`)}</div>
              <div className="mt-1.5 text-[14.5px] text-espace-gray">{t(`stats.${k}.label`)}</div>
            </div>
          ))}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how" className="mx-auto mt-24 max-w-[1240px] scroll-mt-24 px-6 md:px-12">
        <div className="mb-3.5 text-[13px] font-bold uppercase tracking-[0.08em] text-espace-sand">{t("howEyebrow")}</div>
        <h2 className="m-0 mb-12 max-w-[620px] text-[34px] font-bold leading-[1.05] tracking-[-0.03em] md:text-[44px]">{t("howTitle")}</h2>
        <div className="grid grid-cols-1 gap-7 md:grid-cols-3">
          {KEYS3.map((k) => (
            <div key={k} className="rounded-[20px] border border-[#E8E5DF] bg-espace-cream-2 p-[30px]">
              <div className="mb-5 flex h-[46px] w-[46px] items-center justify-center rounded-[13px] bg-espace-ink text-[17px] font-bold text-white">{k}</div>
              <h3 className="m-0 mb-2.5 text-[21px] font-bold tracking-[-0.02em]">{t(`howSteps.${k}.title`)}</h3>
              <p className="m-0 text-[15.5px] leading-[1.6] text-espace-gray [text-wrap:pretty]">{t(`howSteps.${k}.body`)}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CRM SHOWCASE */}
      <section id="showcase" className="mx-auto mt-[104px] max-w-[1240px] scroll-mt-24 px-6 md:px-12">
        <div className="mx-auto mb-11 max-w-[680px] text-center">
          <div className="mb-3.5 text-[13px] font-bold uppercase tracking-[0.08em] text-espace-sand">{t("showcaseEyebrow")}</div>
          <h2 className="m-0 mb-4 text-[34px] font-bold leading-[1.05] tracking-[-0.03em] md:text-[44px]">{t("showcaseTitle")}</h2>
          <p className="m-0 text-lg leading-[1.6] text-espace-gray [text-wrap:pretty]">{t("showcaseSubtitle")}</p>
        </div>
        <HostsShowcase />
      </section>

      {/* FEATURE GRID */}
      <section id="features" className="mx-auto mt-[104px] max-w-[1240px] scroll-mt-24 px-6 md:px-12">
        <h2 className="m-0 mb-12 max-w-[620px] text-[34px] font-bold leading-[1.05] tracking-[-0.03em] md:text-[44px]">{t("featuresTitle")}</h2>
        <div className="grid grid-cols-1 gap-px overflow-hidden rounded-[22px] border border-espace-line bg-espace-line sm:grid-cols-2 md:grid-cols-3">
          {FEATURE_KEYS.map((k, i) => {
            const Icon = FEATURE_ICONS[i];
            return (
              <div key={k} className="bg-white p-[32px_28px]">
                <div className="mb-[18px] flex h-11 w-11 items-center justify-center rounded-xl border border-espace-line-2 bg-espace-cream-2">
                  <Icon className="h-[21px] w-[21px] text-espace-ink" strokeWidth={1.8} />
                </div>
                <h3 className="m-0 mb-2 text-[18.5px] font-bold tracking-[-0.01em]">{t(`features.${k}.title`)}</h3>
                <p className="m-0 text-[14.5px] leading-[1.6] text-espace-gray [text-wrap:pretty]">{t(`features.${k}.body`)}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* TESTIMONIAL */}
      <section className="mx-auto mt-[104px] max-w-[1240px] px-6 md:px-12">
        <div className="grid items-center gap-12 rounded-[28px] bg-espace-ink p-10 text-white md:grid-cols-[1.4fr_1fr] md:gap-14 md:p-[64px_72px]">
          <div>
            <div className="mb-[22px] flex gap-[3px]">
              {[0, 1, 2, 3, 4].map((i) => (
                <svg key={i} aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="#C4915E"><path d="M12 2l2.9 6.3 6.9.7-5.2 4.6 1.5 6.8L12 17.6 5.9 20.4l1.5-6.8L2.2 9l6.9-.7z" /></svg>
              ))}
            </div>
            <p className="m-0 mb-7 text-[22px] font-medium leading-[1.4] tracking-[-0.02em] [text-wrap:pretty] md:text-[27px]">“{t("testimonialQuote")}”</p>
            <div className="flex items-center gap-3.5">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-espace-sand text-base font-bold">KR</span>
              <div>
                <div className="text-base font-semibold">{t("testimonialName")}</div>
                <div className="text-sm text-white/60">{t("testimonialRole")}</div>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3.5">
            {KEYS4.map((k) => (
              <div key={k} className="rounded-[18px] border border-white/[0.12] bg-white/[0.06] p-6">
                <div className="text-[34px] font-bold tracking-[-0.03em]">{t(`testimonialStats.${k}.value`)}</div>
                <div className="mt-1.5 text-[13.5px] text-white/60">{t(`testimonialStats.${k}.label`)}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section className="mx-auto mt-[104px] max-w-[1240px] px-6 md:px-12">
        <div className="grid items-center gap-14 md:grid-cols-2">
          <div>
            <div className="mb-3.5 text-[13px] font-bold uppercase tracking-[0.08em] text-espace-sand">{t("pricingEyebrow")}</div>
            <h2 className="m-0 mb-4 text-[34px] font-bold leading-[1.05] tracking-[-0.03em] md:text-[44px]">{t("pricingTitle")}</h2>
            <p className="m-0 mb-7 max-w-[480px] text-lg leading-[1.6] text-espace-gray [text-wrap:pretty]">{t("pricingSubtitle")}</p>
            <ul className="m-0 flex list-none flex-col gap-3.5 p-0">
              {KEYS4.map((k) => (
                <li key={k} className="flex items-center gap-3 text-base font-medium text-espace-ink">
                  <Check className="h-5 w-5 flex-shrink-0 text-espace-sand" strokeWidth={2.2} />
                  {t(`pricePoints.${k}`)}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-[24px] border border-[#E8E5DF] bg-espace-cream-2 p-10 text-center">
            <div className="text-sm font-semibold text-espace-mute">{t("commissionLabel")}</div>
            <div className="my-3.5 text-[72px] font-bold leading-none tracking-[-0.04em]">{t("commissionValue")}</div>
            <div className="mb-7 text-[15px] text-espace-gray">{t("commissionSub")}</div>
            <Link href={SIGNUP_HREF} className="flex h-14 w-full items-center justify-center rounded-[13px] bg-espace-ink text-base font-semibold text-white transition hover:bg-black">{t("pricingCta")}</Link>
            <div className="mt-3.5 text-[13.5px] text-espace-faint">{t("pricingNote")}</div>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section id="signup" className="mx-auto mt-[104px] max-w-[1240px] scroll-mt-24 px-6 md:px-12">
        <div className="rounded-[28px] p-10 text-center text-white md:p-[72px]" style={{ background: "radial-gradient(120% 140% at 15% 0%, #2A2722, #141312)" }}>
          <h2 className="m-0 mb-4 text-[34px] font-bold leading-[1.04] tracking-[-0.03em] md:text-5xl">{t("finalTitle")}</h2>
          <p className="mx-auto mb-9 max-w-[520px] text-[19px] leading-[1.6] text-white/[0.66] [text-wrap:pretty]">{t("finalSubtitle")}</p>
          <HostsSignupForm />
        </div>
      </section>

      {/* FOOTER */}
      <footer className="mx-auto mt-[90px] flex max-w-[1240px] flex-wrap items-center justify-between gap-6 border-t border-espace-line px-6 py-[44px] pb-16 md:px-12">
        <div className="flex items-center gap-3">
          <span className="flex h-[22px] w-[22px] items-center justify-center rounded-md bg-espace-ink">
            <span className="h-2 w-2 rounded-[2px] bg-white" />
          </span>
          <span className="text-[15px] font-bold">Ventry</span>
          <span className="text-sm text-espace-faint">{t("footerTag")}</span>
        </div>
        <div className="flex gap-7 text-sm text-[#7A786F]">
          <Link href="/" className="transition hover:text-espace-ink">{t("footerSearch")}</Link>
          <a href="#" className="transition hover:text-espace-ink">{t("footerHelp")}</a>
          <a href="#" className="transition hover:text-espace-ink">{t("footerPrivacy")}</a>
        </div>
      </footer>
    </div>
  );
}
