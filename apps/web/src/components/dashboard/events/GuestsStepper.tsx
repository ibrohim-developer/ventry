"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { Minus, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

type Props = {
  value: number;
  onChange: (v: number) => void;
  min?: number;
  max?: number;
  step?: number;
};

export function GuestsStepper({
  value,
  onChange,
  min = 1,
  max = 10000,
  step = 1,
}: Props) {
  const t = useTranslations("common");
  const clamp = (n: number) => Math.min(max, Math.max(min, n));

  const [display, setDisplay] = useState(String(value));

  useEffect(() => {
    setDisplay(String(value));
  }, [value]);

  const handleInput = (raw: string) => {
    const digits = raw.replace(/\D/g, "");
    setDisplay(digits);
    if (digits === "") return;
    const n = Number(digits);
    if (Number.isFinite(n)) onChange(clamp(n));
  };

  const handleBlur = () => {
    if (display === "") {
      setDisplay(String(min));
      onChange(min);
    } else {
      setDisplay(String(clamp(Number(display))));
    }
  };

  return (
    <div className="flex items-center justify-center gap-3">
      <Button
        type="button"
        variant="outline"
        size="icon"
        onClick={() => onChange(clamp(value - step))}
        disabled={value <= min}
        aria-label={t("decrease")}
      >
        <Minus className="h-4 w-4" />
      </Button>
      <Input
        type="text"
        inputMode="numeric"
        pattern="[0-9]*"
        className="w-28 text-center text-lg font-semibold"
        value={display}
        onChange={(e) => handleInput(e.target.value)}
        onBlur={handleBlur}
      />
      <Button
        type="button"
        variant="outline"
        size="icon"
        onClick={() => onChange(clamp(value + step))}
        disabled={value >= max}
        aria-label={t("increase")}
      >
        <Plus className="h-4 w-4" />
      </Button>
    </div>
  );
}
