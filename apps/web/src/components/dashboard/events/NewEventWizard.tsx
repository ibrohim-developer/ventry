"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import type { EventInput } from "@/lib/api/events";
import { useCreateEvent } from "@/lib/hooks/use-events";
import { useLocations } from "@/lib/hooks/use-locations";
import { NewEventSummary } from "./NewEventSummary";
import { WizardProgress } from "./WizardProgress";
import { Step1Basics } from "./steps/Step1Basics";
import { Step2Packages } from "./steps/Step2Packages";
import {
  buildEventSchema,
  initialWizardState,
  type WizardState,
  type WizardUpdate,
} from "./wizard-state";

const STEP1_FIELDS = ["name", "eventDate"] as const;

export function NewEventWizard() {
  const t = useTranslations("dashboard.events.new");
  const tCommon = useTranslations("common");
  const locale = useLocale();
  const router = useRouter();
  const createMutation = useCreateEvent();
  const locationsQuery = useLocations();

  const schema = useMemo(
    () =>
      buildEventSchema({
        nameRequired: t("errors.nameRequired"),
        dateRequired: t("errors.dateRequired"),
      }),
    [t],
  );

  const {
    watch,
    setValue,
    trigger,
    handleSubmit,
    formState: { errors, isSubmitted, isSubmitting },
  } = useForm<WizardState>({
    resolver: zodResolver(schema),
    defaultValues: initialWizardState,
  });

  const [step, setStep] = useState<1 | 2>(1);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const state = watch();

  // Single-location tenant: silently bind the event to the only location.
  const onlyLocationId = locationsQuery.data?.data[0]?.id;
  useEffect(() => {
    if (onlyLocationId != null && !state.locationId) {
      setValue("locationId", String(onlyLocationId), { shouldDirty: false });
    }
  }, [onlyLocationId, state.locationId, setValue]);

  const update = useCallback<WizardUpdate>(
    (partial) => {
      for (const [key, value] of Object.entries(partial)) {
        setValue(key as keyof WizardState, value as never, {
          shouldValidate: isSubmitted,
          shouldDirty: true,
        });
      }
      setSubmitError(null);
    },
    [setValue, isSubmitted],
  );

  const goToStep = (next: 1 | 2) => {
    setStep(next);
    setSubmitError(null);
  };

  const handleNext = async () => {
    const ok = await trigger(STEP1_FIELDS);
    if (ok) goToStep(2);
  };

  const onValid = async (values: WizardState) => {
    setSubmitError(null);
    const input: EventInput = {
      name: values.name.trim(),
      eventDate: values.eventDate,
      timeSlot: values.timeSlot,
      guests: values.guests,
      status: "scheduled",
      occasion: values.occasion ?? null,
      message: values.message?.trim() || null,
      locationId: values.locationId,
      menuId: values.menuId ?? null,
      techSelections: values.techSelections,
      decorationSelections: values.decorationSelections,
    };

    try {
      const res = await createMutation.mutateAsync(input);
      router.push(`/${locale}/dashboard/events/${res.data.documentId}`);
    } catch (err) {
      setSubmitError(
        err instanceof Error ? err.message : t("errors.submitFailed"),
      );
    }
  };

  const onInvalid = () => {
    // Every required field lives on step 1, so bounce back there to show them.
    setStep(1);
  };

  const submitForm = handleSubmit(onValid, onInvalid);

  const handleFormSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    if (step === 1) {
      e.preventDefault();
      void handleNext();
      return;
    }
    void submitForm(e);
  };

  const step1Errors = {
    name: errors.name?.message,
    eventDate: errors.eventDate?.message,
  };

  return (
    <form
      onSubmit={handleFormSubmit}
      className="-mx-4 -mt-4 flex min-h-[calc(100vh-4rem)] flex-col md:-mx-6 md:-mt-6"
    >
      <WizardProgress
        steps={[
          { index: 1, label: t("steps.basics") },
          { index: 2, label: t("steps.packages") },
        ]}
        current={step}
        onJumpBack={goToStep}
      />

      <div className="flex-1 px-4 py-6 md:px-6">
        <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-[1fr_320px]">
          <div>
            {step === 1 ? (
              <Step1Basics state={state} update={update} errors={step1Errors} />
            ) : (
              <Step2Packages state={state} update={update} />
            )}
            {submitError && (
              <p className="mt-4 text-sm text-destructive">{submitError}</p>
            )}
          </div>

          <aside className="md:sticky md:top-6 md:self-start">
            <NewEventSummary state={state} onJumpToStep={goToStep} />
          </aside>
        </div>
      </div>

      <div className="sticky bottom-0 border-t bg-card">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 md:px-6">
          <Button
            type="button"
            variant="ghost"
            onClick={() => {
              if (step === 1) {
                router.push(`/${locale}/dashboard/events`);
              } else {
                goToStep(1);
              }
            }}
          >
            <ArrowLeft className="h-4 w-4" />
            {step === 1 ? tCommon("cancel") : t("nav.back")}
          </Button>

          {step === 1 ? (
            <Button type="submit">
              {t("nav.next")}
              <ArrowRight className="h-4 w-4" />
            </Button>
          ) : (
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? (
                tCommon("loading")
              ) : (
                <>
                  <Check className="h-4 w-4" />
                  {t("nav.create")}
                </>
              )}
            </Button>
          )}
        </div>
      </div>
    </form>
  );
}
