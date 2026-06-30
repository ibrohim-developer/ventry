"use client";

import { useWizard } from "../wizard-context";
import { ic } from "../icons";

export function CtaBar() {
  const { ctaLabel, ctaDisabled, ctaNote, ctaAdvance } = useWizard();
  return (
    <div className="fixed left-0 right-0 bottom-0 z-50">
      {ctaNote && (
        <div className="bg-[#F1EDE6] text-center text-[13px] text-[#D9881C] py-[7px] border-t border-[#E6E2D9] flex items-center justify-center gap-[7px]">{ic("info", { size: 14, color: "#D9881C" })} {ctaNote}</div>
      )}
      <button
        onClick={() => { if (!ctaDisabled) ctaAdvance(); }}
        className="w-full border-0 font-[inherit] text-[15px] font-bold tracking-[1px] py-5"
        style={{ cursor: ctaDisabled ? "not-allowed" : "pointer", color: ctaDisabled ? "#C9A86A" : "#fff", background: ctaDisabled ? "#EAD6A8" : "linear-gradient(180deg,#E89A22,#DB8A14)" }}
      >
        {ctaLabel}
      </button>
    </div>
  );
}
