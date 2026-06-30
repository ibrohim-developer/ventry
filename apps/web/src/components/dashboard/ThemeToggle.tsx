"use client";

import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { useThemeStore } from "@/lib/stores/theme-store";

export function ThemeToggle() {
  const theme = useThemeStore((s) => s.theme);
  const toggleTheme = useThemeStore((s) => s.toggleTheme);
  const [mounted, setMounted] = useState(false);
  const t = useTranslations("dashboard.navbar");

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={toggleTheme}
      aria-label={t("themeToggle")}
      className="[&_svg]:size-[22px]"
    >
      {mounted && theme === "dark" ? (
        <Moon className="h-[22px] w-[22px]" />
      ) : (
        <Sun className="h-[22px] w-[22px]" />
      )}
    </Button>
  );
}
