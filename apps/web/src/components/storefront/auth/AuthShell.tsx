import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { AuthCard } from "./AuthCard";

// Brand-panel tiles: warm gradient chips echoing the venue-tile palette.
const TILE_TONES = ["#A9B2A0", "#C7A691", "#A4ACB3"];
const tileStyle = (tone: string) =>
  `radial-gradient(125% 95% at 28% 16%, rgba(255,255,255,0.22), rgba(255,255,255,0) 56%), radial-gradient(90% 80% at 86% 92%, rgba(0,0,0,0.22), rgba(0,0,0,0) 60%), ${tone}`;

/**
 * Full-screen split auth layout (Espace Auth): form on the left, dark brand
 * panel with social proof on the right. Rendered outside the storefront's
 * header/footer chrome.
 */
export async function AuthShell({ mode }: { mode: "login" | "register" }) {
  const t = await getTranslations("sf.auth");

  return (
    <div className="fixed inset-0 z-[70] grid grid-cols-1 overflow-y-auto bg-white font-display text-espace-ink antialiased md:grid-cols-2">
      {/* FORM SIDE */}
      <div className="flex min-h-screen flex-col px-6 py-10 md:px-14">
        <Link href="/" className="flex w-max items-center gap-3">
          <span className="flex h-6 w-6 items-center justify-center rounded-[7px] bg-espace-ink">
            <span className="h-[9px] w-[9px] rounded-[2px] bg-white" />
          </span>
          <span className="text-lg font-bold tracking-[-0.01em]">Ventry</span>
        </Link>

        <AuthCard mode={mode} />

        <div className="text-[13px] text-espace-faint">© 2026 Ventry</div>
      </div>

      {/* BRAND SIDE */}
      <div
        className="relative hidden flex-col justify-between overflow-hidden p-14 text-white md:flex"
        style={{ background: "radial-gradient(130% 120% at 80% 10%, #2A2722, #141312)" }}
      >
        <div
          className="pointer-events-none absolute -right-20 -top-16 h-[340px] w-[340px] rounded-full"
          style={{ background: "radial-gradient(circle at 30% 30%, rgba(196,145,94,0.45), rgba(196,145,94,0) 70%)" }}
        />
        <div
          className="pointer-events-none absolute -bottom-20 -left-24 h-[380px] w-[380px] rounded-full"
          style={{ background: "radial-gradient(circle at 50% 50%, rgba(169,178,160,0.28), rgba(169,178,160,0) 70%)" }}
        />

        <div className="relative inline-flex w-max items-center gap-2 rounded-full border border-white/15 bg-white/[0.08] px-[15px] py-2 text-[13px] font-semibold">
          <span className="h-[7px] w-[7px] rounded-full bg-espace-sand" />
          {t("brandBadge")}
        </div>

        <div className="relative">
          <h2 className="m-0 mb-[22px] text-[42px] font-bold leading-[1.1] tracking-[-0.03em] [text-wrap:balance]">
            {t("brandTitle")}
          </h2>
          <p className="m-0 max-w-[420px] text-lg leading-[1.6] text-white/[0.66] [text-wrap:pretty]">
            {t("brandSubtitle")}
          </p>
          <div className="mt-9 flex gap-3.5">
            {TILE_TONES.map((tone) => (
              <div key={tone} className="aspect-[3/4] flex-1 rounded-2xl" style={{ background: tileStyle(tone) }} />
            ))}
          </div>
        </div>

        <div className="relative flex items-center gap-3.5">
          <div className="flex gap-0.5">
            {[0, 1, 2, 3, 4].map((i) => (
              <svg key={i} aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="#C4915E">
                <path d="M12 2l2.9 6.3 6.9.7-5.2 4.6 1.5 6.8L12 17.6 5.9 20.4l1.5-6.8L2.2 9l6.9-.7z" />
              </svg>
            ))}
          </div>
          <span className="text-[14.5px] text-white/70">{t("brandSocial")}</span>
        </div>
      </div>
    </div>
  );
}
