"use client";

import { ThemeToggle } from "./ThemeToggle";
import { NotificationsButton } from "./NotificationsButton";
import { UserMenu } from "./UserMenu";
import { LocaleSwitcher } from "@/components/LocaleSwitcher";

export function Navbar() {
  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-end gap-4 border-b bg-background px-4 md:px-6">
      <div className="flex items-center gap-1 md:gap-2">
        <LocaleSwitcher />
        <ThemeToggle />
        <NotificationsButton />
        <UserMenu />
      </div>
    </header>
  );
}
