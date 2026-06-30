import type { Lang } from "./strings";
import type { PkgCat } from "./data";

export interface WizardState {
  step: number;
  sub: string;
  lang: Lang;
  location: string;
  anlass: string;
  dateMode: "concrete" | "flexible";
  startTime: string;
  endTime: string;
  seating: string;
  guests: number;
  selDay: number;
  selMonth: number;
  room: string;
  pkg: Record<PkgCat, string[]>;
  drinkHours: number;
  methods: string[];
  firstName: string;
  phone: string;
  message: string;
  wishDate: Date | undefined;
  visitDate: Date | undefined;
  pkgPanelOpen: boolean;
  submitted: boolean;
}
