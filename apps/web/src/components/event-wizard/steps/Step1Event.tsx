"use client";

import React, { useState } from "react";
import { format } from "date-fns";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { useWizard } from "../wizard-context";
import { ic, seatIcon } from "../icons";
import { cardCls, fieldLabelCls, segBtn } from "../styles";
import { SectionHead } from "../components/SectionHead";
import { ANLASS, QUICKSTARTS, SEATS, TIMESLOTS } from "../data";

export function Step1Event() {
  const { st, set, t, P, dfLocale, monthCards, applyQuick, incGuests, decGuests } = useWizard();
  const [dateOpen, setDateOpen] = useState(false);
  return (
    <div>
      <div className="text-center max-w-[760px] mx-auto mt-2 mb-[26px]">
        <div className="ev-serif font-semibold text-[46px] leading-[1.08] tracking-[-.5px] max-sm:text-[30px]">{t.heroTitle}</div>
        <div className="text-[#8C8678] text-[18px] mt-2 max-sm:text-[15px]">{t.heroSub}</div>
        <div className="flex flex-wrap gap-3 justify-center mt-5">
          {QUICKSTARTS.map((q) => (
            <button key={q.id} onClick={() => applyQuick(q.id)} className="bg-white border border-[#CFC9BC] text-[#1B2A41] rounded-full px-5 py-[11px] text-[14px] font-semibold cursor-pointer font-[inherit]">{P(q.label)}</button>
          ))}
        </div>
      </div>

      {/* Section 1: Anlass */}
      <div className={cardCls}>
        <SectionHead n={1} title={t.secAnlass} />
        <div className="grid grid-cols-4 gap-[14px] max-sm:grid-cols-2">
          {ANLASS.map((a) => {
            const selected = a.id === st.anlass;
            return (
              <div key={a.id} onClick={() => set({ anlass: a.id })} className="relative border border-[#E6E2D9] rounded-[13px] px-3 py-[22px] text-center cursor-pointer bg-white">
                <div className="flex justify-center text-[#1B2A41] mb-2.5">{ic(a.icon, { size: 26, sw: 1.5 })}</div>
                <div className="text-[14.5px] font-medium">{P(a.label)}</div>
                {selected && (
                  <>
                    <div className="absolute inset-0 border-2 border-[#1B2A41] rounded-[13px] pointer-events-none" />
                    <div className="absolute top-[9px] right-[9px] w-[22px] h-[22px] rounded-full bg-[#1B2A41] flex items-center justify-center">{ic("check", { size: 13, color: "#fff", sw: 2.8 })}</div>
                  </>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Section 2: Wann */}
      <div className={cardCls}>
        <SectionHead n={2} title={t.secWann} />
        <div className="grid grid-cols-2 gap-[34px] max-md:grid-cols-1 max-md:gap-6">
          <div className="min-w-0">
            <div className={fieldLabelCls}>{ic("calendar", { size: 14, color: "#8C8678" })} {t.datum}</div>
            <div className="flex bg-[#F1EDE6] rounded-[11px] p-1 mb-4">
              <button onClick={() => set({ dateMode: "concrete" })} className={segBtn(st.dateMode === "concrete")}>{t.konkretesDatum}</button>
              <button onClick={() => set({ dateMode: "flexible" })} className={segBtn(st.dateMode === "flexible")}>{t.flexibel}</button>
            </div>
            {st.dateMode === "concrete" ? (
              <>
                <div className="text-[13px] text-[#8C8678] mb-1.5">{t.wunschtermin}</div>
                <Popover open={dateOpen} onOpenChange={setDateOpen}>
                  <PopoverTrigger asChild>
                    <button className="w-full border-[1.5px] border-[#1B2A41] rounded-[10px] px-[15px] py-[13px] text-[15px] font-medium flex items-center gap-[9px] bg-white cursor-pointer text-left font-[inherit]" style={{ color: st.wishDate ? "#1B2A41" : "#B3AC9C" }}>
                      {ic("calendar", { size: 17, color: st.wishDate ? "#1B2A41" : "#B3AC9C" })}
                      <span>{st.wishDate ? format(st.wishDate, "d MMMM yyyy", { locale: dfLocale }) : t.visitDatePlaceholder}</span>
                    </button>
                  </PopoverTrigger>
                  <PopoverContent align="start" className="w-auto p-0" style={{ ["--primary" as string]: "213 41% 18%", ["--ring" as string]: "213 41% 18%" } as React.CSSProperties}>
                    <Calendar mode="single" locale={dfLocale} selected={st.wishDate} onSelect={(d) => { set({ wishDate: d }); setDateOpen(false); }} disabled={{ before: new Date() }} />
                  </PopoverContent>
                </Popover>
              </>
            ) : (
              <>
                <div className="text-[13px] text-[#8C8678] mb-2">{t.flexMonth}</div>
                <div className="flex gap-2.5 overflow-x-auto pb-1.5">
                  {monthCards.map((m, i) => {
                    const sel = st.selMonth === i;
                    return (
                      <div key={i} onClick={() => set({ selMonth: i })} className="flex-[0_0_auto] min-w-[74px] text-center rounded-[10px] px-3 py-[13px] cursor-pointer" style={{ background: sel ? "#1B2A41" : "#fff", color: sel ? "#fff" : "#1B2A41", border: sel ? "1.5px solid #1B2A41" : "1px solid #E0DBCF" }}>
                        <div className="text-[15px] font-bold">{m.label}</div>
                        <div className="text-[12px] mt-0.5" style={{ color: sel ? "rgba(255,255,255,.65)" : "#B3AC9C" }}>{m.year}</div>
                      </div>
                    );
                  })}
                </div>
              </>
            )}
          </div>
          <div>
            <div className={fieldLabelCls}>{ic("clock", { size: 14, color: "#8C8678" })} {t.uhrzeit}</div>
            <div className="grid grid-cols-2 gap-[11px]">
              {TIMESLOTS.map((tt) => {
                const [tStart, tEnd] = tt.range.split(" – ");
                const selected = st.startTime === tStart && st.endTime === tEnd;
                return (
                  <div key={tt.id} onClick={() => set({ startTime: tStart, endTime: tEnd })} className="relative border border-[#E6E2D9] rounded-[11px] px-[15px] py-[13px] cursor-pointer flex items-center gap-[11px] bg-white">
                    <div className="text-[#8C8678]">{ic("clock", { size: 17 })}</div>
                    <div>
                      <div className="text-[14.5px] font-semibold">{P(tt.label)}</div>
                      <div className="text-[12.5px] text-[#8C8678]">{tt.range}</div>
                    </div>
                    {selected && <div className="absolute inset-0 border-2 border-[#1B2A41] rounded-[11px] pointer-events-none" />}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Section 3: Bestuhlung — temporarily disabled */}
      {false && (
        <div className={cardCls}>
          <SectionHead n={3} title={t.secSeating} mb={18} />
          <div className="bg-[#F4F1EA] rounded-[10px] px-4 py-3 text-[13.5px] text-[#6B6657] mb-[18px] flex items-center gap-[9px]">{ic("info", { size: 16, color: "#8C8678" })} {t.seatingInfo}</div>
          <div className="grid grid-cols-4 gap-[14px] max-sm:grid-cols-2">
            {SEATS.map((x) => {
              const selected = x.id === st.seating;
              return (
                <div key={x.id} onClick={() => set({ seating: x.id })} className="relative border border-[#E6E2D9] rounded-[13px] px-3 py-5 text-center cursor-pointer bg-white">
                  <div className="flex justify-center text-[#1B2A41] mb-2.5">{seatIcon(x.id)}</div>
                  <div className="text-[14px] font-medium">{P(x.label)}</div>
                  {selected && (
                    <>
                      <div className="absolute inset-0 border-2 border-[#1B2A41] rounded-[13px] pointer-events-none" />
                      <div className="absolute top-[9px] right-[9px] w-[22px] h-[22px] rounded-full bg-[#1B2A41] flex items-center justify-center">{ic("check", { size: 13, color: "#fff", sw: 2.8 })}</div>
                    </>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Section 4: Gäste */}
      <div className="bg-white border border-[#E6E2D9] rounded-[18px] pt-[30px] px-[30px] pb-[34px] mb-2 max-sm:px-5 max-sm:pt-5">
        <SectionHead n={4} title={t.secGuests} />
        <div className="flex justify-center items-center gap-4">
          <button onClick={decGuests} className="w-14 h-14 border border-[#DCD6C9] rounded-[12px] bg-white text-[24px] text-[#1B2A41] cursor-pointer font-[inherit]">−</button>
          <input
            type="number"
            min={10}
            step={10}
            inputMode="numeric"
            value={st.guests}
            onChange={(e) => set({ guests: Math.max(0, parseInt(e.target.value || "0", 10) || 0) })}
            onBlur={(e) => set({ guests: Math.max(10, parseInt(e.target.value || "10", 10) || 10) })}
            className="w-[130px] h-14 border border-[#DCD6C9] rounded-[12px] bg-white text-center text-[24px] font-semibold text-[#1B2A41] outline-none box-border font-[inherit]"
          />
          <button onClick={incGuests} className="w-14 h-14 border border-[#DCD6C9] rounded-[12px] bg-white text-[24px] text-[#1B2A41] cursor-pointer font-[inherit]">+</button>
        </div>
      </div>
    </div>
  );
}
