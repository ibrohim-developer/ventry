"use client";

import React from "react";
import { useWizard } from "../wizard-context";
import { PKG_ITEMS, type PkgCat } from "../data";
import { som } from "../format";

export function Overview(): React.ReactElement {
  const { st, t, P, anlass, slotRange, pp } = useWizard();
  const E = React.createElement;
  const menuCats: PkgCat[] = ["getraenke", "speisen"];
  const menuItems = menuCats.flatMap((c) =>
    st.pkg[c]
      .map((id) => PKG_ITEMS[c].find((x) => x.id === id))
      .filter((it): it is (typeof PKG_ITEMS)[PkgCat][number] => !!it)
      .map((it) => P(it.title).replace(/^(Qo'shimcha|Апгрейд): /, "")),
  );
  const rows: [string, string][] = [
    [t.ovAnlass, anlass ? P(anlass.label) : "—"],
    [t.ovDatumZeit, t.dateLabel + " · " + slotRange],
    [t.ovGaeste, st.guests + " " + t.pers],
    [t.ovMenu, menuItems.length ? menuItems.join(", ") : "—"],
  ];
  const sel: [string, string][] = [];
  (Object.keys(st.pkg) as PkgCat[]).forEach((c) =>
    st.pkg[c].forEach((id) => {
      const it = PKG_ITEMS[c].find((x) => x.id === id);
      if (it) sel.push([P(it.title).replace(/^(Qo'shimcha|Апгрейд): /, ""), "+" + som(it.price) + " · " + t.perPerson]);
    }),
  );
  const mk = (label: string, val: string, accent: boolean, last: boolean) =>
    E(
      "div",
      { key: label, style: { display: "flex", justifyContent: "space-between", alignItems: "center", padding: "15px 22px", borderBottom: last ? "none" : "1px solid #F1EDE4" } },
      E("div", { style: { fontSize: 13.5, color: "#8C8678" } }, label),
      E("div", { style: { fontSize: 14.5, fontWeight: 600, color: accent ? "#D9881C" : "#1B2A41", textAlign: "right" } }, val),
    );
  const out: React.ReactNode[] = rows.map((r) => mk(r[0], r[1], false, false));
  if (sel.length) {
    out.push(E("div", { key: "pk-h", style: { padding: "13px 22px 6px", fontSize: 11.5, letterSpacing: "1px", fontWeight: 700, color: "#A98438", background: "#FCF7EC" } }, t.ovPakete));
    sel.forEach((r) => out.push(mk(r[0], r[1], true, false)));
  }
  out.push(mk(t.ovProPerson, som(pp), false, true));
  return E("div", null, out);
}
