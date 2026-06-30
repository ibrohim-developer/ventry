"use client";

import React from "react";
import { useWizard } from "../wizard-context";
import { ic } from "../icons";

export function Progress(): React.ReactElement {
  const { st, t, goStep } = useWizard();
  const E = React.createElement;
  const steps = [
    { n: 1, label: t.stepEvent, sub: t.stepEventSub },
    { n: 2, label: t.stepKontakt },
    { n: 3, label: t.stepPakete },
  ];
  const row: React.ReactNode[] = [];
  steps.forEach((step, i) => {
    const done = st.step > step.n;
    const cur = st.step === step.n;
    const circ = E(
      "div",
      { onClick: () => goStep(step.n), style: { cursor: "pointer", width: 34, height: 34, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", flex: "0 0 auto", background: done || cur ? "#1B2A41" : "#E2DED5", color: done || cur ? "#fff" : "#9A9486", fontWeight: 600, fontSize: 14, boxShadow: cur ? "0 0 0 4px rgba(27,42,65,0.10)" : "none" } },
      done ? ic("check", { size: 18, color: "#fff", sw: 2.6 }) : String(i + 1),
    );
    const lab = E(
      "div",
      { onClick: () => goStep(step.n), className: "max-sm:hidden", style: { cursor: "pointer", marginLeft: 11, display: "flex", flexDirection: "column", lineHeight: 1.1 } },
      E("span", { style: { fontSize: 14.5, fontWeight: cur ? 700 : 500, whiteSpace: "nowrap", color: done || cur ? "#1B2A41" : "#A39C8C", borderBottom: cur ? "2px solid #1B2A41" : "2px solid transparent", paddingBottom: 3 } }, step.label),
      step.sub && cur ? E("span", { style: { fontSize: 11, color: "#A39C8C", marginTop: 2 } }, "(" + step.sub + ")") : null,
    );
    row.push(E("div", { key: "n" + step.n, style: { display: "flex", alignItems: "center", flex: "0 0 auto" } }, circ, lab));
    if (i < steps.length - 1) row.push(E("div", { key: "l" + i, className: "mx-[22px] max-sm:mx-1.5", style: { flex: "1 1 auto", height: 1, background: "#D9D4C8", minWidth: 24 } }));
  });
  return E("div", { style: { display: "flex", alignItems: "center", flex: "1 1 auto" } }, row);
}
