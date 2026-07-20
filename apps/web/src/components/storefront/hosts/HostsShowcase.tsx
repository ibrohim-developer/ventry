"use client";

import { useState } from "react";
import { Search } from "lucide-react";

/**
 * Product-demo mockup of the host dashboard for the marketing page. This is an
 * illustrative screenshot-style panel (not the real /dashboard), so its data is
 * static and shown in the product's primary language.
 */

type Tab = "requests" | "calendar" | "analytics";

const NAV: { key: Tab | "clients" | "settings"; label: string; count?: string }[] = [
  { key: "requests", label: "Soʻrovlar", count: "4" },
  { key: "calendar", label: "Kalendar" },
  { key: "analytics", label: "Tahlil" },
  { key: "clients", label: "Mijozlar" },
  { key: "settings", label: "Sozlamalar" },
];

const PANEL_TITLE: Record<Tab, string> = {
  requests: "Kelgan soʻrovlar",
  calendar: "Bandlik kalendari",
  analytics: "Daromad tahlili",
};

const avatar = (tone: string) =>
  `radial-gradient(120% 100% at 30% 20%, rgba(255,255,255,0.28), rgba(255,255,255,0) 60%), ${tone}`;

const REQUESTS = [
  { initials: "AM", name: "Aziza Mirzayeva", detail: "Toʻy marosimi · 90 mehmon · kechki ovqat bilan", date: "12 Iyul", time: "18:00", badge: "Yangi", tone: "#A9B2A0", conf: false },
  { initials: "TG", name: "Timur Gʻulomov", detail: "Korporativ tadbir · 60 mehmon", date: "18 Iyul", time: "14:00", badge: "Yangi", tone: "#C7A691", conf: false },
  { initials: "NS", name: "Nigora Saidova", detail: "Tugʻilgan kun · 40 mehmon", date: "24 Iyul", time: "19:30", badge: "Tasdiq", tone: "#A4ACB3", conf: true },
  { initials: "RK", name: "Rustam Karimov", detail: "Mahsulot taqdimoti · 110 mehmon", date: "29 Iyul", time: "11:00", badge: "Yangi", tone: "#9DAE9A", conf: false },
];

const WEEK = ["Du", "Se", "Ch", "Pa", "Ju", "Sh", "Ya"];
const BOOKED = new Set([12, 18, 24, 29]);
const PENDING = new Set([7, 21]);

const KPIS = [
  { label: "Bu oy daromad", value: "24.6 mln", delta: "+18% oʻtgan oyga" },
  { label: "Tasdiqlangan bron", value: "17", delta: "+4 yangi" },
  { label: "Toʻldirilganlik", value: "82%", delta: "+12%" },
];

const BARS = [
  { label: "Yan", p: 42 }, { label: "Fev", p: 55 }, { label: "Mar", p: 48 },
  { label: "Apr", p: 67 }, { label: "May", p: 74 }, { label: "Iyn", p: 88 },
  { label: "Iyl", p: 100 }, { label: "Avg", p: 70 },
];

const badgeNew = "rounded-md bg-[#F6EEE2] px-[7px] py-0.5 text-[11px] font-bold uppercase tracking-[0.03em] text-espace-sand";
const badgeConf = "rounded-md bg-[#E7F1EA] px-[7px] py-0.5 text-[11px] font-bold uppercase tracking-[0.03em] text-[#3E8E5A]";

