"use client";

import type { ReactNode } from "react";
import { Search, X } from "lucide-react";
import { useTranslations } from "next-intl";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

type Props = {
  searchValue: string;
  onSearchChange: (value: string) => void;
  searchPlaceholder?: string;
  filters?: ReactNode;
  onReset?: () => void;
  showReset?: boolean;
};

export function DataToolbar({
  searchValue,
  onSearchChange,
  searchPlaceholder,
  filters,
  onReset,
  showReset,
}: Props) {
  const t = useTranslations("common");
  const tNav = useTranslations("dashboard.navbar");
  const placeholder = searchPlaceholder ?? tNav("searchPlaceholder");
  return (
    <div className="mb-4 flex flex-col gap-2 md:flex-row md:items-center">
      <div className="relative md:max-w-sm md:flex-1">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          type="search"
          placeholder={placeholder}
          value={searchValue}
          onChange={(e) => onSearchChange(e.target.value)}
          className="pl-9"
        />
      </div>
      {filters && (
        <div className="flex flex-wrap items-center gap-2">{filters}</div>
      )}
      {showReset && onReset && (
        <Button
          variant="ghost"
          size="sm"
          onClick={onReset}
          className="md:ml-auto"
        >
          <X className="h-4 w-4" />
          {t("reset")}
        </Button>
      )}
    </div>
  );
}
