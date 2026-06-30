"use client";

import { Bell } from "lucide-react";
import { useTranslations } from "next-intl";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";

const notificationKeys = [
  { id: 1, titleKey: "newBookingTitle", descKey: "newBookingDesc" },
  { id: 2, titleKey: "customerMessageTitle", descKey: "customerMessageDesc" },
  { id: 3, titleKey: "eventReminderTitle", descKey: "eventReminderDesc" },
] as const;

export function NotificationsButton() {
  const t = useTranslations("dashboard.notifications");
  const ti = useTranslations("dashboard.notifications.items");
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          aria-label={t("aria")}
          className="relative [&_svg]:size-[22px]"
        >
          <Bell className="h-[22px] w-[22px]" />
          <span className="absolute right-2 top-2 inline-flex h-2 w-2 rounded-full bg-primary" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-80">
        <DropdownMenuLabel>{t("title")}</DropdownMenuLabel>
        <DropdownMenuSeparator />
        {notificationKeys.map((n) => (
          <DropdownMenuItem
            key={n.id}
            className="flex flex-col items-start gap-0.5 py-2"
          >
            <span className="text-sm font-medium">{ti(n.titleKey)}</span>
            <span className="text-xs text-muted-foreground">
              {ti(n.descKey)}
            </span>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
