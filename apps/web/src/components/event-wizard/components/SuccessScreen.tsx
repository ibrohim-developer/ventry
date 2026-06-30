"use client";

import { useWizard } from "../wizard-context";
import { ic } from "../icons";
import { som } from "../format";

export function SuccessScreen() {
  const { st, t, goStep, venue, refNo, firstNameOut, phoneOut, total } = useWizard();
  return (
    <div>
      <div className="bg-white border border-[#E6E2D9] rounded-[18px] px-10 py-[54px] text-center max-sm:px-5 max-sm:py-10">
        <div className="w-[74px] h-[74px] rounded-full bg-[#EAF3DC] flex items-center justify-center mx-auto mb-[22px]">{ic("check", { size: 38, color: "#5E8327", sw: 2.4 })}</div>
        <div className="ev-serif font-semibold text-[38px] leading-[1.1] max-sm:text-[28px]">{t.danke}, {firstNameOut}!</div>
        <div className="text-[#6B6657] text-[17px] mt-3 max-w-[520px] mx-auto leading-[1.5]">{t.confirmPre}<strong className="text-[#1B2A41]">{phoneOut}</strong>{t.confirmPost}</div>
        <div className="inline-flex flex-col gap-3 bg-[#FBF1DF] rounded-[14px] px-[30px] py-[22px] mt-7 text-left">
          <div className="text-[12px] tracking-[1px] text-[#A98438] font-bold">{t.anfrageNr}</div>
          <div className="ev-serif font-bold text-[28px] text-[#1B2A41]">FARO-{refNo}</div>
          <div className="text-[13.5px] text-[#8C8678]">{venue.name} · {t.dateLabel} · {st.guests} {t.gaesteWord} · {t.from(som(total))}</div>
        </div>
        <div className="mt-[30px]"><button onClick={() => goStep(1)} className="border-[1.5px] border-[#1B2A41] bg-white text-[#1B2A41] rounded-[10px] px-[26px] py-[13px] text-[14px] font-semibold cursor-pointer font-[inherit]">{t.weitereAnfrage}</button></div>
      </div>
    </div>
  );
}
