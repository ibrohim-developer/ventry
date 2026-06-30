"use client";

import React, { useState } from "react";
import { format } from "date-fns";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { useWizard } from "../wizard-context";
import { ic } from "../icons";
import { inputCls } from "../styles";
import { METHODS } from "../data";

export function ContactStep() {
  const { st, set, t, P, dfLocale, setField, toggleMethod } = useWizard();
  const [visitOpen, setVisitOpen] = useState(false);

  return (
    <div>
      <div className="ev-serif font-semibold text-[34px] mb-1.5">{t.formTitle}</div>
      <div className="text-[#8C8678] text-[16px] mb-[26px]">{t.formSub}</div>

      <div className="text-[12px] tracking-[1.5px] text-[#8C8678] font-bold mb-[13px]">{t.kontaktiertWie}</div>
      <div className="grid grid-cols-2 gap-[14px] mb-[30px] max-sm:grid-cols-1">
        {METHODS.map((m) => {
          const selected = st.methods.includes(m.id);
          return (
            <div key={m.id} onClick={() => toggleMethod(m.id)} className="relative border border-[#E6E2D9] rounded-[14px] px-[18px] py-5 cursor-pointer bg-white">
              <div className="text-[#1B2A41] mb-[11px]">{ic(m.icon, { size: 24 })}</div>
              <div className="text-[15.5px] font-bold">{P(m.label)}</div>
              <div className="text-[13px] text-[#8C8678] mt-[5px] leading-[1.45]">{P(m.desc)}</div>
              {selected && (
                <>
                  <div className="absolute inset-0 border-[2.5px] border-[#1B2A41] rounded-[14px] pointer-events-none" />
                  <div className="absolute top-3 right-3 w-6 h-6 rounded-full bg-[#1B2A41] flex items-center justify-center">{ic("check", { size: 13, color: "#fff", sw: 2.8 })}</div>
                </>
              )}
            </div>
          );
        })}
      </div>

      {st.methods.includes("besichtigung") && (
        <div className="bg-white border border-[#E6E2D9] rounded-[16px] px-6 py-[22px] mb-[18px] flex items-center justify-between gap-4 flex-wrap">
          <div className="flex items-center gap-[11px]">
            <span className="text-[#1B2A41]">{ic("pin", { size: 20, color: "#1B2A41" })}</span>
            <div>
              <div className="text-[15px] font-semibold">{t.visitDateLabel}</div>
              <div className="text-[13px] text-[#8C8678]">{t.visitDateHint}</div>
            </div>
          </div>
          <Popover open={visitOpen} onOpenChange={setVisitOpen}>
            <PopoverTrigger asChild>
              <button className="border-[1.5px] border-[#E0DBCF] rounded-[11px] px-[15px] py-[13px] text-[15px] text-[#1B2A41] bg-white outline-none box-border w-auto flex-[0_0_auto] min-w-[220px] flex items-center gap-[9px] cursor-pointer text-left font-[inherit]">
                {ic("calendar", { size: 17, color: st.visitDate ? "#1B2A41" : "#B3AC9C" })}
                <span style={{ color: st.visitDate ? "#1B2A41" : "#B3AC9C" }}>{st.visitDate ? format(st.visitDate, "d MMMM yyyy", { locale: dfLocale }) : t.visitDatePlaceholder}</span>
              </button>
            </PopoverTrigger>
            <PopoverContent align="end" className="w-auto p-0" style={{ ["--primary" as string]: "213 41% 18%", ["--ring" as string]: "213 41% 18%" } as React.CSSProperties}>
              <Calendar mode="single" locale={dfLocale} selected={st.visitDate} onSelect={(d) => { set({ visitDate: d }); setVisitOpen(false); }} disabled={{ before: new Date() }} />
            </PopoverContent>
          </Popover>
        </div>
      )}

      <div className="bg-white border border-[#E6E2D9] rounded-[16px] px-[30px] py-7 max-sm:px-5">
        <div className="text-[12px] tracking-[1.5px] text-[#8C8678] font-bold mb-5">{t.kontaktdaten}</div>
        <div className="mb-[18px]">
          <label className="block text-[13.5px] text-[#1B2A41] font-semibold mb-[7px]">{t.vorname} <span className="text-[#C4773A]">*</span></label>
          <input onChange={setField("firstName")} value={st.firstName} placeholder={t.vornamePh} className={inputCls} />
        </div>
        <div className="mb-[18px]">
          <label className="block text-[13.5px] text-[#1B2A41] font-semibold mb-[7px]">{t.telefon} <span className="text-[#C4773A]">*</span></label>
          <div className="flex gap-2.5">
            <div className="flex items-center gap-2 border-[1.5px] border-[#E0DBCF] rounded-[11px] px-4 bg-[#F8F6F1] flex-[0_0_auto] text-[15px] font-semibold text-[#1B2A41]">+998</div>
            <input onChange={setField("phone")} value={st.phone} placeholder={t.telefonPh} inputMode="tel" className={inputCls} />
          </div>
          <div className="text-[12.5px] text-[#8C8678] mt-[7px] flex items-center gap-1.5">{ic("lock", { size: 13, color: "#8C8678" })} {t.telefonHint}</div>
        </div>
        <div className="mb-1.5">
          <label className="block text-[13.5px] text-[#1B2A41] font-semibold mb-[7px]">{t.nachricht} <span className="text-[#B3AC9C] font-normal">{t.optional}</span></label>
          <textarea onChange={(e) => set({ message: e.target.value })} value={st.message} placeholder={t.nachrichtPh} rows={4} maxLength={2000} className={`${inputCls} resize-y min-h-[96px] leading-[1.5]`} />
        </div>
      </div>

      <div className="flex items-center gap-2.5 mt-[18px] text-[#8C8678] text-[13px]">{ic("shield", { size: 17, color: "#7FA63A" })} {t.consent}</div>
    </div>
  );
}
