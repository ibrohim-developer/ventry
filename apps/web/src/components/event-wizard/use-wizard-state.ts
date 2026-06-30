"use client";

import { useState } from "react";
import { useLocale } from "next-intl";
import { format } from "date-fns";
import { ru, uz } from "date-fns/locale";
import { type Loc, pick, STR } from "./strings";
import {
  ANLASS,
  LOCATIONS,
  PKG_ITEMS,
  type PkgCat,
  type PkgItem,
  SEATS,
} from "./data";
import type { WizardState } from "./types";
import { som } from "./format";

export type PkgCard = PkgItem & {
  cat: PkgCat;
  selected: boolean;
  priceFmt: string;
  btnLabel: string;
};

/* All wizard state, derived values and handlers. Exposed through context
   (see wizard-context.tsx) so step/child components stay prop-light. */
export function useWizardState() {
  const locale = useLocale();
  const [st, setState] = useState<WizardState>(() => ({
    step: 1,
    sub: "menu",
    lang: locale === "ru" ? "ru" : "uz",
    location: "white",
    anlass: "abend",
    dateMode: "concrete",
    startTime: "18:00",
    endTime: "23:00",
    seating: "gala",
    guests: 200,
    selDay: 6,
    selMonth: -1,
    room: "saal",
    pkg: { getraenke: [], speisen: [], dekor: [], extras: [] },
    drinkHours: 4,
    methods: ["rueckruf"],
    firstName: "",
    phone: "",
    message: "",
    wishDate: undefined,
    visitDate: undefined,
    pkgPanelOpen: false,
    submitted: false,
  }));

  const lang = st.lang;
  const t = STR[lang];
  const P = (v: Loc) => pick(v, lang);
  const dfLocale = lang === "ru" ? ru : uz;
  const now = new Date();
  const monthCards = Array.from({ length: 12 }, (_, i) => {
    const d = new Date(now.getFullYear(), now.getMonth() + i, 1);
    const m = format(d, "LLL", { locale: dfLocale }).replace(/\.$/, "");
    return { label: m.charAt(0).toUpperCase() + m.slice(1), year: format(d, "yyyy") };
  });

  const set = (patch: Partial<WizardState> | ((s: WizardState) => Partial<WizardState>)) =>
    setState((s) => ({ ...s, ...(typeof patch === "function" ? patch(s) : patch) }));

  /* ---- derived ---- */
  // Per-person price is driven entirely by the selected packages (menu, drinks,
  // decor, extras) — there is no standalone base, so it reads 0 until the user
  // picks a menu.
  const perPerson = () => {
    let sum = 0;
    (Object.keys(st.pkg) as PkgCat[]).forEach((c) =>
      st.pkg[c].forEach((id) => {
        const it = PKG_ITEMS[c].find((x) => x.id === id);
        if (it) sum += it.price;
      }),
    );
    return sum;
  };

  /* ---- handlers ---- */
  const goStep = (n: number) => {
    set({ step: n, submitted: false });
    window.scrollTo(0, 0);
  };
  const applyQuick = (id: string) => {
    const m: Record<string, Partial<WizardState>> = {
      h80: { anlass: "hochzeit", guests: 80 },
      h150: { anlass: "hochzeit", guests: 150 },
      firma: { anlass: "korporativ", guests: 120 },
    };
    set(m[id]);
  };
  const incGuests = () => set((s) => ({ guests: s.guests + 10 }));
  const decGuests = () => set((s) => ({ guests: Math.max(10, s.guests - 10) }));
  const togglePkg = (c: PkgCat, id: string) =>
    set((s) => {
      const arr = s.pkg[c];
      const has = arr.includes(id);
      return { pkg: { ...s.pkg, [c]: has ? arr.filter((x) => x !== id) : [...arr, id] } };
    });
  const toggleMethod = (id: string) =>
    set((s) => {
      const has = s.methods.includes(id);
      return { methods: has ? s.methods.filter((x) => x !== id) : [...s.methods, id] };
    });
  const setField = (key: "firstName" | "phone") => (e: React.ChangeEvent<HTMLInputElement>) =>
    set({ [key]: e.target.value } as Partial<WizardState>);
  const ctaAdvance = () => {
    if (st.step === 1) return goStep(2); // → contact
    if (st.step === 2) return goStep(3); // → packages / menu
    if (st.step === 3) {
      const order = ["menu", "dekor", "extras", "uebersicht"];
      const i = order.indexOf(st.sub);
      if (i < order.length - 1) {
        set({ sub: order[i + 1] });
        window.scrollTo(0, 0);
      } else {
        set({ submitted: true }); // final submit after the menu step
        window.scrollTo(0, 0);
      }
    }
  };

  /* ---- derived values ---- */
  const venue = LOCATIONS.find((l) => l.id === st.location) || LOCATIONS[1];
  const slotRange = st.startTime && st.endTime ? `${st.startTime} – ${st.endTime}` : "—";
  const slotHrs = (() => {
    if (!st.startTime || !st.endTime) return 0;
    const toMin = (s: string) => {
      const [h, m] = s.split(":").map(Number);
      return h * 60 + (m || 0);
    };
    let diff = toMin(st.endTime) - toMin(st.startTime);
    if (diff <= 0) diff += 24 * 60; // event runs past midnight
    return Math.round((diff / 60) * 10) / 10;
  })();
  const seat = SEATS.find((x) => x.id === st.seating);
  const anlass = ANLASS.find((a) => a.id === st.anlass);
  const pp = perPerson();
  const total = perPerson() * st.guests;
  const taxNote = t.taxNote;

  const selPk: { label: string; priceFmt: string }[] = [];
  (Object.keys(st.pkg) as PkgCat[]).forEach((c) =>
    st.pkg[c].forEach((id) => {
      const it = PKG_ITEMS[c].find((x) => x.id === id);
      if (it) selPk.push({ label: P(it.title).replace(/^(Qo'shimcha|Апгрейд): /, ""), priceFmt: "+" + som(it.price) });
    }),
  );

  const catList: PkgCat[] = st.sub === "menu" ? ["getraenke", "speisen"] : [st.sub as PkgCat];
  const cards: PkgCard[] = catList.flatMap((c) =>
    (PKG_ITEMS[c] || []).map((it) => {
      const selected = !!st.pkg[c] && st.pkg[c].includes(it.id);
      return { ...it, cat: c, selected, priceFmt: "+" + som(it.price) + " · " + t.perPerson, btnLabel: selected ? t.addedBtn : t.addBtn };
    }),
  );

  const ctaLabels: Record<string, string> = { menu: t.ctaDekor, dekor: t.ctaExtras, extras: t.ctaUebersicht, uebersicht: t.ctaSenden };
  let ctaLabel = t.ctaKontakt; // step 1 → contact
  if (st.submitted) ctaLabel = t.ctaGesendet;
  else if (st.step === 2) ctaLabel = t.ctaPakete; // contact → packages
  else if (st.step === 3) ctaLabel = ctaLabels[st.sub];

  // Step 1: require a concrete date, or a chosen month in flexible mode.
  const dateChosen = st.dateMode === "concrete" ? !!st.wishDate : st.selMonth >= 0;
  const dateRequired = st.step === 1 && !dateChosen;
  const menuSelected = st.pkg.speisen.length > 0;
  // Block leaving the menu tab and the final submit until a menu is picked.
  const menuRequired = st.step === 3 && !st.submitted && !menuSelected && (st.sub === "menu" || st.sub === "uebersicht");
  const formValid = st.firstName.trim() && st.phone.trim();
  const formInvalid = st.step === 2 && !formValid; // contact is now step 2
  const ctaDisabled = dateRequired || formInvalid || menuRequired;
  const ctaNote: string | null = dateRequired ? t.ctaDateNote : formInvalid ? t.ctaNote : menuRequired ? t.ctaMenuNote : null;

  const refNo = "" + (1000 + ((st.guests * 7 + st.firstName.length * 13) % 9000));
  const firstNameOut = st.firstName.trim() || t.firstNameDefault;
  const phoneOut = st.phone.trim() ? "+998 " + st.phone.trim() : t.phoneDefault;
  const showSidebar = st.step !== 1;

  return {
    st, set, lang, t, P, dfLocale, monthCards,
    venue, slotRange, slotHrs, seat, anlass, pp, total, taxNote, selPk, cards,
    ctaLabel, ctaDisabled, ctaNote, menuSelected, refNo, firstNameOut, phoneOut, showSidebar,
    goStep, applyQuick, incGuests, decGuests, togglePkg, toggleMethod, setField, ctaAdvance,
  };
}
