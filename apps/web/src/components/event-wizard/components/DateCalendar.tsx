"use client";

import React from "react";
import { useWizard } from "../wizard-context";

const dayPrice = (d: number) => 146 + ((d * 37) % 90);
const dayHeat = (price: number) => (price < 165 ? "low" : price < 195 ? "mid" : "high");

export function DateCalendar(): React.ReactElement {
  const { st, set, t } = useWizard();
  const E = React.createElement;
  const cells: React.ReactNode[] = [];
  const offset = 2; // Jul 2026 starts Wed
  for (let i = 0; i < offset; i++) cells.push(E("div", { key: "e" + i }));
  for (let d = 1; d <= 31; d++) {
    const price = dayPrice(d);
    const heat = dayHeat(price);
    const sel = st.selDay === d;
    const best = d === 12;
    let bg = heat === "low" ? "#F7E2C0" : heat === "mid" ? "#F4C9A0" : "#F0B49C";
    let fg = "#1B2A41";
    if (sel) {
      bg = "#1B2A41";
      fg = "#fff";
    }
    cells.push(
      E(
        "div",
        { key: d, onClick: () => set({ selDay: d }), style: { position: "relative", background: bg, color: fg, borderRadius: 10, padding: "11px 4px 9px", textAlign: "center", cursor: "pointer", border: best && !sel ? "1.5px solid #7FA63A" : "1.5px solid transparent", minHeight: 56 } },
        heat === "high" && !sel ? E("div", { style: { position: "absolute", top: 5, right: 6, fontSize: 11 } }, "🔥") : null,
        E("div", { style: { fontSize: 16, fontWeight: 700 } }, d),
        E("div", { style: { fontSize: 11, marginTop: 2, opacity: 0.85 } }, t.from(price + " " + t.ming)),
      ),
    );
  }
  const head = t.weekdays.map((w) => E("div", { key: "h" + w, style: { textAlign: "center", fontSize: 11.5, fontWeight: 600, color: "#8C8678", letterSpacing: ".5px", paddingBottom: 6 } }, w));
  return E(
    "div",
    null,
    E("div", { style: { display: "grid", gridTemplateColumns: "repeat(7,1fr)", gap: 8 } }, head),
    E("div", { style: { display: "grid", gridTemplateColumns: "repeat(7,1fr)", gap: 8 } }, cells),
  );
}
