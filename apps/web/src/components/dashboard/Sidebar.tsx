"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLocale, useTranslations } from "next-intl";
import {
  Calendar,
  FileText,
  // History, // re-add when Changelog nav item is restored
  Info,
  LayoutDashboard,
  MessageSquare,
  Sparkles,
  UtensilsCrossed,
  Users,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { bookingRequests } from "@/lib/dashboard-data";

type NavItem = {
  href: string;
  label: string;
  icon: LucideIcon;
  isActive: boolean;
  badge?: number;
};

type NavGroup = {
  title?: string;
  items: NavItem[];
};

export function Sidebar() {
  const pathname = usePathname() ?? "";
  const locale = useLocale();
  const tNav = useTranslations("dashboard.nav");
  const tEv = useTranslations("dashboard.nav.eventNav");
  const tGroup = useTranslations("dashboard.nav.groups");

  const newRequestCount = bookingRequests.filter(
    (r) => r.status === "new",
  ).length;

  const segs = pathname.split("/").filter(Boolean);
  const evIdx = segs.indexOf("events");
  const eventId =
    evIdx >= 0 && segs[evIdx + 1] && segs[evIdx + 1] !== "new"
      ? segs[evIdx + 1]
      : null;
  const evSub = eventId ? segs[evIdx + 2] : null; // "date" | "menu" | "tech" | "decoration" | "pdf" | undefined

  const inEventsListOrNew =
    !eventId &&
    (pathname.endsWith("/dashboard/events") ||
      pathname.endsWith("/dashboard/events/new"));

  const generalGroup: NavGroup = {
    title: tGroup("general"),
    items: [
      {
        href: `/${locale}/dashboard`,
        label: tNav("overview"),
        icon: LayoutDashboard,
        isActive: /^\/(?:(?:uz|ru|en)\/)?dashboard\/?$/.test(pathname),
      },
      {
        href: `/${locale}/dashboard/events`,
        label: tNav("events"),
        icon: Calendar,
        isActive: inEventsListOrNew,
      },
      {
        href: `/${locale}/dashboard/requests`,
        label: tNav("requests"),
        icon: MessageSquare,
        isActive: pathname.includes("/dashboard/requests"),
        badge: newRequestCount,
      },
      {
        href: `/${locale}/dashboard/customers`,
        label: tNav("customers"),
        icon: Users,
        isActive: pathname.includes("/dashboard/customers"),
      },
      // Changelog — hidden for now (page implemented but not linked yet)
      // {
      //   href: `/${locale}/dashboard/changelog`,
      //   label: tNav("changelog"),
      //   icon: History,
      //   isActive: pathname.includes("/dashboard/changelog"),
      // },
    ],
  };

  const catalogGroup: NavGroup = {
    title: tGroup("catalog"),
    items: [
      {
        href: `/${locale}/dashboard/menus`,
        label: tNav("menus"),
        icon: UtensilsCrossed,
        isActive: pathname.includes("/dashboard/menus"),
      },
      {
        href: `/${locale}/dashboard/decorations`,
        label: tNav("decorations"),
        icon: Sparkles,
        isActive: pathname.includes("/dashboard/decorations"),
      },
      {
        href: `/${locale}/dashboard/tech`,
        label: tNav("tech"),
        icon: Wrench,
        isActive: pathname.includes("/dashboard/tech"),
      },
    ],
  };

  const groups: NavGroup[] = [];

  if (eventId) {
    const base = `/${locale}/dashboard/events/${eventId}`;
    groups.push({
      title: tGroup("event"),
      items: [
        {
          href: base,
          label: tEv("overview"),
          icon: Info,
          isActive: !evSub,
        },
        {
          href: `${base}/date`,
          label: tEv("date"),
          icon: Calendar,
          isActive: evSub === "date",
        },
        {
          href: `${base}/menu`,
          label: tEv("menu"),
          icon: UtensilsCrossed,
          isActive: evSub === "menu",
        },
        {
          href: `${base}/tech`,
          label: tEv("tech"),
          icon: Wrench,
          isActive: evSub === "tech",
        },
        {
          href: `${base}/decoration`,
          label: tEv("decoration"),
          icon: Sparkles,
          isActive: evSub === "decoration",
        },
        {
          href: `${base}/pdf`,
          label: tEv("pdf"),
          icon: FileText,
          isActive: evSub === "pdf",
        },
      ],
    });
  }

  groups.push(generalGroup);
  groups.push(catalogGroup);

  return (
    <aside className="sticky top-0 hidden h-screen shrink-0 self-start md:flex w-72 flex-col border-r border-sidebar-border bg-sidebar text-sidebar-foreground">
      <div className="flex h-16 items-center gap-3 border-b border-sidebar-border px-6">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-lg font-bold text-primary-foreground">
          V
        </div>
        <span className="text-xl font-semibold tracking-tight">Ventry</span>
      </div>
      <nav className="flex-1 space-y-5 overflow-y-auto p-5">
        {groups.map((group, i) => (
          <div key={group.title ?? i} className="space-y-0.5">
            {group.title && (
              <h3 className="px-3 pb-1 text-[11px] font-semibold uppercase tracking-wider text-sidebar-foreground/50">
                {group.title}
              </h3>
            )}
            {group.items.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "flex items-center gap-3 rounded-lg px-3 py-2.5 text-[15px] font-medium transition-colors",
                    item.isActive
                      ? "bg-sidebar-accent text-sidebar-accent-foreground"
                      : "text-sidebar-foreground/70 hover:bg-sidebar-accent/60 hover:text-sidebar-accent-foreground",
                  )}
                >
                  <Icon className="h-[18px] w-[18px] shrink-0" />
                  <span className="flex-1">{item.label}</span>
                  {item.badge ? (
                    <span
                      className={cn(
                        "ml-auto shrink-0 rounded-md px-1.5 py-0.5 font-mono text-[11px] font-semibold tabular-nums",
                        item.isActive
                          ? "bg-primary text-primary-foreground"
                          : "bg-sidebar-accent text-sidebar-accent-foreground",
                      )}
                    >
                      {item.badge}
                    </span>
                  ) : null}
                </Link>
              );
            })}
          </div>
        ))}
      </nav>
      <div className="border-t border-sidebar-border p-5 text-xs text-muted-foreground">
        v0.1.0
      </div>
    </aside>
  );
}
