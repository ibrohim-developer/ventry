"use client";

import { useTranslations } from "next-intl";
import { Card } from "@/components/ui/card";
import { MenuPicker } from "../MenuPicker";
import { TechPicker } from "../TechPicker";
import { DecorationPicker } from "../DecorationPicker";
import type { WizardState, WizardUpdate } from "../wizard-state";

type Props = {
  state: WizardState;
  update: WizardUpdate;
};

export function Step2Packages({ state, update }: Props) {
  const t = useTranslations("dashboard.events.new");
  return (
    <div className="space-y-6">
      <p className="text-sm text-muted-foreground">{t("step2.optionalHint")}</p>

      <Card className="p-6">
        <div className="mb-4">
          <h3 className="text-base font-semibold">{t("step2.menu.title")}</h3>
          <p className="text-sm text-muted-foreground">
            {t("step2.menu.description")}
          </p>
        </div>
        <MenuPicker
          locationId={state.locationId}
          value={state.menuId}
          onChange={(menuId) => update({ menuId })}
        />
      </Card>

      <Card className="p-6">
        <div className="mb-4">
          <h3 className="text-base font-semibold">{t("step2.tech.title")}</h3>
          <p className="text-sm text-muted-foreground">
            {t("step2.tech.description")}
          </p>
        </div>
        <TechPicker
          locationId={state.locationId}
          value={state.techSelections}
          onChange={(techSelections) => update({ techSelections })}
        />
      </Card>

      <Card className="p-6">
        <div className="mb-4">
          <h3 className="text-base font-semibold">
            {t("step2.decoration.title")}
          </h3>
          <p className="text-sm text-muted-foreground">
            {t("step2.decoration.description")}
          </p>
        </div>
        <DecorationPicker
          locationId={state.locationId}
          value={state.decorationSelections}
          onChange={(decorationSelections) => update({ decorationSelections })}
        />
      </Card>
    </div>
  );
}
