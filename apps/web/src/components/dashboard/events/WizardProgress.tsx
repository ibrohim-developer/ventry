"use client";

import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

export type WizardStep = {
  index: 1 | 2;
  label: string;
};

type Props = {
  steps: WizardStep[];
  current: 1 | 2;
  onJumpBack: (step: 1 | 2) => void;
};

export function WizardProgress({ steps, current, onJumpBack }: Props) {
  return (
    <div className="border-b bg-card">
      <ol className="mx-auto flex max-w-6xl items-center gap-2 px-4 py-4 md:gap-4 md:px-6">
        {steps.map((s, i) => {
          const isCurrent = s.index === current;
          const isDone = s.index < current;
          const isClickable = isDone;
          return (
            <li
              key={s.index}
              className={cn(
                "flex flex-1 items-center gap-2 md:gap-3",
                i > 0 && "before:mr-2 before:h-px before:flex-1 before:bg-border md:before:mr-3",
              )}
            >
              <button
                type="button"
                onClick={() => isClickable && onJumpBack(s.index)}
                disabled={!isClickable}
                className={cn(
                  "flex items-center gap-2 rounded-md py-1 transition-opacity",
                  isClickable && "hover:opacity-80",
                  !isClickable && "cursor-default",
                )}
                aria-current={isCurrent ? "step" : undefined}
              >
                <span
                  className={cn(
                    "flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-semibold md:h-8 md:w-8 md:text-sm",
                    isCurrent && "bg-primary text-primary-foreground",
                    isDone && "bg-primary text-primary-foreground",
                    !isCurrent && !isDone && "bg-muted text-muted-foreground",
                  )}
                >
                  {isDone ? <Check className="h-4 w-4" /> : s.index}
                </span>
                <span
                  className={cn(
                    "text-sm font-medium",
                    isCurrent ? "text-foreground" : "text-muted-foreground",
                    isCurrent && "border-b border-foreground",
                  )}
                >
                  {s.label}
                </span>
              </button>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