export function HostsShowcase() {
  const [tab, setTab] = useState<Tab>("requests");

  return (
    <div className="overflow-hidden rounded-3xl border border-espace-line-3 bg-white shadow-[0_40px_90px_-44px_rgba(26,26,26,0.4)]">
      <div className="flex min-h-[520px] flex-col md:flex-row">
        {/* SIDEBAR */}
        <div className="flex w-full flex-shrink-0 flex-col gap-1 border-b border-espace-line bg-espace-cream-2 p-4 md:w-[228px] md:border-b-0 md:border-r md:p-[22px_16px]">
          <div className="flex items-center gap-[11px] px-2.5 pb-[18px] pt-1">
            <span className="flex h-[30px] w-[30px] items-center justify-center rounded-[9px] bg-espace-ink">
              <span className="h-[11px] w-[11px] rounded-[3px] bg-white" />
            </span>
            <span className="text-[15px] font-bold">The Glasshouse</span>
          </div>
          {NAV.map((n) => {
            const active = n.key === tab;
            const clickable = n.key === "requests" || n.key === "calendar" || n.key === "analytics";
            return (
              <button
                key={n.key}
                type="button"
                onClick={() => clickable && setTab(n.key as Tab)}
                className={`flex h-[42px] w-full items-center justify-between rounded-[11px] px-[13px] text-[14.5px] font-semibold transition ${
                  active
                    ? "border border-espace-line-2 bg-white text-espace-ink shadow-[0_1px_2px_rgba(26,26,26,0.06)]"
                    : "text-espace-gray hover:text-espace-ink"
                }`}
              >
                <span>{n.label}</span>
                {n.count && (
                  <span
                    className={`rounded-[7px] px-2 py-px text-[12px] font-bold ${
                      active ? "bg-espace-ink text-white" : "bg-[#EFE7D8] text-[#A78A57]"
                    }`}
                  >
                    {n.count}
                  </span>
                )}
              </button>
            );
          })}
          <div className="mt-auto hidden items-center gap-2.5 border-t border-espace-line pt-3.5 md:flex">
            <span className="flex h-[34px] w-[34px] items-center justify-center rounded-full bg-espace-sand text-[13px] font-bold text-white">DA</span>
            <div className="leading-tight">
              <div className="text-[13.5px] font-semibold">Dilnoza A.</div>
              <div className="text-[12px] text-espace-faint">Mezbon</div>
            </div>
          </div>
        </div>

        {/* MAIN */}
        <div className="flex min-w-0 flex-1 flex-col">
          <div className="flex items-center justify-between gap-4 border-b border-espace-line px-6 py-5">
            <h3 className="m-0 text-xl font-bold tracking-[-0.02em]">{PANEL_TITLE[tab]}</h3>
            <div className="hidden w-[200px] items-center gap-2 rounded-[10px] border border-espace-line-3 px-[13px] py-2 text-[13.5px] text-espace-mute sm:flex">
              <Search className="h-[15px] w-[15px] text-espace-hint" />
              Qidirish
            </div>
          </div>

          <div className="flex-1 bg-white p-[24px_26px]">
            {tab === "requests" && (
              <div className="flex flex-col gap-3">
                {REQUESTS.map((r) => (
                  <div key={r.initials} className="flex items-center gap-[15px] rounded-2xl border border-espace-line-2 p-[16px_18px]">
                    <span className="flex h-[46px] w-[46px] flex-shrink-0 items-center justify-center rounded-[13px] text-base font-bold text-white" style={{ background: avatar(r.tone) }}>
                      {r.initials}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-[9px]">
                        <span className="text-base font-semibold">{r.name}</span>
                        <span className={r.conf ? badgeConf : badgeNew}>{r.badge}</span>
                      </div>
                      <div className="mt-0.5 text-[13.5px] text-espace-mute">{r.detail}</div>
                    </div>
                    <div className="mr-1.5 hidden text-right sm:block">
                      <div className="text-sm font-semibold">{r.date}</div>
                      <div className="mt-0.5 text-[13px] text-espace-faint">{r.time}</div>
                    </div>
                    <div className="flex flex-shrink-0 gap-2">
                      <button type="button" className="h-[38px] rounded-[10px] bg-espace-ink px-4 text-[13.5px] font-semibold text-white transition hover:bg-black">Qabul</button>
                      <button type="button" className="h-[38px] rounded-[10px] border border-espace-line-3 bg-white px-3.5 text-[13.5px] font-semibold text-espace-slate transition hover:bg-espace-cream">Rad</button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {tab === "calendar" && (
              <div>
                <div className="mb-[18px] flex items-center justify-between">
                  <div className="text-base font-bold">Iyul 2026</div>
                  <div className="flex gap-[18px] text-[13px] text-espace-gray">
                    <span className="flex items-center gap-[7px]"><span className="h-2.5 w-2.5 rounded-[3px] bg-espace-ink" />Band qilingan</span>
                    <span className="flex items-center gap-[7px]"><span className="h-2.5 w-2.5 rounded-[3px] border border-[#D8C9AE] bg-[#E6DECF]" />Soʻrov kutilmoqda</span>
                  </div>
                </div>
                <div className="grid grid-cols-7 gap-2">
                  {WEEK.map((w) => (
                    <div key={w} className="pb-1 text-center text-[12px] font-semibold text-espace-hint">{w}</div>
                  ))}
                  {Array.from({ length: 35 }, (_, i) => {
                    // July 2026 starts on a Wednesday → col index 2 (Monday-first week).
                    const d = i - 1;
                    if (d < 1 || d > 31) return <div key={i} className="aspect-square rounded-[11px]" />;
                    const booked = BOOKED.has(d);
                    const pending = PENDING.has(d);
                    return (
                      <div
                        key={i}
                        className={`flex aspect-square flex-col items-center justify-center gap-0.5 rounded-[11px] border text-sm font-semibold ${
                          booked
                            ? "border-espace-ink bg-espace-ink text-white"
                            : pending
                              ? "border-[#E2D4B8] bg-[#F3ECDD] text-[#7A6A48]"
                              : "border-espace-line-2 bg-white text-espace-ink"
                        }`}
                      >
                        <span>{d}</span>
                        {booked && <span className="text-[9.5px] font-bold text-white/70">Band</span>}
                        {pending && <span className="text-[9.5px] font-bold text-[#A78A57]">Soʻrov</span>}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {tab === "analytics" && (
              <div>
                <div className="mb-[26px] grid grid-cols-1 gap-3.5 sm:grid-cols-3">
                  {KPIS.map((k) => (
                    <div key={k.label} className="rounded-[14px] border border-espace-line-2 p-[18px]">
                      <div className="text-[12.5px] font-semibold text-espace-mute">{k.label}</div>
                      <div className="mt-[7px] text-[27px] font-bold tracking-[-0.02em]">{k.value}</div>
                      <div className="mt-[5px] text-[12.5px] font-semibold text-[#3E8E5A]">{k.delta}</div>
                    </div>
                  ))}
                </div>
                <div className="rounded-2xl border border-espace-line-2 p-[22px]">
                  <div className="mb-5 text-sm font-bold">Oylik bronlar</div>
                  <div className="flex h-40 items-end gap-3.5">
                    {BARS.map((b, i) => (
                      <div key={b.label} className="flex flex-1 flex-col items-center justify-end gap-[9px]">
                        <div
                          className="w-full rounded-t-[7px]"
                          style={{ height: `${Math.round(b.p * 1.3)}px`, minHeight: 6, background: i === 6 ? "#1A1A1A" : "#E2DCD0" }}
                        />
                        <span className="text-[11.5px] font-medium text-espace-faint">{b.label}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
