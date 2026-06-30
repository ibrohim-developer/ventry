"use client";

import { useWizard } from "../wizard-context";
import { ic } from "../icons";
import { som } from "../format";
import { subTabBtn } from "../styles";
import { Overview } from "../components/Overview";
import { CAT_META, SUB_TABS } from "../data";

export function Step3Packages() {
  const { st, set, t, P, togglePkg, cards, pp, total, menuSelected } = useWizard();
  return (
    <div>
      <div className="flex gap-2 flex-wrap mb-[18px]">
        {SUB_TABS.map((tt) => {
          const locked = !menuSelected && tt.id !== "menu";
          return (
            <button
              key={tt.id}
              disabled={locked}
              onClick={() => { if (!locked) set({ sub: tt.id }); }}
              className={`${subTabBtn(tt.id === st.sub)} ${locked ? "opacity-50 cursor-not-allowed" : ""}`}
            >
              <span className="opacity-[0.55] font-semibold mr-1.5">{tt.code}</span>{P(tt.label)}
            </button>
          );
        })}
      </div>

      {st.sub === "uebersicht" ? (
        <div>
          <div className="ev-serif font-semibold text-[30px] mb-1.5">{t.subUebersichtTitle}</div>
          <div className="text-[#8C8678] text-[15px] mb-[22px]">{t.subUebersichtSub}</div>
          <div className="bg-white border border-[#E6E2D9] rounded-[16px] overflow-hidden"><Overview /></div>
          <div className="bg-[#FBF1DF] border border-[#F0DFB8] rounded-[14px] px-6 py-[22px] mt-[18px] flex justify-between items-center flex-wrap gap-3">
            <div>
              <div className="text-[12px] tracking-[1px] text-[#A98438] font-bold">{t.gesamtkosten}</div>
              <div className="text-[13px] text-[#8C8678] mt-[3px]">{t.gesamtkostenLine(st.guests, som(pp))}</div>
            </div>
            <div className="ev-serif font-bold text-[34px] text-[#1B2A41]">{t.from(som(total))}</div>
          </div>
        </div>
      ) : (
        <div>
          <div className="ev-serif font-semibold text-[30px] mb-1.5">{CAT_META[st.sub] && P(CAT_META[st.sub].heading)}</div>
          <div className="text-[#8C8678] text-[15px] mb-[22px]">{CAT_META[st.sub] && P(CAT_META[st.sub].sub)}</div>

          <div className="grid grid-cols-2 gap-5 max-sm:grid-cols-1">
            {cards.map((c) => (
              <div key={c.cat + "-" + c.id} onClick={() => togglePkg(c.cat, c.id)} className="relative border border-[#E6E2D9] rounded-[15px] overflow-hidden cursor-pointer bg-white flex flex-col">
                <div className="h-[210px] max-sm:h-[170px]" style={{ background: c.img }} />
                <div className="pt-5 px-5 pb-5 flex-auto flex flex-col">
                  <div className="text-[18px] font-bold leading-[1.25]">{P(c.title)}</div>
                  <div className="text-[14px] text-[#8C8678] mt-2 leading-[1.45] flex-auto">{P(c.desc)}</div>
                  <div className="flex justify-between items-center mt-4 gap-2.5">
                    <div className="text-[#D9881C] font-bold text-[16px] whitespace-nowrap">{c.priceFmt}</div>
                    <div className={`rounded-[9px] px-3 py-2 text-[12.5px] font-bold font-[inherit] whitespace-nowrap flex-[0_0_auto] ${c.selected ? "bg-[#1B2A41] text-white" : "bg-[#F1EDE6] text-[#1B2A41]"}`}>{c.btnLabel}</div>
                  </div>
                </div>
                {c.selected && (
                  <>
                    <div className="absolute inset-0 border-[2.5px] border-[#1B2A41] rounded-[15px] pointer-events-none" />
                    <div className="absolute top-3 right-3 w-7 h-7 rounded-full bg-[#1B2A41] flex items-center justify-center">{ic("check", { size: 16, color: "#fff", sw: 2.6 })}</div>
                  </>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
