"use client";

import { useWizard } from "../wizard-context";
import { ic } from "../icons";
import { PriceChart } from "../components/PriceChart";
import { DateCalendar } from "../components/DateCalendar";

/* NOTE: This step (Sana / date selection) is temporarily disabled — the flow
   skips from step 1 straight to step 3. Kept here so it can be re-enabled. */
export function Step2Date() {
  const { t } = useWizard();
  return (
    <div>
      <div className="bg-white border border-[#E6E2D9] rounded-[16px] px-6 py-[22px] mb-6">
        <div className="flex justify-between items-center mb-[18px]">
          <div className="text-[15px] font-semibold text-[#6B6657]">{t.preisentwicklung}</div>
          <div className="flex items-center gap-1.5 text-[13px] text-[#7FA63A] font-semibold">{ic("sparkles", { size: 14, color: "#7FA63A" })} {t.guenstigsterMonat}</div>
        </div>
        <PriceChart />
      </div>

      <div className="text-[15px] text-[#6B6657] mb-3">{t.waehlenTermin}</div>

      <div className="bg-white border border-[#E6E2D9] rounded-[16px] pb-[22px] overflow-hidden mb-[30px]">
        <div className="bg-[#1B2A41] text-white flex items-center justify-between px-6 py-[18px]">
          <div className="w-9 h-9 rounded-full bg-white/[0.12] flex items-center justify-center cursor-pointer">{ic("chev-left", { size: 18, color: "#fff" })}</div>
          <div className="ev-serif font-semibold text-[24px]">{t.monthLabel}</div>
          <div className="w-9 h-9 rounded-full bg-white/[0.12] flex items-center justify-center cursor-pointer">{ic("chev-right", { size: 18, color: "#fff" })}</div>
        </div>
        <div className="pt-5 px-6 pb-1"><DateCalendar /></div>
        <div className="flex items-center gap-4 pt-4 px-6 mt-2 border-t border-[#ECE8DF] flex-wrap">
          <span className="inline-flex items-center gap-1.5 bg-[#EAF3DC] text-[#5E8327] rounded-full px-3 py-[5px] text-[12.5px] font-semibold">{ic("sparkles", { size: 14, color: "#7FA63A" })} {t.bestpreis}</span>
          <span className="inline-flex items-center gap-1.5 bg-[#FBE4D8] text-[#C06A3A] rounded-full px-3 py-[5px] text-[12.5px] font-semibold">🔥 {t.sehrGefragt}</span>
          <span className="inline-flex items-center gap-2 text-[12.5px] text-[#8C8678]"><span className="inline-flex gap-[3px]"><span className="w-[9px] h-[9px] rounded-full bg-[#7FA63A]" /><span className="w-[9px] h-[9px] rounded-full bg-[#A8C24A]" /><span className="w-[9px] h-[9px] rounded-full bg-[#E2901E]" /><span className="w-[9px] h-[9px] rounded-full bg-[#E07A4A]" /></span> {t.preiseInkl}</span>
        </div>
      </div>
    </div>
  );
}
