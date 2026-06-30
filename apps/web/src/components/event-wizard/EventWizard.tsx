"use client";

import { useWizardState } from "./use-wizard-state";
import { WizardContext } from "./wizard-context";
import { langBtn } from "./styles";
import { Progress } from "./components/Progress";
import { Sidebar } from "./components/Sidebar";
import { CtaBar } from "./components/CtaBar";
import { SuccessScreen } from "./components/SuccessScreen";
import { Step1Event } from "./steps/Step1Event";
import { ContactStep } from "./steps/ContactStep";
import { Step3Packages } from "./steps/Step3Packages";

/* ============================================================
   Event Creation Wizard — UZ / RU. State/derived/handlers live
   in useWizardState() and are shared via WizardContext; the
   step/sidebar/cta UI lives in ./steps and ./components.
   Content is placeholder data. The "Sana" step is disabled.
   ============================================================ */
export function EventWizard() {
  const ctx = useWizardState();
  const { st, set, showSidebar } = ctx;

  return (
    <WizardContext.Provider value={ctx}>
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
      <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@500;600;700&family=Hanken+Grotesk:wght@400;500;600;700&display=swap" rel="stylesheet" />
      <style>{`.ev-wiz{font-family:'Hanken Grotesk',system-ui,sans-serif;}.ev-wiz ::placeholder{color:#B3AC9C;}.ev-serif{font-family:'Cormorant Garamond',serif;}.ev-wiz input[type=number]::-webkit-inner-spin-button,.ev-wiz input[type=number]::-webkit-outer-spin-button{-webkit-appearance:none;margin:0;}.ev-wiz input[type=number]{-moz-appearance:textfield;appearance:textfield;}`}</style>

      <div className="ev-wiz min-h-screen bg-[#F1EDE6] pb-24 text-[#1B2A41] antialiased">
        {/* TOP BAR */}
        <div className="sticky top-0 z-40 bg-white border-b border-[#E6E2D9] h-[74px] flex items-center px-[34px] gap-6 max-sm:px-4 max-sm:gap-3">
          <div className="flex-auto flex items-center"><Progress /></div>
          <div className="flex-none flex items-center bg-[#F1EDE6] rounded-full p-1 gap-0.5">
            <button onClick={() => set({ lang: "uz" })} className={langBtn(st.lang, "uz")}>UZ</button>
            <button onClick={() => set({ lang: "ru" })} className={langBtn(st.lang, "ru")}>RU</button>
          </div>
        </div>

        <div className="max-w-[1280px] mx-auto px-[34px] pt-[30px] max-sm:px-4 max-sm:pt-5">
          <div className="flex gap-7 items-start max-lg:flex-col max-lg:items-stretch">
            <div className="flex-auto min-w-0">
              {st.submitted ? (
                <SuccessScreen />
              ) : (
                <>
                  {st.step === 1 && <Step1Event />}
                  {st.step === 2 && <ContactStep />}
                  {st.step === 3 && <Step3Packages />}
                </>
              )}
            </div>

            {showSidebar && <Sidebar />}
          </div>
        </div>

        <CtaBar />
      </div>
    </WizardContext.Provider>
  );
}
