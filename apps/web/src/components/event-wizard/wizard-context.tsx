"use client";

import { createContext, useContext } from "react";
import type { useWizardState } from "./use-wizard-state";

export type WizardCtx = ReturnType<typeof useWizardState>;

export const WizardContext = createContext<WizardCtx | null>(null);

export function useWizard(): WizardCtx {
  const ctx = useContext(WizardContext);
  if (!ctx) throw new Error("useWizard must be used within <WizardContext.Provider>");
  return ctx;
}
