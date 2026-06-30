"use client";

import { useWizard } from "../wizard-context";
import { ic } from "../icons";
import { som } from "../format";

export function Sidebar() {
  const { st, set, t, P, goStep, slotRange, slotHrs, venue, anlass, seat, selPk, pp, total } = useWizard();
  return (
    <aside className="w-[330px] flex-[0_0_330px] sticky top-[98px] max-lg:w-full max-lg:flex-none max-lg:static">
      <div className="bg-white border border-[#E6E2D9] rounded-[16px] pt-[22px] px-[22px] pb-2">
        <div className="flex justify-between items-center mb-4">
          <div className="text-[12px] tracking-[1.5px] font-bold text-[#1B2A41]">{t.ihrEvent}</div>
          <button onClick={() => goStep(1)} className="bg-transparent border-0 text-[#8C8678] text-[13px] flex items-center gap-[5px] cursor-pointer font-[inherit]">{ic("edit", { size: 13, color: "#8C8678" })} {t.aendern}</button>
        </div>
        <div className="flex flex-col gap-[13px] text-[14.5px]">
          <div className="flex items-center gap-[11px]">{ic("calendar", { size: 17, color: "#1B2A41" })} {t.dateLabel}</div>
          <div className="flex items-center gap-[11px]">{ic("clock", { size: 17, color: "#1B2A41" })} {slotRange} ({slotHrs} {t.soat})</div>
          <div className="flex items-center gap-[11px]">{ic("users", { size: 17, color: "#1B2A41" })} {st.guests} {t.pers}</div>
          <div className="flex items-center gap-[11px]">{ic("pin", { size: 17, color: "#1B2A41" })} {venue.name}</div>
          <div className="flex items-center gap-[11px]">{ic("target", { size: 17, color: "#1B2A41" })} {anlass ? P(anlass.label) : "—"}</div>
          <div className="flex items-center gap-[11px]">{ic("users", { size: 17, color: "#1B2A41" })} {seat ? P(seat.label) : "—"}</div>
        </div>
        <div className="border-t border-[#ECE8DF] mt-[18px] mb-[14px]" />
        <div onClick={() => set((s) => ({ pkgPanelOpen: !s.pkgPanelOpen }))} className="flex justify-between items-center cursor-pointer mb-1">
          <div className="text-[15px] font-semibold">{t.paketeExtras}</div>
          <div className="text-[#8C8678] transition-transform duration-200" style={{ transform: st.pkgPanelOpen ? "rotate(180deg)" : "rotate(0deg)" }}>{ic("chev-down", { size: 18, color: "#8C8678" })}</div>
        </div>
        {st.pkgPanelOpen && (
          <div className="pt-1.5 pb-1">
            {selPk.length > 0 ? (
              selPk.map((p, pi) => (
                <div key={pi} className="flex justify-between text-[13.5px] py-[5px] text-[#4A5568]"><span>{p.label}</span><span className="text-[#D9881C] font-semibold">{p.priceFmt}</span></div>
              ))
            ) : (
              <div className="text-[13px] text-[#B3AC9C] py-1">{t.keineExtras}</div>
            )}
          </div>
        )}
        <div className="bg-[#FBF1DF] rounded-[12px] px-[18px] py-4 my-[14px]">
          <div className="text-[11px] tracking-[1px] text-[#A98438] font-bold">{t.geschaetzteKosten}</div>
          <div className="text-[30px] font-bold text-[#1B2A41] mt-1">{som(pp)} <span className="text-[18px]">{t.perPerson}</span></div>
          <div className="text-[14px] text-[#6B6657] mt-[3px]">{t.gesamt}: {t.from(som(total))}</div>
          <div className="text-[12.5px] text-[#8C8678] mt-[9px]">{t.fuerPersonen(st.guests)}</div>
          {st.submitted && <div className="text-[12.5px] text-[#8C8678] italic mt-1">{t.endpreis}</div>}
        </div>
      </div>
    </aside>
  );
}
