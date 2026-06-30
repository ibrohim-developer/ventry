import type { Lang } from "./strings";

/* Shared Tailwind class strings for the event wizard. */

export const inputCls =
  "w-full border-[1.5px] border-[#E0DBCF] rounded-[11px] px-[15px] py-[13px] text-[15px] text-[#1B2A41] bg-white outline-none box-border";

export const cardCls = "bg-white border border-[#E6E2D9] rounded-[18px] p-[30px] mb-[22px] max-sm:p-5";

export const fieldLabelCls = "text-[11px] tracking-[1.5px] text-[#8C8678] font-semibold mb-2.5 flex items-center gap-[7px]";

export const langBtn = (lang: Lang, which: Lang): string =>
  `border-0 rounded-full px-[14px] py-[6px] text-[13px] font-bold cursor-pointer font-[inherit] ${lang === which ? "bg-[#1B2A41] text-white" : "bg-transparent text-[#8C8678]"}`;

export const segBtn = (on: boolean): string =>
  `flex-1 border-0 rounded-[8px] px-0 py-[11px] text-[14px] font-semibold cursor-pointer font-[inherit] ${on ? "bg-[#1B2A41] text-white" : "bg-transparent text-[#6B6657]"}`;

export const subTabBtn = (on: boolean): string =>
  `border rounded-full px-[16px] py-[9px] text-[13.5px] font-semibold cursor-pointer font-[inherit] ${on ? "border-[#1B2A41] bg-[#1B2A41] text-white" : "border-[#E0DBCF] bg-white text-[#6B6657]"}`;
