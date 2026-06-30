import { z } from "zod";
import type { EventOccasion, EventTimeSlot, TechSelection } from "@/lib/api/events";
import type { DecorationSelection } from "@/lib/api/decorations";

export type WizardState = {
  name: string;
  locationId: string;
  occasion?: EventOccasion;
  eventDate: string;
  timeSlot: EventTimeSlot;
  guests: number;
  message: string;
  menuId?: string;
  techSelections: TechSelection[];
  decorationSelections: DecorationSelection[];
};

export type WizardUpdate = (partial: Partial<WizardState>) => void;

export const initialWizardState: WizardState = {
  name: "",
  locationId: "",
  occasion: undefined,
  eventDate: "",
  timeSlot: "pm",
  guests: 0,
  message: "",
  menuId: undefined,
  techSelections: [],
  decorationSelections: [],
};

const OCCASIONS = [
  "wedding",
  "conference",
  "birthday",
  "summer",
  "evening",
  "other",
] as const;

export type EventSchemaMessages = {
  nameRequired: string;
  dateRequired: string;
};

export function buildEventSchema(messages: EventSchemaMessages) {
  return z.object({
    name: z
      .string()
      .refine((v) => v.trim().length >= 2, messages.nameRequired),
    // Single-location tenant: auto-assigned, no longer user-chosen (so it is
    // not required — an empty string passes and gets filled in by the wizard).
    locationId: z.string(),
    occasion: z.enum(OCCASIONS).optional(),
    eventDate: z.string().min(1, messages.dateRequired),
    timeSlot: z.enum(["am", "pm"]),
    guests: z.number().int().min(0),
    message: z.string().max(2000),
    menuId: z.string().optional(),
    techSelections: z.array(
      z.object({
        techItemId: z.number(),
        quantity: z.number().int().min(1),
      }),
    ),
    decorationSelections: z.array(
      z.object({
        decorationId: z.number(),
        quantity: z.number().int().min(1),
      }),
    ),
  });
}
