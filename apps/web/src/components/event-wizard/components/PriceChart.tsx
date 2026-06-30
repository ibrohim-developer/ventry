"use client";

import React from "react";
import { useWizard } from "../wizard-context";

export function PriceChart(): React.ReactElement {
  const { t } = useWizard();
  const E = React.createElement;
  const data = t.chartMonths.concat(t.chartMonths).slice(0, 20).map((m, i) => ({ m, v: 105 + ((i * 53) % 70), yr: i < 12 ? "2026" : "2027", isYearStart: i === 0 || i === 12 }));
  const minV = Math.min(...data.map((d) => d.v));
  const bars = data.map((d, i) => {
    const h = 26 + (d.v - 100) * 0.72;
    const isMin = d.v === minV;
    const isSel = i === 6; // July 2026
    const color = isSel ? "#1B2A41" : isMin ? "#7FA63A" : d.v > 150 ? "#E2901E" : "#A8C24A";
    return E(
      "div",
      { key: i, style: { display: "flex", flexDirection: "column", alignItems: "center", flex: "0 0 auto", width: 42 } },
      isSel || isMin ? E("div", { style: { fontSize: 11, fontWeight: 700, color: "#1B2A41", marginBottom: 4 } }, d.v + " " + t.ming) : E("div", { style: { height: 17 } }),
      E("div", { style: { width: 26, height: h, background: color, borderRadius: "6px 6px 3px 3px" } }),
      E("div", { style: { fontSize: 11, color: "#8C8678", marginTop: 7, fontWeight: 500 } }, d.m),
      d.isYearStart ? E("div", { style: { fontSize: 10, color: "#B3AC9C", marginTop: 1 } }, d.yr) : null,
    );
  });
  return E("div", { style: { display: "flex", alignItems: "flex-end", gap: 4, overflowX: "auto", paddingBottom: 6 } }, bars);
}
